"""Recalculo independiente (auditoria delta 2026-12-09). Solo stdlib. Uso: python3 -I 03-recalc-delta.py"""
from decimal import Decimal as D, ROUND_HALF_UP
q = lambda x, e='0.01': x.quantize(D(e), rounding=ROUND_HALF_UP)
# Fuente: SP (comisiones vigentes, 2026-12-09); salud 7% (Fonasa); AFC trabajador 0,6% indefinido / 0% plazo fijo (Ley 19.728 art. 5)
AFP = {'Capital': D('1.44'), 'Cuprum': D('1.44'), 'Habitat': D('1.27'), 'Modelo': D('0.58'),
       'Planvital': D('1.16'), 'Provida': D('1.45'), 'Uno': D('0.46')}
UTM = {'sep': D('71721'), 'oct': D('72151'), 'nov': D('72440')}  # SII utm2026
GROSS = {'sep': D('800000'), 'oct': D('850000'), 'nov': D('900000')}
def nets(afp, afc):
    rate = (D('10') + AFP[afp] + D('7') + afc) / 100
    out = {}
    for m, g in GROSS.items():
        n = g * (1 - rate)
        exento = n <= D('13.5') * UTM[m]
        out[m] = (n, exento)
    return rate, out
print('== Ejemplo del articulo: AFP Uno, Fonasa, indefinido')
rate, o = nets('Uno', D('0.6'))
print('descuento total =', rate * 100, '%')
for m, (n, ex) in o.items():
    print(m, 'imponible', GROSS[m], '-> neto', n, '| 13,5 UTM =', D('13.5') * UTM[m], '| exento' if ex else '| AFECTO')
avg = sum(n for n, _ in o.values()) / 3
print('promedio neto =', avg, '| diario =', avg / 30, '-> redondeo', q(avg / 30, '1'))
print('\n== Rango 7 AFP x 2 contratos')
res = []
for afp in AFP:
    for c, afc in (('indefinido', D('0.6')), ('plazo fijo', D('0'))):
        r, o = nets(afp, afc)
        assert all(ex for _, ex in o.values())
        d = sum(n for n, _ in o.values()) / 3 / 30
        res.append((d, afp, c)); print(f'{afp:10s} {c:10s} diario={q(d)}')
res.sort(); print('min', q(res[0][0]), res[0][1:], '| max', q(res[-1][0]), res[-1][1:])
print('\n== Ejemplo antiguo (base imponible) vs corregido')
old = (sum(GROSS.values()) / 3) / 30
new = avg / 30
print('antiguo diario =', q(old), '| corregido =', q(new))
print('sobreestimacion relativa al valor correcto (old/new - 1) =', q((old / new - 1) * 100), '%')
print('diferencia relativa al valor antiguo (1 - new/old) =', q((1 - new / old) * 100), '%')
for d0, afp, c in (res[0], res[-1]):
    print(f'  vs {afp} {c}: old/new-1 = {q((old/d0-1)*100)} % ; 1-new/old = {q((1-d0/old)*100)} %')
print('\n== Licencias continuadas (art. 14 DFL 44; SUSESO FAQ 19931/19932)')
paid = lambda n: n if n > 10 else max(0, n - 3)
print('7 + 5 contiguas, mismo diagnostico ->', paid(12), 'dias con subsidio')
print('7 y 5 separadas ->', paid(7) + paid(5), 'dias con subsidio')

print('\n== CRITERIO SUSESO (Compendio LM SIL 7.2, v18 vigente 2026-11-05; Circular 2133/2004):')
print('   cotizacion personal del art. 7 DFL 44 EXCLUYE la AFC (Ley 19.728); la AFC del trabajador se descuenta DEL SUBSIDIO.')
print('   Para el impuesto teorico SI se descuenta el 0,6% antes de aplicar la tabla.')
def daily_suseso(afp):
    rate_base = (D('10') + AFP[afp] + D('7')) / 100           # sin AFC
    tot = D(0)
    for m, g in GROSS.items():
        tributable = g * (1 - rate_base - D('0.006'))           # impuesto teorico: tambien resta 0,6%
        assert tributable <= D('13.5') * UTM[m], 'afecto'
        tot += g * (1 - rate_base)                              # impuesto = 0
    return tot / 3 / 30
for afp in AFP:
    print(f'{afp:10s} subsidio diario (cualquier contrato) = {q(daily_suseso(afp))}')
u = daily_suseso('Uno')
nets_u = [g * (1 - (D('17.46') / 100)) for g in GROSS.values()]
print('AFP Uno netos mensuales =', [str(q(n, '1')) for n in nets_u], 'promedio =', q(sum(nets_u) / 3, '1'))
afc_dia = GROSS['nov'] * D('0.006') / 30
print('AFP Uno diario =', q(u), '| AFC 0,6% s/ imponible mes anterior (nov) por dia =', q(afc_dia), '| liquido indefinido por dia =', q(u - afc_dia))
vals = sorted(daily_suseso(a) for a in AFP)
print('rango por AFP: min', q(vals[0]), 'max', q(vals[-1]))
print('diferencia articulo ($23.216,33) vs criterio SUSESO Uno:', q(u - D('23216.33')), '=', q((u / D('23216.3333') - 1) * 100), '%')
print('sobreestimacion del ejemplo antiguo vs criterio SUSESO (old/new-1) =', q((old / u - 1) * 100), '% ; (1-new/old) =', q((1 - u / old) * 100), '%')
print('diferencia en pesos por dia, ejemplo antiguo vs criterio SUSESO =', q(old - u))
