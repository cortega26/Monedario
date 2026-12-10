"""Pruebas de rechazo del verificador de firma humana (AP-01).

Cada caso construye un repositorio git temporal con los artefactos mínimos,
una firma válida y una mutación. El verificador debe aceptar solo el caso
válido y rechazar cada mutación con un mensaje atribuible.
"""

from __future__ import annotations

import copy
import hashlib
import json
import subprocess
import sys
from datetime import date
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[1]
VERIFIER = (
    REPO_ROOT
    / "docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-signoff.py"
)
D = "docs/editorial/audits/licencia-medica-20261209"
SIGN = f"{D}/13-human-signoff.json"
CLOSURE = f"{D}/16-codex-closure-verification.md"

REPORTS = [
    f"{D}/11-codex-focused-audit.md",
    f"{D}/12-canonical-claims-matrix.md",
    f"{D}/14-closure-matrix.md",
    f"{D}/15-codex-reaudit.md",
]
CONTENT = [
    "src/data/blog/licencia-medica-desde-que-dia-pagan.md",
    "src/config/decisionWizards.ts",
    "src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro",
    "src/data/correcciones.json",
    "src/domain/editorial/licenciaMedicaClaims.ts",
    "tests/static-analysis/licencia-medica-claims-guard.test.ts",
    f"{D}/12-canonical-claims-matrix.md",
]


def git(repo: Path, *args: str) -> str:
    return subprocess.check_output(
        ["git", *args], cwd=repo, text=True, stderr=subprocess.STDOUT
    ).strip()


def commit(repo: Path, message: str) -> str:
    git(repo, "add", "-A")
    git(
        repo,
        "-c",
        "user.name=Fixture",
        "-c",
        "user.email=fixture@example.invalid",
        "commit",
        "-m",
        message,
    )
    return git(repo, "rev-parse", "HEAD")


def write(repo: Path, relative: str, content: str) -> None:
    path = repo / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def show(repo: Path, sha: str, relative: str) -> bytes:
    return subprocess.check_output(["git", "show", f"{sha}:{relative}"], cwd=repo)


def blob(repo: Path, sha: str, relative: str) -> str:
    return git(repo, "rev-parse", f"{sha}:{relative}")


def make_signoff(repo: Path, audited: str, reviewed: str) -> dict:
    reports_reviewed = [
        {
            "file": relative,
            "sha256": hashlib.sha256(show(repo, reviewed, relative)).hexdigest(),
        }
        for relative in [*REPORTS, CLOSURE]
    ]
    content_blobs = {
        relative: blob(repo, reviewed, relative) for relative in CONTENT
    }
    return {
        "reviewedCommit": reviewed,
        "reviewedBy": "Revisora Humana",
        "reviewedAt": date.today().isoformat(),
        "decision": "APROBADO",
        "reportsReviewed": reports_reviewed,
        "contentBlobs": content_blobs,
        "reaudit": {
            "auditor": "Codex (GPT-6, OpenAI)",
            "reportFile": CLOSURE,
            "verdict": "PASS",
            "auditedCommit": audited,
        },
        "notes": None,
    }


def new_review_commit(repo: Path, audited: str, closure_text: str) -> str:
    git(repo, "checkout", "-B", "variant", audited)
    write(repo, CLOSURE, closure_text)
    return commit(repo, "informe de cierre variante")


@pytest.fixture()
def fixture_repo(tmp_path: Path) -> tuple[Path, str, str, dict]:
    repo = tmp_path / "repo"
    repo.mkdir()
    git(repo, "init", "-b", "main")
    git(repo, "config", "user.name", "Fixture")
    git(repo, "config", "user.email", "fixture@example.invalid")

    for relative in REPORTS:
        write(repo, relative, f"Informe {relative}\n")
    for relative in CONTENT:
        write(repo, relative, f"Contenido revisado de {relative}\n")
    audited = commit(repo, "contenido auditado")

    write(
        repo,
        CLOSURE,
        f"# Veredicto de cierre · `PASS`\n\nSHA auditado: {audited}\n\nCierre de la re-auditoría.\n",
    )
    reviewed = commit(repo, "informe de cierre")

    return repo, audited, reviewed, make_signoff(repo, audited, reviewed)


def run_verifier(repo: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(VERIFIER)],
        cwd=repo,
        text=True,
        capture_output=True,
    )


def write_signoff(repo: Path, signoff: dict) -> None:
    write(repo, SIGN, json.dumps(signoff, ensure_ascii=False, indent=2) + "\n")


def assert_rejected(repo: Path, signoff: dict, needle: str) -> None:
    write_signoff(repo, signoff)
    result = run_verifier(repo)
    assert result.returncode == 1, result.stdout + result.stderr
    assert "FIRMA NO VÁLIDA" in result.stdout
    assert needle in result.stdout


def test_valid_signoff_is_accepted(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    write_signoff(repo, signoff)
    result = run_verifier(repo)
    assert result.returncode == 0, result.stdout + result.stderr
    assert "FIRMA VÁLIDA" in result.stdout


def test_rejects_invalid_date(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reviewedAt"] = "2026-13-40"
    assert_rejected(repo, broken, "reviewedAt")


def test_rejects_future_date(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reviewedAt"] = date(date.today().year + 1, 1, 1).isoformat()
    assert_rejected(repo, broken, "no futura")


def test_rejects_non_approval_decision(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["decision"] = "RECHAZADA"
    assert_rejected(repo, broken, "APROBADO")


@pytest.mark.parametrize("field", ["reviewedBy", "reviewedAt", "decision"])
def test_rejects_missing_required_field(fixture_repo, field: str) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken.pop(field)
    assert_rejected(repo, broken, field)


def test_rejects_missing_reports(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken.pop("reportsReviewed")
    assert_rejected(repo, broken, "reportsReviewed")


def test_rejects_missing_report_hash(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reportsReviewed"][0]["sha256"] = None
    assert_rejected(repo, broken, "sha256")


def test_rejects_missing_content_blob(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["contentBlobs"].pop(CONTENT[0])
    assert_rejected(repo, broken, "contentBlobs")


def test_rejects_audit_without_pass(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reaudit"]["verdict"] = "CONDITIONAL"
    assert_rejected(repo, broken, "PASS")


def test_rejects_wrong_audited_sha(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reaudit"]["auditedCommit"] = "0" * 40
    assert_rejected(repo, broken, "no existe")


def test_rejects_nonexistent_reviewed_sha(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    broken = copy.deepcopy(signoff)
    broken["reviewedCommit"] = "0" * 40
    assert_rejected(repo, broken, "no existe")


def test_rejects_local_modification(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    write_signoff(repo, signoff)
    write(repo, CONTENT[0], "modificación local no revisada\n")
    result = run_verifier(repo)
    assert result.returncode == 1
    assert "modificación local" in result.stdout


def test_rejects_later_commit(fixture_repo) -> None:
    repo, _audited, _reviewed, signoff = fixture_repo
    write_signoff(repo, signoff)
    write(repo, CONTENT[0], "cambio posterior a la revisión\n")
    commit(repo, "cambio posterior")
    result = run_verifier(repo)
    assert result.returncode == 1
    assert "cambiaron archivos después" in result.stdout


def test_rejects_conditional_report_despite_json_pass(fixture_repo) -> None:
    repo, audited, _reviewed, _signoff = fixture_repo
    reviewed = new_review_commit(
        repo,
        audited,
        f"# Veredicto de cierre · `CONDITIONAL`\n\nSHA auditado: {audited}\n",
    )
    assert_rejected(repo, make_signoff(repo, audited, reviewed), "veredicto PASS")


def test_rejects_report_without_audited_sha(fixture_repo) -> None:
    repo, audited, _reviewed, _signoff = fixture_repo
    reviewed = new_review_commit(
        repo,
        audited,
        "# Veredicto de cierre · `PASS`\n\nCierre sin la SHA auditada.\n",
    )
    assert_rejected(
        repo,
        make_signoff(repo, audited, reviewed),
        "no menciona la SHA auditada",
    )


def test_rejects_multiple_verdict_lines(fixture_repo) -> None:
    repo, audited, _reviewed, _signoff = fixture_repo
    reviewed = new_review_commit(
        repo,
        audited,
        (
            "# Veredicto de cierre · `CONDITIONAL`\n\n"
            f"SHA auditado: {audited}\n\n"
            "Veredicto requerido: PASS\n"
        ),
    )
    assert_rejected(repo, make_signoff(repo, audited, reviewed), "veredicto PASS")


def test_rejects_negated_pass_verdict(fixture_repo) -> None:
    repo, audited, _reviewed, _signoff = fixture_repo
    reviewed = new_review_commit(
        repo,
        audited,
        f"# Veredicto de cierre · no PASS\n\nSHA auditado: {audited}\n",
    )
    assert_rejected(repo, make_signoff(repo, audited, reviewed), "veredicto PASS")
