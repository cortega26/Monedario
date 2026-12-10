#!/usr/bin/env python3
"""Verifica que una firma humana (13-human-signoff.json) esté vinculada a la SHA
efectivamente revisada y que la re-auditoría independiente tenga PASS.

Falla (exit 1) si:
- falta el archivo o un campo obligatorio;
- la fecha no es válida o es futura;
- la decisión no es exactamente "APROBADO";
- falta un informe, un hash o un blob de contenido obligatorio;
- la SHA revisada no existe, no es completa o no es ancestro de HEAD;
- la re-auditoría no declara PASS o no está ligada a la SHA revisada;
- la única diferencia entre la SHA auditada y la revisada no es el informe de cierre;
- cambiaron archivos después de la SHA revisada (salvo el propio archivo de firma) o hay
  modificaciones locales distintas de la firma.

Uso: desde la raíz del repositorio.
"""
import hashlib
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

D = "docs/editorial/audits/licencia-medica-20261209"
SIGN = f"{D}/13-human-signoff.json"
CLOSURE_REPORT = f"{D}/16-codex-closure-verification.md"
REQUIRED_DECISION = "APROBADO"
REQUIRED_REPORTS = [
    f"{D}/11-codex-focused-audit.md",
    f"{D}/12-canonical-claims-matrix.md",
    f"{D}/14-closure-matrix.md",
    f"{D}/15-codex-reaudit.md",
    CLOSURE_REPORT,
]
REQUIRED_CONTENT = [
    "src/data/blog/licencia-medica-desde-que-dia-pagan.md",
    "src/config/decisionWizards.ts",
    "src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro",
    "src/data/correcciones.json",
    "src/domain/editorial/licenciaMedicaClaims.ts",
    "tests/static-analysis/licencia-medica-claims-guard.test.ts",
    f"{D}/12-canonical-claims-matrix.md",
]
SHA_RE = re.compile(r"^[0-9a-f]{40}$")
BLOB_RE = re.compile(r"^[0-9a-f]{40}$")
HASH_RE = re.compile(r"^[0-9a-f]{64}$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def git(*args: str) -> tuple[int, str]:
    result = subprocess.run(["git", *args], capture_output=True, text=True)
    return result.returncode, result.stdout.strip()


def fail(msg: str) -> None:
    print(f"FIRMA NO VÁLIDA: {msg}")
    sys.exit(1)


def require_object(value: object, name: str) -> dict:
    if not isinstance(value, dict):
        fail(f"{name} debe ser un objeto")
    return value


def require_text(value: object, name: str, minimum: int = 1) -> str:
    if not isinstance(value, str) or len(value.strip()) < minimum:
        fail(f"falta el campo obligatorio {name}")
    return value.strip()


def valid_date(value: object) -> bool:
    if not isinstance(value, str) or not DATE_RE.fullmatch(value):
        return False
    try:
        parsed = date.fromisoformat(value)
    except ValueError:
        return False
    return parsed <= date.today()


def is_full_sha(value: object) -> bool:
    return isinstance(value, str) and bool(SHA_RE.fullmatch(value))


def is_hash(value: object) -> bool:
    return isinstance(value, str) and bool(HASH_RE.fullmatch(value))


def is_blob(value: object) -> bool:
    return isinstance(value, str) and bool(BLOB_RE.fullmatch(value))


p = Path(SIGN)
if not p.exists():
    fail(f"no existe {SIGN} (el paquete aún no está firmado)")
try:
    s = json.loads(p.read_text(encoding="utf-8"))
except json.JSONDecodeError as exc:
    fail(f"{SIGN} no es JSON válido: {exc}")
if not isinstance(s, dict):
    fail(f"{SIGN} debe ser un objeto")

for key in ("reviewedCommit", "reviewedBy", "reviewedAt", "decision"):
    if key not in s:
        fail(f"falta el campo obligatorio {key}")

sha = require_text(s.get("reviewedCommit"), "reviewedCommit")
if not is_full_sha(sha):
    fail("reviewedCommit debe ser una SHA completa de 40 caracteres hexadecimales en minúscula")
if not valid_date(s.get("reviewedAt")):
    fail("reviewedAt debe ser una fecha ISO YYYY-MM-DD válida y no futura")
if s.get("decision") != REQUIRED_DECISION:
    fail(f'decision debe ser exactamente "{REQUIRED_DECISION}"')
require_text(s.get("reviewedBy"), "reviewedBy", minimum=3)

if git("cat-file", "-e", f"{sha}^{{commit}}")[0] != 0:
    fail("el commit revisado no existe")
if git("merge-base", "--is-ancestor", sha, "HEAD")[0] != 0:
    fail("el commit revisado no es ancestro del HEAD")

reports = s.get("reportsReviewed")
if not isinstance(reports, list) or not reports:
    fail("reportsReviewed debe ser un arreglo no vacío")
seen_reports: set[str] = set()
for index, report in enumerate(reports):
    if not isinstance(report, dict):
        fail(f"reportsReviewed[{index}] debe ser un objeto")
    file = require_text(report.get("file"), f"reportsReviewed[{index}].file")
    if file in seen_reports:
        fail(f"informe duplicado en reportsReviewed: {file}")
    seen_reports.add(file)
    if not is_hash(report.get("sha256")):
        fail(f"reportsReviewed[{index}].sha256 debe ser un SHA-256 completo")
    out = subprocess.run(["git", "show", f"{sha}:{file}"], capture_output=True)
    if out.returncode != 0:
        fail(f"{file} no existe en el commit revisado")
    if report["sha256"] != hashlib.sha256(out.stdout).hexdigest():
        fail(f"sha256 declarado de {file} no coincide con el del commit revisado")
for required in REQUIRED_REPORTS:
    if required not in seen_reports:
        fail(f"falta el informe obligatorio {required} en reportsReviewed")

blobs = s.get("contentBlobs")
if not isinstance(blobs, dict) or not blobs:
    fail("contentBlobs debe ser un objeto no vacío")
for file in REQUIRED_CONTENT:
    if file not in blobs:
        fail(f"falta el blob obligatorio {file} en contentBlobs")
    if not is_blob(blobs[file]):
        fail(f"contentBlobs[{file}] debe ser un SHA de blob completo")
    rc, actual = git("rev-parse", f"{sha}:{file}")
    if rc != 0:
        fail(f"{file} no existe en el commit revisado")
    if blobs[file] != actual:
        fail(f"blob declarado de {file} no coincide con el del commit revisado")

reaudit = require_object(s.get("reaudit"), "reaudit")
require_text(reaudit.get("auditor"), "reaudit.auditor")
report_file = require_text(reaudit.get("reportFile"), "reaudit.reportFile")
if report_file != CLOSURE_REPORT:
    fail(f"reaudit.reportFile debe ser {CLOSURE_REPORT}")
if reaudit.get("verdict") != "PASS":
    fail('reaudit.verdict debe ser exactamente "PASS"')
audited = require_text(reaudit.get("auditedCommit"), "reaudit.auditedCommit")
if not is_full_sha(audited):
    fail("reaudit.auditedCommit debe ser una SHA completa de 40 caracteres hexadecimales")
if git("cat-file", "-e", f"{audited}^{{commit}}")[0] != 0:
    fail("la SHA auditada por la re-auditoría no existe")
if git("merge-base", "--is-ancestor", audited, sha)[0] != 0:
    fail("la SHA auditada por la re-auditoría no es ancestro de la SHA revisada")
if audited == sha:
    fail("reaudit.auditedCommit debe ser anterior a reviewedCommit: el informe de cierre se agrega después de la auditoría")
rc, diff = git("diff", "--name-only", audited, sha)
if rc != 0:
    fail("no se pudo comparar la SHA auditada con la revisada")
if sorted(diff.splitlines()) != [report_file]:
    fail(
        "entre la SHA auditada y la revisada solo puede cambiar "
        f"{report_file}; cambiaron: {', '.join(diff.splitlines()) or '(nada)'}"
    )

rc, report_text = git("show", f"{sha}:{report_file}")
if rc != 0:
    fail(f"no se pudo leer {report_file} en la SHA revisada")
if audited not in report_text:
    fail(f"{report_file} no menciona la SHA auditada {audited}")
verdict_re = re.compile(
    r"^\s*#?\s*Veredicto(?:\s+de\s+cierre)?\s*[·:\-]\s*`?(PASS|CONDITIONAL|FAIL)\b",
    re.IGNORECASE,
)
verdicts = []
for line in report_text.splitlines():
    cleaned = line.replace("*", "").replace("_", "").strip()
    match = verdict_re.match(cleaned)
    if match:
        verdicts.append(match.group(1).upper())
if len(verdicts) != 1 or verdicts[0] != "PASS":
    fail(
        f"{report_file} debe declarar un único veredicto PASS; "
        f"veredictos encontrados: {verdicts or '(ninguno)'}"
    )

rc, changed = git("diff", "--name-only", sha, "HEAD")
if rc != 0:
    fail("no se pudo comparar la SHA revisada con HEAD")
extra = [f for f in changed.splitlines() if f != SIGN]
if extra:
    fail("cambiaron archivos después de la SHA revisada: " + ", ".join(extra[:10]))

rc, status = git("status", "--porcelain")
if rc != 0:
    fail("no se pudo leer git status")
for line in status.splitlines():
    if not line.strip():
        continue
    path = line[3:].strip()
    if " -> " in path:
        path = path.split(" -> ", 1)[1].strip()
    path = path.strip('"')
    if path != SIGN:
        fail(f"hay una modificación local distinta de la firma: {path}")

print(
    "FIRMA VÁLIDA: "
    f"revisada={sha}; auditada={audited}; informe={report_file}; "
    "sin cambios posteriores salvo el archivo de firma."
)
