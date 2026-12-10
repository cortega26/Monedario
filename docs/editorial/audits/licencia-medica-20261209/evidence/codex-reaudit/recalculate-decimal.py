from decimal import Decimal as D, ROUND_HALF_UP
from datetime import date, timedelta

def peso(x):
    return x.quantize(D("1"),rounding=ROUND_HALF_UP)

months=[("2026-09",D(800000),D(71721)),("2026-10",D(850000),D(72151)),("2026-11",D(900000),D(72440))]
pension=D(".10")
health=D(".07")
uno=D(".0046")
provida=D(".0145")
netos=[]
for month,gross,utm in months:
    threshold=utm*D("13.5")
    assert gross<threshold
    net=gross-gross*(pension+uno)-gross*health
    print(f"{month} bruto={gross} pensión+comisión={gross*(pension+uno):.2f} salud={gross*health:.2f} umbral_IUSC={threshold:.2f} impuesto=0 neto={net:.2f}")
    netos.append(net)
avg=sum(netos)/D(3)
daily=avg/D(30)
daily_max_afp=sum(gross*(1-pension-provida-health) for _,gross,_ in months)/D(90)
print(f"promedio={avg:.2f} diario_exacto={daily} diario_al_peso={peso(daily)} diario_Provida_al_peso={peso(daily_max_afp)}")
daily_afc=months[-1][1]*D(".006")/D(30)
prev=D(28333)
print(f"AFC_diaria={daily_afc:.2f} diferencia={prev-peso(daily)} sobreestimación={(prev/peso(daily)-1)*100:.2f}%")
for n, description in [(3,"aislada"),(7,"3+4 continuas"),(12,"7+5 continuas")]:
    subsidized=n if n>10 else max(0,n-3)
    afc=daily_afc*n if subsidized else D(0)
    print(f"reposo={n} {description} días_pagados={subsidized} AFC={afc:.2f} subsidio_bruto={peso(daily*subsidized)} subsidio_después_AFC={peso(daily*subsidized-afc)}")
print(f"AFC_si_3+4_se_liquidaran_por_separado={daily_afc*4:.2f}")
print(f"7+5_sin_continuidad_días_pagados={(7-3)+(5-3)}")
def working_days(start,n):
    holidays={date(2026,12,8)}
    for _ in range(n):
        start+=timedelta(days=1)
        while start.weekday()>=5 or start in holidays:
            start+=timedelta(days=1)
    return start
issued,receipt=date(2026,11,16),date(2026,11,24)
print(f"hipótesis_Isapre emisión={issued} recepción={receipt} fecha_errónea_desde_emisión={working_days(issued,15)} fecha_correcta_desde_recepción={working_days(receipt,15)}")
