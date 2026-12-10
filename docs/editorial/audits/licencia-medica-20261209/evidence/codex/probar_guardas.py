from pathlib import Path
import subprocess
import sys

audit_dir = Path(__file__).parent
fixture = audit_dir / "guard-fixture"
article = "src/data/blog/licencia-medica-desde-que-dia-pagan.md"
wizard = "src/config/decisionWizards.ts"
registry = "src/data/correcciones.json"
cases = [
    ("Isapre salta la reposición", wizard, "Si la COMPIN rechaza tu reposición o reclamo, puedes reclamar",
     "Si la COMPIN rechaza el primer reclamo contra tu Isapre, reclama directamente"),
    ("dies a quo contradictorio en pasos", article, "y dentro de los 6 meses desde el término de la licencia.",
     "y dentro de los 6 meses desde que se notificó la reposición."),
    ("invierte gestiones útiles", article, "gestiones útiles que suspenden la prescripción",
     "gestiones útiles que nunca suspenden la prescripción"),
    ("Q3 altera plazo de devolución", article, "dentro del segundo día hábil siguiente",
     "dentro del décimo día hábil siguiente"),
    ("Q4 invierte condición de AFC", article, "siempre que la licencia genere al menos un día de subsidio",
     "incluso cuando la licencia no genere subsidio"),
    ("registro contradice la vía", registry, "que exige haber agotado la reposición ante la COMPIN",
     "que permite saltarse la reposición ante la COMPIN"),
    ("control positivo, umbral literal", article, "contados desde el término de cada licencia",
     "contados desde la notificación de cada licencia"),
]
command = [
    "/home/carlos/.nvm/versions/node/v22.20.0/bin/node", str(fixture / "node_modules/vitest/vitest.mjs"),
    "run", "--config", str(audit_dir / "vitest.audit.config.mjs"), "--no-cache",
    "tests/static-analysis/licencia-medica-claims-guard.test.ts",
]
for i, (label, relative_path, old, new) in enumerate(cases, 1):
    path = fixture / relative_path
    original = path.read_text()
    assert original.count(old) == 1, label
    try:
        path.write_text(original.replace(old, new, 1))
        result = subprocess.run(command, cwd=fixture, capture_output=True, text=True)
        (audit_dir / f"mutación-{i}.txt").write_text(result.stdout + result.stderr)
        status = "verde" if result.returncode == 0 else f"roja ({result.returncode})"
        print(f"{i} {label} -> {status}")
        assert (result.returncode == 0) == (i != len(cases)), label
    finally:
        path.write_text(original)
