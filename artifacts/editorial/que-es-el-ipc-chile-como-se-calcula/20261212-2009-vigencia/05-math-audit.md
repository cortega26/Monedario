Status: DRAFT — pending ComplianceAgent review
Role: MathAuditAgent (Claude Code, sesión independiente de la redacción GPT)

## MathAudit: que-es-el-ipc-chile-como-se-calcula

**Alcance.** Vectores 1–17 del paquete 20261212-2009-vigencia. Los cálculos usan el texto del paquete, no el código extraído del SHA.

**Vectores aritméticos 8–13 y 17.** Todos coinciden con el artículo.
- La suma de ponderaciones es 100,0.
- La contribución de alimentos es 0,1584 pp.
- El total ficticio es 0,3666 %, que a un decimal da 0,4.
- La variación a 12 meses simulada es 5 %.
- La acumulada simulada es 2,94 % (crudo 2,941176).
- Dos meses de 0,4 % y 0,2 % dan 0,6008 %.
- Cuota fija en UF: 12 UF son $480.000 con UF 40.000 y $482.400 con UF 40.200. Son valores ilustrativos del auditor, no del artículo.

**Bordes ejecutados.**
- Sumar tasas da 0,6 % y componerlas da 0,6008 %. El artículo advierte contra sumar.
- Una baja de −0,4 % seguida de +0,2 % compone a −0,2008 %, no a −0,2.
- 12 meses de 0,4 % componen 4,9070 %, no 4,8 %.
- Sumar contribuciones redondeadas a 2 decimales da 0,36 y no 0,37. El artículo muestra solo una contribución redondeada.
- Con ponderaciones base y alimentos +10 % de deriva, la variación mensual sería 0,3750 % en lugar de 0,3666 %. El artículo declara la hipótesis «distribución del gasto al inicio del mes», así que no es defecto. Sí conviene no mezclarla con «gasto de referencia».
- En diciembre, la variación a 12 meses y la acumulada coinciden por construcción.

**Limitaciones.**
- Los vectores 1–7, 14–16 y 3 son estructurales, normativos o cualitativos. No se verifican con cálculo y quedan UNVERIFIED para ComplianceAgent.
- No hay contraste con el actualizador por inflación, HTML, JSON-LD ni LLMS. No se afirma coincidencia con ningún motor.
- math.txt no registra el entorno de ejecución (R7).

**Veredicto R6: CONDITIONAL.** Los vectores aritméticos son OK. Hay evidencia pendiente y un edge tautológico en el paquete. No se solicita firma.

Candidato 4cb7757d. Salida independiente en docs/editorial/audits/vigencia-cinco-20261213/evidence/math.txt. OK se limita a la comparación descrita. No acredita normativa ni equivalencia con el motor.

| ID | Afirmación | Valor independiente | Estado | Evidencia |
|---|---|---|---|---|
| 1 | Canasta con ponderaciones de gasto (Laspeyres) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 2 | Seguimiento mensual nacional | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 3 | El gasto individual puede diferir del índice | Cualitativo; IPC-pesosDrift: 0,3750 % vs 0,3666 % con deriva de ponderaciones | UNVERIFIED | math.txt:EDGE/IPC-pesosDrift |
| 4 | Variación mensual frente al mes previo | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 5 | Acumulado frente a diciembre previo | Ver vector 12 (aritmética de la fórmula) | UNVERIFIED | math.txt:CHK/IPC-12 |
| 6 | Anual frente al mismo mes del año previo | Ver vector 11 (aritmética de la fórmula) | UNVERIFIED | math.txt:CHK/IPC-11 |
| 7 | A doce meses y acumulada coinciden en diciembre | Edge tautológico: 4.500 = 4.500 (misma expresión) | UNVERIFIED | math.txt:EDGE/IPC-diciembre |
| 8 | Ponderaciones ficticias suman 100 | 100.0 (crudo 100.000000000000) | OK | math.txt:CHK/IPC-8 |
| 9 | Contribución de alimentos = 0,1584 pp | 0.1584 (crudo 0.158400000000) | OK | math.txt:CHK/IPC-9 |
| 10 | Total ficticio = 0,3666 % (≈ 0,4 % a un decimal) | 0.3666 y 0.4 (crudo 0.366600000000) | OK | math.txt:CHK/IPC-10, CHK/IPC-10r |
| 11 | Variación anual simulada = 5 % | 5.00 (crudo 5.000000000000) | OK | math.txt:CHK/IPC-11 |
| 12 | Acumulada simulada ≈ 2,94 % | 2.94 (crudo 2.941176470588) | OK | math.txt:CHK/IPC-12 |
| 13 | Dos meses de 0,4 % y 0,2 % = 0,6008 % | 0.6008 (crudo 0.600800000000); suma errada 0,6 | OK | math.txt:CHK/IPC-13; EDGE/IPC-suma |
| 14 | El INE informa a más tardar el día 8 | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 15 | Reajuste diario del día 10 al 9 | EDGE UF-9 asume la regla; no es verificación independiente | UNVERIFIED | math.txt:EDGE/UF-9 |
| 16 | Menor poder de compra con ingreso fijo | Cualitativo; sin cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 17 | Cuota fija en UF cambia con el valor en pesos | 12 UF: 480000 (UF 40000) vs 482400 (UF 40200); valores ilustrativos del auditor | OK | math.txt:EDGE/IPC-17 |

## Pendientes

- D1 · Evidencia pendiente: el paquete no incluye salidas del actualizador por inflación, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor.
- D2 · El edge IPC-diciembre compara una expresión consigo misma ((104,5/100−1)×100 en ambos lados) y no puede fallar. No evidencia el vector 7, que depende de la fuente INE.

Veredicto R6 · CONDITIONAL
