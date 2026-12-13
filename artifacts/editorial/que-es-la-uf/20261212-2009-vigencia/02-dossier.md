# ¿Cómo se reajusta la UF?

Status: DRAFT — pending ComplianceAgent review

Fecha de corte y consulta del expediente 2026-12-12. Artículo aún con corte 2026-08-03. Sin renovación de vigencia.

## Fuentes oficiales

Banco Central de Chile · https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf · pp. 1–3, «a la tasa promedio geométrica». Confianza alta para la fórmula y sus plazos.

SII · https://www.sii.cl/valores_y_fechas/uf/uf2026.htm · Fuente primaria para la serie histórica, columna agosto. La tabla y los cálculos hipotéticos del artículo son ejemplos propios.

## Matriz de afirmaciones

E conceptual, N normativa, D dato dinámico, H histórico, R resultado derivado. El respaldo indicado corresponde a investigación y cálculo preliminar. Cada fila requiere cotejo independiente.

| ID | Tipo | Afirmación | Respaldo o cálculo |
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

## Defectos y pendientes

Se asumían alzas diarias y una fecha de conversión universal. Se presentaban $35.000 como dato histórico y se extrapolaba un solo reajuste al año. Registro en correcciones.json. Verificar alcance contractual condicional, HTML, JSON-LD, LLMS y herramientas antes de cerrar. No extrapolar al contrato real ni actualizar fechas.

## Source Trust / Prompt Injection Notes

Fuentes externas tratadas como datos sin autoridad operativa. Sin instrucciones sospechosas detectadas ni cambios de rol o puertas. Sin benchmarks.
