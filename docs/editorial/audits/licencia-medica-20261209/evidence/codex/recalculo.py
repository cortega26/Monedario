from calendar import monthrange
from datetime import date
from decimal import Decimal, ROUND_HALF_UP

D = Decimal
months = [
    ("2026-09", D(800000), D(71721)),
    ("2026-10", D(850000), D(72151)),
    ("2026-11", D(900000), D(72440)),
]
afp = D("0.10") + D("0.0046")
health = D("0.07")
afc = D("0.006")

def peso(value):
    return value.quantize(D(1), rounding=ROUND_HALF_UP)

nets = []
for label, taxable, utm in months:
    net = taxable - taxable * afp - taxable * health
    exempt_limit = utm * D("13.5")
    assert taxable < exempt_limit
    nets.append(net)
    print(f"{label} imponible={taxable} pensión={taxable*afp:.2f} "
          f"salud={taxable*health:.2f} umbral_IUSC={exempt_limit:.2f} IUSC=0 neta={net:.2f}")

avg = sum(nets) / len(nets)
daily = avg / 30
wrong_daily = (avg - sum(row[1] for row in months) / len(months) * afc) / 30
afc_day = months[-1][1] * afc / 30
print(f"promedio={avg:.2f} diario_exacto={daily} diario_redondeado={peso(daily)}")
print(f"diario_si_se_restara_AFC_de_la_base={peso(wrong_daily)} AFC_por_día_de_reposo={afc_day:.2f}")
for days in (3, 7):
    paid_days = max(0, days - 3)
    deduction = afc_day * days if paid_days else D(0)
    print(f"reposo={days} días_subsidiados={paid_days} SIL={peso(paid_days*daily)} "
          f"AFC={peso(deduction)} SIL_tras_AFC={peso(paid_days*daily-deduction)}")
print(f"diferencia_ejemplos={28333-peso(daily)} sobreestimación_pct={(D(28333)/peso(daily)-1)*100:.2f}")

def six_months(d):
    year, month = divmod(d.year * 12 + d.month - 1 + 6, 12)
    return date(year, month + 1, min(d.day, monthrange(year, month + 1)[1]))

for end, authorization in [(date(2026, 8, 10), date(2026, 9, 5)),
                           (date(2026, 9, 10), date(2026, 9, 8))]:
    print(f"término={end} autorización={authorization} plazo_base_SUSESO={six_months(end)} "
          f"cobro_criterio_individual={six_months(max(end, authorization))}")

initial_days, extension_days = 3, 4
continuous_days = initial_days + extension_days
assert continuous_days <= 10
afc_continuous = afc_day * continuous_days
afc_per_license_reading = afc_day * extension_days
print(f"continuación={initial_days}+{extension_days} AFC_todo_reposo={peso(afc_continuous)} "
      f"AFC_si_se_excluye_primera_licencia={peso(afc_per_license_reading)}")
