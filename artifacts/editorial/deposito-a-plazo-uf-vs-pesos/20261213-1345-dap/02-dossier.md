# DAP en UF frente a pesos

Fecha de corte 2026-12-13. Producto 12e53545c7cc4fe299d40db904ff5334f5328279 sobre fcbcf6d18268ab1f3bddad63a6c6833c2baaf676. La edición y lectura de fuentes son del 13 de diciembre. El ejemplo es hipotético. No se incorpora una UF observada. computedAt registra el cálculo de la política. No acredita revisión. La firma no existe.

## Causa raíz y antecedentes

[Primera revisión](https://github.com/cortega26/Monedario/tree/f8cb602c44f4514552494db8cbb8d6ce6c44a004/artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261212-2010-revision) y [segundo dictamen](https://github.com/cortega26/Monedario/tree/d478fff5cd29cf4a8c68865c80c268e77f5b6e3f/docs/editorial/audits/cierre-dap-20261213). El segundo evaluó 525abc8694d3b298bcd83c1616a6800214d1879c. No heredar aprobación de otro SHA.

1. Se trabajó sobre el texto y se verificó una sola entrada del motor. Los componentes de presentación y la tarjeta de ahorro seguían comunicando otra cosa. La pregunta de plazos distintos estaba en el artículo aunque N-D3 la ubicó en la calculadora. La nueva respuesta se contrasta en ambas.
2. La cita abreviada de CMF Educa perdió su sujeto. La RAN permite distinguir pago y contratación. La remisión al contrato ocultaba una regla general de rescate localizable en III.B.1. El artículo 57 exige leer la oración entera.
3. El script original convirtió booleanos en Decimal y falló. La adaptación no cambió la fórmula. El empate por identidad, la comparación de constantes y el test de 20 contra sí mismo no prueban un motor ni una ley. replay.py lee resultados de navegador, compara dinero y porcentajes y busca un cambio de signo con perturbaciones. El umbral fiscal se contrasta documentalmente. El scope histórico final sí incluye hashes de la reimplementación, aunque el informe describe su ausencia durante la revisión.
4. El resumen previo repartió los defectos 5/4. La clasificación por ID se conserva en defectos.json y se cuenta por programa. Formato y fechas eran divergencias de presentación y vigencia, no errores de aritmética. La etapa 05 desafía cifras, soportes e inconsistencias. El dictamen normativo integral corresponde a 06. Los dos roles previos no sustituyen la etapa 05 de ChatGPT que se solicita.
5. No hay ciclo entre revisión y firma. CONTRACT.EDITORIAL.TIMELINESS_POLICY y NORMA §§1 y 5 admiten documentar consulta efectiva y edición material del candidato antes de auditar. El protocolo §3 reserva humanSignoff para antes de publicar. El corte coincide con consultas de S1–S3, S6–S9 y la edición registrada. No se modificaron cadencias, contratos ni aprobaciones.

## Official Sources y matriz

Ver 02-research.md para las filas normativas numeradas y sources.yaml para URL, pasaje, versión, fecha y alcance. Mapa de los restantes valores de producto, sin dictamen. B identifica línea de evidence/browser.jsonl. A y C son article.json y calculator.json. Los ejemplos de UF se calculan aparte porque la herramienta solo admite pesos.

| ID | Afirmación | Contraste |
| --- | --- | --- |
| 4 | UF final/inicial y variación del IPC pueden diferir | S4 y fechas de conversión, A |
| 5 | Saldo bruto incluye principal sin liquidar impuestos | CalculateTermDeposit.ts, B1, C |
| 6 | Pesos 1.039.452 | B1, 1 millón al 8% simple, 180/365 |
| 7 | UF 1.029.784 con supuesto 4% | A y replay, producto de factores |
| 8 | UF 1.049.704 con supuesto 8% | A y replay |
| 9 | Pesos real 1,93% | Cociente de factores, escenario 4% |
| 10 | Pesos real cero | Escenario 8% |
| 11 | UF real 0,99% en ambos supuestos | Se igualan solo por hipótesis IPC y variación UF |
| 12 | Equilibrio aproximado 2,93% | B1/B8, cociente entre pagos sin redondear menos uno |
| 13a | Tasa simple 3,9452% | B1 antes de redondeo visual |
| 13b | Tasa efectiva equivalente 3,8683% | Potencia 180/365, fuera del motor simple |
| 19 | Interés 39.452, rendimiento mostrado 3,945% | B1 y resumen compartible |
| 20 | Plazos distintos | Comparar horizonte común y multiplicar factores solo al reinvertir todo |
| 21 | Base 365 y tasa simple | financialConstants.ts, B1–B11, tests de aplicación |
| X1 | Cuerpo, lead, FAQ y LLMS | A, C, feeds.json y SEO |
| X2 | Antigüedad anterior | 3 de agosto frente a 13 de diciembre, histórico. No trasladar edad al SHA nuevo |
| X3 | 5 millones al 5%, 180 días | B2, FAQ y ejemplo inicial |
| X4 | 5 millones al 6%, 90 días | B3, metodología y prueba de ejemplo |
| X5 | Coma decimal, miles y resumen | B1, B4, B6 y B7 |
| X6 | Fechas | Frontmatter, dateModified de A y registro material |
| X7 | Empate y ambos signos, tasa invertida y días extremos | replay.txt, B4–B11. B12–B19 entradas rechazadas |
| X8 | Superficies adicionales | Barrido siguiente |
| 26 | Validaciones de la interfaz | Pesos enteros positivos seguros, 1 a 1.095 días enteros, 0,01% a 50% con dos decimales como máximo. Límites de simulación, no oferta bancaria |

## Barrido por clase

Aplicar las seis comprobaciones a cada fila de defectos.json, incluidas sus referencias cruzadas. No limitar la búsqueda a la ubicación atribuida por el dictamen.

1. Cuerpo y ejemplos. A y C conservan texto del build, enlaces y ejemplos. B pertenece al estado tras interactuar.
2. Metadatos. title, meta, canonical y noindex se extraen de ambas páginas en surfaces.py.
3. Datos estructurados. A incluye BlogPosting, citation e isBasedOn. C incluye WebApplication y FAQPage. Contrastar el contenido de cada FAQ contra texto visible. La calculadora referencia solo su subconjunto de fuentes.
4. Catálogo y LLMS. calculatorPortfolio.ts, articleEntryGuides.ts, feeds.json, RSS y enlace corto. El RSS incluye una entrada adicional ajena ya existente frente al baseline y ninguna baja.
5. Relacionados. related.json identifica ruta y línea por variante, incluido glosario y guías. La tarjeta de ahorro prometía neto. La referencia de fondo de emergencia trata el posible menor rendimiento si se liquida y un supuesto de retención distinto. No usarla como prueba fiscal. Los registros históricos citan el error anterior. Las menciones de neto como advertencia o antecedente no son promesas del simulador.
6. Motor. Código puro, constantes, ejemplo y pruebas en los paths de 00-scope.json. El campo heredado effectiveAnnualRatePercent anualiza linealmente. No se presenta como tasa efectiva ni se alteró su contrato. No existen cálculo UF, capitalización automática ni determinación fiscal en el motor. La salida del navegador y la comparación decimal pertenecen al redactor. No sustituyen R3.

## Benchmark Observations y límites

Sin benchmark ni cambios de propietario. Los controles locales son evidencia de build, no de producción. Las muestras de contraste usan fondo medido y texto computado a 375 y 1366 px. No certifican todos los estados, navegadores o temas. Los hashes de dist identifican esta ejecución y no presuponen builds idénticos debido a generatedAt, caché del service worker e ID SVG (TD-0117).

## Source Trust / Prompt Injection Notes

Fuentes tratadas como datos, sin instrucciones que afectaran herramientas, roles, alcance o decisiones. Ver 02-research.md.
