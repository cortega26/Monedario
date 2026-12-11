# Compliance independiente · licencia médica

**Veredicto: FAIL**. El veredicto autoritativo consta en [06-compliance.json](./06-compliance.json). El borrador requiere correcciones de contenido y evidencia antes de la integración. La revisión deja 31 defectos abiertos.

- **Rol y sesión.** ComplianceAgent, Codex (familia OpenAI GPT), sesión independiente identificada en este artefacto como `compliance-independent-20261210-2145-codex`.
- **Objeto.** Run `20261210-2145-codex`, checkout `/tmp/monedario-compliance-audit1`, commit `a533f76841f4afe3866a8281304b4afc650d08c7`, corte editorial 2026-12-10.
- **Límite.** Revisión estática del borrador, las fuentes y las superficies del checkout, con ejecución aislada del extractor FAQ. La validación de artefactos compilados y la firma de HumanEditor corresponden a etapas posteriores.

## Cobertura del borrador

Identifiqué **45 unidades** de contenido normativo o de aplicación cuantitativa de una norma. Conté una vez cada regla que reaparece en cuerpo, lead, tabla, FAQ o checklist y conservé la granularidad de las filas del registro para las 34 coincidencias nominales. Las 11 unidades adicionales son condiciones, valores de parámetros o reglas operativas sin fila propia ni contenido equivalente en el enunciado de una fila `proven`. El ejemplo numérico cuenta como aplicación de las reglas de cálculo.

| Indicador | Total |
| --- | ---: |
| Unidades del borrador | 45 |
| Filas etiquetadas `proven` en el registro | 34 |
| Filas etiquetadas `out_of_scope` | 5 |
| Unidades sin fila `proven` | 11 |
| Filas `proven` sin una ocurrencia nominal | 0 |

Una coincidencia nominal prueba presencia. Las filas con respaldo parcial o con una formulación diferente del texto aparecen con defecto en la matriz. Las filas C-33–C-35 declaran límites editoriales. C-36 cubre una lista de documentos sugeridos y C-37 agrupa los errores comunes. Esas dos etiquetas dejan fuera las afirmaciones normativas que sí aparecen en las listas y deben seguir el mapeo de la regla correspondiente. El consejo sobre un expediente ordenado y la instrucción de reunir antecedentes se trataron como orientación práctica, salvo los requisitos y efectos expresos de la reclamación SUSESO.

| Unidad sin fila | Borrador | Afirmación | Defecto |
| --- | --- | --- | --- |
| U-01 | 72, 88 | Extensión de carencia a independientes y a ambas afiliaciones | D-02 |
| U-02 | 54, 193 | COMPIN o Isapre fija días y monto, y la resolución fija lo impugnable | D-20 |
| U-03 | 118 | El período de descuento AFC se trata conjuntamente en continuadas | D-11 |
| U-04 | 118 | Sin ningún día de SIL no se descuenta AFC | D-11 |
| U-05 | 196 | Antecedentes a adjuntar a la reclamación general | D-16 |
| U-06 | 196 | Efecto de inadmisibilidad en el paso que pide adjuntar la resolución | D-16 |
| U-07 | 104–112 | Cotización obligatoria de pensión del 10% que usa el ejemplo | D-14 |
| U-08 | 104–112 | Cotización de salud Fonasa del 7% que usa el ejemplo | D-14 |
| U-09 | 104–112 | Comisión de AFP Uno del 0,46% para el período | D-14 |
| U-10 | 104–112 | Comisión de AFP Provida del 1,45% para el período | D-14 |
| U-11 | 104 | Aplicación del tramo exento de IUSC en los tres meses del ejemplo | D-14 |

## Verificación de las filas `proven`

Las líneas referencian `04-draft.md`. En las derivaciones, «sostiene» describe el alcance semántico del texto cotejado. Los defectos transversales de integridad y procedencia se detallan aparte.

| Fila | Líneas | Resultado del contraste |
| --- | --- | --- |
| C-01 | 24, 76, 81–88, 226 | Día 1/día 4 y umbral de diez días acreditados. La autorización y el alcance del devengo exceden la cita. D-01. |
| C-02 | 86, 138 | Primeros días sin SIL deducibles de iniciar el devengo en el cuarto día en una licencia aislada o serie que conserva carencia. El borde de reposos de menos de tres días se cubre en C-03. |
| C-03 | 86 | Cero días por aritmética de intervalos: el primer día subsidiable cae fuera de un reposo aislado de 1–3 días. Una continuación puede cambiar el resultado. |
| C-04 | 24, 77, 132, 138, 217, 226, 230 | §5 sostiene sumar para carencia si concurren continuidad temporal y el mismo cuadro clínico. |
| C-05 | 24, 77, 136, 226, 230 | La reliquidación de ambas licencias está acreditada en el expediente citado. Falta el puente a una obligación general sobre todo el período. D-03. |
| C-06 | 24, 77, 136, 226, 230 | El art. 14 no establece la condición de pago previo ni excluye toda reliquidación si el pago comenzó el día 1. D-04. |
| C-07 | 134, 230 | El dictamen completo sostiene la posibilidad para el caso acreditado y la intervención técnica de SUSESO. La cita recortada y la URL de procedencia no la demuestran por sí solas. D-05, D-24. |
| C-08 | 138 | La regla inversa exige el art. 14, la definición completa y una derivación explícita o un pronunciamiento que la aplique. D-06. |
| C-09 | 138 | El comparador 12 frente a 6 se reproduce. La fila debe acreditar la adición y ambas ramas del devengo. D-07. |
| C-10 | 5, 24, 92, 104, 218 | El art. 7 define la deducción en general. El desglose de pensión, salud e IUSC requiere evidencia adicional. D-08. |
| C-11 | 24, 96, 114, 234 | El art. 8 y SRC-34 sustentan los componentes y el divisor. El lead abrevia componentes, sujetos y el referente temporal. D-09. |
| C-12 | 98, 234 | §3.2 respalda hasta seis meses anteriores al inicio cuando faltan ingresos pertinentes, incluyendo meses parciales en la selección. La prosa pierde el anclaje de la ventana. D-09. |
| C-13 | 100 | El art. 10 respalda la exclusión de las remuneraciones de naturaleza ocasional o período superior a un mes. Los ejemplos se leen bajo esas condiciones. |
| C-14 | 100, 234 | El último inciso del art. 8 excluye el subsidio de cesantía. |
| C-15 | 104, 116–118, 238 | Las dos citas juntas distinguen la base del SIL de la retención posterior al subsidio. |
| C-16 | 116, 120, 236–238 | Base de la tasa y excepciones de forma contractual respaldadas en arts. 5 y 9 y §7.2. Faltan afiliación/ámbito y precisión sobre el período personal. D-10. |
| C-17 | 116–119, 238 | Mes anterior y remuneración pactada subsidiaria acreditados. Las condiciones de corte y la continuidad necesitan los párrafos completos, y el ajuste de la base se rige por el art. 8. D-11. |
| C-18 | 56–59, 120, 238 | Importes 90/135,2 UF verificados. Citas incompletas para fecha, fuente normativa y reajuste. D-12, D-25. |
| C-19 | 122 | El art. 17 respalda fórmula y concurrencia. Faltan el referente no remuneracional y uno de los dos sujetos de concurrencia. D-13. |
| C-20 | 94, 126–128 | El art. 15 sostiene la mantención hasta que termine la licencia en el ámbito del contrato de trabajo tratado en la sección. |
| C-21 | 104–116 | Resultados reproducidos con Decimal. La evidencia computacional no basta para acreditar los insumos regulatorios ni el hash del math audit. D-14, D-26. |
| C-22 | 146, 161–163, 195, 214, 242 | Entidad y evento respaldados. Falta art. 25 para unidad y cómputo de los días. D-15. |
| C-23 | 147, 165–167, 195, 214, 219, 242 | Art. 40 íntegro sustenta domicilio contractual, recepción y 15 días hábiles. Citas seleccionadas omiten el domicilio. D-15. |
| C-24 | 169 | Art. 39 sustenta trabajadores/cargas ante rechazo o modificación y empleador ante autorización improcedente o excesiva. |
| C-25 | 148, 171, 195, 214, 242 | §2 del Compendio sustenta vía, entidad y notificación. Hace falta el art. 25 para días hábiles y cómputo. D-15. |
| C-26 | 149, 173–175 | Art. 59 y Compendio §2 sustentan máximo y presentación. Hace falta el art. 25 para días hábiles. Los 30 días son para resolver la reposición. D-15. |
| C-27 | 179, 196, 242 | Agotamiento y pronunciamiento de todas las reposiciones interpuestas están respaldados. La regla práctica necesita distinguir el requisito del acto de la ausencia del documento. D-16. |
| C-28 | 150, 177–181, 214, 242 | Circular 3.917 y Compendio dan seis meses e inicio individual para rechazos o reducciones revisados por COMPIN. La tabla ensancha el rótulo y la cita abreviada no enuncia unidad corrida. D-17. |
| C-29 | 181–183 | El texto oficial acredita las excepciones. Las citas seleccionadas pierden el atraso de COMPIN y la fila abrevia condiciones de invalidez. D-17. |
| C-30 | 151, 155–159, 220 | Art. 155 y Compendio §8 acreditan seis meses desde el término y, para continuadas, cómputo individual con autorización posterior cuando corresponde. El checklist editorial debe conservar la excepción. D-18, D-25. |
| C-31 | 159 | §9 sostiene interrupción por gestión útil dentro de plazo. El impedimento para cobrar debe formar parte del supuesto de caso fortuito/fuerza mayor. D-18. |
| C-32 | 185–187, 216 | El segundo día hábil y el reingreso están en el art. 19. La instrucción al lector pierde el sujeto y la condición de la devolución. D-19. |
| C-38 | 104–112 | El script demuestra meses y AFP con datos fijos. La cita SII de diciembre no prueba la exención de septiembre–noviembre. D-14. |
| C-39 | 124 | El contraste oficial de remuneración de noviembre y UF confirma que el ejemplo queda bajo el tope. Una cita de 135,2 UF sin conversión no acredita la comparación. D-12, D-14. |

Fuentes contrastadas para los puntos principales de la matriz. [D.F.L. 44, texto consolidado](https://www.bcn.cl/leychile/navegar?idNorma=4252&idParte=&idVersion=), [SUSESO, adquisición del derecho](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html), [Dictamen 34891-2016](https://www.suseso.gob.cl/612/w3-article-39628.html), [SUSESO, reliquidación por carencia](https://www.suseso.gob.cl/606/w3-article-19931.html), [SUSESO, bases de cálculo](https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html), [SUSESO, guía SIL](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html), [Ley 19.728](https://www.bcn.cl/leychile/navegar?i=184979), [SUSESO, cotizaciones AFC](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html).

Fuentes para vías y cómputos. [D.S. 3, art. 19](https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html), [art. 39](https://www.suseso.gob.cl/622/w3-propertyvalue-812529.html), [art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html), [Ley 19.880](https://www.bcn.cl/leychile/navegar?idNorma=210676), [SUSESO, reposición COMPIN](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html), [SUSESO, reclamación general](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html), [Circular 3917](https://www.suseso.gob.cl/612/w3-article-785798.html), [SUSESO, prescripción](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html), [SUSESO, gestiones útiles y fuerza mayor](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html).

## Coherencia de plazos, cifras y alcance

- **Tres vías con anclajes diferentes.** Los 5 días hábiles de reposición se relacionan con la notificación del acto COMPIN. Los 15 días hábiles del reclamo Isapre parten de la recepción de su pronunciamiento. Los 30 días hábiles son el máximo para resolver la reposición desde su presentación. El uso repetido de 5/15/30 es numéricamente consistente en el borrador. D-15 documenta lo que falta para que la tabla sea operativa.
- **Dos plazos de seis meses.** La reclamación general ante SUSESO y la prescripción para impetrar el SIL son vías distintas vinculadas en la Circular. En continuadas se computa cada licencia individualmente. La autorización posterior tiene un tratamiento expreso en la prescripción. El atraso que impide el reclamo, el agotamiento y la subsanación corresponden a la vía SUSESO. C-31 trata la interrupción por gestión útil para el cobro y el impedimento para ejercerlo. El borrador pierde parte de estas condiciones en la tabla y los pasos prácticos.
- **Materia retirada.** El cuerpo recortado eliminó la tabla de pagadores, requisitos de acceso, plazos de ingreso y resolución inicial, tope cuantificado de pensión/salud, remuneración del empleador en carencia y estado «Pendiente de Resolución». Menciona maternidad, accidentes y sector público como límites. El segundo día hábil de devolución quedó expresamente en el plan, y los 30 días corresponden a reposición. Las remisiones de ChileAtiende tienen respaldo por las fichas oficiales en PDF. El acceso a las dos URL HTML abreviadas quedó sin confirmación con la herramienta consultada. [ChileAtiende, ficha 53052](https://www.chileatiende.gob.cl/fichas/53052/1/pdf), [ChileAtiende, ficha 682](https://www.chileatiende.gob.cl/fichas/682/1/pdf).
- **Higiene.** `rg` no encontró marcadores pendientes ni garantías en el borrador. Los dos enlaces de navegación internos terminan en `/`. La ruta del recurso `heroImage` identifica un archivo AVIF. El «siempre» de la pregunta FAQ se responde en negativo. El «siempre» de la apertura es retórico. La frase sobre ausencia de toda reliquidación y la frecuencia de fallos por expedientes incompletos se registran como D-04 y D-22.

| Concepto | Uno | Provida |
| --- | ---: | ---: |
| Neto septiembre | $660.320 | $652.400 |
| Neto octubre | $701.590 | $693.175 |
| Neto noviembre | $742.860 | $733.950 |
| Promedio | $701.590 | $693.175 |
| SIL diario antes de AFC, exacto | $23.386,333… | $23.105,833… |
| SIL diario antes de AFC, redondeado | $23.386 | $23.106 |

- **Impuesto y AFC.** Los topes exentos mensuales de septiembre, octubre y noviembre son $968.233,50, $974.038,50 y $977.940,00. Los seis netos quedan por debajo y también quedan por debajo los tres imponibles. Con contrato indefinido afecto y base de $900.000, 0,6% da $5.400 mensuales y $180 por día de reposo bajo los supuestos del ejemplo. El cargo por día de reposo no equivale al cargo efectivo por cada día pagado si hay carencia. [SII, tablas mensuales](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm), [SP, pensión y comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9893.html), [Superintendencia de Salud, cotización legal](https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/).
- **Topes y mínimo.** Con la UF de $41.439,89 del 30-11-2026, 135,2 UF equivalen a $5.602.673,128. El imponible máximo del ejemplo queda por debajo. El mínimo de referencia para el contraste es $356.815 ÷ 60 = $5.946,92 redondeado a dos decimales, sobre ingreso mínimo no remuneracional. Ambos SIL diarios del ejemplo lo superan. [Resolución Exenta 236/2026](https://www.bcn.cl/leychile/navegar?idNorma=1221709), [SII, UF 2026](https://www.sii.cl/valores_y_fechas/uf/uf2026.htm), [Ley 21.830, art. 3](https://www.bcn.cl/leychile/navegar?idNorma=1225354).
- **Días.** La simulación de casos aislados de 1, 3, 4, 10 y 11 días devuelve 0, 0, 1, 7 y 11 días subsidiables, respectivamente, bajo la regla de devengo y con los demás presupuestos satisfechos. Para 7 y 5 devuelve 6 días si son independientes y 12 si forman una serie continua. El cómputo no demuestra por sí mismo el tratamiento de una liquidación previa.
- **MathAudit.** El resultado registrado en el archivo previo es `PASS`. D-26 prueba que esa constancia no cubre el hash final. Los importes del checkout actual se recalcularon en esta sesión de compliance. H1–H3 mencionan redacciones previas, H4 señala la trazabilidad del tope y H5 se limita a un monto ilustrativo posterior a AFC. El recálculo tampoco acredita por sí solo el criterio legal de la reliquidación.

## Procedencia y superficies

Los **44 archivos** de los manifiestos remediation6/7/8 verificaron sus hashes (13, 7 y 24). En las 24 entradas de procedencia, los 35 hashes de archivo coinciden y los 35 extractos aparecen en los archivos tras normalizar blancos y Unicode NFC. El problema de identidad es específico del valor de `quoteSha256` y de pasajes seleccionados. Las limitaciones documentadas sin fecha acreditada se aceptan como `indeterminate`. D-25 identifica datos de publicación, vigencia o versión que requieren corrección con evidencia. BCN indica promulgación del D.F.L. 1 en 2005 y publicación el 24-04-2006. Las dos notas oficiales del Compendio fijan vigencia desde el 21-07-2026 para sus respectivas modificaciones, independientemente de que se documente la publicación web de la Circular. [BCN, D.F.L. 1](https://www.bcn.cl/leychile/Navegar?idNorma=249177&idParte=8653801&idVersion=), [Compendio Libro II, nota 14](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html), [Compendio Libro III, nota 14](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html), [SP, nota informativa de topes](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html).

El inventario 27 acertó en la rama pública, la periodicidad y el reclamo de cálculo. La lectura del asistente encontró además el pagador abreviado en el resultado largo. La guarda y su prueba exigen afirmaciones retiradas en el recorte. La nueva corrección material debe cubrir el cambio al integrar, sin reescribir la rectificación histórica. El extractor FAQ omite la primera pregunta por la combinación de consumo de blancos antes del primer H3 y descarte del primer bloque. La lectura estática de `llms-full.txt.ts` confirma que reproduce fuente y descripción del artículo vivo. D-27 a D-30 detallan las acciones de integración y comprobación. Las menciones localizadas en la cartola AFP, el contenido de Fonasa y los enlaces de finiquito, seguro de cesantía y hubs se revisaron en su contexto. No se encontró allí otra réplica operativa de las reglas retiradas de este artículo.

## Defectos abiertos

Los identificadores U-* corresponden a la tabla de unidades sin fila. Los defectos del paquete o de varias superficies sin un claim principal llevan `N/A` en el registro estructurado.

### D-01 · evidence · alta

La cita del art. 14 acredita el umbral y el inicio del devengo. La autorización y la duración relevante necesitan una segunda cita, y el resumen debe distinguir el día que genera derecho de la fecha en que se deposita. El texto presenta la autorización y la duración como suficientes sin acotar la regla a licencias que dan derecho al SIL.

**Evidencia y cierre requerido.** 04-draft.md:23–24,76,81–88,226. SRC-11, D.F.L. 44 art. 14. La Circular 3.917 distingue autorización previa y pago cuando corresponde. Remediar con el art. 14 y una cita separada de autorización y de derecho al SIL.

### D-02 · evidence · alta

La extensión de la regla a independientes y afiliaciones Fonasa/Isapre es una afirmación normativa sin fila proven. C-33 solo delimita público lector. El Título I del Compendio y el D.F.L. 44 citado por sí solos no acreditan la extensión.

**Evidencia y cierre requerido.** 04-draft.md:72,88. 28-atomic-claim-registry.json C-33. Verificar y registrar el puente del D.F.L. 1/2005 art. 149, el Compendio L.III T.II y las condiciones del ámbito. Acotar la guía si falta un anclaje.

### D-03 · legal · alta

La orden de recalcular dos licencias en un expediente no acredita reliquidar todos los subsidios de cualquier serie por superar 10 días. El borrador oscila entre el período, dos liquidaciones y la carencia pagada en la primera. El ejemplo de una primera licencia de hasta tres días expone un caso en que hubo carencia y cero días pagados.

**Evidencia y cierre requerido.** 04-draft.md:24,77,132–138,226,230. SRC-25, Dictamen 34891-2016, núm. 3. Sustentar la regla general con el Compendio y el criterio SUSESO de recuperación de días. Delimitar qué se corrige y cuándo, incluido el caso sin pago previo.

### D-04 · evidence · alta

La cita del art. 14 fija el cuarto día. No acredita la condición de haber pagado el primer subsidio con carencia ni el absoluto de que no hay nada que reliquidar cuando ya se pagó desde el día 1.

**Evidencia y cierre requerido.** 04-draft.md:136,230. SRC-11. La FAQ 19931 de SUSESO aborda la corrección de carencia previa. Acotar cualquier conclusión a ese concepto y verificar el efecto del recálculo con jurisprudencia aplicable.

### D-05 · evidence · media

El fragmento registrado dice que los diagnósticos del expediente pertenecían a un mismo cuadro. Omite la identificación de diagnósticos diferentes y la revisión por profesionales de SUSESO, que sostienen las dos partes del enunciado.

**Evidencia y cierre requerido.** 04-draft.md:134,230. SRC-25, Dictamen 34891-2016, núms. 1 y 2. Citar conjuntamente ambos pasajes y atribuir el criterio al caso clínico verificado.

### D-06 · evidence · media

La cita parcial de §5 manda sumar cuando hay continuidad y un mismo cuadro. La aplicación individual para la situación inversa requiere el art. 14 y la definición completa de continuidad, o un pronunciamiento directo. Además, «cada licencia […] tiene sus 3 primeros días» desborda licencias de uno o dos días.

**Evidencia y cierre requerido.** 04-draft.md:86,138. SRC-04 C-08. Registrar una derivación explícita con las premisas y contar únicamente días de reposo existentes.

### D-07 · evidence · media

El fragmento citado solo acredita el día 1 cuando una licencia supera diez días. No acredita sumar dos instrumentos ni el comparador de seis días. El artículo deja implícito que seis corresponde a evaluarlas como dos licencias independientes con derecho a SIL.

**Evidencia y cierre requerido.** 04-draft.md:138. SRC-11, C-09. Anclar unidad de cómputo en SRC-04 y ambas ramas del art. 14 en SRC-11. Identificar el supuesto del comparador y conservar (7−3)+(5−3)=6.

### D-08 · evidence · media

La cita de cotización personal e impuestos correspondientes no identifica por sí sola pensión, salud e impuesto único. La descripción usa base neta como si fuese la base completa y omite el SIL previo que sí admite el cuerpo.

**Evidencia y cierre requerido.** 04-draft.md:5,24,92,96,234. SRC-05, Compendio L.III T.I §7.2 y D.F.L. 44 arts. 7–8. Incorporar citas específicas del desglose y alinear el resumen con C-11.

### D-09 · coherence · media

«Hasta 6 meses hacia atrás» deja sin anclaje la ventana en el cuerpo y la FAQ. El lead tampoco fija el mes de inicio como referencia para los tres meses anteriores ni menciona el SIL previo.

**Evidencia y cierre requerido.** 04-draft.md:24,96,98,234. SRC-03, Compendio L.III T.I §3.2. Precisar la ventana de meses anteriores al inicio y la condición de meses sin ingresos pertinentes. Alinear el lead con la fórmula de dependientes privados.

### D-10 · legal · alta

Contrato indefinido por sí solo no activa el descuento personal. Faltan el ámbito de personas afectas a la Ley 19.728, las exclusiones del art. 2 y la precisión por obra, trabajo o servicio en la enumeración. El límite de once años procede del art. 9, mientras SRC-26 figura solo como art. 5.

**Evidencia y cierre requerido.** 04-draft.md:116–120,238. SRC-05, SRC-26, ley19728-arts5-10.txt:83–119 y remediation8/sources/ley19728-art2.txt. Acotar la regla a afiliados afectos, identificar las exclusiones y citar arts. 5, 8 y 9 con contexto.

### D-11 · evidence · alta

Las citas de la fila respaldan la base inicial y el descuento en parte del período por carencia. No incluyen la condición explícita de al menos un día al acumular, ni las reglas operativas sobre continuidad completa y ausencia de descuento. La base del art. 8, además, se reajusta junto con el subsidio cuando corresponde.

**Evidencia y cierre requerido.** 04-draft.md:116–118,238. SRC-05 L3T1-7.2.txt y Ley 19.728 art. 8, inc. 2. Añadir anclajes para C-17, U-03 y U-04, acotar el supuesto de carencia y separar el reajuste de la base inicial.

### D-12 · evidence · media

Las citas seleccionadas prueban los números 90 y 135,2, pero omiten el reajuste anual condicionado y la aplicación del tope operativo desde las remuneraciones de febrero. La ficha SRC-31 llama resolución a una nota informativa.

**Evidencia y cierre requerido.** 04-draft.md:120,238. SRC-27, SRC-31. Citar Ley 19.728 art. 6 completo para el reajuste y Resolución Exenta SP 236/2026 para monto, fecha y acto.

### D-13 · legal · alta

El artículo deja indeterminado el ingreso mínimo de referencia y omite que el límite por concurrencia también se aplica si se combinan las calidades de dependiente e independiente. Las citas de la fila cortan justamente los sujetos de esa segunda regla.

**Evidencia y cierre requerido.** 04-draft.md:122. SRC-13, D.F.L. 44 art. 17 completo, y SRC-04, Compendio L.III T.I §5. Identificar el ingreso mínimo para fines no remuneracionales, los dos supuestos de concurrencia y la suma del mismo período.

### D-14 · evidence · media

Los importes se reproducen con los supuestos del ejemplo. El registro no acredita los cuatro insumos normativos de pensión, salud y comisiones, ni el tramo exento de los meses que se usan. SRC-33 cita diciembre y el script solo demuestra la operación con datos ingresados.

**Evidencia y cierre requerido.** 04-draft.md:104–116. C-21, C-38 y U-07–U-11. Registrar las tasas del 10%, 7%, 0,46% y 1,45% con SP y Superintendencia de Salud y archivar las tablas mensuales SII de sep.–nov. 2026. Vincular C-39 a la UF oficial de referencia y a la conversión del tope.

### D-15 · evidence · alta

Los pasajes de 5 y 30 días no enuncian que sean hábiles. La regla de cómputo desde el día siguiente a la notificación para 5 días tampoco figura en las citas. El reclamo inicial Isapre de 15 días sí tiene unidad y evento en el art. 40, pero la fila corta la frase del domicilio y la tabla le atribuye además el art. 59.

**Evidencia y cierre requerido.** 04-draft.md:144–151,163–175,195,214,242. C-22, C-23, C-25, C-26. l19880.txt arts. 25 y 59, DS3-art40.txt y L2T4-2.txt. Citar art. 25 en las tres filas pertinentes, §2 para presentación/notificación y art. 40 completo para 15 días, recepción y domicilio.

### D-16 · legal · alta

El agotamiento exige que exista resolución sobre al menos una reposición y que estén resueltas todas las interpuestas. En las instrucciones, la inadmisibilidad puede leerse como efecto automático de no adjuntar la resolución. El Compendio prevé obtenerla por otra vía o requerir subsanación antes de tener por desistida la reclamación.

**Evidencia y cierre requerido.** 04-draft.md:179,195–196,242. SRC-02, Compendio L.II T.IV §4, B.2–4. Distinguir existencia del acto de la falta de su copia. Registrar los requisitos documentales y la subsanación pertinente para U-05 y U-06.

### D-17 · evidence · alta

Las citas de la fila omiten el atraso imputable al trámite COMPIN que excede el plazo e impide reclamar, y la redacción de la fila abrevia la excepción de invalidez hasta perder el dictamen ejecutoriado, la condición de beneficiario y el carácter previo de las licencias rechazadas o reducidas. La tabla agranda C-28 al titularlo reclamación general sin referirlo a rechazo o reducción en la revisión COMPIN.

**Evidencia y cierre requerido.** 04-draft.md:150,179–181,242. SRC-01 y SRC-02. Citar el párrafo sobre atraso como supuesto incluido en la excepción y el párrafo íntegro de invalidez. Acotar C-28 y la tabla a la vía auditada, con cómputo individual del reposo. Anclar expresamente la unidad corrida cuando se use en C-28 y en la tabla.

### D-18 · legal · alta

La fuerza mayor debe haber impedido ejercer el cobro a tiempo. El texto usa su sola acreditación y deja sin anclaje «dentro de los 6 meses». El aviso final queda absoluto y oculta la autorización posterior en continuadas y el efecto de gestiones útiles sobre el plazo.

**Evidencia y cierre requerido.** 04-draft.md:151,155–159,220. C-30, C-31, Compendio L.III T.I §§8–9. Precisar la relación causal, las gestiones oportunas, el punto de partida general, su excepción y los supuestos de recómputo. El art. 155 impetra el subsidio y el §8 distingue solicitud y cobro efectivo.

### D-19 · legal · media

La indicación de completar dentro del segundo día hábil se dirige de modo indistinto al lector. El art. 19 dispone primero que la entidad complete datos que obren en su poder y, si no es posible, que el formulario se devuelva al empleador o independiente. El artículo mezcla este reingreso con los plazos de reclamo al citar el art. 25 sin identificar el decreto.

**Evidencia y cierre requerido.** 04-draft.md:185–187,216. SRC-19, D.S. 3/1984 art. 19. Atribuir la actuación a sus sujetos, explicitar el supuesto y distinguir el art. 25 del D.S. 3 del art. 25 de la Ley 19.880.

### D-20 · legal · alta

El lead atribuye a COMPIN o Isapre fijar siempre días y monto. El acto de autorización, el pronunciamiento sobre el SIL y el cálculo o pago pueden corresponder a entidades distintas. El texto también reintroduce de forma implícita una asignación de competencias que el recorte retira.

**Evidencia y cierre requerido.** 04-draft.md:54,193. U-02 sin fila. remediation8/sources/suseso-sil-payers-requirements.txt distingue autorización COMPIN y CCAF. Retirar la atribución universal de monto y preservar una orientación al acto pertinente.

### D-21 · scope · alta

La sección de fuentes existe, pero el cuerpo no ofrece la remisión breve por tema que exige el plan para las materias retiradas. El lead omite los límites relativos al pago del empleador en carencia y al estado pendiente. La ficha 682 aparece rotulada como licencia Isapre genérica y el enlace del Compendio del lead lleva específicamente a reclamación SUSESO.

**Evidencia y cierre requerido.** 04-draft.md:26–55,72,244–261 y plan Opción C §3. Añadir remisiones oficiales visibles y específicas, delimitar presentación/resolución inicial frente a devolución/reposición y rotular los recursos por su objeto real.

### D-22 · editorial · media

Las tablas de síntesis jurídica carecen de la etiqueta y el limitador de resumen orientativo exigidos por NORMA_YMYL. La lista de errores agrega una frecuencia de resoluciones adversas por documentación incompleta sin fuente, y repite enunciados normativos que deben mantenerse alineados con los párrafos rectores.

**Evidencia y cierre requerido.** 04-draft.md:81–84,144–153,193–220. NORMA_YMYL §§1.1 y 3.2 y plan Opción C §3. Identificar los resúmenes como orientativos, retirar el pronóstico sin evidencia y preservar el checklist práctico.

### D-23 · evidence · alta

Fallan 28 de 35 quoteSha256 al aplicar SHA-256 al UTF-8 exacto del campo quote. Los 35 fileSha256 coinciden y todos los pasajes del registro de claims se localizaron normalizando blancos. Nueve referencias de claims no están contenidas en los extractos individualmente registrados, aunque sí en sus archivos.

**Evidencia y cierre requerido.** 26-source-provenance.json y 28-atomic-claim-registry.json. El informe incluye comando e índices. Recalcular hashes con normalización explícita, registrar las nueve citas y conservar la distinción entre archivo y pasaje.

### D-24 · evidence · alta

SRC-25 apunta a 34655 y el dictamen 34891-2016 se verificó en 39628, que es también el enlace del borrador. La procedencia del cálculo SRC-07 presenta una salida local como si fuese una fuente publicada, deja la URL vacía y no registra el script como evidencia con hash.

**Evidencia y cierre requerido.** 26-source-provenance.json SRC-25 y SRC-07. Registrar la URL oficial verificada del dictamen. Para SRC-07 identificar ruta, hash y fecha de ejecución del script y de la salida, documentar no aplicabilidad de publicación/URL y enlazar las fuentes primarias de los insumos.

### D-25 · evidence · media

La fecha 21-07-2026 de la circular se registra como publicación a partir de una fecha de emisión. A la vez ambos numerales incorporados tienen nota oficial de vigencia 21-07-2026, por lo que la discrepancia del Libro III es insuficiente. SRC-09 no incorpora la publicación BCN del 24-04-2006. SRC-26 fecha el texto del art. 5 según la entrada general de 2002 aunque invoca la reforma de casa particular de 2020.

**Evidencia y cierre requerido.** 26-source-provenance.json SRC-01/02/09/26/31. Ficha oficial Circular 3917 y notas 14 de L.II T.IV §4 y L.III T.I §8. Distinguir fechas y versiones, usar las notas, incorporar el acto SP 236/2026, marcar indeterminate donde falte evidencia y registrar la nota de discrepancia.

### D-26 · evidence · alta

El PASS de MathAudit declara un SHA-256 distinto del borrador entregado. La aritmética se reproduce para el texto actual y el documento de MathAudit sigue siendo PASS para su objeto declarado. Sus H1–H3 citan formulaciones que difieren de la versión examinada.

**Evidencia y cierre requerido.** 05-math-audit.md:5,99–100,199–220,226, hash 617bf096f8f8c088afe3831e2a653e424d4c5f5499af00278b5a595142f7b452 contra 80874d56450aed173298d2674fffe77bebf0c884110f708fc1dac24cb611d376. Solicitar a MathAuditAgent revalidar el hash final en su fase.

### D-27 · coherence · alta

El asistente conserva tres resultados de sector público con remuneración íntegra y uno con presentación en 3 días hábiles. El resultado de licencia larga reintroduce pagador y periodicidad. El de continuación conserva la vía de discrepancia de cálculo y el plazo de 15 días, fuera de este núcleo.

**Evidencia y cierre requerido.** decisionWizards.ts:69–87,99–115,121–168,180–191 y licenciaMedicaClaims.ts:183. Inventario §2.1–2.3. Retirar detalles y orientar hacia fuente oficial competente. Verificar ramas, títulos, enlaces y mensajes después de integrar.

### D-28 · coherence · alta

La página del asistente y la guarda validan una versión anterior de la reliquidación y el resultado de licencia corta no explicita el borde de cero subsidio. La guarda además conserva Pendiente de Resolución y exige una FAQ del empleador retirada. Sus textos y pruebas pueden bloquear el recorte correcto o preservar el alcance anterior.

**Evidencia y cierre requerido.** licencia-medica-wizard.astro:34–69, decisionWizards.ts:47–54,182, licenciaMedicaClaims.ts:137–140,183,508–527 y licencia-medica-claims-guard.test.ts:410–415. Alinear reglas, modelo activo, tests y ayuda visible con el núcleo acreditado.

### D-29 · coherence · alta

El artículo vivo, su metadata y las referencias actuales siguen devolviendo materias retiradas. La corrección histórica sigue describiendo plazos de resolución inicial, requisitos y presentación como parte de aquella rectificación. Falta el registro material que explique el alcance nuevo.

**Evidencia y cierre requerido.** src/data/blog/licencia-medica-desde-que-dia-pagan.md:5,23–44,72–86,123–125,161,193 y src/data/correcciones.json:24–31. Aplicar cuerpo, lead y FAQ juntos después de corregir el borrador, preservar la entrada histórica y añadir licencia-medica-recorte-alcance-verificado en la integración. Ejecutar check:correcciones.

### D-30 · coherence · alta

La generación de FAQPage omite la primera FAQ del borrador. llms-full.txt hereda el cuerpo y la descripción del artículo vivo, por lo que hoy arrastraría el alcance anterior en un build de este checkout.

**Evidencia y cierre requerido.** ArticleJsonLd.astro:108–146 y llms-full.txt.ts:21,34–57. Ejecución del extractor: cinco preguntas visibles y cuatro extraídas. Corregir la extracción y verificar tras el build la FAQ completa, citation/isBasedOn, fechas y la sección del artículo en llms-full.txt.

### D-31 · editorial · alta

El gate estricto del run falla porque sources.yaml solo trae comentarios. El control de separación debe documentar además las identidades del DraftAgent y MathAuditAgent en el paquete. El informe previo dice «subagente» y metadata sigue con los roles pendientes.

**Evidencia y cierre requerido.** EDITORIAL_ENFORCE=1 node scripts/check-editorial-artifacts.mjs → missing_fields: sources, violations=1. metadata.yaml y 07-publish-packet.md. Completar fuentes y registrar las identidades y sesiones reales antes de la firma humana.

## NORMA_YMYL y separación de funciones

| Dimensión | Peso | Nota | Fundamento |
| --- | ---: | ---: | --- |
| Respuesta ancla | 35% | 8,5 | El umbral aparece temprano. Quedan por fijar devengo y condiciones de continuidad. |
| Precisión y fuentes | 25% | 5,0 | Hay citas parciales, unidades sin fila y defectos de procedencia. |
| Vigencia y calendario | 15% | 7,0 | Fecha de corte visible, con versiones de fuentes y cómputos pendientes de conciliar. |
| Excepciones y cobertura | 15% | 5,5 | Faltan condiciones en continuidad, AFC y ciertas vías de cobro y reclamación. |
| Claridad y estructura | 10% | 7,0 | La estructura permite encontrar la regla. Las tablas y derivadas conservan defectos. |
| **Total ponderado** | **100%** | **6,80** | Aplica el umbral editorial de 9,5 y los requisitos obligatorios. |

| Etapa | Evidencia de identidad |
| --- | --- |
| Brief, dossier, outline y redacción | Artefactos presentes. `metadata.yaml` deja pendiente la identificación del DraftAgent. |
| MathAudit | `05-math-audit.md` atribuye el rol a MathAuditAgent (subagente). Identidad de modelo y sesión concreta no declaradas. |
| Compliance | Codex, familia OpenAI GPT, sesión separada que recibió el paquete de auditoría. La etiqueta de sesión es local al informe. |
| HumanEditor | Gates sin marcar. Firma pendiente. |

Para esta sesión se verificó independencia respecto de la producción de los artefactos. La certificación de las identidades de los agentes anteriores queda pendiente del paquete. Las fuentes externas se trataron como datos de evidencia. No hubo instrucciones de fuente aplicadas al rol ni candidatos relevantes de inyección que registrar.

## Reproducción

Ejecutar desde la raíz del checkout auditado. Los hashes corresponden a los bytes del árbol revisado.

```bash
git rev-parse HEAD
run=artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
audit=docs/editorial/audits/licencia-medica-20261209
sha256sum "$run"/{04-draft.md,05-math-audit.md,06-compliance.md} \
  "$audit"/{26-source-provenance.json,27-surface-coherence-inventory.md,28-atomic-claim-registry.json} \
  docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md \
  "$audit"/evidence/remediation{6,7,8}/SHA256SUMS.txt
(cd "$audit/evidence/remediation6/sources" && sha256sum -c ../SHA256SUMS.txt)
(cd "$audit/evidence/remediation7" && sha256sum -c SHA256SUMS.txt)
(cd "$audit/evidence/remediation8" && sha256sum -c SHA256SUMS.txt)
python3 "$audit/evidence/remediation8/recalculate-example.py"
node scripts/check-audit-artifacts.mjs
EDITORIAL_ENFORCE=1 node scripts/check-editorial-artifacts.mjs
```

El gate de auditorías históricas valida cinco artefactos `02-result.json`. El gate editorial estricto devuelve una infracción `missing_fields: sources` para este run. Ninguno de esos scripts comprueba por sí mismo las 45 unidades de esta revisión.

```python
# Ejecutar con python3 desde la raíz.
from collections import Counter
from decimal import Decimal as D, ROUND_HALF_UP
from hashlib import sha256
from pathlib import Path
import json
import unicodedata

audit = Path("docs/editorial/audits/licencia-medica-20261209")
sources = {
    row["id"]: row
    for row in json.loads((audit / "26-source-provenance.json").read_text())["sources"]
}
claims = json.loads((audit / "28-atomic-claim-registry.json").read_text())["claims"]
digest = lambda payload: sha256(payload).hexdigest()
norm = lambda value: " ".join(unicodedata.normalize("NFC", value).split())
bad_files = []
bad_hashes = []
bad_literals = []
for sid, source in sources.items():
    for index, entry in enumerate(source["extracts"], 1):
        key = f"{sid}/{index}"
        path = Path(entry.get("file") or source["extractFile"])
        quote = entry["quote"]
        if digest(path.read_bytes()) != entry["fileSha256"]:
            bad_files.append(key)
        if digest(quote.encode("utf-8")) != entry["quoteSha256"]:
            bad_hashes.append(key)
        if norm(quote) not in norm(path.read_text()):
            bad_literals.append(key)
missing_passages = [
    f"{claim['id']}/{ref['sourceId']}"
    for claim in claims
    for ref in claim["sources"]
    if not any(
        norm(ref["quote"]) in norm(entry["quote"])
        for entry in sources[ref["sourceId"]]["extracts"]
    )
]
print(Counter(claim["status"] for claim in claims))
print("Archivos, citas literales ausentes:", bad_files, bad_literals)
print("Hashes de pasaje discordantes:", len(bad_hashes), bad_hashes)
print("Referencias fuera de los pasajes registrados:", missing_passages)

for rate in ("0.1046", "0.1145"):
    net = [D(salary) * (1 - D(rate) - D("0.07")) for salary in (800000, 850000, 900000)]
    average = sum(net) / 3
    daily = average / 30
    print(net, average, daily, daily.quantize(D(1), rounding=ROUND_HALF_UP))
    print("Exentos:", [value <= D(limit) for value, limit in zip(
        net, ("968233.50", "974038.50", "977940.00")
    )])
print("AFC mensual y diaria:", D("0.006") * 900000, D("0.006") * 900000 / 30)
print("Tope del ejemplo:", D("135.2") * D("41439.89"))
print("Mínimo:", (D(356815) / 60).quantize(D("0.01")))
print("Días pagados para 1, 3, 4, 10, 11:", [
    n if n > 10 else max(n - 3, 0) for n in (1, 3, 4, 10, 11)
])
print("7+5 continuo/separado:", 7 + 5, (7 - 3) + (5 - 3))
```

**Resultados de integridad.** 34 `proven`, 5 `out_of_scope`, cero archivos discordantes, cero literales de procedencia ausentes. Los 28 índices discordantes de `quoteSha256`, con base 1 dentro de cada fuente, son SRC-01/1, SRC-01/2, SRC-02/1, SRC-04/1, SRC-04/2, SRC-05/2, SRC-05/3, SRC-06/1, SRC-07/1, SRC-09/1, SRC-10/1, SRC-11/1, SRC-12/1, SRC-13/1, SRC-15/1, SRC-19/1, SRC-22/1, SRC-23/1, SRC-25/1, SRC-26/1, SRC-28/1, SRC-28/2, SRC-28/3, SRC-31/1, SRC-32/1, SRC-32/2, SRC-33/1 y SRC-34/1. Ejemplo SRC-11/1: registrado comienza en `97f83a0b3322`, calculado comienza en `a9d4436434dc`.

**Referencias fuera de los pasajes registrados.** Una de C-15/SRC-05, dos de C-17/SRC-05, una de C-25/SRC-32, una de C-27/SRC-02, C-29/SRC-01, C-29/SRC-02, una de C-31/SRC-06 y C-38/SRC-07. Las nueve se localizaron en los archivos respectivos.

```bash
node --input-type=module - <<'JS'
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
const run = "artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex";
const draft = readFileSync(`${run}/04-draft.md`, "utf8");
const source = readFileSync("src/components/ArticleJsonLd.astro", "utf8");
const fn = source.slice(source.indexOf("function extractFaqItems"), source.indexOf("const autoFaqItems"));
const extract = new Function(stripTypeScriptTypes(fn) + "\nreturn extractFaqItems;")();
const faq = draft.split("## Preguntas frecuentes\n")[1].split("\n## Fuentes oficiales")[0];
const visible = Array.from(faq.matchAll(/^### (.+)$/gm), match => match[1]);
const extracted = extract(draft).map(item => item.question);
console.log({ visible: visible.length, extracted: extracted.length, missing: visible.filter(q => !extracted.includes(q)) });
JS
```

El extractor devuelve `visible: 5`, `extracted: 4` y omite «¿Si mi licencia es corta, siempre me pagan desde el día 1?».

| Archivo | SHA-256 |
| --- | --- |
| 04-draft.md | `80874d56450aed173298d2674fffe77bebf0c884110f708fc1dac24cb611d376` |
| 05-math-audit.md | `f7f3359f1417148549267a6c2ec4bd69e10a5e789ba796658684f90041d4adab` |
| 26-source-provenance.json | `e38da7f9d330689bb3184c9a33e39772f5612bb47d6ae25f2fad0422ca0bab27` |
| 27-surface-coherence-inventory.md | `d717bdf9a3793df59d16887147de4e0a856d87afd73532fc1b7c0fb07b70ad8e` |
| 28-atomic-claim-registry.json | `d9fad5dbcb015d863d9554907c3ead554ddd07dfea52ef475dd314bf2ea19722` |
| PLAN-licencia-medica-option-c-2026-12-10.md | `93f251ff13318e62c4ef3da1927a9185a481e48cd786ff8a2a340775dfd56c34` |
| remediation6/SHA256SUMS.txt | `8411ca62551628d803e630b88c0b164d5c907bde905ec467bbc0659ff0f4b300` |
| remediation7/SHA256SUMS.txt | `be509851a9d0fa4f2eeee36fc9fdbbe1e5102684555cbc2066183dae1af1012a` |
| remediation8/SHA256SUMS.txt | `d1fa752be75b00e2df06db47854a18a1bfa7a8564d607029678fb0b74e746f0a` |

El SHA-256 de este informe queda fijado en `report.sha256` de [06-compliance.json](./06-compliance.json). La integración sigue pendiente de una revisión satisfactoria del borrador y sus anclajes. El cierre editorial posterior exige los gates del plan y la firma del HumanEditor.
