#!/usr/bin/env python3
"""Recalcula el ejemplo publicado con Decimal y supuestos explícitos.

Supuestos:
- AFP Uno: 10% de cotización obligatoria + 0,46% de comisión = 10,46%.
- Salud: 7% de la remuneración imponible.
- Sin impuesto único: la renta líquida imponible de cada mes queda bajo el
  tramo exento del SII para septiembre, octubre y noviembre de 2026.
- AFC: 0,6% de cargo del trabajador sobre la remuneración imponible del mes
  anterior al inicio (para el ejemplo, $900.000), dividida por 30.
- Redondeo al peso con ROUND_HALF_UP solo al final.
"""
from decimal import Decimal, ROUND_HALF_UP

AFP = Decimal("0.1046")
SALUD = Decimal("0.07")
AFC = Decimal("0.006")
SUELDOS = [Decimal("800000"), Decimal("850000"), Decimal("900000")]
UMBRALES = {
    "2026-09": Decimal("968233.50"),
    "2026-10": Decimal("974038.50"),
    "2026-11": Decimal("977940.00"),
}

netos = []
for mes, sueldo in zip(UMBRALES, SUELDOS):
    pension = sueldo * AFP
    salud = sueldo * SALUD
    rli = sueldo - pension - salud
    impuesto = Decimal("0") if rli <= UMBRALES[mes] else None
    if impuesto is None:
        raise SystemExit(f"{mes}: la RLI supera el tramo exento; revisar supuesto")
    neto = rli - impuesto
    netos.append(neto)
    print(
        f"{mes} bruto={sueldo} pension+comision={pension:.2f} "
        f"salud={salud:.2f} umbral={UMBRALES[mes]} impuesto={impuesto} neto={neto:.2f}"
    )

promedio = sum(netos) / Decimal("3")
diario = promedio / Decimal("30")
afc_dia = SUELDOS[-1] * AFC / Decimal("30")
print(f"promedio={promedio:.2f}")
print(f"diario_exacto={diario}")
print(f"diario_al_peso={diario.quantize(Decimal('1'), rounding=ROUND_HALF_UP)}")
print(f"AFC_diaria={afc_dia:.2f}")
