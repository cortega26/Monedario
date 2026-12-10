"""Recálculo independiente (R1, R3) con Decimal. Uso: python3 -I 03-recalc.py"""
from decimal import Decimal as D, ROUND_HALF_UP
from datetime import date
import calendar

def r0(x): return x.quantize(D("1"), rounding=ROUND_HALF_UP)

print("§1 Ejemplo base (AFP Uno 0,46% + 10% + Fonasa 7% = 17,46%)")
rate = D("0.10") + D("0.0046") + D("0.07")
gross = [D(800000), D(850000), D(900000)]
nets = [r0(g * (1 - rate)) for g in gross]
avg = sum(nets) / 3
print("  tasa", rate, "netos", nets, "promedio", avg, "diario", avg / 30, "-> redondeado", r0(avg / 30))

print("§2 Impuesto único: exento hasta 13,5 UTM (SII). UTM 2026: sep 71.721, oct 72.151, nov 72.440")
for mes, utm, g in [("sep", D(71721), gross[0]), ("oct", D(72151), gross[1]), ("nov", D(72440), gross[2])]:
    rli_max = g * (1 - D("0.10") - D("0.0046") - D("0.07"))  # sin restar AFC: cota superior
    print(f"  {mes}: límite exento {D('13.5')*utm} ; renta líquida (cota sup.) {rli_max} ; exento={rli_max <= D('13.5')*utm}")

print("§3 Rango por AFP (comisiones SP)")
com = {"Capital": "1.44", "Cuprum": "1.44", "Habitat": "1.27", "Modelo": "0.58", "Planvital": "1.16", "Provida": "1.45", "Uno": "0.46"}
res = {}
for k, c in com.items():
    rt = D("0.10") + D(c) / 100 + D("0.07")
    n = [r0(g * (1 - rt)) for g in gross]
    res[k] = sum(n) / 3 / 30
for k, v in sorted(res.items(), key=lambda kv: kv[1]):
    print(f"  {k}: {v:.4f} -> {r0(v)}")

print("§4 Cotización AFC del trabajador (Ley 19.728 arts. 5 a) y 8): 0,6% x imponible mes anterior (nov = 900.000)")
afc_mes = D("0.006") * gross[2]
afc_dia = afc_mes / 30
print("  mensual", afc_mes, "diaria", afc_dia)
diario = avg / 30
for dur in (3, 7, 10, 11):
    sub_days = dur if dur > 10 else max(0, dur - 3)
    afc_days = dur if sub_days > 0 else 0  # Compendio §7.2: todo el período si hay subsidio; nada si no se devenga subsidio
    print(f"  licencia {dur} d: días con subsidio {sub_days}, subsidio bruto {r0(diario*sub_days)}, días AFC {afc_days}, AFC {r0(afc_dia*afc_days)}, neto {r0(diario*sub_days - afc_dia*afc_days)}")

print("§5 Sobreestimación anterior ($28.333): diferencia y %")
old = D(850000)  # promedio imponible anterior
old_d = old / 30
print("  anterior", old_d, "nuevo", diario, "dif", r0(old_d - diario), "pct", ((old_d / diario - 1) * 100).quantize(D("0.01")))

print("§6 Prescripción: término vs autorización posterior (ejemplo ilustrativo de F1)")
def add_months(d, m):
    y, mo = divmod(d.month - 1 + m, 12)
    y += d.year; mo += 1
    return date(y, mo, min(d.day, calendar.monthrange(y, mo)[1]))
termino, autoriz = date(2026, 1, 20), date(2026, 2, 27)
print("  término", termino, "-> vence", add_months(termino, 6), "| autorización", autoriz, "-> vencería", add_months(autoriz, 6),
      "| días de diferencia", (add_months(autoriz, 6) - add_months(termino, 6)).days)
print("  autorización con prórroga máxima COMPIN (D.S. 3 art. 24: hasta 60 días) -> hasta ~2 meses de diferencia")
