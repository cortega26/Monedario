Status: DRAFT — pending ComplianceAgent review
Role: MathAuditAgent (Claude Code, sesión independiente de la redacción GPT)

## MathAudit: reajuste-arriendo-uf-ipc-chile

**Alcance.** Vectores 1–13 del paquete 20261212-2010-revision. Los cálculos usan el texto del paquete, no el código extraído del SHA.

**Vectores aritméticos 9–13.** Todos coinciden con el artículo.
- 12 × 38.500 = 462.000.
- 12 × 40.425 = 485.100. Además 38.500 × 1,05 = 40.425 exacto, así que «UF 5 % mayor» es consistente.
- La diferencia es 23.100.
- 480.000 × 5,8 % = 27.840.
- El nuevo canon es 507.840.

**Vector 7.** El factor de reajuste sube con variación positiva, queda igual con cero y baja con variación negativa. Es solo la consecuencia aritmética; la cita al BCCh queda para ComplianceAgent.

**Bordes ejecutados.**
- Con IPC de −1 %, el canon pasa de 480.000 a 475.200. La fórmula (1+IPC) funciona con signo negativo; el artículo menciona «tope o piso» en la cláusula.
- Fecha de conversión, con UF de 40.000 hipotética y 0,5 % en 30 días: 12 UF valen 480.000,00 el día 1 y 481.919,04 el día 24, una diferencia de 1.919,04. Respalda el aviso sobre la fecha pactada.
- Con un índice que da 5,75 %, el canon exacto es 507.600 y el que sale de redondear a 5,8 % es 507.840. Una cláusula puede exigir una u otra lectura.

**Edge no concluyente.** EDGE|ARR-ventana compara ene–dic con jul–jun y obtiene valores idénticos (4,2806 %). Los 12 valores de cada ventana tienen el mismo multiconjunto de tasas, así que el producto no puede diferir. El edge no evidencia que «IPC del año anterior» y «últimos 12 meses» produzcan números distintos (D2).

**Limitaciones.**
- Los vectores normativos 1–6 no se verifican con cálculo.
- El vector 8 es hipótesis sin serie real.
- Sin salida de la calculadora de reajuste, HTML, JSON-LD ni LLMS. No se afirma coincidencia con ningún motor.
- math.txt no registra el entorno de ejecución (R7).

**Veredicto R6: CONDITIONAL.** La aritmética es OK. Hay evidencia pendiente y un edge del paquete que no discrimina. No se solicita firma.

Candidato 4cb7757d. Salida independiente en docs/editorial/audits/vigencia-cinco-20261213/evidence/math.txt. OK se limita a la comparación descrita. No acredita normativa ni equivalencia con el motor.

| ID | Afirmación | Valor independiente | Estado | Evidencia |
|---|---|---|---|---|
| 1 | Ámbito urbano de la Ley 18.101 (art. 1) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 2 | El uso comercial no excluye por sí solo (art. 2) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 3 | Estacionamiento como excepción (art. 2 N.º 5) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 4 | Mora: variación de la UF entre exigibilidad y pago (art. 21) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 5 | Reajuste ordinario según pacto (CC 1545) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 6 | La ocupación sola no acredita renovación (CC 1956) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 7 | La UF puede variar en ambos sentidos | Factor sube (+0,5 %), igual (0), baja (−0,5 %); solo consecuencia aritmética, fuente no verificada | OK | math.txt:EDGE/UF-10 |
| 8 | UF y período IPC del contrato son hipótesis sin serie real | Hipótesis; ARR-fecha: 12 UF = 480000,00 (día 1) vs 481919,04 (día 24) | UNVERIFIED | math.txt:EDGE/ARR-fecha |
| 9 | 12 × 38.500 = 462.000 | 462000 | OK | math.txt:CHK/ARR-9 |
| 10 | 12 × 40.425 = 485.100 (UF 5 % mayor) | 485100; 38500 × 1,05 = 40425 | OK | math.txt:CHK/ARR-10, CHK/ARR-10b |
| 11 | Diferencia = 23.100 | 23100 | OK | math.txt:CHK/ARR-11 |
| 12 | 480.000 × 5,8 % = 27.840 | 27840 | OK | math.txt:CHK/ARR-12 |
| 13 | 480.000 + 27.840 = 507.840 | 507840; con IPC 5,75 % sin redondear: 507600 | OK | math.txt:CHK/ARR-13; EDGE/ARR-5,75 |

## Pendientes

- D1 · Evidencia pendiente: el paquete no incluye salidas de la calculadora de reajuste de arriendo, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor. Los vectores 1–6 quedan para ComplianceAgent.
- D2 · EDGE|ARR-ventana no discrimina: las ventanas ene–dic y jul–jun usan el mismo multiconjunto de tasas mensuales y dan el mismo resultado compuesto (4,2806 %), frente a una suma de 4,2. No evidencia que «IPC del año anterior» y «últimos 12 meses» difieran. Falta una serie no permutable para sustentar esa afirmación del texto.

Veredicto R6 · CONDITIONAL
