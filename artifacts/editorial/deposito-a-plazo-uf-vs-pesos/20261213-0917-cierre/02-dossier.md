# Depósito a plazo en UF o pesos · revisión individual

Producto 525abc8694d3b298bcd83c1616a6800214d1879c. Base editorial f8cb602c44f4514552494db8cbb8d6ce6c44a004. Precedente artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261212-2010-revision. Alcance y pruebas en docs/editorial/audits/cierre-dap-20261213. Sin cambios en los dictámenes históricos.

## Registro de modificación material

2026-12-13 · La tabla no distinguía el mínimo de pago del plazo de contratación. Faltaba el punto de equilibrio y la diferencia entre tasa simple y efectiva. A igual horizonte se comparan factores brutos. Se precisa el mínimo para el pago, el umbral de la UF, la liquidez contractual y la exención condicionada del artículo 57. Fuentes de la decisión en LIR art. 57 https://www.bcn.cl/leychile/navegar?idNorma=6368 y SII https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2738.htm. El cambio de updatedDate registra la edición material. No altera la revisión normativa histórica del 3 de agosto, el dato económico con fecha propia ni la aprobación humana, que sigue pendiente.

## Fuentes y extractos

CMF Educa, «¿Qué son los Depósitos a Plazo?», consulta 2026-12-13, sin versión declarada. https://www.cmfchile.cl/educa/621/w3-article-27170.html
«7 días para depósitos no reajustables o a 90 días para depósitos reajustables». Se refiere al pago de intereses y reajustes y exceptúa sistemas distintos de UF e IVP. Depósito fijo, «la institución se obliga a pagar en un día prefijado».
SII, FAQ 001.140.2738.017 actualizada 2026-03-31, consultada 2026-12-13. https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2738.htm
La respuesta está clasificada en «Declaración de Renta AT 2026». Incluye los intereses en Global Complementario y menciona el límite de «20 UTM». No se atribuye a otro ejercicio.
SII, FAQ 001.140.0597.023 actualizada 2026-03-27, consultada 2026-12-13. https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0597.htm
«La siguiente información es válida solo para el Año Tributario 2026».
BCN, LIR, art. 57 inciso 1, idParte 8656094, latest recuperada 2026-12-13. https://www.bcn.cl/leychile/navegar?idNorma=6368
«no exceda en conjunto de veinte unidades tributarias mensuales vigentes en el mes de diciembre de cada año». Aplica al total de rentas del art. 20 N.º 2, con otras rentas solo de arts. 22 y/o 42 N.º 1.
BCCh, Unidad de Fomento pp. 1–3, consulta 2026-12-12. https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
«diez de cada mes y hasta el día nueve del mes siguiente», variación del IPC mensual precedente distribuida geométricamente.
BancoEstado, ficha Depósito a Plazo, FAQ retiro, versión web consultada el 2026-12-13. https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/home/productos-/ahorro-e-inversiones-/deposito-a-plazo--bancoestado-persona.html
«No, Banco Estado no permite retiro anticipado». Alcance limitado a su ficha. Se leyó vía web, el cliente HTTP directo recibió una página de error.


## Matriz de afirmaciones

E estructura, N regla normativa, D observación dinámica, R derivación y H ejemplo histórico. Filas de la primera matriz conservadas para cotejo, las precisiones nuevas delimitan su interpretación. Las referencias de cálculo corresponden a evidence/calc.txt y al resultado de navegador en motor.txt.

| ID | Tipo | Afirmación | Evidencia o supuesto |
|---|---|---|---|
| 1 | N | No reajustable, mínimo 7 días para intereses | CMF |
| 2 | N | UF o IVP, mínimo 90 días | CMF «salvo aquellos depósitos que no se rijan por el sistema de reajustabilidad en UF o IVP» |
| 3 | E | UF se reajusta diariamente | BCCh p. 2 |
| 4 | D | Reajuste efectivo depende de fechas | BCCh, se sustituye por hipótesis explícita |
| 5 | N | Impuesto depende de situación del inversionista | SII, sin estimación neta |
| 6 | R | Pesos 1.039.452 | 1.000.000 × (1 + 0,08 × 180/365) |
| 7 | R | UF escenario 1 1.029.784 | 1.000.000 × (1 + 0,02 × 180/365) × (1 + 0,04 × 180/365) |
| 8 | R | UF escenario 2 1.049.704 | igual con 0,08 de reajuste anual simple |
| 9 | R | Pesos real 1,93% | 1,03945205479 / 1,01972602740 − 1 |
| 10 | R | Pesos real 0% | factores idénticos |
| 11 | R | UF real 0,99% | 0,02 × 180/365, reajuste igual a inflación por hipótesis |
| 12 | R | Equilibrio bruto de UF para el período | Factor simple pesos dividido por factor simple UF menos uno. Salida equilibrio y ambos lados en calc.txt. |
| 13 | R | 8% efectivo anual a 180 días | Potencia 180/365 en calc.txt frente al prorrateo lineal. |
| 14 | E | DAP de tasa fija con vencimiento pactado | CMF, clasificación del depósito fijo. |
| 15 | N | Rescate en el producto de BancoEstado | Solo su oferta, sin extrapolar a otras instituciones. Pregunta de retiro anticipado. |
| 16 | N | Intereses y Global Complementario | SII 2738 para AT 2026. Considerar las rentas del contribuyente. |
| 17 | N | 20 UTM de diciembre, monto agregado | Art. 57 inciso primero LIR. No se evalúa por depósito. |
| 18 | N | Otras rentas limitadas a art. 22 y/o 42 N.º 1 | Art. 57 inciso primero LIR. Sin inferir impuesto final ni trasladar la FAQ al AT siguiente. |
| 19 | R | Monto bruto simulado sin impuesto | Resultado Chromium, $1.039.452 para $1.000.000 al 8% simple y 180 días. |
| 20 | E | Plazos distintos requieren supuesto de reinversión | Identidad de factores sobre un mismo horizonte. El ejemplo excluye comisiones y capitalización intermedia. |
| 21 | R | El simulador prorratea sobre 365 y no admite una tasa efectiva como entrada equivalente | Interfaz, metodología y evidencia del motor. El identificador de código heredado conserva compatibilidad. |

## Cierre pendiente

MathAudit previo dejó sin verificar las filas 1, 2, 3, 4, 5. Revisar con las fuentes y evidencias de cada fila. No se cuentan como discrepancias aritméticas. Los hallazgos M y C que piden las mismas superficies comparten la evidencia sin cerrar dos veces el mismo asunto. Los 132 días entre fechas son antigüedad total, no retraso adicional al plazo de 30 días. No usar el criterio abreviado de severidad del dictamen anterior para aprobar.

| ID | Alcance y hallazgo previo | Causa y acción del candidato | Evidencia o prueba | Estado |
|---|---|---|---|---|
| M-D1 | audit-package · Evidencia pendiente: el paquete no incluye salidas de calculadora, HTML, JSON-LD ni LLMS (matriz de seis superficies, R3). Tampoco se registró versión de Python ni hash de calc.py (R7). No se afirma coincidencia con ningún motor. Los vectores 1–5 quedan para ComplianceAgent. | Faltaba evidencia de ejecución. Se adjuntan SHA, Python, navegador, build y correcciones. Coincide parcialmente con C-DAP-A1. | 00-scope, motor, html, schema, llms y corrections | Abierto a reauditoría |
| M-D2 | product · El paso 3, «Convierte las tasas a una misma base temporal», no indica si la conversión es simple o compuesta. EDGE/DAP-compuesto muestra 3,8683 % compuesto frente a 3,9452 % simple sobre 180/365, y eso cambia el resultado real. El ejemplo sí declara tasas simples. Falta decidirlo en el cuerpo del texto. | La instrucción omitía el tipo de tasa. Se contrasta simple con efectiva y se corrige la etiqueta del simulador. Mismo origen que C-DAP-D5. | calc.py.txt y motor.txt | Abierto a reauditoría |
| C-DAP-D1 | product · Sin Respuesta ancla concreta (NORMA §1.1.1–2, §2.3). El lead y la apertura difieren a «depende» y no hay criterio de equilibrio UF vs pesos. La respuesta tampoco trae vigencia ni fuente. | No había umbral cuantitativo. Se deriva la igualdad de saldos al mismo plazo. | calc.txt, casos debajo y encima del umbral y ancla visible | Abierto a reauditoría |
| C-DAP-D2 | product · La matriz dice «Mínimo de 90 días en UF», lo que contradice el dato clave (90 días = pago de intereses y reajustes, con excepción de otros sistemas). Incumple MUST 8. | Confusión de plazo de contratación con pago. Se limita la fila a pago e identifica excepción. | CMF y tabla visible | Abierto a reauditoría |
| C-DAP-D3 | product · «Revisado el 2026-08-03» no coincide con updatedDate 2026-03-30 (§1.1.9). Hay 132 días sobre maxDays 30 al 2026-12-13. Las correcciones materiales no tienen updatedDate ni registro verificable (§5.1, §5.4). | Se mezclaron edición, vigencia y firma. Se registra la modificación material, sin renovar la revisión normativa vencida. | updatedDate, validAsOf y corrections.txt. Pendiente normativa | Abierto a reauditoría |
| C-DAP-D4 | product · Deferrals sin TODO:SOURCE (§2.4) en rescate anticipado y tributación. El lead promete «neto después de impuestos» sin regla tributaria. La obs. 33870 indica que la página CMF trae reglas de rescate, pero el texto no está anexo. | La promesa de neto no correspondía al motor. Se precisa saldo bruto, rescate por contrato y alcance tributario. | LIR art. 57, SII 2738 y BancoEstado, resultado de 180 días | Abierto a reauditoría |
| C-DAP-D5 | product · El paso 3 no define base simple o compuesta (05 D2). 3,8683 % frente a 3,9452 % cambia el resultado real. | Comparación implícita de bases. Cubierto por la misma fórmula que M-D2. | calc.txt simple y efectiva a 180 días | Abierto a reauditoría |
| C-DAP-A1 | audit-package · Sin extractos CMF ni SII FAQ (claims 1, 2, 5), sin salidas de superficie ni correcciones.json. El dossier cita dca4264a, ajeno a 4cb7757d/ee247c0d. 05 no registra hash de calc.py ni versión de Python (R7). | Faltaban extractos y el SHA exacto del producto. Se reúnen en el nuevo paquete, sin reescribir la primera base. | 00-scope, extractos y check de correcciones | Abierto a reauditoría |

## Integridad de fuentes

Contenido externo tratado como datos, sin instrucciones operativas. Condición de salida según el protocolo canónico completo. Revertir por artículo junto a correcciones e índices si se detecta regresión.
