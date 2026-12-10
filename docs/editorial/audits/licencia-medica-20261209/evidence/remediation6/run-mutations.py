#!/usr/bin/env python3
"""Reproduce, sobre los ARCHIVOS REALES del repositorio, las seis mutaciones de la auditoría de Codex
(informe 11, LM-07) adaptadas al texto remediado, y comprueba que la guarda
tests/static-analysis/licencia-medica-claims-guard.test.ts las detecta (suite en rojo).
Cada archivo se restaura siempre (try/finally). Uso: python3 run-mutations.py  (desde la raíz del repo)."""
import subprocess, sys
from pathlib import Path

ART = "src/data/blog/licencia-medica-desde-que-dia-pagan.md"
WIZ = "src/config/decisionWizards.ts"
REG = "src/data/correcciones.json"
TEST = "tests/static-analysis/licencia-medica-claims-guard.test.ts"
CASES = [
    ("1 Isapre salta la reposición (asistente)", WIZ,
     "Isapre: reclama ante la COMPIN de tu domicilio (15 días hábiles desde la resolución de la Isapre) y, si la COMPIN mantiene el rechazo o la reducción, presenta reposición ante la misma COMPIN (5 días hábiles).",
     "Isapre: reclama ante la COMPIN de tu domicilio (15 días hábiles desde la resolución de la Isapre) y, si la COMPIN lo rechaza, reclama directamente ante la SUSESO."),
    ("2 dies a quo contradictorio en el paso 4", ART,
     "El plazo general es de 6 meses desde el término de la licencia; revisa",
     "El plazo general es de 6 meses desde que se notificó la reposición; revisa"),
    ("3 invierte el efecto de la gestión útil (cobro)", ART, "**interrumpe** la prescripción", "**nunca interrumpe** la prescripción"),
    ("4 altera el plazo de devolución", ART, "dentro del segundo día hábil siguiente", "dentro del décimo día hábil siguiente"),
    ("5 invierte la condición de la AFC", ART, "siempre que se pague al menos un día de subsidio", "incluso cuando no se pague ningún día de subsidio"),
    ("6 el registro contradice la vía", REG,
     "y, si la COMPIN mantiene el rechazo, reposición ante la misma COMPIN (5 días hábiles)",
     "y, si la COMPIN mantiene el rechazo, salto de la reposición ante la COMPIN"),
]
cmd = ["pnpm", "exec", "vitest", "run", TEST]

def run():
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr

code, out = run()
print(f"0 baseline (sin mutar) -> {'verde' if code == 0 else 'ROJA'}")
assert code == 0, out[-2000:]
ok = True
for label, rel, old, new in CASES:
    p = Path(rel)
    original = p.read_text(encoding="utf-8")
    assert original.count(old) == 1, f"{label}: la cadena a mutar no es única ({original.count(old)})"
    try:
        p.write_text(original.replace(old, new, 1), encoding="utf-8")
        code, out = run()
    finally:
        p.write_text(original, encoding="utf-8")
    detected = code != 0
    ok &= detected
    print(f"{label} -> {'DETECTADA (suite roja)' if detected else 'NO DETECTADA (suite verde)'}")
code, out = run()
print(f"restauración -> {'verde' if code == 0 else 'ROJA'}")
sys.exit(0 if ok and code == 0 else 1)
