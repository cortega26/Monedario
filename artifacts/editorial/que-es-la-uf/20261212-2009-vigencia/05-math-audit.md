Status: DRAFT — pending ComplianceAgent review
Role: MathAuditAgent (Claude Code, sesión independiente de la redacción GPT)

## MathAudit: que-es-la-uf

**Alcance.** Vectores 1–22 del paquete 20261212-2009-vigencia. Los cálculos usan el texto del paquete, no el código extraído del SHA.

**Vectores aritméticos 8, 14–22.** Todos coinciden con el artículo.
- El factor diario a 30 días con 0,5 % es 1,00016627, y su potencia 30 da 1,005 en 20 decimales.
- 12 × 35.000 = 420.000; 12 × 40.000 = 480.000; 12 × 41.000 = 492.000.
- 12 × 40.844,79 = 490.137,48.
- 40.844,79 × 1,005 = 41.049,01395.
- Cuota ajustada: 492.588,1674, que a centavos da 492.588,17.
- Diferencia: 2.450,6874, que a centavos da 2.450,69. Restar los valores redondeados también da 2.450,69.
- 1.000.000 / 40.844,79 = 24,482927, que redondea a 24,48.
- 15 × 40.844,79 = 612.671,85.

**Bordes ejecutados.**
- Signo del factor: con +0,5 % sube, con 0 queda igual y con −0,5 % baja.
- Elevar la raíz de 30 a otros días da 1,00466589 (28 días), 1,00483293 (29) y 1,00516710 (31). El artículo condiciona su ejemplo a «si hay 30 días».
- Con la UF publicada a 2 decimales (41.049,01), la cuota sería 492.588,12 y la diferencia 2.450,64. El artículo declara que el valor intermedio conserva cinco decimales y que para pagos reales se use la UF publicada.
- Ida y vuelta: 24,48 UF × 40.844,79 = 999.880,46.
- Largo del período de 10 a 9, solo en las fechas ejecutadas: IPC de enero de 2027 da 28 días y el de enero de 2028 da 29. No se ejecutó enero de 2026.
- UF constante entre días consecutivos exige variación de IPC menor a 0,00075897 %. Con incremento diario garantizado bajo 0,005 el umbral es 0,00037949 %. Un IPC de 0,1 % en 31 días da +1,3169 pesos por día.

**Limitaciones.**
- Los valores históricos de 3 y 4 de agosto (40.844,79) se usaron como entrada. Esta sesión no accedió a la serie SII. Los vectores 12 y 13 son UNVERIFIED y quedan para ComplianceAgent. La constancia observada solo sería coherente con un IPC de 0,0 %.
- Los vectores normativos 1–7 y 9–11 no se verifican con cálculo.
- Sin salida de conversor ni calculadora, HTML, JSON-LD ni LLMS. No se afirma coincidencia con ningún motor.
- El contraste float de UF-8x es débil y no se usa como evidencia.

**Veredicto R6: CONDITIONAL.** La aritmética es OK. Hay evidencia pendiente. No se solicita firma.

Candidato 4cb7757d. Salida independiente en docs/editorial/audits/vigencia-cinco-20261213/evidence/math.txt. OK se limita a la comparación descrita. No acredita normativa ni equivalencia con el motor.

| ID | Afirmación | Valor independiente | Estado | Evidencia |
|---|---|---|---|---|
| 1 | La UF es una unidad de cuenta en pesos | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 2 | El BCCh calcula la UF para créditos en moneda nacional | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 3 | El INE informa hasta el día 8 | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 4 | Publicación hasta el día 9 | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 5 | Período del 10 al 9 inclusive | UF-9 asume la regla (circular); no es verificación independiente | UNVERIFIED | math.txt:EDGE/UF-9 |
| 6 | Insumo IPC del mes calendario anterior al inicio | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 7 | Reajuste por media geométrica | Consistencia aritmética: factor^30 = 1,005; la fuente no se verifica aquí | UNVERIFIED | math.txt:CHK/UF-8 |
| 8 | Factor a 30 días con 0,5 % = 1,005^(1/30) | factor 1.00016627; factor^30 = 1.00500000000000000000 | OK | math.txt:CHK/UF-8; EDGE/UF-8f |
| 9 | Enero se aplica del 10 de febrero al 9 de marzo | Circular con la regla del claim 5; largo ejecutado: 28 días (2027) y 29 (2028); 2026 no ejecutado | UNVERIFIED | math.txt:EDGE/UF-9 |
| 10 | El signo del ajuste sigue el signo de la variación | +0,5 % sube; 0 igual; −0,5 % baja | OK | math.txt:EDGE/UF-10 |
| 11 | El valor diario aplicable depende de la fecha | No aplica cálculo; ver UF-13 y UF-8n | UNVERIFIED | math.txt (sin línea aplicable) |
| 12 | UF del 3 de agosto de 2026 = 40.844,79 (SII) | Dato no accesible a esta sesión; usado solo como entrada aritmética | UNVERIFIED | math.txt:CHK/UF-17 |
| 13 | El 4 de agosto la UF sigue en 40.844,79 | Constancia exige IPC del período < 0,00075897 % (≈ 0,0 %); serie SII no verificada | UNVERIFIED | math.txt:EDGE/UF-13 |
| 14 | 12 × 35.000 = 420.000 | 420000 | OK | math.txt:CHK/UF-14 |
| 15 | 12 × 40.000 = 480.000 | 480000 | OK | math.txt:CHK/UF-15 |
| 16 | 12 × 41.000 = 492.000 | 492000 | OK | math.txt:CHK/UF-16 |
| 17 | 12 × 40.844,79 = 490.137,48 | 490137.48 (el dato 40.844,79 no se verificó) | OK | math.txt:CHK/UF-17 |
| 18 | 40.844,79 × 1,005 = 41.049,01395 | 41049.01395 | OK | math.txt:CHK/UF-18 |
| 19 | Cuota ajustada = 492.588,1674 (≈ 492.588,17) | 492588.1674 y 492588.17 | OK | math.txt:CHK/UF-19a, CHK/UF-19b |
| 20 | Diferencia = 2.450,6874 (≈ 2.450,69) | 2450.6874 y 2450.69; resta de redondeados también 2450.69 | OK | math.txt:CHK/UF-20a, CHK/UF-20b, CHK/UF-20c |
| 21 | 1.000.000 / 40.844,79 ≈ 24,48 UF | 24.48 (crudo 24.482926708645) | OK | math.txt:CHK/UF-21 |
| 22 | 15 × 40.844,79 = 612.671,85 | 612671.85 | OK | math.txt:CHK/UF-22 |

## Pendientes

- D1 · Evidencia pendiente: el paquete no incluye salidas del conversor, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). Los datos históricos de los vectores 12–13 no se verificaron contra la serie SII y quedan para ComplianceAgent. No se compara con ningún motor.

Veredicto R6 · CONDITIONAL
