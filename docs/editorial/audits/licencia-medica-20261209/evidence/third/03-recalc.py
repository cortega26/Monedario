# Recálculo independiente (R1/R3) — tercera auditoría licencia-medica-20261209.
# Uso: python3 -I 03-recalc.py > 03-recalc.txt
# Fuentes de parámetros (consulta 2026-12-09): ver 09-third-audit.md §2.
from decimal import Decimal as D, ROUND_HALF_UP

def r0(x):  # redondeo a peso entero
    return x.quantize(D("1"), rounding=ROUND_HALF_UP)

GROSS = {"sep-2026": D(800000), "oct-2026": D(850000), "nov-2026": D(900000)}
AFP = {  # SP, art. 2810: comisiones vigentes
    "Capital": D("1.44"), "Cuprum": D("1.44"), "Habitat": D("1.27"), "Modelo": D("0.58"),
    "Planvital": D("1.16"), "Provida": D("1.45"), "Uno": D("0.46"),
}
SALUD = D("7")          # Fonasa 7 %
AFC_TRAB = D("0.6")     # Ley 19.728 art. 5 a) (indefinido)
EXENTO = {"sep-2026": D("968233.50"), "oct-2026": D("974038.50"), "nov-2026": D("977940.00")}  # SII tabla IUSC
UTM = {"sep-2026": D(71721), "oct-2026": D(72151), "nov-2026": D(72440)}

print("== 1. Ejemplo del artículo (AFP Uno + Fonasa = 17,46 %; AFC fuera de la base) ==")
rate = D(10) + AFP["Uno"] + SALUD
print("descuento base %:", rate)
nets = {m: g * (1 - rate / 100) for m, g in GROSS.items()}
for m, n in nets.items():
    print(f"  {m}: imponible {GROSS[m]} -> neto {n} (redondeado {r0(n)})")
avg = sum(nets.values()) / 3
print("  promedio neto:", avg)
daily = avg / 30
print("  subsidio diario exacto:", daily, " redondeado:", r0(daily))
print("  articulo dice: 660320 / 701590 / 742860 / 701590 / 23386")
print("  coincide:", [r0(n) for n in nets.values()] == [660320, 701590, 742860] and r0(avg) == 701590 and r0(daily) == 23386)

print("\n== 2. Impuesto único: renta líquida imponible (descuenta también AFC 0,6 %) vs. tramo exento ==")
for afp, c in AFP.items():
    worst = []
    for m, g in GROSS.items():
        rli = g * (1 - (D(10) + c + SALUD + AFC_TRAB) / 100)
        worst.append((m, rli, rli <= EXENTO[m], (13.5 * float(UTM[m]))))
    print(f"  {afp}: " + "; ".join(f"{m} RLI={x[1]} exento={x[2]} (13,5 UTM={x[3]:.2f})" for m, *_ in [w[:1] for w in worst] for x in [next(y for y in worst if y[0]==m)]))
# máximo posible: sin AFC (plazo fijo) y AFP más barata
mx = GROSS["nov-2026"] * (1 - (D(10) + AFP["Uno"] + SALUD) / 100)
print("  RLI máxima (nov, Uno, sin AFC):", mx, "<= exento nov:", mx <= EXENTO["nov-2026"])

print("\n== 3. Rango por AFP (AFC fuera de la base, Fonasa) ==")
res = {}
for afp, c in AFP.items():
    rr = D(10) + c + SALUD
    a = sum(g * (1 - rr / 100) for g in GROSS.values()) / 3
    res[afp] = a / 30
    print(f"  {afp:9s} {rr}% -> diario {res[afp]:.4f} (≈ {r0(res[afp])})")
print("  min:", min(res.items(), key=lambda kv: kv[1]), " max:", max(res.items(), key=lambda kv: kv[1]))
print("  articulo dice: 'de unos $23.106 a $23.386'")

print("\n== 4. Contraste: si se restara la AFC de la base (criterio rechazado por SUSESO Compendio §7.2) ==")
rr = D(10) + AFP["Uno"] + SALUD + AFC_TRAB
a = sum(g * (1 - rr / 100) for g in GROSS.values()) / 3
print("  diario con AFC en base:", a / 30, " diferencia vs. artículo:", a / 30 - daily)

print("\n== 5. Descuento AFC del subsidio (Ley 19.728 arts. 8 y 10; base = imponible del mes anterior: nov) ==")
afc_mes = GROSS["nov-2026"] * AFC_TRAB / 100
print("  AFC mensual:", afc_mes, " por día (/30):", afc_mes / 30)
print("  diario líquido estimado tras AFC:", daily - afc_mes / 30)
for dias in (7, 12, 30):
    sub_days = dias if dias > 10 else max(dias - 3, 0)
    bruto = daily * sub_days
    desc = afc_mes / 30 * dias   # Compendio §7.2: AFC por la totalidad del período, incluida la carencia
    print(f"  licencia {dias} d: días con subsidio {sub_days}, subsidio {r0(bruto)}, AFC descontada {r0(desc)} ({dias} días), neto {r0(bruto-desc)}")

print("\n== 6. Corrección registrada: ejemplo antiguo $28.333 vs. corregido ==")
old = (sum(GROSS.values()) / 3) / 30
print("  antiguo exacto:", old, " (≈", r0(old), ")")
print("  diferencia $/día:", old - daily, " (≈", r0(old - daily), ")")
print("  sobreestimación old/new-1 %:", (old / daily - 1) * 100)
print("  1-new/old %:", (1 - daily / old) * 100)

print("\n== 7. Bordes de carencia (D.F.L. 44 art. 14) ==")
def dias_subsidio(total):
    return total if total > 10 else max(total - 3, 0)
for t in (1, 3, 4, 9, 10, 11, 12):
    print(f"  licencia de {t:2d} días -> días subsidiados {dias_subsidio(t)}")

print("\n== 8. Licencias continuadas (FAQ SUSESO 19931/19932; Dictamen 11882-1992) ==")
def continuadas(lics, contiguas_mismo_dx):
    if contiguas_mismo_dx:
        return dias_subsidio(sum(lics))
    return sum(dias_subsidio(x) for x in lics)
for lics in ((7, 5), (3, 8), (5, 5), (10, 1), (4, 3, 4)):
    print(f"  {lics}: contiguas y mismo diagnóstico -> {continuadas(lics, True)}; separadas -> {continuadas(lics, False)}")
