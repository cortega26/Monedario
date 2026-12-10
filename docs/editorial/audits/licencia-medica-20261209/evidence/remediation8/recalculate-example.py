#!/usr/bin/env python3
"""Recalcula el ejemplo publicado con Decimal y supuestos explícitos.

Comando reproducible:
    python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/recalculate-example.py

Supuestos:
- Remuneraciones de septiembre, octubre y noviembre de 2026.
- Tabla de impuesto único de segunda categoría del SII para 2026.
- AFP Uno: 10% de cotización obligatoria + 0,46% de comisión = 10,46%.
- AFP Provida: 10% de cotización obligatoria + 1,45% de comisión = 11,45%.
- Salud: 7% de la remuneración imponible.
- Sin impuesto único: la renta líquida imponible de cada mes queda bajo el
  tramo exento del SII para septiembre, octubre y noviembre de 2026.
- AFC: 0,6% de cargo del trabajador sobre la remuneración imponible del mes
  anterior al inicio (para el ejemplo, $900.000), dividida por 30.
- Redondeo al peso con ROUND_HALF_UP solo al final.
"""
from decimal import Decimal, ROUND_HALF_UP

SALUD = Decimal("0.07")
AFC = Decimal("0.006")
SUELDOS = [Decimal("800000"), Decimal("850000"), Decimal("900000")]
MESES = ["2026-09", "2026-10", "2026-11"]
UMBRALES = {
    "2026-09": Decimal("968233.50"),
    "2026-10": Decimal("974038.50"),
    "2026-11": Decimal("977940.00"),
}
AFPS = [
    ("AFP Uno", Decimal("0.1046")),
    ("AFP Provida", Decimal("0.1145")),
]

print("Comando: python3 docs/editorial/audits/licencia-medica-20261209/"
      "evidence/remediation8/recalculate-example.py")
print("Meses: septiembre, octubre y noviembre de 2026; tabla SII 2026.")
print("AFC: 0,6% de $900.000 dividido por 30; supone contrato indefinido.")

resumen = []
for nombre, afp in AFPS:
    netos = []
    print(f"\n{nombre} ({afp * 100:.2f}%)")
    for mes, sueldo in zip(MESES, SUELDOS):
        pension = sueldo * afp
        salud = sueldo * SALUD
        rli = sueldo - pension - salud
        impuesto = Decimal("0") if rli <= UMBRALES[mes] else None
        if impuesto is None:
            raise SystemExit(f"{mes}: la RLI supera el tramo exento; revisar supuesto")
        neto = rli - impuesto
        netos.append(neto)
        print(
            f"{mes} bruto={sueldo} pension+comision={pension:.2f} "
            f"salud={salud:.2f} umbral={UMBRALES[mes]} impuesto={impuesto} "
            f"neto={neto:.2f}"
        )
    promedio = sum(netos) / Decimal("3")
    diario = promedio / Decimal("30")
    diario_peso = diario.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    print(f"promedio={promedio:.2f}")
    print(f"diario_exacto={diario}")
    print(f"diario_al_peso={diario_peso}")
    resumen.append(f"{nombre.split()[-1]} diario_al_peso={diario_peso}")

afc_dia = SUELDOS[-1] * AFC / Decimal("30")
print(f"AFC_diaria={afc_dia:.2f}")
print("resumen: " + " ".join(resumen) + f" AFC_diaria={afc_dia:.2f}")
