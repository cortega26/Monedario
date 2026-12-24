Status: DRAFT — pending ComplianceAgent review
Role: MathAuditAgent (Claude Code, sesión independiente de la redacción GPT)

## MathAudit: que-es-el-apv

**Alcance.** Vectores 1–19 del paquete 20261212-2010-revision. Los cálculos usan el texto del paquete, no el código extraído del SHA.

**Vector aritmético 9.** 40 UTM elegibles × 0,15 = 6 UTM exactos (crudo 6.000000000000). Coincide con el artículo.

**Bordes ejecutados.**
- Bono A, con tope de 6 UTM y base limitada a 10 veces las cotizaciones:
  - 39,99 UTM dan 5,9985.
  - 40 y 80 UTM dan 6.
  - Con cotizaciones de 3 UTM da 4,5; con 4 UTM da 6; con 0 da 0.
- Restitución, mínimo entre 15 % del retiro y el saldo: 100.000 / 150.000 / 150.000 / 0 / 0 en los cinco casos.
- Tasa efectiva de B en una base de 75 UTM: 5 UTM de aporte dan 23 %, 10 dan 18,25 %, 20 dan 15,875 % y 30 dan 14,1667 %.
- En el umbral de 70 UTM: base 70 con aporte 1 da 13,5 % (A>B); base 70,01 con aporte 0,01 da 23 % (B>A).
- El artículo habla de «tasa marginal por tramo»; esa lectura es coherente con estas cifras. Un aporte grande diluye la tasa efectiva bajo 15 %.
- Ejemplo base 80 y aporte 60: A puro 6, B puro 7, mixta 9,65. Depende de parámetros no anclados (D2).
- Tope de 600 UF con UF inicial de 40.000:
  - Con UF +0,5 % mensual: resto de 16,1487 UF.
  - Con UF 0 %: 0.
  - Con UF −0,5 % mensual: −16,8639 UF.
- Depósito directo de $10.000.000: 251,256281 UF con UF de 39.800 y 243,902439 UF con UF de 41.000.

**Limitaciones.**
- Los umbrales de 13,5, 30 y 50 UTM no están en el paquete, y calc.py los marca como PARAMETRO_NO_VERIFICADO. Los resultados de mixB y mixta quedan sin sustento.
- tax() falla por encima de 90 UTM, así que esa zona no se exploró.
- Los vectores normativos 1–8 y 10–18 no son verificables con cálculo.
- Sin salida de calculadora APV, HTML, JSON-LD ni LLMS. No se comparó con ningún motor.

**Veredicto R6: CONDITIONAL.** Solo el vector 9 está OK. El resto es UNVERIFIED y hay defectos abiertos. No se solicita firma.

Candidato 4cb7757d. Salida independiente en docs/editorial/audits/vigencia-cinco-20261213/evidence/math.txt. OK se limita a la comparación descrita. No acredita normativa ni equivalencia con el motor.

| ID | Afirmación | Valor independiente | Estado | Evidencia |
|---|---|---|---|---|
| 1 | El APV complementa el ahorro obligatorio | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 2 | Alternancia entre régimen A y B (DL 3500 art. 20 L) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 3 | Límite conjunto de 600 UF por año calendario | Edge APV-cap600 es dependiente de interpretación; no verifica la norma | UNVERIFIED | math.txt:EDGE/APV-cap600 |
| 4 | El régimen A no tiene rebaja inicial | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 5 | Bonificación de 15 % con destino previsional | Factor K=0,15 usado como supuesto en bonoA | UNVERIFIED | math.txt:EDGE/APV-bonoA |
| 6 | Depósito anual en cuenta especial | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 7 | Tope de 6 UTM valorado al cierre | Tope 6 UTM usado como supuesto; edges 40→6, 80→6 | UNVERIFIED | math.txt:EDGE/APV-bonoA |
| 8 | Base limitada a 10 veces las cotizaciones | Modelada como min(aporte,10×cotización): cotización 3→4,5; 4→6; 0→0 | UNVERIFIED | math.txt:EDGE/APV-bonoA |
| 9 | 40 UTM elegibles dan 6 UTM | 6 (crudo 6.000000000000) | OK | math.txt:CHK/APV-9 |
| 10 | Restitución: menor entre 15 % del retiro y el saldo | Edges: 100000, 150000, 150000, 0, 0 (regla implementada tal como el paquete la enuncia) | UNVERIFIED | math.txt:EDGE/APV-10 |
| 11 | Retiro A: capital sin impuesto y rentabilidad tributable | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 12 | B por empleador hasta 50 UF de fin de mes | Modelado en APV-cap600 con 50 UF por mes | UNVERIFIED | math.txt:EDGE/APV-cap600 |
| 13 | El depósito directo puede superar 50 UF | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 14 | Reliquidación anual y descuento de lo usado | Resto 600 UF: +16,1487 / 0 / −16,8639 UF según UF +0,5 % / 0 / −0,5 % mensual | UNVERIFIED | math.txt:EDGE/APV-cap600 |
| 15 | UF del día de inversión y de cierre para el tope | $10.000.000 = 251,256281 UF (UF 39.800) o 243,902439 UF (UF 41.000) | UNVERIFIED | math.txt:EDGE/APV-directo |
| 16 | Retiro B no previsional sujeto a impuesto único | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 17 | Retención a cuenta de 15 % | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 18 | Marginal 23 % sobre 70 hasta 90 UTM | Edges en 70/70,01 coherentes (13,5 % y 23 %); umbrales 13,5/30/50 no anclados | UNVERIFIED | math.txt:EDGE/APV-mixB |
| 19 | Comparar la marginal con 15 % (solo incentivo inicial) | A=B=0,15 por peso; efectiva B en base 75: 23 / 18,25 / 15,875 / 14,1667 % para aportes 5/10/20/30; mixta 9,65 vs A 6 y B 7 (parámetros no anclados) | UNVERIFIED | math.txt:EDGE/APV-19, EDGE/APV-mixB, EDGE/APV-mixta |

## Pendientes

- D1 · Evidencia pendiente: el paquete no incluye salidas de calculadora APV, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor. Los vectores normativos quedan para ComplianceAgent.
- D2 · Los umbrales de 13,5, 30 y 50 UTM no están anclados a fuente (R2) y se marcaron PARAMETRO_NO_VERIFICADO en calc.py. Los resultados APV-mixB y APV-mixta dependen de ellos. tax() no cubre bases sobre 90 UTM. Esos edges no sustentan por sí solos las afirmaciones 18 y 19.
- D3 · Posible ambigüedad en el cuerpo del texto: «600 UF al 31 de diciembre menos lo ya acogido por planilla» no indica en qué unidad se resta. En el modelo en pesos el resto es +16,1487 UF con UF creciente y −16,8639 UF con UF decreciente, y este último debería acotarse a 0. ComplianceAgent debe confirmar la lectura contra LIR 42 bis N.º 2.

Veredicto R6 · CONDITIONAL
