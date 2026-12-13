# APV en Chile · revisión individual

Producto 1c2e5f0178f866e535f7c7e9d92f78ae25fdcb83. Base editorial f8cb602c44f4514552494db8cbb8d6ce6c44a004. Precedente artifacts/editorial/que-es-el-apv/20261212-2010-revision. Alcance y pruebas en docs/editorial/audits/cierre-apv-20261213. Sin cambios en los dictámenes históricos.

## Registro de modificación material

2026-12-13 · El límite de cotizaciones podía interpretarse como exclusión total. Faltaban excepciones del retiro y distinción entre valorizaciones. Se distingue la parte bonificable, la rebaja por vía de aporte y la tributación de retiros según requisitos. Fuentes de la decisión en DL 3500 arts. 20 L y 20 O https://www.bcn.cl/leychile/navegar?idNorma=7147 y LIR 42 bis https://www.bcn.cl/leychile/navegar?idNorma=6368. El cambio de updatedDate registra la edición material. No altera la revisión normativa histórica del 3 de agosto, el dato económico con fecha propia ni la aprobación humana, que sigue pendiente.

## Fuentes y extractos

BCN DL 3500 arts. 20 L y 20 O, versión consultada 2026-12-13 https://www.bcn.cl/leychile/navegar?idNorma=7147
«diez veces el total de cotizaciones efectuadas por el trabajador». Límite sobre el ahorro computable. 15% con máximo de 6 UTM de diciembre. A y B suman para 600 UF.
BCN LIR arts. 42 bis y 43, versión consultada 2026-12-13 https://www.bcn.cl/leychile/navegar?idNorma=6368
«cada inversión efectuada en el año deberá considerarse según el valor de la unidad de fomento en el día que ésta se realice». Planilla 50 UF al cierre mensual. Reliquidación directa con cupo de 600 UF de cierre menos planilla. Retiro actualizado con tasa incremental multiplicada por 1,1 más tres puntos salvo pensionados o habilitados según requisitos expresos. Retención 15%.
SII tabla mensual 2026 consulta 2026-12-13 https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm
Art. 43 en UTM mensuales. Exención hasta 13,5. Luego 4% hasta 30, 8% hasta 50, 13,5% hasta 70 y 23% hasta 90.
SII Guía Renta 2026 pp. 30–31 consulta 2026-12-13 https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf
En A se tributa por rentabilidad. Restitución desde la cuenta especial limitada por el saldo y el 15% del retiro.
SII Circular 51 de 2008 p.16 consulta 2026-12-13 https://www.sii.cl/documentos/circulares/2008/circu51.pdf
El ejemplo de sueldo empresarial de la circular contempla 6 UF por mes y 72 UF anuales. El candidato restringe su comparación a dependientes.
SP APV consulta 2026-12-13 https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9929.html
Ahorro voluntario complementario para aumentar o anticipar pensión.
SII oficio 1536 de 2002 consulta 2026-12-13 https://www.sii.cl/pagina/jurisprudencia/adminis/2002/renta/ja287.htm
Admite depósito directo superior al equivalente de 50 UF en un mes dentro del límite anual. Contraste histórico con art. 42 bis vigente.
SII FAQ 5883 consulta 2026-12-13 https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_5883.htm
La rentabilidad del ahorro retirado bajo la opción sin deducción inicial sigue el tratamiento de la cuenta de ahorro voluntario.
SII Circular 24 de 2023 consulta 2026-12-13 https://www.sii.cl/normativa_legislacion/circulares/2023/circu24.pdf
Explica la retención del 15% en contexto judicial específico. La referencia general del candidato es el artículo 42 bis N.º 3.
SP Compendio capítulo XI consulta 2026-12-13 https://www.spensiones.cl/portal/compendio/596/w3-propertyvalue-2929.html
Índice de tributación y bonificación. Para cuantificar y limitar el incentivo se usa directamente el DL 3500 art. 20 O.


## Matriz de afirmaciones

E estructura, N regla normativa, D observación dinámica, R derivación y H ejemplo histórico. Filas de la primera matriz conservadas para cotejo, las precisiones nuevas delimitan su interpretación. Las referencias de cálculo corresponden a evidence/calc.txt y al resultado de navegador en motor.txt.

| ID | Tipo | Afirmación | Evidencia o supuesto |
|---|---|---|---|
| 1 | E | APV complementa ahorro obligatorio | SP, AFP e instituciones autorizadas |
| 2 | N | Alternancia entre A y B | DL 3500 art. 20 L |
| 3 | N | 600 UF en conjunto | 20 L «por cada año calendario» |
| 4 | N | A sin rebaja inicial | 20 L letra a |
| 5 | N | Bonificación 15% con destino previsional | 20 O «al momento de pensionarse» |
| 6 | N | Depósito anual en cuenta especial | 20 O |
| 7 | N | 6 UTM de cierre | 20 O «31 de diciembre» |
| 8 | N | Base limitada a diez veces cotizaciones | 20 O, remisión al art. 17 |
| 9 | R | 40 UTM elegibles dan 6 UTM | 40 × 0,15 |
| 10 | N | Restitución menor entre 15% del retiro y saldo | 20 O |
| 11 | N | Retiro A, capital sin impuesto y rentabilidad tributable | Guía Renta 30–31 |
| 12 | N | B por empleador hasta 50 UF de fin de mes | LIR 42 bis N.º 1 |
| 13 | N | Depósito directo puede superar 50 UF | Circular 51 p. 16 |
| 14 | N | Reliquidación anual y descuento de lo usado | LIR 42 bis N.º 2 |
| 15 | D | UF del día de inversión y de cierre para tope | LIR 42 bis N.º 2, sin conversión fija |
| 16 | N | Retiro B no previsional sujeto a impuesto único | LIR 42 bis N.º 3 |
| 17 | N | Retención a cuenta 15% | LIR 42 bis N.º 3 |
| 18 | N | Marginal 23% sobre 70 hasta 90 UTM | LIR art. 43 |
| 19 | R | Comparar marginal con 15% | Solo incentivo inicial sobre aporte elegible, sin retiro ni costos |
| 20 | R | Solo cuenta una parte si se aportan 40 UTM y se cotizan 3 | 20 O y calc.txt. También cero y saturación. |
| 21 | N | Excepción a recargo y factor de B | LIR 42 bis N.º 3 y calc.txt |
| 22 | R | Cupo restante con 480 UF por planilla | 600 menos 480, mismas unidades |
| 23 | R | Marginal en límite y sobre él | Art. 43 y calc.txt |
| 24 | D | UTM de la ficha dinámica | Snapshot diciembre 2026. No sustituye fechas individuales. |
| 25 | R | Caso motor de aporte mixto | motor.txt y calc.txt con hipótesis de elegibilidad |
| 26 | N | Declaración y retención son distintas | 42 bis N.º 3, remisión al IGC |
| 27 | R | Impuesto simulado con descuentos sobre 1350000 | Caso sintético Habitat 11,27%, salud 7%, cesantía 0,6%. Comparación anual sin redondear cuotas, distinta del escenario de base ya líquida. |

## Cierre pendiente

MathAudit previo dejó sin verificar las filas 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19. Revisar con las fuentes y evidencias de cada fila. No se cuentan como discrepancias aritméticas. Los hallazgos M y C que piden las mismas superficies comparten la evidencia sin cerrar dos veces el mismo asunto. Los 132 días entre fechas son antigüedad total, no retraso adicional al plazo de 30 días. No usar el criterio abreviado de severidad del dictamen anterior para aprobar.

| ID | Alcance y hallazgo previo | Causa y acción del candidato | Evidencia o prueba | Estado |
|---|---|---|---|---|
| M-D1 | audit-package · Evidencia pendiente: el paquete no incluye salidas de calculadora APV, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor. Los vectores normativos quedan para ComplianceAgent. | Faltaba instrumentación. Se aporta navegador y ejecución reproducible. | motor, html, tool, schema, llms y calc | Abierto a reauditoría |
| M-D2 | audit-package · Los umbrales de 13,5, 30 y 50 UTM no están anclados a fuente (R2) y se marcaron PARAMETRO_NO_VERIFICADO en calc.py. Los resultados APV-mixB y APV-mixta dependen de ellos. tax() no cubre bases sobre 90 UTM. Esos edges no sustentan por sí solos las afirmaciones 18 y 19. | Parámetros sin anclaje. Se documentan tramos oficiales. | Art. 43 y tabla 2026 | Abierto a reauditoría |
| M-D3 | product · Posible ambigüedad en el cuerpo del texto: «600 UF al 31 de diciembre menos lo ya acogido por planilla» no indica en qué unidad se resta. En el modelo en pesos el resto es +16,1487 UF con UF creciente y −16,8639 UF con UF decreciente, y este último debería acotarse a 0. ComplianceAgent debe confirmar la lectura contra LIR 42 bis N.º 2. | Unidad ambigua. Ejemplo en UF homogéneas. | 480 + 120 UF y 42 bis N.º 2 | Abierto a reauditoría |
| C-APV-D1 | product · Vigencia contradictoria: la Respuesta rápida dice «corte 2026-03-12», pero validAsOf es 2026-08-03 y updatedDate 2026-03-12. Pasaron más de 30 días. Las correcciones materiales no tienen updatedDate ni registro verificable (MUST 8–9, §5.1). | Dos cortes contradictorios. Se conserva la revisión histórica. SLA pendiente. | Ficha y cuerpo HTML | Abierto a reauditoría |
| C-APV-D2 | product · El artículo trata las 10 veces las cotizaciones como umbral («para obtener esa bonificación… no pueden superar»). El texto 20 O («procederá respecto de… que no superen») admite también leerlo como tope. No hay norma de carácter general anexa, y el lector no sabe si pierde todo el bono o solo el exceso. | Umbral mal expresado. Limitar la parte elegible. | 20 O y casos 0, 3 y 4 | Abierto a reauditoría |
| C-APV-D3 | product · Excepciones omitidas que constan en los .src. Falta la fórmula de tasa del retiro B y la exención de recargos para pensionados (42 bis N.º3). Falta el tope de sueldos empresariales de 6 UF/mes y 72 UF/año (Circ. 51 p.16 (2)(c)). Los topes de B se presentan solo para dependientes y se menciona el Global Complementario sin delimitar (MUST 5). | Faltaban excepciones. Se incluye retiro B y se delimita a dependientes. Sueldo empresarial fuera del ejemplo. | 42 bis N.º 3 y Circular 51 p.16 | Abierto a reauditoría |
| C-APV-D4 | product · «Se declara y paga en abril del año siguiente» no figura en 42 bis, que dice «misma forma y oportunidad que el global complementario». Tampoco figura en la Guía pp.30–31. | Mes de pago sin respaldo. Remisión al IGC. | 42 bis N.º 3 | Abierto a reauditoría |
| C-APV-A1 | audit-package · Fuentes citadas por el artículo fuera del dossier y de los .src: Circular 24/2023, SII ja287 (2002) para topes, FAQ 5883, SII impuesto2026 y SP compendio 2929. No hay superficies, correcciones.json ni math.txt. El dossier cita dca4264a. 05 no registra el entorno (R7). | Fuentes accesorias ausentes. Confrontar con la norma y tabla. Mantener pendiente cualquier enlace sin extracto. | Extractos del dossier | Abierto a reauditoría |

## Integridad de fuentes

Contenido externo tratado como datos, sin instrucciones operativas. Condición de salida según el protocolo canónico completo. Revertir por artículo junto a correcciones e índices si se detecta regresión.
