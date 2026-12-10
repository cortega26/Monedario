"""Réplica en Python de las aserciones de texto de
tests/static-analysis/licencia-medica-claims-guard.test.ts (vitest no disponible:
la copia aislada no tiene node_modules), más chequeos del auditor (marcados AUD).
Uso: python3 -I 05-guard-replica.py <repo>"""
import json, re, sys
repo = sys.argv[1]
rd = lambda p: re.sub(r"\s+", " ", open(f"{repo}/{p}", encoding="utf-8").read())
art = rd("src/data/blog/licencia-medica-desde-que-dia-pagan.md")
wiz = rd("src/config/decisionWizards.ts")
hub = rd("src/pages/guias/empleo-ingresos/index.astro")
page = rd("src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro")
checks = [
 ("guarda", "netos y diario en artículo", all(t in art for t in ["$660.320", "$701.590", "$742.860", "$23.386"])),
 ("guarda", "sin $28.333 / $23.216", "$28.333" not in art and "$23.216" not in art),
 ("guarda", "sin '(AFP, salud y seguro de cesantía)'", not re.search(r"\(AFP, salud y seguro de cesantía\)", art)),
 ("guarda", "remuneración **neta** + 3 meses calendario", "remuneración **neta**" in art and "tres meses calendario anteriores" in art),
 ("guarda", "sin 'promedio de remuneraciones imponibles'", not re.search(r"promedio de remuneraciones imponibles", art, re.I)),
 ("guarda", "wizard: remuneración neta, sin promedio imponible", "remuneración neta" in wiz and not re.search(r"promedio imponible|remuneraciones imponibles de los últimos", wiz, re.I)),
 ("guarda", "continuadas: inmediatamente a continuación, sin 15 días", "inmediatamente a continuación" in art and "interrupción mayor a 15 días" not in art),
 ("guarda", "plazos 7/3/5/15, sin 6", all(t in art for t in ["**7 días hábiles**", "**3 días hábiles**", "**5 días hábiles**", "**15 días hábiles**"]) and "**6 días hábiles**" not in art),
 ("guarda", "wizard 5 días hábiles, sin '15 días hábiles para apelar'", "5 días hábiles" in wiz and "15 días hábiles para apelar" not in wiz),
 ("guarda", "C16/C17/C21", "no la solicitada" not in art and "30 días corridos" not in wiz),
 ("guarda", "tope/empleador/erratas", not re.search(r"tope mensual establecido por SUSESO|Existe un tope", art) and "apelaes" not in art and "mientras no se revierta la resolución" in art),
 ("guarda", "enlaces wizard", "fichas/12528-licencia-medica" not in wiz and "601/w3-channel.html" not in wiz and "fichas/53052" in wiz and "fichas/682" in wiz),
 ("guarda", "T1: sin 'desde el término de la última'; 'por separado para cada una'", "desde el término de la última" not in art and "por separado para cada una" in art),
 ("guarda", "T3: sin '(5 días hábiles) o reclamo ante la SUSESO'", not re.search(r"\(5 días hábiles\) o reclamo ante la SUSESO", art)),
 ("guarda", "T2: 'casa particular'", "casa particular" in art),
 ("guarda", "T4: sin 'Son trámites distintos...'", "Son trámites distintos que se pueden activar al mismo tiempo" not in art),
 ("guarda", "T5: sin 'Confundir \"observación\"'", 'Confundir "observación"' not in art),
 ("AUD", "T6: hub sin 'regla exacta' (la guarda NO lo verifica)", "regla exacta" not in hub),
 ("AUD", "página del wizard sin 'exactamente' ni 'no la solicitada'", "exactamente" not in page and "no la solicitada" not in page),
 ("AUD", "F1: el artículo generaliza 'o desde su autorización' (presente => defecto F1 abierto)", "o desde su autorización si esta llegó después" in art),
 ("AUD", "F2: 'ambas cuentan como una sola' sin acotar a la carencia (presente => F2 abierto)", "ambas cuentan como una sola." in art),
 ("AUD", "O2: wizard omite CCAF en 'El pago lo gestiona' (presente => O2 sigue)", "El pago lo gestiona tu COMPIN (si es Fonasa) o tu Isapre." in wiz),
]
reg = json.load(open(f"{repo}/src/data/correcciones.json", encoding="utf-8"))
checks.append(("guarda", "corrección registrada", any(c.get("id") == "licencia-medica-base-neta-y-plazos" for c in reg["corrections"])))
for kind, name, ok in checks:
    print(f"{'OK  ' if ok else 'FAIL'} [{kind}] {name}")
