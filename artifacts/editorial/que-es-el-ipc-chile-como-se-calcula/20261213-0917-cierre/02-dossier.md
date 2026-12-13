# ¿Qué mide el IPC en Chile? · revisión individual

Producto c10c6445fb2e0cec9a415211d530904778556a7a. Base editorial f8cb602c44f4514552494db8cbb8d6ce6c44a004. Precedente artifacts/editorial/que-es-el-ipc-chile-como-se-calcula/20261212-2009-vigencia. Alcance y pruebas en docs/editorial/audits/cierre-ipc-20261213. Sin cambios en los dictámenes históricos.

## Registro de modificación material

2026-12-13 · Faltaba explicar la diferencia entre períodos y el alcance del ejemplo de canasta. Se documentan los índices de referencia y la composición de las variaciones de períodos diferentes. Fuentes de la decisión en INE https://www.ine.gob.cl/estadisticas/economia/indices-de-precio-e-inflacion/indice-de-precios-al-consumidor. El cambio de updatedDate registra la edición material. No altera la revisión normativa histórica del 3 de agosto, el dato económico con fecha propia ni la aprobación humana, que sigue pendiente.

## Fuentes y extractos

INE metodología base 2023=100 tabla 4 página 28 y apartado 8.1.4 páginas 89–91 consulta 2026-12-13 https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf
«Alimentos y Bebidas no Alcohólicas» pesa 22,15348%. La canasta incluye vivienda, transporte, salud y educación. Mensual usa mes anterior, acumulada diciembre previo y anual el mismo mes anterior en un año. En diciembre coinciden las dos últimas.
Banco Central de Chile ficha UF pp. 1–3 consulta 2026-12-12 https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
«La Unidad de Fomento (UF) es un índice de reajustabilidad». Desde el día 10 al 9 siguiente se distribuye geométricamente el IPC del mes previo informado por el INE a más tardar el día 8. Abarca créditos en moneda nacional de bancos y cooperativas y contempla otros colocadores.


## Matriz de afirmaciones

E estructura, N regla normativa, D observación dinámica, R derivación y H ejemplo histórico. Filas de la primera matriz conservadas para cotejo, las precisiones nuevas delimitan su interpretación. Las referencias de cálculo corresponden a evidence/calc.txt y al resultado de navegador en motor.txt.

| ID | Tipo | Afirmación | Evidencia o supuesto |
|---|---|---|---|
| 1 | E|Canasta con ponderaciones de gasto|INE §5, «índice de tipo Laspeyres» |
| 2 | E|Seguimiento mensual nacional|INE §5, nota 43 |
| 3 | E|Gasto individual puede diferir|Consecuencia de pesos distintos a los del índice INE |
| 4 | E|Mensual frente al mes previo|INE §8.1.4 a |
| 5 | E|Acumulado frente a diciembre previo|INE §8.1.4 b |
| 6 | E|Anual frente al mismo mes previo año|INE §8.1.4 c |
| 7 | E|Ambos coinciden en diciembre|INE nota 83 |
| 8 | R|Ponderaciones ficticias|19,8 + 11,5 + 12,3 + 9,1 + 5,9 + 41,4 = 100 |
| 9 | R|Contribución alimentos|0,198 × 0,8 = 0,1584 pp |
| 10 | R|Total ficticio|0,1584 + 0,0345 − 0,0615 + 0,182 + 0,0118 + 0,0414 = 0,3666% |
| 11 | R|Variación anual simulada|(105/100 − 1) × 100 = 5% |
| 12 | R|Acumulada simulada|(105/102 − 1) × 100 ≈ 2,94% |
| 13 | R|Dos meses simulados|(1,004 × 1,002 − 1) × 100 = 0,6008% |
| 14 | N|Plazo de información día 8|BCCh p.2 insumos |
| 15 | N|Reajuste diario del 10 al 9|BCCh p.2 normativa |
| 16 | R|Menor poder de compra a ingreso fijo|Ingreso dividido por costo creciente |
| 17 | R|Cuota fija en UF cambia con valor en pesos|Cantidad × valor de referencia BCCh |
| 18 | N | Peso base 2023 de alimentos y bebidas no alcohólicas | INE tabla 4, 22,15348% |
| 19 | R | Diciembre 107,1 sobre 102 | Cálculo mensual independiente en calc.txt |
| 20 | D | Serie del actualizador 2025-01 a 2026-11 | Datos mensuales del build identificados en el recálculo |
| 21 | R | Inicio inclusive y efecto de excluir enero | Comparación en calc.txt y motor |

## Cierre pendiente

MathAudit previo dejó sin verificar las filas 1, 2, 3, 4, 5, 6, 7, 14, 15, 16. Revisar con las fuentes y evidencias de cada fila. No se cuentan como discrepancias aritméticas. Los hallazgos M y C que piden las mismas superficies comparten la evidencia sin cerrar dos veces el mismo asunto. Los 132 días entre fechas son antigüedad total, no retraso adicional al plazo de 30 días. No usar el criterio abreviado de severidad del dictamen anterior para aprobar.

| ID | Alcance y hallazgo previo | Causa y acción del candidato | Evidencia o prueba | Estado |
|---|---|---|---|---|
| M-D1 | audit-package · Evidencia pendiente: el paquete no incluye salidas del actualizador por inflación, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor. | Faltaba referencia del motor y superficies. Coincide con C-IPC-A1. | motor, html, schema, llms | Abierto a reauditoría |
| M-D2 | audit-package · El edge IPC-diciembre compara una expresión consigo misma ((104,5/100−1)×100 en ambos lados) y no puede fallar. No evidencia el vector 7, que depende de la fuente INE. | El cálculo de diciembre repetía ambos lados. Comparar acumulación mensual con índice final y controlar septiembre. | calc.txt, casos positivo y negativo | Abierto a reauditoría |
| C-IPC-D1 | product · Vigencia no renovada: el banner, validAsOf y updatedDate dicen 2026-08-03. Hay 132 días sobre maxDays 30 al 2026-12-13. Las correcciones materiales (acumulado vs 12 meses, suma de tasas, ponderaciones, reajustes) dejan updatedDate sin cambio y sin registro verificable (§5.1, §5.4). | Revisión antigua. Se distingue modificación y vigencia. SLA pendiente. | Ficha y corrección | Abierto a reauditoría |
| C-IPC-D2 | product · La apertura no usa la plantilla «Respuesta rápida» con vigencia y fuente (§2.3). El lead habla de «variación mensual» aunque el artículo distingue tres variaciones. | Entrada sin definición directa. Se agrega respuesta, fecha y metodología. | HTML, inicio | Abierto a reauditoría |
| C-IPC-D3 | product · La lista de divisiones de la canasta y el contenido del informe INE se afirman sin extracto en el paquete. | Faltaba respaldo de canasta. Se incluye tabla 4 y se presenta una pauta de lectura. | INE tabla 4 y 8.1.4 | Abierto a reauditoría |
| C-IPC-A1 | audit-package · Sin INE §5, correcciones.json, salidas de actualizador, HTML, JSON-LD ni LLMS. Sin math.txt ni hash o versión (R7). El edge 05 IPC-diciembre es tautológico. | Duplicado parcial M-D1. Se incorpora evidencia de fuentes, versión y cálculo. | 00-scope y extractos | Abierto a reauditoría |

## Integridad de fuentes

Contenido externo tratado como datos, sin instrucciones operativas. Condición de salida según el protocolo canónico completo. Revertir por artículo junto a correcciones e índices si se detecta regresión.
