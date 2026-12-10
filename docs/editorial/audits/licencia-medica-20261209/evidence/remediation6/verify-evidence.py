#!/usr/bin/env python3
"""Verifica la integridad de los manifiestos de evidencia (AP-02).

No modifica nada. Comprueba:
1. Los manifiestos históricos `02-sources-sha256.present.txt` de delta, third y fourth
   contra los archivos presentes.
2. El manifiesto `remediation6/SHA256SUMS.txt` contra `remediation6/sources/`, y que no
   falte ningún archivo del directorio en el manifiesto.
3. Los manifiestos suplementarios `02-sources-sha256.recoverable.txt`, que identifican
   contenido idéntico recuperable desde el commit 47aa5012. Los manifiestos históricos
   `02-sources-sha256.txt` no se tocan.

Uso: python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-evidence.py
"""
from __future__ import annotations

import hashlib
import subprocess
import sys
from pathlib import Path

EVIDENCE = Path(__file__).resolve().parents[1]
REPO = Path(__file__).resolve().parents[5]
AUDIT = "docs/editorial/audits/licencia-medica-20261209"
RECOVERABLE_COMMIT = "47aa5012"

failures = 0


def fail(message: str) -> None:
    global failures
    failures += 1
    print(f"FAIL {message}")


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def parse_manifest(path: Path) -> list[tuple[str, str]]:
    entries: list[tuple[str, str]] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        digest, name = line.split(None, 1)
        entries.append((digest, name.strip()))
    return entries


def check_present(label: str) -> None:
    base = EVIDENCE / label
    manifest = base / "02-sources-sha256.present.txt"
    entries = parse_manifest(manifest)
    ok = 0
    for expected, name in entries:
        path = base / "sources" / name
        if not path.exists():
            fail(f"{label}: falta {name}")
            continue
        actual = sha256(path.read_bytes())
        if actual != expected:
            fail(f"{label}: hash distinto en {name}")
            continue
        ok += 1
    print(f"OK {label}: {ok}/{len(entries)} archivos presentes verificados")
    if ok != len(entries):
        fail(f"{label}: {len(entries) - ok} archivo(s) con problemas")


def check_sums(label: str) -> None:
    base = EVIDENCE / label
    manifest = base / "SHA256SUMS.txt"
    entries = parse_manifest(manifest)
    ok = 0
    listed = set()
    for expected, name in entries:
        path = base / name
        if not path.exists():
            path = base / "sources" / name
        listed.add(Path(name).name)
        if not path.exists():
            fail(f"{label}: falta {name}")
            continue
        actual = sha256(path.read_bytes())
        if actual != expected:
            fail(f"{label}: hash distinto en {name}")
            continue
        ok += 1
    print(f"OK {label}: {ok}/{len(entries)} archivos verificados")
    for path in sorted((base / "sources").glob("*")):
        if path.is_file() and path.name not in listed:
            fail(f"{label}: {path.name} no figura en SHA256SUMS.txt")
    if ok != len(entries):
        fail(f"{label}: el manifiesto no valida todos sus archivos")


def git_show(path: str) -> bytes:
    return subprocess.check_output(
        ["git", "-C", str(REPO), "show", f"{RECOVERABLE_COMMIT}:{AUDIT}/evidence/{path}"]
    )


def check_recoverable(label: str) -> None:
    manifest = EVIDENCE / label / "02-sources-sha256.recoverable.txt"
    if not manifest.exists():
        fail(f"{label}: falta {manifest.name}")
        return
    entries = parse_manifest(manifest)
    ok = 0
    for expected, raw in entries:
        path = raw.split("#", 1)[0].strip()
        try:
            actual = sha256(git_show(path))
        except subprocess.CalledProcessError:
            fail(f"{label}: no se pudo recuperar {path} desde {RECOVERABLE_COMMIT}")
            continue
        if actual != expected:
            fail(f"{label}: hash distinto en {path}")
            continue
        ok += 1
    print(f"OK {label}: {ok}/{len(entries)} blobs recuperables desde {RECOVERABLE_COMMIT}")
    if ok != len(entries):
        fail(f"{label}: {len(entries) - ok} archivo(s) recuperables con problemas")


def main() -> int:
    for label in ("delta", "third", "fourth"):
        check_present(label)
    check_sums("remediation6")
    check_sums("remediation7")
    for label in ("delta", "third", "fourth"):
        check_recoverable(label)
    if failures:
        print(f"RESULTADO: {failures} fallo(s)")
        return 1
    print("RESULTADO: manifiestos íntegros")
    return 0


if __name__ == "__main__":
    sys.exit(main())
