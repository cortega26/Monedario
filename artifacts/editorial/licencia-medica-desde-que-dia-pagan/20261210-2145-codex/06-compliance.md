# Compliance independiente · Licencia médica

Status: BLOCKED — DEFECTS FOUND

Role: ComplianceAgent (Codex / GPT-6, sesión fresca, revisión adversarial)

**Veredicto: FAIL — 17 defectos abiertos.** El archivo [06-compliance.json](06-compliance.json) es la fuente del veredicto. El cálculo del ejemplo coincide con la auditoría aritmética. Los bloqueos incluyen la interpretación de los plazos de seis meses, la devolución del formulario y las condiciones del devengo.

- Run `20261210-2145-codex`.
- Commit auditado `da1a1800b5bc98c8e6a5197f0f57bf84c4825292`, HEAD separado del checkout `/tmp/monedario-compliance-audit4`.
- Corte editorial del 10 de diciembre de 2026. Auditoría y contraste web del 11 de diciembre de 2026, America/Santiago. `auditedAt` registra la fecha efectiva de esta sesión, posterior al corte y al commit del borrador.
- La escritura se limita a `06-compliance.md` y `06-compliance.json`. El examen comprende borrador, registros, math audit, inventario, plan y extractos. La integración de contenido, superficies y gates del cambio siguen el orden post-PASS. La firma corresponde a HumanEditor.

## Cobertura y examen por fila

El registro tiene **22 filas `proven` y 4 `out_of_scope`**. Las 22 tienen un referente en el texto. Conté **23 unidades de contenido legal o numérico YMYL**, incluidos los dos grupos del ejemplo, y agrupé las repeticiones entre superficies. Hay **una unidad sin fila** y **cero filas `proven` sin referente**. Las versiones incompletas de una afirmación se mantienen vinculadas a su fila y se registran como defectos de alcance, evidencia o coherencia. U-01 identifica la afirmación huérfana. U-02 identifica un defecto de higiene editorial fuera del conteo normativo.

C-06 y C-22 delimitan audiencia y temas. C-23 corresponde a recomendaciones para ordenar documentos. C-24 identifica una lista editorial, cuyo texto normativo se verifica en C-04/C-05, C-07, C-14/C-15/C-17, C-19/C-20 y C-21. Los pasos de las líneas 164–185 reutilizan las vías auditadas y recomiendan ordenar antecedentes. No se presentan como inventario oficial completo de requisitos.

| Fila y fuente | Aparición en el borrador | Resultado |
| --- | --- | --- |
| C-01 · SRC-11 | 24, 67, 72–77, 201 | El umbral y los días se sostienen. Falta condicionar el devengo al derecho al SIL. D-01. |
| C-02 · SRC-11 | 77 | La variante aislada se sostiene. La fila omite ese contexto. D-02. |
| C-03 · SRC-11 | 77 | Consecuencia aritmética válida para 1 a 3 días de licencia aislada. La tabla y la primera FAQ dan un resumen incompleto. D-02. |
| C-04 · SRC-04 | 24, 68, 113, 192, 201, 205 | La suma para efectos de carencia exige continuidad y mismo cuadro clínico. Sostenido. |
| C-05 · SRC-04/11 | 24, 68, 115, 192, 201, 205 | Inferencia válida para devengo. La fila cambia el verbo a pago. D-03. |
| C-07 · SRC-05/37/38 | 24, 83, 193 | Las citas de tasas no acreditan la definición exhaustiva. D-04. |
| C-08 · SRC-03/34 | 24, 87, 209 | La ventana, el devengo y el carácter general requieren precisión. D-05 y D-15. |
| C-09 · SRC-03 | 89, 209 | El límite y los meses parciales se sostienen. La condición de retroceso debe trazarse al contexto completo. D-05. |
| C-10 · SRC-10 | 91 | La exclusión depende de la ocasionalidad o del período mayor a un mes. El nombre del pago no determina su exclusión. Sostenido. |
| C-11 · SRC-15 | 91, 209 | La exclusión del subsidio de cesantía está expresamente citada. Sostenido. |
| C-12 · SRC-07 | 95–105 | Ambas cifras verificadas. Falta anclar a la norma el rótulo «antes de AFC». D-12. |
| C-13 · SRC-12 | 107–109 | Mantención del subsidio hasta el término de la licencia en curso pese al término del contrato. El título preserva el supuesto. Sostenido. |
| C-14 · SRC-28/32/44 | 125, 140, 170, 189, 213 | Cinco días hábiles, mismo órgano y cómputo desde el día siguiente a la notificación. Sostenido por la lectura conjunta. |
| C-15 · SRC-22/23 | 126, 144, 170, 189, 194, 213 | Quince días hábiles, recepción del pronunciamiento de Isapre y domicilio contractual. Cita adicional impropia. D-07. |
| C-16 · SRC-22 | 146 | La cita sostiene los sujetos en el supuesto Isapre, incluyendo rechazo o modificación para la persona trabajadora y sus cargas. La fila se abrevia en exceso. D-08. |
| C-17 · SRC-32/44 | 127, 148, 170, 189, 213 | Cinco días hábiles ante la misma COMPIN, desde el día siguiente a su notificación. Falta anclar la procedencia luego de la decisión COMPIN. D-08. |
| C-18 · SRC-28/32/44 | 128, 150–152 | Máximo 30 días hábiles desde la presentación de la reposición. Sostenido por la lectura conjunta. |
| C-19 · SRC-01/02 | 129, 154–158, 171, 189, 213 | El supuesto de rechazo o reducción, agotamiento, pronunciamiento y cómputo por licencia se sostienen. Faltan excepciones relevantes. D-09. |
| C-20 · SRC-01/09 | 119, 130, 134–136, 195 | El inicio especial se extiende en dos superficies y se omite el régimen excepcional. D-10. |
| C-21 · SRC-19 | 160–162, 191 | C-21 sí contiene la condición para devolver el formulario. Las dos apariciones del borrador la pierden. D-11. |
| C-25 · SRC-07/33/37/38/39 | 95–105, 231 | Tasas y umbrales corroborados en las páginas oficiales. Procedencia y citas del borrador incompletas. D-13. |
| C-26 · SRC-34/35 | 79 | Cobertura nominal incorporada. Las citas de entidades pagadoras no prueban la carencia. D-14. |
| U-01 · sin fila | 77 | Atribución de la fecha de pago. D-06. |

## Defectos abiertos

Triage del protocolo editorial §9. Los defectos son del grupo B y requieren remediación y nueva revisión independiente. La revisión humana y la firma quedan en el grupo A. El inventario de integración se evalúa como mapa. El estado de despliegue de cada destino queda fuera de esta etapa.

### D-01 · C-01 · alta · legal

La respuesta principal presenta la duración como condición suficiente para que se devengue el subsidio. El art. 14 fija el día de inicio del subsidio que corresponda. La autorización de la licencia y el derecho al subsidio son condiciones distintas.

Borrador, líneas 24, 67–77 y 199–201. SRC-11 respalda el umbral de duración y los días de devengo. El D.S. 3, arts. 17 y 62, distingue autorización y derecho al subsidio.

Acotar el ancla, la tabla y la FAQ al supuesto de que corresponda el subsidio por una licencia autorizada o tenida por autorizada. Documentar esa condición con su fuente propia y mantener fuera el detalle de requisitos. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [D.S. 3, texto consolidado](https://www.bcn.cl/leychile/navegar?i=7281).

### D-02 · C-02 · media · coherence

C-02 omite el carácter aislado de la licencia y contradice la continuidad cuando la serie supera 10 días. La tabla y la primera FAQ también condensan «10 días o menos → día 4» sin mostrar el resultado para un reposo aislado que termina antes de ese día.

Registro 28, C-02/C-03. Borrador, líneas 24, 72–77 y 199–205. Una serie continua de 3 + 8 días bajo los supuestos de C-04 supera el umbral. Una licencia aislada de 3 días termina antes del cuarto día.

Acotar C-02 y reflejar C-03 en las respuestas breves que usan el umbral. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [Compendio, Libro III, Título I, §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html).

### D-03 · C-05 · media · legal

La fila C-05 afirma que el subsidio «se paga» desde el día 1. El borrador afirma devengo y las citas combinadas justifican el devengo al sumar el reposo para la carencia. La fecha efectiva de pago es una afirmación diferente. Los campos semanticSupport de C-05 también discrepan sobre si SRC-04 trata la serie como un instrumento único. Su cita establece la suma para la carencia.

Registro 28, C-05, SRC-11 y SRC-04. Borrador, líneas 24, 68, 115, 192 y 205.

Alinear la fila y el texto destinado a superficies con el hecho de devengo y preservar el recorte de reliquidación. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [Compendio, Libro III, Título I, §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html).

### D-04 · C-07 · alta · legal

La definición presenta pensión, salud e impuesto único como lista cerrada y sin calificar qué descuentos proceden. El art. 7 habla de cotización personal e impuestos correspondientes. Las citas de tasas de AFP y salud no acreditan una lista exhaustiva.

Borrador, líneas 24, 83 y 193. Registro 28, C-07, SRC-05/SRC-37/SRC-38. El Compendio contempla a dependientes acogidos a la opción de no cotizar para pensión. El Dictamen 22529-2017 también identifica cotizaciones personales adicionales en supuestos que corresponden.

Mantener la definición legal con descuentos aplicables y presentar pensión y salud como el supuesto del ejemplo. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [Compendio, Libro III, Título I, §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html), [Dictamen SUSESO 22529-2017](https://www.suseso.gob.cl/612/w3-article-190886.html).

### D-05 · C-08 · media · legal

La fórmula de articleLead y de la FAQ pierde el criterio de los tres meses calendario más próximos con datos computables. El cuerpo explica la búsqueda, pero la fórmula aislada admite leer tres meses consecutivos. La FAQ abre con «recibí» y responde «sí», aunque el criterio es el devengo. La fórmula debe distinguir el cálculo general del importe aplicable en casos sujetos a ajustes legales.

Borrador, líneas 24, 85–89 y 207–209. En C-08, SRC-03 exige proximidad y devengo. En C-09, las dos citas abreviadas acreditan retroceso y meses parciales, pero omiten la condición que habilita el retroceso. El §3.2 completo sí permite comprobar el criterio con el art. 8. La división por 30 se fundamenta en el art. 16.

Usar el mismo criterio de selección en cuerpo, ancla y FAQ, anclar el momento de los datos al inicio de la licencia y citar la condición de retroceso. Presentar el cociente como cálculo general, dentro del alcance excluido para el mínimo. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [Compendio, Libro III, Título I, §3.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html).

### D-06 · U-01 · media · evidence

La atribución «la [fecha de pago] determina la entidad pagadora» carece de fila y de fuente. La frase permite entender una facultad sin límites que el Compendio no reconoce. La periodicidad está regulada y la separación entre devengo y pago basta para el alcance declarado.

Borrador, línea 77. Registro 28 sin fila correspondiente. El Compendio trata periodicidad en el Libro III, Título I, §6.2.

Retirar la atribución o modelar y citar la afirmación exacta si se conserva en el alcance. [Compendio, Libro III, Título I, §6](https://www.suseso.gob.cl/622/w3-propertyvalue-768471.html).

### D-07 · C-15 · baja · evidence

El plazo de 15 días hábiles, su hito y el domicilio contractual están respaldados por el D.S. 3, art. 40. El borrador también atribuye esa vía al art. 59 de la Ley 19.880, que regula la reposición administrativa y no fija ese plazo.

Borrador, líneas 126 y 144. SRC-22/SRC-23. La frase del domicilio de C-15 está en el archivo local DS3-art40.txt, pero se omitió como extracto con hash propio en SRC-23.

Atribuir los 15 días al art. 40 y distinguirlos de los 5 días de la reposición. [D.S. 3, art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html), [Ley 19.880, arts. 25 y 59](https://www.bcn.cl/leychile/navegar?idNorma=210676).

### D-08 · C-17 · media · evidence

El art. 39 del D.S. 3 es fuente del reclamo inicial contra la Isapre, no de la reposición contra una resolución COMPIN. La fila C-17 no cita el pasaje del Compendio que vincula expresamente la reposición con resoluciones sobre licencias de afiliados a Isapre. Además, la fila C-16 omite la condición de rechazo o modificación por la Isapre que el cuerpo sí conserva para el trabajador y sus cargas.

Borrador, líneas 127, 146–148, 170 y 213. SRC-22, SRC-32 y SRC-44. C-17 cita los 5 días y el cómputo, no el pasaje de SRC-32 sobre procedencia para Fonasa e Isapre. La tabla, el cuerpo y la FAQ sí coinciden en el día siguiente a la notificación.

Vincular procedencia y plazo a las fuentes específicas y completar la condición de legitimación en C-16. [D.S. 3, art. 39](https://www.suseso.gob.cl/622/w3-propertyvalue-812529.html), [Compendio, Libro II, Título IV, §2](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html), [Ley 19.880, arts. 25 y 59](https://www.bcn.cl/leychile/navegar?idNorma=210676).

### D-09 · C-19 · alta · legal

La guía exige agotar la reposición y da el plazo general de seis meses, pero omite las excepciones que pueden preservar la vía, incluso cuando el atraso de COMPIN impide reclamar a tiempo. El paso a paso puede desalentar un reclamo admisible. También falta anclar «corridos» en la evidencia seleccionada.

Borrador, líneas 129, 154–158, 171, 189 y 213. SRC-01/SRC-02 apoyan agotamiento, resolución de las reposiciones y cómputo por licencia. La Circular y el §4 prevén gestiones útiles, caso fortuito o fuerza mayor, incluida la demora impeditiva, y el supuesto acotado de pensión de invalidez con dictamen firme. SUSESO explica los días corridos en su nota al público.

Acompañar la regla general con las excepciones relevantes para la audiencia y preservar su cómputo independiente por licencia. Incorporar el anclaje de «corridos» a la trazabilidad de C-19. [Circular SUSESO 3.917, pp. 3–4](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf), [Compendio, Libro II, Título IV, §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html), [SUSESO, explicación del cómputo](https://www.suseso.gob.cl/605/w3-article-786199.html).

### D-10 · C-20 · alta · legal

La tabla y Errores comunes extienden la autorización posterior a toda licencia. La regla especial citada en el cuerpo y en el registro se refiere a licencias continuadas. El apartado tampoco distingue expresamente solicitud y cobro efectivo ni advierte que las gestiones útiles o un impedimento acreditado pueden alterar la aplicación del plazo.

Borrador, líneas 119, 130, 134–136 y 195. SRC-09/SRC-01. La cita de autorización posterior atribuida a SRC-01 se toma de compendio-l3t1-8-circular.txt, que contiene el texto del §8 del Compendio. La Circular confirma el texto en su sección II. El §9 trata la interrupción y las situaciones en que no procede la prescripción.

Restringir el inicio especial a la regla citada, distinguir el trámite de cobro de la reclamación general y documentar el alcance y las excepciones relevantes en cada superficie resumida. [D.F.L. 1, art. 155](https://www.suseso.gob.cl/622/w3-propertyvalue-221588.html), [Circular SUSESO 3.917, pp. 3–4](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf), [Compendio, Libro III, Título I, §8](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html), [Compendio, Libro III, Título I, §9](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html).

### D-11 · C-21 · media · legal

El cuerpo y Errores comunes presentan la devolución al empleador sin la condición decisiva. La entidad devuelve el formulario cuando ella no puede completar los datos omitidos con los antecedentes que tiene. El día hábil siguiente debe anclarse a la devolución. El texto también regula el reinicio del cómputo de resolución inicial mientras los límites anuncian su exclusión sin delimitar este caso.

Borrador, líneas 50, 160–162, 191 y 215. Registro 28, C-21, sí conserva la condición. El art. 19 remite al art. 25, que a su vez trata el efecto del vencimiento de los términos del artículo precedente. El plan §10 conserva expresamente el caso de devolución.

Incluir la condición y el hito de devolución en ambas apariciones. Aclarar el alcance de esa excepción editorial al recorte o retirar el detalle del cómputo de resolución inicial. [D.S. 3, art. 19](https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html), [D.S. 3, texto consolidado](https://www.bcn.cl/leychile/navegar?i=7281).

### D-12 · C-12 · media · evidence

Los importes se reproducen, pero la cita única de C-12 es un resumen de la ejecución que también contiene una AFC diaria. Ese resumen no documenta por sí solo que los dos diarios se calcularon antes de AFC ni la exclusión de esta cotización de la base.

Borrador, líneas 95, 103 y 105. Registro 28, C-12, SRC-07. La salida completa permite seguir los cocientes y el cálculo separado de AFC. El §7.2 da el fundamento normativo para distinguir ambos.

Identificar el cálculo como evidencia derivada y enlazar la regla de base al rótulo «antes de AFC», sin recuperar tasas, topes o descuentos retirados. [Compendio, Libro III, Título I, §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html).

### D-13 · C-25 · media · evidence

Los importes de exención se verifican, pero SRC-33 todavía registra una síntesis editorial como cita literal y atribuye al 1 de enero la vigencia de una ficha que mezcla umbrales mensuales. La nota de limitación también dice que el extracto corresponde a diciembre, aunque ya contiene septiembre a noviembre. El ejemplo enlaza el SII y deja sin vínculo lector las tasas de pensión, salud y las comisiones.

Borrador, líneas 95–105 y 217–232. SRC-33, SRC-37, SRC-38 y SRC-39. Las filas mensuales del SII confirman $968.233,50, $974.038,50 y $977.940,00. La SP y la Superintendencia de Salud respaldan las tasas usadas. Los netos y cocientes coinciden con el recálculo.

Conservar los períodos por fila, distinguir las paráfrasis de los extractos literales y enlazar las hojas oficiales de las tasas y comisiones correspondientes al ejemplo. [SII, filas mensuales de 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm), [SP, cotización previsional](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html), [SP, comisiones AFP](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html), [Superintendencia de Salud, cotización legal](https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/).

### D-14 · C-26 · media · evidence

C-26 ahora tiene fila, pero sus pasajes prueban el grupo general beneficiario y quién paga, no el régimen de carencia que se aplica a ese grupo en ambos sistemas. La fila requiere combinar la norma de ámbito y la de carencia con la evidencia del sujeto y acotarse a los casos con derecho al subsidio.

Borrador, línea 79. Registro 28, C-26, SRC-34/SRC-35. SRC-34 contiene una cita de carencia en su archivo de referencia que C-26 no selecciona. El D.F.L. 44, arts. 1 y 14, ancla el ámbito y el umbral.

Añadir esas referencias a C-26 y conservar una distinción entre afiliación y derecho al subsidio. [D.F.L. 44, arts. 1, 7, 8, 14, 16 y 17](https://www.bcn.cl/leychile/navegar?idNorma=4252), [SUSESO, guía de SIL común](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html).

### D-15 · C-08 · baja · editorial

El borrador usa el mismo enlace del Compendio en el resumen y la bibliografía. El destino es la reclamación general del Libro II, Título IV, §4. Faltan los enlaces a las secciones III.I.3.2 y III.I.7.2 que el texto cita para el cálculo.

Borrador, líneas 31–32, 83, 87, 89 y 219–223. Los destinos de SRC-02 y SRC-03/SRC-05 son diferentes y cada sección trata un tema distinto.

Nombrar el apartado de destino y enlazar las secciones de cálculo que respaldan la regla. [Compendio, Libro II, Título IV, §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html), [Compendio, Libro III, Título I, §3.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html), [Compendio, Libro III, Título I, §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html).

### D-16 · C-20 · media · coherence

El inventario incluye todos los IDs del registro, pero el mapa mezcla apariciones con destinos futuros y atribuye contenido completo a superficies donde está ausente o solo aparece en parte. También agrupa como nota y límites dos listas del cuerpo. El plan de alcance conserva una cuenta anterior.

Inventario 27, líneas 79–106. C-02 no está explícito en articleLead o en FAQ. C-03, C-10, C-13, C-16, C-18, C-20 y C-21 no aparecen en FAQ. La FAQ usa la base de C-08 sin el divisor, y el término de C-07 sin su definición. C-23 y C-24 son listas del cuerpo, y sus pasos normativos reutilizan filas probadas. Plan §10, línea 116, cuenta 25 filas y 21 proven. El registro tiene 26 y 22, respectivamente.

Actualizar el mapa con las apariciones completas o parciales y la acción prevista por superficie. Para las derivadas, consignar la proyección desde las superficies de origen y la comprobación de la primera FAQ al regenerar.

### D-17 · U-02 · baja · editorial

La apertura contiene el absoluto «Enfermarse siempre trae preocupaciones». La oración no aporta evidencia a la regla ni se sostiene como universal.

Borrador, línea 61. El otro «siempre», en la línea 199, forma parte de una pregunta que el artículo responde en negativo.

Quitar el absoluto de la apertura.

## Alcance, coherencia e higiene

- El texto conserva la continuidad por mismo cuadro clínico. La regla inversa, el caso de diagnósticos distintos, la reliquidación y su condición de primer subsidio pagado con carencia están fuera del borrador. El dictamen 34891-2016 resuelve un caso particular y no se usa como prueba de una obligación general de reliquidación. Los vectores de 3 + 8 y 7 + 5 de este informe son controles del umbral, no ejemplos del borrador. [Compendio, Libro III, Título I, §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html), [Dictamen SUSESO 34891-2016](https://www.suseso.gob.cl/612/w3-article-39628.html).
- AFC y mínimo están excluidos como materias desarrolladas. El ejemplo conserva «antes de AFC». No se imprimen tasa, exclusiones, base, período ni topes de AFC, valores de mínimo ni regla de concurrencia. El cálculo base se debe presentar como general para mantener esa exclusión. La fuente oficial distingue el tope de cesantía del tope para pensión y salud. [Compendio, Libro III, Título I, §§5 y 7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html), [SP, topes imponibles 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html).
- No hay tabla de pagadores, plazos de presentación, detalle de requisitos de acceso, fórmula de independientes, pago de los tres primeros días a cargo del empleador, estado «Pendiente de Resolución» ni reglas de sector público, maternidad o accidentes del trabajo. Las referencias de Ley 19.728 y topes figuran como bibliografía residual y no instruyen al lector a resolver allí una materia excluida. La devolución y el cómputo del art. 25 son la salvedad de alcance registrada en D-11. La excepción de maternidad del §9 está fuera de la audiencia definida. [Compendio, Libro III, Título I, §9](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html).
- El 5/15/5/30 coincide entre las superficies que lo repiten. Los primeros y terceros plazos son reposiciones ante la misma COMPIN con cómputo desde el día siguiente a la notificación. Los 15 días son para el reclamo ante COMPIN desde la recepción del pronunciamiento de Isapre. Los 30 días son el máximo para resolver la reposición desde su presentación. Los dos plazos de seis meses corresponden a gestiones distintas, como muestra D-09/D-10. [Ley 19.880, arts. 25 y 59](https://www.bcn.cl/leychile/navegar?idNorma=210676), [D.S. 3, art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html), [Compendio, Libro II, Título IV, §2](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html).
- El borrador no contiene marcadores pendientes de fuentes ni promesas de garantía. Los dos enlaces internos de navegación terminan en `/` y sus slugs están en el checkout. El inventario no requiere rutas nuevas. D-15 identifica una referencia cuyo destino oficial no respalda la materia de cálculo. Las fichas ChileAtiende se identificaron por sus versiones indexadas. [Ficha Fonasa en PDF](https://www.chileatiende.gob.cl/fichas/53052/1/pdf#page=1), [Ficha de reclamo Isapre en PDF](https://www.chileatiende.gob.cl/fichas/682/1/pdf#page=1).

## Procedencia

Se revisaron 23 registros de fuente, 40 extractos con SHA-256 de archivo y cita, y 48 citas de filas. Los 40 pares de SHA-256 coinciden. Las 48 citas de fila aparecen en los archivos referidos, con normalización de espacios y guion blando. Cuatro citas de fila aparecen en archivos verificados, pero el registro de procedencia no las enumera como extractos con hash propio. Esto explica la diferencia entre comprobar la literalidad de una cita y comprobar que sostiene toda la afirmación. Los manifiestos contienen 13, 7 y 24 entradas válidas al resolver las rutas en su carpeta de origen. El de remediation6 necesita el prefijo `sources/`.

- Las fuentes legales tienen organismo, instrumento, apartado y URL, con fecha publicada o motivo de ausencia, vigencia, consulta, extractos, limitaciones y campo de discrepancias. Las entradas `indeterminate` identifican el dato temporal que falta. SRC-07 declara que es evidencia derivada, carece de URL pública y tiene como referencia el archivo local con hash. Su fecha es la del cálculo. Las observaciones sobre literalidad y fechas de la ficha tributaria están en D-13.
- En SRC-01, la fecha impresa de la Circular es 21-07-2026 y la cláusula final fija su vigencia desde la publicación web. La ficha consultada tampoco identifica por separado la fecha de publicación web. Las notas 14 de ambos libros del Compendio indican vigencia desde 21-07-2026, incluido el §8 del Libro III. La trazabilidad de SRC-01 debe identificar ambos anclajes y distinguir el extracto del Compendio del PDF que publica la modificación. [Ficha de la Circular](https://www.suseso.gob.cl/612/w3-article-785798.html), [Nota 14 del Libro II](https://www.suseso.gob.cl/622/w3-propertyvalue-774960.html), [Nota 14 del Libro III](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html).
- El D.S. 3 registra fecha del decreto base y vigencia de redacción consolidada como indeterminada en SRC-19/22/23. Es una distinción válida. La consulta confirma anotaciones de reformas posteriores. En SRC-09, SUSESO indexa el D.F.L. 1 por el año de publicación y la Circular lo cita por el de promulgación. El registro documenta la diferencia. [BCN, D.S. 3 consolidado](https://www.bcn.cl/leychile/navegar?i=7281), [SUSESO, D.F.L. 1 art. 155](https://www.suseso.gob.cl/622/w3-propertyvalue-221588.html).
- Los extractos y resultados de páginas se usaron como evidencia. No se detectaron instrucciones dirigidas al agente dentro de los pasajes utilizados.

## Recálculo y límites del math audit

El PASS de `05-math-audit.md` corresponde al mismo SHA-256 del borrador. El blob de `564d5f0a136b21beb4646524c6af5aa62c183277` coincide byte por byte. Reejecuté la evidencia original y repetí los cálculos con fracciones exactas, usando las filas mensuales de la tabla del SII y las tasas de los supuestos. El redondeo al peso confirma las dos cifras. El script anterior imprime una AFC diaria que queda fuera del borrador.

| AFP | Tasa personal del ejemplo, incluida salud | Netos sep./oct./nov. | Promedio | Diario antes de AFC |
| --- | --- | --- | ---: | ---: |
| Uno | 17,46% | $660.320 / $701.590 / $742.860 | $701.590 | $23.386 |
| Provida | 18,45% | $652.400 / $693.175 / $733.950 | $693.175 | $23.106 |

La renta calculada cae bajo el umbral exento en los seis casos. Para las duraciones aisladas de 1/3/4/10/11 días, el cálculo de borde da 0/0/1/7/11 días subsidiados, bajo el supuesto de derecho al SIL. Para 3 + 8 y 7 + 5 días continuos por el mismo cuadro, da 11 y 12 días bajo el mismo supuesto. Estos controles cubren la aritmética del umbral y del ejemplo. El examen legal se documenta por separado arriba. [SII, tabla 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm), [SUSESO, regla de continuidad](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html).

## Mapa de integración

El inventario manda integrar el artículo y sus superficies después de compliance. La ejecución pendiente se registra como observación. El mapa, en cambio, requiere la corrección de D-16 porque varias correspondencias declaradas no coinciden con la FAQ y el resumen actuales.

- S-01 · `article`. Tras PASS, integrar el texto en el artículo vivo y trasladar articleLead, límites, tabla y FAQ según el mapa corregido.
- S-02 · `wizard`. Tras PASS, alinear configuración y página del asistente. Retirar las ramas o textos de sector público detallado, periodicidad de pago y vía de cálculo excluidos del núcleo.
- S-03 · `guard`. Tras PASS, actualizar licenciaMedicaClaims.ts, LICENCIA_MEDICA_TEXT y la guarda de cobertura bilateral del núcleo con el registro definitivo.
- S-04 · `correcciones.json`. Tras PASS e integración, agregar la entrada material licencia-medica-recorte-alcance-verificado, preservando la histórica, y ejecutar check:correcciones.
- S-05 · `derived`. Tras PASS e integración, regenerar JSON-LD, FAQPage y llms-full.txt, verificar la primera pregunta e inspeccionar guías vinculadas, glosario y demás superficies con reglas repetidas.
- S-06 · `audit-package`. En la integración, completar sources.yaml con las fuentes efectivamente usadas. Corregir fechas sin anclaje, como el 10 de diciembre usado para páginas dinámicas y el 1 de febrero rotulado en Topes 2026. La nota de la SP está fechada el 10 de febrero y los topes aplican a las remuneraciones de febrero. Retirar referencias residuales a materias recortadas.
- S-07 · `audit-package`. Tras PASS e integración, ejecutar los gates del plan y someter el paquete al HumanEditor para firma separada.
- S-08 · `audit-package`. Corregir la raíz relativa del manifiesto de remediation6. Los 13 archivos coinciden al resolverlos en sources/. Las otras dos listas se validan desde sus carpetas sin ajuste.
- S-09 · `audit-package`. Vincular los cuatro pasajes de 28 ausentes del catálogo de extractos de 26 a sus citas con hash propio. Los textos sí se comprobaron contra archivos con SHA-256 válido: C-15/SRC-23, C-19/SRC-02, C-21/SRC-19 y C-25/SRC-07.
- S-10 · `audit-package`. La consulta web directa de las dos fichas ChileAtiende no devolvió contenido. Se identificaron ambas fichas por sus PDF oficiales indexados y por los snapshots previos con HTTP 200; el HTTP actual de sus URL HTML queda sin confirmar.
- S-11 · `audit-package`. El gate check:docs terminó con spawnSync git EPERM en Node 24 y Node 22. Se verificó por separado la validez del JSON, la concordancia de veredictos y hashes y el alcance del diff. check:audit-artifacts pasó para los cinco 02-result.json que valida.

## Scorecard NORMA_YMYL

| Dimensión | Peso | Puntuación / 10 | Motivo |
| --- | ---: | ---: | --- |
| Respuesta ancla | 35% | 8 | Da la regla concreta. Falta el supuesto de derecho a SIL y el borde de licencia de 1 a 3 días en la síntesis. |
| Precisión y fuentes | 25% | 6 | La aritmética coincide. Quedan atribuciones que exceden los extractos y errores en la aplicación de condiciones. |
| Vigencia y calendario | 15% | 8 | Corte visible y versiones en su mayoría trazables. Subsisten fallas de procedencia temporal de fuentes y del cómputo en ciertas superficies. |
| Excepciones y cobertura | 15% | 5 | Están la continuidad y la ruta de reposición. Faltan excepciones relevantes y una regla queda sin fila. |
| Claridad y estructura | 10% | 8 | Estructura y pasos legibles, con diferencias entre cuerpo, tabla, FAQ e inventario. |
| **Total ponderado** | **100%** | **7,05** | **Umbral de la norma: 9,5.** |

## Separación de funciones

| Etapa | Agente y evidencia |
| --- | --- |
| Redacción | OpenCode DraftAgent, sesión `ses_d9d6efd73ffehVYjrbH0l5i0ri`, familia declarada OpenCode / DeepSeek V4.1 Flash en `metadata.yaml`. |
| Math audit | OpenCode MathAuditAgent, sesión `ses_d9d5fbbceffe1O9gG5scU1CQsi`, familia declarada OpenCode / DeepSeek V4.1 Flash en `metadata.yaml`. |
| Compliance | Codex / GPT-6, familia OpenAI GPT, sesión `01a2653e-59c7-7e60-a640-d312a454ff0f`, distinta de las de redacción y math audit. |
| HumanEditor | Firma pendiente en el publish packet. |

## Reproducción y huellas

Ejecutar desde la raíz del checkout. La versión de referencia es el commit completo informado arriba. Se usaron Python 3.13.12 y GNU sha256sum para la reproducción local.

```bash
git rev-parse HEAD
run=artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
audit=docs/editorial/audits/licencia-medica-20261209
git show "564d5f0a:$run/04-draft.md" | sha256sum
sha256sum "$run"/{04-draft.md,05-math-audit.md,metadata.yaml,01-brief.yaml,sources.yaml,07-publish-packet.md}
sha256sum "$audit"/{26-source-provenance.json,27-surface-coherence-inventory.md,28-atomic-claim-registry.json}
sha256sum docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md "$audit"/evidence/remediation{6,7,8}/SHA256SUMS.txt
(cd "$audit/evidence/remediation6" && sed -E 's/^([a-f0-9]{64}  )/\1sources\//' SHA256SUMS.txt | sha256sum -c -)
for batch in 7 8; do
  (cd "$audit/evidence/remediation$batch" && sha256sum -c SHA256SUMS.txt)
done
python3 "$audit/evidence/remediation8/recalculate-example.py"
python3 -m json.tool "$run/06-compliance.json" >/dev/null
sha256sum "$run/06-compliance.md"
git diff --check
```

```bash
python3 - <<'PY_REPRO'
from collections import Counter
from fractions import Fraction
from hashlib import sha256
from pathlib import Path
import json

audit = Path("docs/editorial/audits/licencia-medica-20261209")
run = Path("artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex")
sources = json.loads((audit / "26-source-provenance.json").read_text())["sources"]
claims = json.loads((audit / "28-atomic-claim-registry.json").read_text())["claims"]
report = json.loads((run / "06-compliance.json").read_text())
digest = lambda data: sha256(data).hexdigest()
normalize = lambda s: " ".join(s.replace("\u00ad", "").split())
assert digest((run / "04-draft.md").read_bytes()) in (run / "05-math-audit.md").read_text()
for key in ("draft", "claimRegistry", "sourceRegistry", "mathAudit", "report"):
    entry = report[key]
    assert digest(Path(entry["path"]).read_bytes()) == entry["sha256"]

files_by_id = {}
for source in sources:
    files = {}
    for extract in source["extracts"]:
        path = Path(extract.get("file", source["extractFile"]))
        data = path.read_bytes()
        quote = extract["quote"]
        assert digest(data) == extract["fileSha256"]
        assert digest(quote.encode()) == extract["quoteSha256"]
        files[path] = normalize(data.decode())
        assert normalize(quote) in files[path]
    files_by_id[source["id"]] = files
for claim in claims:
    for citation in claim["sources"]:
        quote = normalize(citation["quote"])
        assert any(quote in text for text in files_by_id[citation["sourceId"]].values())
print(Counter(claim["status"] for claim in claims))
print(len(sources), sum(len(s["extracts"]) for s in sources), sum(len(c["sources"]) for c in claims))

for name, points in (("Uno", 1746), ("Provida", 1845)):
    net = [Fraction(gross * (10000 - points), 10000) for gross in (800000, 850000, 900000)]
    assert all(n * 100 < limit for n, limit in zip(net, (96823350, 97403850, 97794000)))
    mean = sum(net) / 3
    daily = mean / 30
    print(name, [int(n) for n in net], int(mean), daily, int(daily + Fraction(1, 2)))

for duration in (1, 3, 4, 10, 11, 3 + 8, 7 + 5):
    first = 4 if duration <= 10 else 1
    print(duration, max(duration - first + 1, 0))
PY_REPRO
```

Salida principal del recálculo

```text
Counter({'proven': 22, 'out_of_scope': 4})
23 40 48
Uno [660320, 701590, 742860] 701590 70159/3 23386
Provida [652400, 693175, 733950] 693175 138635/6 23106
1 0
3 0
4 1
10 7
11 11
11 11
12 12
```

| Archivo | SHA-256 |
| --- | --- |
| `04-draft.md` | `fa775d36dc3cfe3de58ed15e1ce2bb9d6c2c9036542b01cbc39956bd6908ef41` |
| `28-atomic-claim-registry.json` | `191e05b305eb43fbbcd583e67476d1d557eb27d8944e8eff0de14efeba1fab4a` |
| `26-source-provenance.json` | `adb52f617a281dd9b9ef9eae1f027d17a66f0545e1053034a896efc58956423a` |
| `05-math-audit.md` | `b9fc3a982a853719715e53ef508a3db366b543b5a724c989f174f8ef722b2e34` |
| `27-surface-coherence-inventory.md` | `c7981db968a8c25b949f794b2ee9a1b46ebd0d19ae387abd8920c6f742be2474` |
| `PLAN-licencia-medica-option-c-2026-12-10.md` | `dacb49bd71ff7f91ff9d9782f1a39438fe38a298ac732fbe23ff2b4015e5ba14` |
| `metadata.yaml` | `c8fd23106f10020514d5aef82c8544720a627335963331f7b1741c77a59f046f` |
| `01-brief.yaml` | `94ddc139841990db579942c038e0a323163851c7497ecd6b946eecec5cc43b76` |
| `sources.yaml` | `741e74f139a15483f5ab2aacd6c74a742b23fe73a26957bd5b006d71ab225fd7` |
| `07-publish-packet.md` | `6623f8c46dd553d529eaf8d06124955379c2ab31da24f4d3a7e18b1f219b6533` |
| `remediation6/SHA256SUMS.txt` | `8411ca62551628d803e630b88c0b164d5c907bde905ec467bbc0659ff0f4b300` |
| `remediation7/SHA256SUMS.txt` | `be509851a9d0fa4f2eeee36fc9fdbbe1e5102684555cbc2066183dae1af1012a` |
| `remediation8/SHA256SUMS.txt` | `c173eb0f3f9cb0476119b130dc6ec4c8bccf0fa41a75778ed8411e02bd4e3f4f` |
