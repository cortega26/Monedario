Status: DRAFT — pending ComplianceAgent review
Role: MathAuditAgent (Claude Code, sesión independiente de la redacción GPT)

## MathAudit: deposito-a-plazo-uf-vs-pesos

**Alcance.** Vectores 1–11 del paquete 20261212-2010-revision. Los cálculos usan las cifras del paquete. Esta sesión no extrajo el código del SHA de alcance 4cb7757d.

**Vectores aritméticos 6–11.** Se recalcularon con Decimal de 60 dígitos y coinciden con el artículo.
- Pesos: 1.039.452 (crudo 1039452,0548).
- UF escenario 1: 1.029.784 (crudo 1029783,5992).
- UF escenario 2: 1.049.704 (crudo 1049704,1847).
- Real en pesos, escenario 1: 1,93 % (crudo 1,934444).
- Real en pesos, escenario 2: 0 % exacto, porque la comparación == 0 dio True.
- Real en UF: 0,99 % en ambos escenarios (crudo 0,986301).

**Bordes ejecutados.**
- Redondeo: ningún saldo está cerca de un empate. Las distancias a .5 son 0,445; 0,099 y 0,315. Truncar daría 1.029.783 en el escenario 1.
- Redondear f a 2 decimales cambia los saldos (pesos 1.039.200). Con 4 decimales también cambian (pesos 1.039.456). Eso respalda «redondear solo al final».
- Base de días: con 360 los pesos dan 1.040.000 y con 366 dan 1.039.344.
- Signo: con inflación de 10 % el real en pesos es −0,9399 %. Una UF con reajuste de −3 % da 994.922,57, bajo el capital. El empate UF = pesos ocurre con reajuste anual simple de 5,9414 %.
- Plazos: se calcularon 7, 89, 90, 91, 365 y 366 días. La regla de 90 días es normativa y no se verificó con cálculo.
- Tasa compuesta frente a simple: (1+8 %)^f−1 da 3,8683 % y 8 %×f da 3,9452 %.

**Limitaciones.**
- Los vectores 1–5 son normativos o estructurales. Quedan UNVERIFIED en esta auditoría y corresponden a ComplianceAgent.
- El paquete no trae salida de calculadora, HTML, JSON-LD ni LLMS. No se comparó con ningún motor y no se afirma coincidencia con ninguno.
- math.txt no registra la versión de Python ni el hash de calc.py (R7).
- La comprobación float de UF-8x en otro artículo es débil, pero no afecta este.

**Veredicto R6: CONDITIONAL.** Los vectores matemáticos 6–11 son OK. No se aprueba porque hay evidencia pendiente (D1) y una observación baja de producto (D2). No se solicita firma.

Candidato 4cb7757d. Salida independiente en docs/editorial/audits/vigencia-cinco-20261213/evidence/math.txt. OK se limita a la comparación descrita. No acredita normativa ni equivalencia con el motor.

| ID | Afirmación | Valor independiente | Estado | Evidencia |
|---|---|---|---|---|
| 1 | No reajustable: mínimo 7 días para intereses (CMF) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable; norma fuera del alcance matemático) |
| 2 | UF o IVP: mínimo 90 días | DAP-plazo89/90/91 solo ilustran saldos (1019507/1019726/1019945 en pesos); la regla no se verifica con cálculo | UNVERIFIED | math.txt:EDGE/DAP-plazo89, DAP-plazo90, DAP-plazo91 |
| 3 | La UF se reajusta diariamente (BCCh) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 4 | Reajuste efectivo depende de fechas; se sustituye por hipótesis explícita | Hipótesis inflación = reajuste = tasa anual × f; consistente con DAP-signo | UNVERIFIED | math.txt:EDGE/DAP-signo0.04, DAP-signo0.08 |
| 5 | El impuesto depende de la situación del inversionista (SII) | No aplica cálculo | UNVERIFIED | math.txt (sin línea aplicable) |
| 6 | Pesos 8 % simple 180/365 = 1.039.452 | 1039452 (crudo 1039452.054794520548) | OK | math.txt:CHK/DAP-6 |
| 7 | UF escenario 1 = 1.029.784 | 1029784 (crudo 1029783.599174329142) | OK | math.txt:CHK/DAP-7 |
| 8 | UF escenario 2 = 1.049.704 | 1049704 (crudo 1049704.184650028148) | OK | math.txt:CHK/DAP-8 |
| 9 | Real en pesos, escenario 1 = 1,93 % | 1.93 (crudo 1.934443847394) | OK | math.txt:CHK/DAP-9 |
| 10 | Real en pesos, escenario 2 = 0 % | 0 exacto (EDGE DAP-10x == 0 → True) | OK | math.txt:CHK/DAP-10; EDGE/DAP-10x |
| 11 | Real en UF = 0,99 % con reajuste igual a inflación | 0.99 en ambos escenarios (crudo 0.986301369863) | OK | math.txt:CHK/DAP-11a, CHK/DAP-11b |

## Pendientes

- D1 · Evidencia pendiente: el paquete no incluye salidas de calculadora, HTML, JSON-LD ni LLMS (matriz de seis superficies, R3). Tampoco se registró versión de Python ni hash de calc.py (R7). No se afirma coincidencia con ningún motor. Los vectores 1–5 quedan para ComplianceAgent.
- D2 · El paso 3, «Convierte las tasas a una misma base temporal», no indica si la conversión es simple o compuesta. EDGE|DAP-compuesto muestra 3,8683 % compuesto frente a 3,9452 % simple sobre 180/365, y eso cambia el resultado real. El ejemplo sí declara tasas simples. Falta decidirlo en el cuerpo del texto.

Veredicto R6 · CONDITIONAL
