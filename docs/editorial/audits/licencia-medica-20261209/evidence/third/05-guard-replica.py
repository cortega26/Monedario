# Réplica en Python de las aserciones de texto de tests/static-analysis/licencia-medica-claims-guard.test.ts
# (no hay node_modules en la copia aislada). Uso: python3 -I 05-guard-replica.py <raiz_repo>
import re, sys, json
root = sys.argv[1]
art = re.sub(r"\s+", " ", open(f"{root}/src/data/blog/licencia-medica-desde-que-dia-pagan.md", encoding="utf-8").read())
wiz = re.sub(r"\s+", " ", open(f"{root}/src/config/decisionWizards.ts", encoding="utf-8").read())
checks = [
 ("art contiene cifras", all(t in art for t in ["$660.320", "$701.590", "$742.860", "$23.386"])),
 ("art sin $28.333/$23.216", "$28.333" not in art and "$23.216" not in art),
 ("art sin '(AFP, salud y seguro de cesantía)'", not re.search(r"\(AFP, salud y seguro de cesantía\)", art)),
 ("art 'remuneración **neta**'", "remuneración **neta**" in art),
 ("art 'tres meses calendario anteriores'", "tres meses calendario anteriores" in art),
 ("wiz 'remuneración neta'", "remuneración neta" in wiz),
 ("art 'inmediatamente a continuación'", "inmediatamente a continuación" in art),
 ("art 7/3/5/15 días hábiles en negrita", all(t in art for t in ["**7 días hábiles**", "**3 días hábiles**", "**5 días hábiles**", "**15 días hábiles**"])),
 ("art sin 'no la solicitada'; wiz sin '30 días corridos'", "no la solicitada" not in art and "30 días corridos" not in wiz),
 ("art 'mientras no se revierta la resolución'", "mientras no se revierta la resolución" in art),
 ("wiz sin enlaces rotos conocidos", "fichas/12528-licencia-medica" not in wiz and "601/w3-channel.html" not in wiz),
 ("wiz con 53052 y 682", "chileatiende.gob.cl/fichas/53052" in wiz and "chileatiende.gob.cl/fichas/682" in wiz),
 ("corrección registrada", "licencia-medica-base-neta-y-plazos" in [c["id"] for c in json.load(open(f"{root}/src/data/correcciones.json", encoding="utf-8"))["corrections"]]),
 # comprobaciones adicionales de esta auditoría (no están en la guarda)
 ("[T] art mantiene 'desde el término de la última' (contrario a Circular 3917)", "desde el término de la última" in art),
 ("[T] art restringe a 'mismo diagnóstico' (sin 'cuadro clínico')", "cuadro clínico" not in art),
 ("[T] hub dice 'regla exacta'", "regla exacta" in open(f"{root}/src/pages/guias/empleo-ingresos/index.astro", encoding="utf-8").read()),
]
for name, ok in checks:
    print(("OK   " if ok else "FAIL ") + name)
