#!/usr/bin/env python3
"""Verifica que una firma humana (13-human-signoff.json) esté vinculada a la SHA efectivamente revisada.
Falla (exit 1) si: falta el archivo o algún campo obligatorio; el commit no existe o no es ancestro del HEAD;
entre reviewedCommit y HEAD cambió cualquier archivo distinto del propio 13-human-signoff.json;
o los sha256/blobs declarados no coinciden con los de reviewedCommit. Uso: desde la raíz del repo."""
import hashlib, json, subprocess, sys
from pathlib import Path

D = "docs/editorial/audits/licencia-medica-20261209"
SIGN = f"{D}/13-human-signoff.json"

def git(*a):
    r = subprocess.run(["git", *a], capture_output=True, text=True)
    return r.returncode, r.stdout.strip()

def fail(msg):
    print(f"FIRMA NO VÁLIDA: {msg}")
    sys.exit(1)

p = Path(SIGN)
if not p.exists():
    fail(f"no existe {SIGN} (el paquete aún no está firmado)")
s = json.loads(p.read_text(encoding="utf-8"))
for k in ("reviewedCommit", "reviewedBy", "reviewedAt", "decision"):
    if not s.get(k):
        fail(f"falta el campo obligatorio {k}")
sha = s["reviewedCommit"]
if len(sha) != 40 or any(c not in "0123456789abcdef" for c in sha):
    fail("reviewedCommit debe ser una SHA completa de 40 caracteres")
if git("cat-file", "-e", f"{sha}^{{commit}}")[0] != 0:
    fail("el commit revisado no existe")
if git("merge-base", "--is-ancestor", sha, "HEAD")[0] != 0:
    fail("el commit revisado no es ancestro del HEAD")
rc, changed = git("diff", "--name-only", sha, "HEAD")
extra = [f for f in changed.splitlines() if f != SIGN]
if extra:
    fail("cambiaron archivos después de la SHA revisada: " + ", ".join(extra[:10]))
for r in s.get("reportsReviewed", []):
    rc, content = subprocess.run(["git", "show", f"{sha}:{r['file']}"], capture_output=True).returncode, None
    out = subprocess.run(["git", "show", f"{sha}:{r['file']}"], capture_output=True)
    if out.returncode != 0:
        fail(f"{r['file']} no existe en el commit revisado")
    if r.get("sha256") != hashlib.sha256(out.stdout).hexdigest():
        fail(f"sha256 declarado de {r['file']} no coincide con el del commit revisado")
for f, blob in s.get("contentBlobs", {}).items():
    rc, actual = git("rev-parse", f"{sha}:{f}")
    if rc != 0 or blob != actual:
        fail(f"blob declarado de {f} no coincide con el del commit revisado")
print(f"FIRMA VÁLIDA: vinculada a {sha}; sin cambios posteriores salvo el archivo de firma.")
