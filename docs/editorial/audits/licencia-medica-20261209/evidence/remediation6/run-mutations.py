#!/usr/bin/env python3
"""Reproduce sobre los ARCHIVOS REALES del repositorio las seis mutaciones de la
auditoría de Codex (informe 11, LM-07) y las cinco adicionales de la re-auditoría
(informe 15, P7). Comprueba que la guarda
tests/static-analysis/licencia-medica-claims-guard.test.ts las detecta (suite en rojo).
Cada archivo se restaura siempre (try/finally).

Las 21 mutaciones de la suite —incluidas las de la ronda anterior y las de cobertura—
se ejecutan en `pnpm exec vitest run tests/static-analysis/licencia-medica-claims-guard.test.ts`.
Este script añade la reproducción sobre archivos reales de las 11 mutaciones que
cambiaron el contenido o la fuente canónica.

Uso: python3 run-mutations.py  (desde la raíz del repo).
"""
import subprocess
import sys
from pathlib import Path

ART = "src/data/blog/licencia-medica-desde-que-dia-pagan.md"
WIZ = "src/config/decisionWizards.ts"
REG = "src/data/correcciones.json"
CANON = "src/domain/editorial/licenciaMedicaClaims.ts"
MATRIX = "docs/editorial/audits/licencia-medica-20261209/12-canonical-claims-matrix.md"
TEST = "tests/static-analysis/licencia-medica-claims-guard.test.ts"

CASES = [
    # Seis originales del informe 11
    (
        "1 Isapre salta la reposición (asistente)",
        WIZ,
        "`Fonasa: la ${LM.fonasa.reposicion}. Isapre: el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`",
        "`Fonasa: la ${LM.fonasa.reposicion}. Isapre: el ${LM.isapre.reclamo}; reclama directamente ante la SUSESO.`",
    ),
    (
        "2 el plazo SUSESO cuenta desde la notificación (paso 4)",
        ART,
        "6 meses corridos desde el término de la licencia",
        "6 meses desde que se notificó la reposición",
    ),
    (
        "3 se invierte el efecto de la gestión útil (cobro)",
        ART,
        "**interrumpe** la prescripción",
        "**nunca interrumpe** la prescripción",
    ),
    (
        "4 se altera el plazo de devolución",
        ART,
        "2.º día hábil siguiente",
        "décimo día hábil siguiente",
    ),
    (
        "5 se invierte la condición del descuento de cesantía",
        ART,
        "si se paga al menos un día de subsidio",
        "incluso cuando no se pague ningún día de subsidio",
    ),
    (
        "6 el registro contradice la vía (permite saltar la reposición)",
        REG,
        "si la COMPIN mantiene el rechazo o la reducción, reposición ante la misma COMPIN",
        "si la COMPIN mantiene el rechazo o la reducción, salto de la reposición ante la COMPIN",
    ),
    # Cinco adicionales del informe 15 (P7)
    (
        "14 Isapre cuenta desde la emisión (artículo)",
        ART,
        "**15 días hábiles desde la recepción del pronunciamiento de la Isapre**",
        "**15 días hábiles desde la emisión del pronunciamiento de la Isapre**",
    ),
    (
        "15 la AFC se liquida por separado en continuadas (artículo)",
        ART,
        "el período se considera en conjunto",
        "el período se liquida por separado",
    ),
    (
        "16 el asistente divide por 90 después de promediar",
        CANON,
        "divisor: 30",
        "divisor: 90",
    ),
    (
        "17 la FAQ niega la continuidad",
        ART,
        "sin solución de continuidad, sus días se suman",
        "sin solución de continuidad, sus días no se suman",
    ),
    (
        "18 articleLead.answer exige idéntico diagnóstico",
        ART,
        "sin solución de continuidad y por el mismo cuadro clínico",
        "sin solución de continuidad y por idéntico diagnóstico",
    ),
    # Cobertura adicional del registro y de la continuación
    (
        "19 el registro cuenta Isapre desde la resolución",
        REG,
        "recepción del pronunciamiento de la Isapre",
        "resolución de la Isapre",
    ),
    (
        "20 la continuación Isapre salta la reposición",
        WIZ,
        "`Si hay una discrepancia de cálculo: ${LM.suseso.calculo} Si la Isapre rechaza o reduce la licencia, el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`",
        "`Si hay una discrepancia de cálculo: ${LM.suseso.calculo} Si la Isapre rechaza o reduce la licencia, el ${LM.isapre.reclamo}; reclama directamente ante la SUSESO.`",
    ),
    (
        "21 la resolución de la reposición pasa a días corridos",
        ART,
        "30 días hábiles desde la presentación de la reposición",
        "30 días corridos desde la presentación de la reposición",
    ),
    # Cobertura de la verificación de cierre
    (
        "22 el tope AFC vuelve a 90 UF sin reajuste",
        ART,
        "90 UF reajustables anualmente y, desde febrero de 2026, el tope es 135,2 UF",
        "90 UF",
    ),
    (
        "23 el registro omite la autorización posterior del cobro",
        REG,
        "desde su término o desde su autorización si esta fue posterior",
        "desde su término",
    ),
    (
        "24 se elimina la exclusión del subsidio de cesantía",
        ART,
        " El subsidio de cesantía se exceptúa de la base de cálculo (art. 8).",
        "",
    ),
    (
        "25 la matriz vuelve a limitar la Isapre a dependientes",
        MATRIX,
        "Trabajadores dependientes e independientes afiliados a Isapre.",
        "Trabajadores dependientes afiliados a Isapre.",
    ),
    # Segunda verificación de cierre (C8)
    (
        "26 la continuación vuelve a exigir agotar la COMPIN para un cálculo",
        WIZ,
        "`Si hay una discrepancia de cálculo: ${LM.suseso.calculo} Si la Isapre rechaza o reduce la licencia, el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`",
        "`Si hay discrepancia en el cálculo y te paga la COMPIN o una Caja de Compensación, reclama ante la SUSESO solo cuando se hayan agotado las instancias de reclamo ante la COMPIN y resuelto todas las reposiciones presentadas.`",
    ),
    (
        "27 la FAQ del empleador niega la continuidad",
        ART,
        "En una licencia de 10 días o menos que no sea continuación de otra por el mismo cuadro clínico",
        "En una licencia de 10 días o menos",
    ),
    (
        "28 el lead omite la delimitación a dependientes",
        ART,
        "Para trabajadores dependientes, el monto se calcula",
        "El monto se calcula",
    ),
    (
        "29 la FAQ omite la delimitación a dependientes",
        ART,
        "Para trabajadores dependientes, sí. La base es",
        "Sí. La base es",
    ),
    (
        "30 la reposición se cuenta desde la dictación de la resolución",
        ART,
        "**5 días hábiles desde la notificación de la resolución de la COMPIN**",
        "**5 días hábiles desde la dictación de la resolución de la COMPIN**",
    ),
    (
        "31 el lead elimina la exclusión de accidentes del trabajo",
        ART,
        "maternidad, accidentes del trabajo y sector público",
        "maternidad y sector público",
    ),
    (
        "32 la FAQ incluye el subsidio de cesantía en la base",
        ART,
        "La base es el promedio de la remuneración mensual neta, del subsidio por incapacidad laboral o de ambos",
        "La base es el promedio de la remuneración mensual neta, del subsidio o de ambos",
    ),
    (
        "33 la fuente de la matriz se desplaza a otra columna",
        MATRIX,
        "| D.S. 3/1984 arts. 39 y 40; Compendio L.II T.IV §§2-3; Ley 19.880 arts. 25 y 59; ChileAtiende 682. |",
        "| — |",
    ),
    (
        "34 el asistente divide por 60 después de promediar",
        CANON,
        "divisor: 30",
        "divisor: 60",
    ),
]

CMD = ["pnpm", "exec", "vitest", "run", TEST]


def run() -> tuple[int, str]:
    result = subprocess.run(CMD, capture_output=True, text=True)
    return result.returncode, result.stdout + result.stderr


def main() -> int:
    code, out = run()
    print(f"0 baseline (sin mutar) -> {'verde' if code == 0 else 'ROJA'}")
    if code != 0:
        print(out[-2000:])
        return 1
    ok = True
    for label, rel, old, new in CASES:
        path = Path(rel)
        original = path.read_text(encoding="utf-8")
        count = original.count(old)
        if count != 1:
            print(f"{label} -> ERROR: la cadena a mutar no es única ({count})")
            ok = False
            continue
        try:
            path.write_text(original.replace(old, new, 1), encoding="utf-8")
            code, out = run()
        finally:
            path.write_text(original, encoding="utf-8")
        detected = code != 0
        ok &= detected
        print(f"{label} -> {'DETECTADA (suite roja)' if detected else 'NO DETECTADA (suite verde)'}")
    code, _ = run()
    print(f"restauración -> {'verde' if code == 0 else 'ROJA'}")
    return 0 if ok and code == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
