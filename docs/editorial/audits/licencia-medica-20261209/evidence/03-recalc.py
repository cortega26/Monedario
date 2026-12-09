#!/usr/bin/env python3
"""Recalculo independiente (R1/R3) — auditoría licencia-medica-20261209.

Ejecuta: python3 -I docs/editorial/audits/licencia-medica-20261209/evidence/03-recalc.py
Salida cruda: evidence/03-recalc.txt

Todos los parámetros llevan su fuente (ver evidence/02-source-extracts-2026-12-09.txt).
Supuesto del ejemplo: licencia que se inicia en diciembre de 2026, por lo que los
"tres meses calendario más próximos al mes en que se inicia la licencia"
(D.F.L. 44 art. 8) son septiembre, octubre y noviembre de 2026.
"""
from decimal import Decimal as D, ROUND_HALF_UP

def r0(x):
    return x.quantize(D("1"), rounding=ROUND_HALF_UP)

def r2(x):
    return x.quantize(D("0.01"), rounding=ROUND_HALF_UP)

print("=" * 72)
print("V1 — Días con subsidio según duración (D.F.L. 44 art. 14)")
print("=" * 72)

def dias_con_subsidio(duracion):
    # art. 14: desde el primer día si la licencia es superior a diez días;
    # desde el cuarto día si es igual o inferior a dicho plazo.
    if duracion > 10:
        return duracion
    return max(duracion - 3, 0)

for d in [1, 2, 3, 4, 7, 9, 10, 11, 12, 15, 30]:
    print(f"duración={d:>2} días -> días con subsidio={dias_con_subsidio(d):>2} "
          f"(primer día pagado={'1' if d > 10 else ('4' if d >= 4 else 'ninguno')})")

print()
print("Borde 10/11: '11 días o más' (artículo) == 'superior a diez días' (ley) "
      "para duraciones enteras:", all((d >= 11) == (d > 10) for d in range(1, 400)))

print()
print("=" * 72)
print("V4 — Licencias continuadas (SUSESO FAQ 19931/19932; Dictamen 11882-1992)")
print("=" * 72)

def escenario(l1, l2, brecha_dias, mismo_dx):
    # SUSESO: es continuación si es "inmediatamente a continuación de la anterior,
    # y por el mismo diagnóstico" (sin solución de continuidad). Brecha 0 = continua.
    continua = (brecha_dias == 0) and mismo_dx
    if continua:
        total = l1 + l2
        pagados = dias_con_subsidio(total)
        regla = "una sola licencia (se reliquida la primera)"
    else:
        pagados = dias_con_subsidio(l1) + dias_con_subsidio(l2)
        regla = "dos licencias independientes"
    return continua, pagados, regla

casos = [
    (7, 5, 0, True,  "ejemplo del artículo: 7 + 5, sin brecha, mismo diagnóstico"),
    (7, 5, 1, True,  "7 + 5 con 1 día de brecha (artículo lo trataría como continuada: brecha <= 15)"),
    (7, 5, 10, True, "7 + 5 con 10 días de brecha (artículo: continuada; SUSESO: no)"),
    (7, 5, 15, True, "7 + 5 con 15 días de brecha (artículo: continuada; SUSESO: no)"),
    (7, 5, 0, False, "7 + 5 sin brecha pero distinto diagnóstico"),
    (5, 5, 0, True,  "5 + 5 = 10 días: no supera 10 aunque sea continuada"),
    (5, 6, 0, True,  "5 + 6 = 11 días continuada"),
]
for l1, l2, gap, dx, desc in casos:
    cont, pag, regla = escenario(l1, l2, gap, dx)
    art_cont = dx and gap <= 15  # regla del artículo: "sin interrupción mayor a 15 días"
    art_pag = dias_con_subsidio(l1 + l2) if art_cont else dias_con_subsidio(l1) + dias_con_subsidio(l2)
    print(f"- {desc}: SUSESO -> {regla}, días con subsidio={pag}; "
          f"regla del artículo -> días={art_pag}; diverge={'SÍ' if pag != art_pag else 'no'}")

print()
print("=" * 72)
print("V2 — Base de cálculo: imponible (artículo) vs neta (D.F.L. 44 arts. 7, 8 y 16)")
print("=" * 72)

imponibles = [D(800000), D(850000), D(900000)]  # ejemplo del artículo
meses = ["2026-09", "2026-10", "2026-11"]
# UTM (SII, valores_y_fechas/utm/utm2026.htm, consultado 2026-12-09)
UTM = {"2026-09": D(71721), "2026-10": D(72151), "2026-11": D(72440), "2026-12": D(72802)}
EXENTO_UTM = D("13.5")  # SII: impuesto único "cuyo monto excede mensualmente las 13,5 UTM"
# Comisiones AFP (Superintendencia de Pensiones, w3-article-2810, consultado 2026-12-09)
AFP = {"Uno": D("0.46"), "Modelo": D("0.58"), "PlanVital": D("1.16"), "Habitat": D("1.27"),
       "Capital": D("1.44"), "Cuprum": D("1.44"), "ProVida": D("1.45")}
SALUD = D("7")          # Previred: "se debe cotizar el 7% a Fonasa" (mínimo legal; Isapre puede pactar más)
AFC = {"indefinido": D("0.6"), "plazo fijo": D("0")}  # Previred: trabajador 0,6% R.I. indefinido; plazo fijo '–'

# Tabla impuesto único diciembre 2026 (SII impuesto2026.htm), mensual
TRAMOS_DIC_2026 = [  # (desde, hasta, factor, rebaja)
    (D(0), D("982827.00"), D(0), D(0)),
    (D("982827.01"), D("2184060.00"), D("0.04"), D("39313.08")),
    (D("2184060.01"), D("3640100.00"), D("0.08"), D("126675.48")),
    (D("3640100.01"), D("5096140.00"), D("0.135"), D("326880.98")),
]

def impuesto_exento_por_mes(rli, mes):
    # Los tres meses del ejemplo se evalúan contra el límite exento de su propio mes.
    return rli <= EXENTO_UTM * UTM[mes]

art_prom = sum(imponibles) / 3
art_diario = art_prom / 30
print(f"Artículo (imponible): promedio={r2(art_prom)} ; diario={r2(art_diario)} ; "
      f"publicado=$28.333 -> coincide aritméticamente: {r0(art_diario) == D(28333)}")
print()
print("Variantes con base NETA (imponible - cotización personal - impuesto):")
print(f"{'AFP':<10}{'AFC':<12}{'neto prom':>14}{'diario neto':>14}{'dif vs 28.333':>16}{'dif %':>9}  impuesto 3 meses")
resultados = []
for afp, com in AFP.items():
    for contrato, afc in AFC.items():
        netos = []
        impuestos = []
        for imp, mes in zip(imponibles, meses):
            cot = imp * (D(10) + com + SALUD + afc) / 100
            rli = imp - cot
            exento = impuesto_exento_por_mes(rli, mes)
            assert exento, f"RLI {rli} no exenta en {mes}: recalcular con tabla del mes"
            imp_unico = D(0)
            impuestos.append(imp_unico)
            netos.append(rli - imp_unico)
        prom = sum(netos) / 3
        diario = prom / 30
        dif = diario - D(28333)
        resultados.append((afp, contrato, diario))
        print(f"{afp:<10}{contrato:<12}{r2(prom):>14}{r2(diario):>14}{r2(dif):>16}{r2(dif / D(28333) * 100):>8}%  "
              f"{[str(x) for x in impuestos]} (RLI <= 13,5 UTM del mes: exento)")

mn = min(resultados, key=lambda x: x[2]); mx = max(resultados, key=lambda x: x[2])
print()
print(f"Rango diario neto: {r0(mn[2])} ({mn[0]}, {mn[1]}) a {r0(mx[2])} ({mx[0]}, {mx[1]})")
print(f"Sobreestimación del artículo: {r0(D(28333) - mx[2])} a {r0(D(28333) - mn[2])} pesos/día")
uno = [x for x in resultados if x[0] == "Uno" and x[1] == "indefinido"][0][2]
prov = [x for x in resultados if x[0] == "ProVida" and x[1] == "indefinido"][0][2]
print(f"Caso propuesto en la corrección (AFP Uno, Fonasa 7%, indefinido): diario={r2(uno)} -> {r0(uno)}")
print(f"Caso alterno (AFP ProVida, Fonasa 7%, indefinido): diario={r2(prov)} -> {r0(prov)}")
prom_uno = sum(imp * (1 - (D(10) + AFP['Uno'] + SALUD + AFC['indefinido']) / 100) for imp in imponibles) / 3
print(f"Promedio neto AFP Uno indefinido={r2(prom_uno)} -> {r0(prom_uno)}")
# Detalle por mes para la redacción propuesta
for imp in imponibles:
    net = imp * (1 - (D(10) + AFP['Uno'] + SALUD + AFC['indefinido']) / 100)
    print(f"  imponible {imp} -> neto (AFP Uno 10,46% + salud 7% + AFC 0,6% = 18,06%) = {r2(net)} -> {r0(net)}")

print()
print("Licencia de 12 días (desde día 1) con el ejemplo: ")
print(f"  artículo: 12 x 28.333 = {12 * 28333}")
print(f"  neta AFP Uno indefinido: 12 x {r0(uno)} = {12 * r0(uno)}")
print("Licencia de 7 días (desde día 4 -> 4 días pagados):")
print(f"  artículo: 4 x 28.333 = {4 * 28333}")
print(f"  neta AFP Uno indefinido: 4 x {r0(uno)} = {4 * r0(uno)}")
print("Nota: además, la entidad pagadora descuenta del subsidio la cotización AFC de cargo del trabajador "
      "(SUSESO S1), por lo que el monto líquido depositado puede ser algo menor; el detalle depende de la entidad.")

print()
print("=" * 72)
print("Subsidio diario mínimo (D.F.L. 44 art. 17; SUSESO: 'ingreso mínimo para fines no remuneracionales')")
print("=" * 72)
IM_NO_REM = D(356815)  # Previred, 'Para fines no remuneracionales: $ 356.815' (fuente secundaria)
minimo = IM_NO_REM * D("0.5") / 30
print(f"{IM_NO_REM} x 50% / 30 = {r2(minimo)} pesos/día (valor con fuente secundaria; la redacción propuesta no lo publica)")

print()
print("=" * 72)
print("V3 — Tope: el subsidio no tiene un 'tope mensual SUSESO'; queda acotado porque la base neta")
print("se calcula sobre remuneración imponible, que tiene tope legal (90 UF afiliados AFP, Previred).")
print("=" * 72)
UF_NOV30 = D("41439.89")  # Previred 'Al 30 de Noviembre del 2026: $ 41.439,89' (secundaria)
tope = r0(D(90) * UF_NOV30)
print(f"90 UF x {UF_NOV30} = {tope} (Previred publica $ 3.729.590 -> coincide: {tope == D(3729590)})")
cot = tope * (D(10) + AFP['Uno'] + SALUD + AFC['indefinido']) / 100
rli = tope - cot
fac, reb = [(f, r) for a, b, f, r in TRAMOS_DIC_2026 if a <= rli <= b][0]
imp_u = rli * fac - reb
neto = rli - imp_u
print(f"Imponible en el tope {tope}: cotizaciones (18,06%)={r2(cot)} RLI={r2(rli)} impuesto (tabla dic-2026, factor {fac}, rebaja {reb})={r2(imp_u)} neto={r2(neto)} diario={r2(neto / 30)}")
print("Ilustrativo: depende de AFP, plan de salud y tabla del mes; NO se propone publicar esta cifra.")
