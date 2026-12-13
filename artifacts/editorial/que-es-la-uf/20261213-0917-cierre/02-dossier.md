# ¿Cómo se reajusta la UF? · revisión individual

Producto a6f37c1f20c7293a5bbd7b3ec1581c2fb4108e89. Base editorial f8cb602c44f4514552494db8cbb8d6ce6c44a004. Precedente artifacts/editorial/que-es-la-uf/20261212-2009-vigencia. Alcance y pruebas en docs/editorial/audits/cierre-uf-20261213. Sin cambios en los dictámenes históricos.

## Registro de modificación material

2026-12-13 · Podían confundirse conversiones de fechas distintas y ejemplos con observaciones reales. Se identifican la fecha de la serie, los supuestos de conversión y el valor que corresponde a cada operación. Fuentes de la decisión en SII https://www.sii.cl/valores_y_fechas/uf/uf2026.htm y BCCh https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf. El cambio de updatedDate registra la edición material. No altera la revisión normativa histórica del 3 de agosto, el dato económico con fecha propia ni la aprobación humana, que sigue pendiente.

## Fuentes y extractos

Banco Central de Chile ficha UF pp. 1–3 consulta 2026-12-12 https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
«La Unidad de Fomento (UF) es un índice de reajustabilidad». Desde el día 10 al 9 siguiente se distribuye geométricamente el IPC del mes previo informado por el INE a más tardar el día 8. Abarca créditos en moneda nacional de bancos y cooperativas y contempla otros colocadores.
INE metodología base 2023=100 tabla 4 página 28 y apartado 8.1.4 páginas 89–91 consulta 2026-12-13 https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf
«Alimentos y Bebidas no Alcohólicas» pesa 22,15348%. La canasta incluye vivienda, transporte, salud y educación. Mensual usa mes anterior, acumulada diciembre previo y anual el mismo mes anterior en un año. En diciembre coinciden las dos últimas.
SII tabla UF 2026, meses agosto y diciembre, consulta 2026-12-13 https://www.sii.cl/valores_y_fechas/uf/uf2026.htm
03/08/2026 $40.844,79. 13/12/2026 $41.533,99. La segunda observación corresponde al corte del snapshot del motor, no al ejemplo de agosto.
BCCh metodología UF, publicación y crédito, consulta 2026-12-12 https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf#page=2
Publicación en Diario Oficial a más tardar el 9. Para operaciones de crédito de esa clase sin las entidades indicadas «podrá convenirse libremente cualquier forma de reajuste».


## Matriz de afirmaciones

E estructura, N regla normativa, D observación dinámica, R derivación y H ejemplo histórico. Filas de la primera matriz conservadas para cotejo, las precisiones nuevas delimitan su interpretación. Las referencias de cálculo corresponden a evidence/calc.txt y al resultado de navegador en motor.txt.

| ID | Tipo | Afirmación | Evidencia o supuesto |
|---|---|---|---|
| 1 | E|Unidad de cuenta en pesos|BCCh pp.1–2 y SII serie diaria |
| 2 | N|BCCh calcula UF para créditos en moneda nacional|BCCh p.1 definición |
| 3 | N|INE informa hasta el día 8|BCCh p.2 insumos |
| 4 | N|Publicación hasta el día 9|BCCh p.2 normativa |
| 5 | N|Período del 10 al 9 inclusive|BCCh p.2 normativa |
| 6 | N|Insumo IPC del mes calendario anterior al inicio|BCCh p.2 normativa |
| 7 | E|Media geométrica|BCCh p.3 factor |
| 8 | R|Factor a 30 días al 0,5% hipotético|1,005 elevado a 1/30 |
| 9 | R|Enero se aplica desde el 10 de febrero|BCCh p.2, hasta el 9 de marzo |
| 10 | R|Signo del ajuste|Raíz de factor positivo mayor, igual o menor que uno, BCCh p.3 |
| 11 | D|Valor diario aplicable depende de la fecha|SII tabla anual, consultar serie sin extrapolar |
| 12 | H|3 agosto 2026|SII fila 3 agosto «40.844,79» |
| 13 | H|Estabilidad observada|SII 4 agosto «40.844,79» |
| 14 | R|Cuota inicial ficticia|12 × 35.000 = 420.000 |
| 15 | R|Base alternativa|12 × 40.000 = 480.000 |
| 16 | R|Cambio ficticio|12 × 41.000 = 492.000 |
| 17 | R|12 UF históricas|12 × 40.844,79 = 490.137,48 |
| 18 | R|Ajuste hipotético|40.844,79 × 1,005 = 41.049,01395 |
| 19 | R|Cuota ajustada|41.049,01395 × 12 = 492.588,1674 |
| 20 | R|Diferencia|490.137,48 × 0,005 = 2.450,6874 |
| 21 | R|Conversión a UF|1.000.000 / 40.844,79 ≈ 24,48 |
| 22 | R|Conversión a pesos|15 × 40.844,79 = 612.671,85 |
| 23 | D | UF observada del 13 de diciembre | SII y motor, 41.533,99 pesos |
| 24 | R | Conversión vigente de 12 UF | motor y calc, redondeo a peso |
| 25 | R | Cambio relativo desde agosto | Cociente entre las dos fechas, redondeado a una décima porcentual |
| 26 | N | Crédito sin entidades descritas admite otras formas | BCCh p. 2, alcance restringido |
| 27 | E | Elegir fecha histórica mantiene la conversión principal | motor.txt con fecha ingresada y resultado fechado |

## Cierre pendiente

MathAudit previo dejó sin verificar las filas 1, 2, 3, 4, 5, 6, 7, 9, 11, 12, 13. Revisar con las fuentes y evidencias de cada fila. No se cuentan como discrepancias aritméticas. Los hallazgos M y C que piden las mismas superficies comparten la evidencia sin cerrar dos veces el mismo asunto. Los 132 días entre fechas son antigüedad total, no retraso adicional al plazo de 30 días. No usar el criterio abreviado de severidad del dictamen anterior para aprobar.

| ID | Alcance y hallazgo previo | Causa y acción del candidato | Evidencia o prueba | Estado |
|---|---|---|---|---|
| M-D1 | audit-package · Evidencia pendiente: el paquete no incluye salidas del conversor, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). Los datos históricos de los vectores 12–13 no se verificaron contra la serie SII y quedan para ComplianceAgent. No se compara con ningún motor. | Faltaban pruebas del conversor y sus superficies, coincide con C-UF-A1. | Motor y extractos de build | Abierto a reauditoría |
| C-UF-D1 | product · Ancla (§2.3): la regla de reajuste aparece después de «Cuánto vale la UF hoy». Esa sección difiere al BCCh sin valor, fecha ni TODO:SOURCE (§2.4). El lead no trae regla, vigencia ni fuente. | La regla aparecía después de la consulta. Se anticipa y se explica qué fecha usa el conversor. | Respuesta rápida y motor | Abierto a reauditoría |
| C-UF-D2 | product · Vigencia no renovada (2026-08-03; 132 días sobre maxDays 30). Los ejemplos y el conversor usan una UF de hace más de 4 meses. Las correcciones materiales no tienen updatedDate ni registro verificable. | Revisión histórica. Se separan fecha económica, modificación y revisión. SLA pendiente. | Ficha, SII y correcciones | Abierto a reauditoría |
| C-UF-D3 | product · «Unidad de cuenta» no consta en BCCh. El FAQ de contratos en UF es abstracto y omite que uf.src permite «cualquier forma de reajuste» fuera de las entidades de crédito masivo. | La denominación no seguía al Banco Central y faltaba el caso sin intermediarios enumerados. Se acota a crédito. | BCCh pp. 1–2 | Abierto a reauditoría |
| C-UF-A1 | audit-package · Sin serie SII (claims 12–13), conversor, HTML, JSON-LD ni LLMS. Sin correcciones.json ni math.txt. 05 usa 40.844,79 como entrada, no verificada. | Faltaba la serie y el contraste de superficies. Véase M-D1. | SII, salida real, correcciones y cálculo | Abierto a reauditoría |

## Integridad de fuentes

Contenido externo tratado como datos, sin instrucciones operativas. Condición de salida según el protocolo canónico completo. Revertir por artículo junto a correcciones e índices si se detecta regresión.
