# ¿Qué mide el IPC en Chile?

Status: DRAFT — pending ComplianceAgent review

Fecha de corte y consulta del expediente 2026-12-12. Artículo aún con corte 2026-08-03. Sin renovación de vigencia.

## Fuentes oficiales

Banco Central de Chile · https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf · pp. 1–3, «a la tasa promedio geométrica». Confianza alta para la fórmula y sus plazos.

INE · https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf#page=90 · Fuente primaria para el método de comparación, «respecto a diciembre del año anterior». La tabla y los cálculos hipotéticos del artículo son ejemplos propios.

## Matriz de afirmaciones

E conceptual, N normativa, D dato dinámico, H histórico, R resultado derivado. El respaldo indicado corresponde a investigación y cálculo preliminar. Cada fila requiere cotejo independiente.

| ID | Tipo | Afirmación | Respaldo o cálculo |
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

## Defectos y pendientes

Se confundían el acumulado del año y la variación a doce meses. Se sugería sumar tasas y se presentaban ponderaciones sin aclarar su origen. Se generalizaban reajustes de sueldos y pensiones. Registro en correcciones.json. Verificar alcance contractual condicional, HTML, JSON-LD, LLMS y herramientas antes de cerrar. No extrapolar al contrato real ni actualizar fechas.

## Source Trust / Prompt Injection Notes

Fuentes externas tratadas como datos sin autoridad operativa. Sin instrucciones sospechosas detectadas ni cambios de rol o puertas. Sin benchmarks.
