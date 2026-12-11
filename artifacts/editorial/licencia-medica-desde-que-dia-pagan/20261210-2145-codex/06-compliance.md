# Compliance independiente de licencia médica

Status: BLOCKED — DEFECTS FOUND

**Veredicto FAIL.** El resultado autoritativo está en [06-compliance.json](./06-compliance.json). Hay 27 defectos abiertos (12 de severidad alta, 13 media y 2 baja). El ejemplo aritmético coincide con el recálculo. La carencia pierde condiciones en el resumen y la lista de errores, varios plazos requieren precisión y el mapa de integración contradice el recorte. Corresponde corregir y volver a auditar antes de integrar.

- **Role:** ComplianceAgent, Codex, familia OpenAI GPT. Sesión fresca `01a2651c-31be-7870-823a-f38af38b6385`.
- **Commit auditado** `34d171d7e71c5417d2af6b3558d6c582a567c82c`, en HEAD separado y limpio al iniciar.
- **Fecha de ejecución** 2026-12-11, America/Santiago. El 2026-12-10 es el corte editorial del run. El commit auditado se creó el 2026-12-11.
- **Alcance de escritura** Solo los dos informes de etapa 06. La edición del artículo, sus superficies y la firma de HumanEditor corresponden a etapas posteriores.

## Cobertura y cotejo de afirmaciones

Conté una vez cada contenido normativo o aplicación de norma siguiendo la granularidad del registro. Verifiqué sus variantes en cuerpo, lead, tabla, ejemplos, preguntas y listas. Una coincidencia nominal cuenta como cubierta y sus diferencias de sentido siguen registradas como defectos. La afirmación adicional de la línea 200 tiene una condición de activación distinta de C-05 y cuenta como unidad sin mapeo. La predicción de la línea 198 es editorial y queda fuera del conteo legal.

| Indicador | Total |
| --- | ---: |
| Unidades en el borrador | 29 |
| Filas con estado proven en 28 | 28 |
| Filas con estado out_of_scope en 28 | 4 |
| Unidades sin fila proven equivalente | 1 |
| Filas proven sin aparición en el borrador | 0 |

Las referencias a líneas del borrador se indican como 04. Los prefijos 26, 27 y 28 designan la procedencia, el inventario y el registro atómico.

| Fila | Líneas de 04 | Cotejo semántico | Dictamen por fila |
| --- | --- | --- | --- |
| C-01 | 24, 69, 74–79, 209 | SRC-11 acredita el devengo, con umbral exacto. La elegibilidad y la diferencia con la fecha de pago requieren precisión. | D-01 |
| C-02 | 24, 69–79, 209 | Días 1–3 derivados del día 4 para la unidad a la que aplica la carencia. Falta esa condición. | D-02 |
| C-03 | 79, 209 | Borde 1–3 derivado de SRC-11 para licencia aislada que finaliza antes de devengar. La FAQ necesita reflejarlo. | D-02 |
| C-04 | 24, 70, 115, 121, 200, 209–213 | SRC-04 acredita los dos requisitos copulativos y la suma para la carencia. En la lista de errores se añade una consecuencia sin umbral. | D-04 |
| C-05 | 24, 70, 119–121, 200, 209–213 | SRC-04 más SRC-11 sostienen días desde el inicio sin carencia si la serie supera 10, con la unidad definida por la continuidad. | D-03, D-04 |
| C-06 | 117, 213 | El Dictamen sí contiene dos diagnósticos y dictamen médico de un mismo cuadro. La posibilidad se sostiene como casuística, con la URL oficial correcta. | D-18 |
| C-07 | 121 | La matriz de continuidad es coherente con casos separados, pero la selección de citas aporta solo el supuesto de agregación y el umbral de carencia. | D-05 |
| C-08 | 121 | Suma y umbral reproducidos. La consecuencia legal debe nombrar el devengo del subsidio. | D-03 |
| C-09 | 65, 81, 87, 223 | La cita del art. 149 debe mostrar la remisión de independientes al D.F.L. 44. El registro debe distinguir la población cubierta de la elegibilidad. | D-06 |
| C-10 | 24, 85, 201 | SRC-05 con SRC-37/38 acredita el neto del dependiente, con cotizaciones e impuesto correspondientes. El seguro de cesantía se trata separadamente. | Verificado |
| C-11 | 24, 87–89, 217 | SRC-03 y SRC-34 acreditan insumos, período y paso a diario. El cuerpo contiene la fórmula y el lead omite el SIL previo. | D-07 |
| C-12 | 91, 217 | SRC-03 sostiene meses parciales y tope de seis meses. Falta ancla inequívoca y reflejar la condición de búsqueda. | D-08 |
| C-13 | 93 | SRC-10 acredita la exclusión por carácter ocasional o período mayor a un mes. Los ejemplos están sujetos a esos supuestos. | Verificado |
| C-14 | 93, 217 | SRC-15 excluye expresamente el subsidio de cesantía de la base del art. 8. Es distinto de la cotización AFC. | Verificado |
| C-15 | 97–107 | SRC-07 y recálculo sustentan ambos cocientes, el redondeo y que el diario se muestra antes de AFC. | Verificado en el ejemplo |
| C-16 | 109–111 | SRC-12 sostiene la subsistencia de un SIL existente hasta el término de la licencia aunque acabe el contrato. | Verificado |
| C-17 | 129, 146, 178, 197, 221 | Órgano y cinco días hábiles acreditados por SRC-28/SRC-44/SRC-32. Primer día de cómputo requiere precisión. | D-09 |
| C-18 | 130, 150, 178, 197, 202, 221 | El art. 40 confirma los quince días hábiles y la recepción. El domicilio pactado consta en el archivo completo y falta en el ancla seleccionada y en la tabla. | D-10, D-27 |
| C-19 | 148–152 | SRC-22 acredita trabajador o cargas si la Isapre rechaza o modifica, y empleador cuando estima que la Isapre autorizó indebidamente o por más tiempo del necesario. | Verificado en su contexto |
| C-20 | 131, 154, 178, 197, 221 | La parte citada de SRC-32 fija el plazo genérico. La etapa Isapre y el órgano necesitan cita completa y el cómputo comparte el defecto de C-17. | D-09, D-11 |
| C-21 | 132, 156–158 | SRC-28, SRC-44 y SRC-32 acreditan máximo de treinta días hábiles desde la presentación. Es la resolución de la reposición en COMPIN. | Verificado |
| C-22 | 162, 179, 221 | SRC-02 acredita la naturaleza de la vía respecto de COMPIN y el agotamiento con pronunciamiento sobre todas las reposiciones presentadas. | D-12, D-19, D-20 |
| C-23 | 133, 164, 197, 221 | SRC-01 y el Compendio acreditan seis meses desde el término de cada licencia para el supuesto normativo indicado. El rótulo general amplía su lectura. | D-13, D-21 |
| C-24 | 164 | Revisadas cuatro excepciones. El texto especifica el atraso impeditivo que excede el plazo y el supuesto de licencias previas a una pensión de invalidez. La fila pierde calificadores. | D-14, D-20 |
| C-25 | 134, 140, 203 | Art. 155 y Compendio §8 acreditan seis meses y cómputo separado en continuadas, incluida autorización posterior. La guía omite solicitud efectiva y deja la salvedad fuera del recordatorio. | D-15 |
| C-26 | 142 | SRC-06 acredita interrupción por gestión útil del beneficiario y caso fortuito o fuerza mayor impeditivo. Falta la condición material y una cita con hash. | D-16, D-20 |
| C-27 | 168–170, 199 | SRC-19 acredita segundo día hábil siguiente y cómputo por reingreso. Se generaliza el obligado y se omite el paso previo. | D-17 |
| C-32 | 97–107 | Parámetros y valores coinciden con la fuente oficial y el recálculo, con insuficiencia de anclaje mensual y de citas de tasas en el paquete. | D-20, D-22, D-24 |

C-28 excluye el cálculo de independientes (04:87). C-29 excluye el resto de las materias enumeradas en 04:52 y 223. C-30 clasifica el checklist documental como consejo (04:183–193). C-31 agrupa errores editoriales y sus repeticiones legales (04:195–203), revisadas contra las filas correspondientes. Los cuatro estados out_of_scope son etiquetas del registro.

## Defectos abiertos

### D-01 · C-01 · alta · legal

La respuesta ancla presenta la duración como suficiente para que le paguen al lector y usa el día de pago como equivalente al día de devengo.

**Evidencia.** 04:24, 69, 74–81 y 209. SRC-11 art. 14 fija desde qué día se devenga un subsidio. El requisito de autorización se acredita por separado en D.S. 3 art. 1 y Compendio L.III T.I §1 y L.II T.IV §4.

**Acción correctiva.** Explicitar que la regla considera los días autorizados de reposo cuando hay derecho al SIL. Atribuir cada condición a su fuente y usar los días de reposo pagables como criterio.

### D-02 · C-02 · alta · coherence

La regla de los días 1–3 se formula por licencia individual sin limitarla a una licencia aislada o a la serie a la que efectivamente corresponda la carencia. La FAQ también anuncia día 4 para una licencia aislada de cualquier duración hasta 10 días, incluso si dura solo de 1 a 3.

**Evidencia.** 04:24, 69–81 y 209. C-02/C-03 y C-04/C-05. SRC-11 y SRC-04. Una licencia corta que integra una serie superior a 10 días puede tener días 1–3 subsidiables.

**Acción correctiva.** Precisar la unidad que se evalúa y el borde de 1–3 días en la tabla, el resumen y la FAQ.

### D-03 · C-05 · alta · legal

La frase «la regla de carencia se aplica desde el día 1» atribuye a la carencia el inicio que las fuentes atribuyen al subsidio. El ejemplo C-08 repite la inversión.

**Evidencia.** 04:24, 70, 119, 121, 209 y 213. SRC-11 y SRC-04. El ejemplo satisface 7 + 5 = 12, y para un período superior a 10 el criterio es devengo desde el primer día sin carencia.

**Acción correctiva.** Nombrar el subsidio como sujeto y uniformar C-05/C-08 en todas sus apariciones.

### D-04 · C-31 · alta · coherence

La instrucción práctica sobre continuidad promete inicio en el día 1 para cualquier suma sin interrupción y por el mismo cuadro. La variante omite el umbral y carece de fila proven equivalente.

**Evidencia.** 04:200 frente a 04:70 y 119–121. C-31 es out_of_scope y C-05/C-08 exigen superar 10 días. Una serie ilustrativa 4 + 4 queda en 8 días y conserva la carencia.

**Acción correctiva.** Vincular la advertencia a C-04/C-05 y restituir el umbral, o remitir a la regla completa.

### D-05 · C-07 · media · evidence

Las dos frases seleccionadas acreditan que las licencias continuas se agregan y que una licencia corta tiene carencia. El registro presenta la regla inversa como cita directa y no ancla la aplicación por separado en los dos supuestos.

**Evidencia.** 04:121, C-07/SRC-04 y SRC-11. El Dictamen SUSESO 4595-1998 aplica por separado las licencias de cuadros diferentes aun sin interrupción. La definición de continuidad inmediata respalda la lectura del supuesto de interrupción, junto con la regla por licencia del art. 14.

**Acción correctiva.** Registrar la base explícita para cuadros distintos y justificar el supuesto de interrupción con la definición y la regla general, o acotar la formulación.

### D-06 · C-09 · media · evidence

El enunciado extiende la regla de carencia a dependientes privados e independientes en Fonasa o Isapre. Las citas seleccionadas solo enumeran categorías de trabajadores y exigen afiliación a salud en un supuesto de independientes.

**Evidencia.** 04:65 y 81. SRC-34 y SRC-40 en C-09. El propio extracto de SRC-40 contiene la remisión del art. 149 al D.F.L. 44 y el inciso citado en la fila contiene únicamente meses de afiliación.

**Acción correctiva.** Anclar la remisión pertinente al D.F.L. 44 y los regímenes a sus extractos. Registrar el sector público como límite editorial del artículo.

### D-07 · C-11 · alta · coherence

El articleLead enuncia el cálculo solo sobre remuneración neta y deja sin referencia el mes de inicio. El cuerpo incluye SIL previo, remuneración o ambos. La respuesta independiente del lead puede producir una base distinta.

**Evidencia.** 04:24 y 48 frente a 04:87–89 y 217. SRC-03, SRC-34 y D.F.L. 44 art. 8.

**Acción correctiva.** Hacer que el resumen refleje los insumos y el período de la fórmula general de dependientes privados.

### D-08 · C-12 · media · evidence

«Hasta 6 meses hacia atrás» queda sin fecha de referencia explícita y la cita abreviada tampoco acredita el criterio de reemplazo completo. En la FAQ «si faltan meses» es más amplio que la ausencia de datos computables.

**Evidencia.** 04:91 y 217. C-12/SRC-03. L3T1-3-excerpt-3.2.txt ancla la búsqueda en los seis meses anteriores al inicio de la licencia y preserva los meses con remuneración de pocos días.

**Acción correctiva.** Fijar el ancla temporal y usar la cita que condiciona la búsqueda, con la precisión aplicable a meses parciales.

### D-09 · C-17 · alta · legal

La tabla, el cuerpo, los errores comunes y la FAQ cuentan los cinco días «desde la notificación» sin indicar que el cómputo empieza al día siguiente. Afecta a reposición Fonasa y a reposición Isapre.

**Evidencia.** 04:129, 131, 146, 154, 197 y 221. C-17/C-20 y SRC-44 art. 25 inciso segundo, que sí consta en el registro de procedencia. El art. 59 fija el plazo de cinco días.

**Acción correctiva.** Distinguir la notificación como evento y el día siguiente como inicio del cómputo legal.

### D-10 · C-18 · alta · evidence

El registro omite el fragmento de competencia territorial y la tabla abrevia el domicilio sin decir que es el fijado por el cotizante en el contrato. La remisión al art. 59 no acredita el reclamo de 15 días.

**Evidencia.** 04:130, 150, 178 y 221. C-18/SRC-23 recoge recepción y plazo. SRC-22 solo dice que corresponde recurrir ante la COMPIN competente. DS3-art40.txt contiene también la cláusula del domicilio contractual.

**Acción correctiva.** Incluir la cláusula del domicilio en el ancla atómica y en la tabla y citar el art. 40 para domicilio, recepción y 15 días hábiles.

### D-11 · C-20 · media · evidence

La cita de C-20 acredita el plazo de reposición genérico y omite la aplicación a resoluciones COMPIN relativas a afiliados a Isapre y a la misma entidad. El art. 39 citado en el texto regula el reclamo inicial. En el paso práctico quedan indeterminados los nuevos antecedentes que deben acompañar la reposición.

**Evidencia.** 04:131, 154, 177–179 y 221. C-20/SRC-32 y SRC-44. L2T4-2.txt identifica las vías de Fonasa e Isapre, la misma entidad y los nuevos antecedentes en que se funda la petición.

**Acción correctiva.** Anclar la etapa de reposición al Compendio L.II T.IV §2 y al art. 59. Identificar los nuevos antecedentes en el paso de reposición y distinguir los documentos según vía y causal.

### D-12 · C-22 · media · legal

La frase sobre la SUSESO pierde el objeto de la afirmación, que la fuente limita a resoluciones de COMPIN. El registro usa «todas las partes estén resueltas», aunque lo que se resuelve son todas las reposiciones interpuestas.

**Evidencia.** 04:162 y 221. C-22/SRC-02, L2T4-4.txt. El resto del enunciado del borrador sí recoge agotamiento, pronunciamiento y resolución de todas las reposiciones presentadas.

**Acción correctiva.** Delimitar la afirmación al pronunciamiento de COMPIN y corregir el sujeto de la fila atómica.

### D-13 · C-23 · alta · scope

La fila y el rótulo de seis meses generalizan la reclamación ante la SUSESO, en una guía que también se presenta como orientación ante el no pago. La circular respalda específicamente las licencias rechazadas o reducidas en la revisión efectuada por COMPIN.

**Evidencia.** 04:133, 160–164 y 172–179. C-23/SRC-01 y Compendio L.II T.IV §4. Para licencias continuadas el Compendio expresa que el plazo se computa individualmente.

**Acción correctiva.** Identificar en el encabezado, la tabla y la fila la vía de rechazo o reducción revisada por COMPIN. Mantener separado su plazo del cobro del SIL.

### D-14 · C-24 · alta · legal

El registro elimina calificadores esenciales de las excepciones. Presenta cualquier gestión útil o atraso impeditivo y cualquier dictamen definitivo de invalidez. El párrafo del artículo está más acotado que la fila proven.

**Evidencia.** 04:164 y C-24/SRC-01 y SRC-02. Las fuentes exigen gestiones que suspendan el plazo, circunstancias constitutivas verificadas, atraso que exceda el plazo de COMPIN e impida recurrir a tiempo, o persona beneficiaria de pensión con dictamen definitivo legalmente ejecutoriado y licencia previa rechazada o reducida.

**Acción correctiva.** Conservar todas las condiciones en la fila y en cualquier resumen que enumere las excepciones. Diferenciar suspensión para esta vía e interrupción de la prescripción de cobro.

### D-15 · C-25 · alta · legal

La guía reduce el derecho a impetrar el SIL al cobro. El Compendio aplica el plazo tanto a la solicitud como al cobro efectivo. El recordatorio final suprime la salvedad de autorización posterior en continuadas.

**Evidencia.** 04:24, 49, 134, 138–142 y 203. C-25/SRC-09 y SRC-01. Compendio L.III T.I §8 y compendio-l3t1-8-circular.txt acreditan término individual o autorización posterior en continuadas. BCN identifica promulgación en 2005 y publicación en 2006 del mismo D.F.L. N° 1.

**Acción correctiva.** Indicar los dos actos dentro del plazo y hacer visible la salvedad o un reenvío preciso donde se resuma el plazo.

### D-16 · C-26 · alta · legal

La excepción por caso fortuito o fuerza mayor queda formulada como automática al acreditarlos. El Compendio requiere un impedimento para cobrar a tiempo. La regla de gestión útil pierde el sujeto y el inicio del lapso en su versión práctica.

**Evidencia.** 04:142. C-26/SRC-06, L3T1-9.txt. El beneficiario efectúa la gestión dentro de los seis meses contados desde el término del reposo según el supuesto citado. La autorización posterior y otros impedimentos tienen tratamiento específico en §§8–9.

**Acción correctiva.** Vincular cada excepción al impedimento y al cómputo que corresponda. Precisar quién realiza la gestión y su oportunidad.

### D-17 · C-27 · alta · legal

«Quien la tramitó» amplía y vuelve ambiguo el obligado. El art. 19 dispone completar primero los datos que obran en poder de la entidad y, si eso es imposible, devolver el formulario al empleador o al trabajador independiente.

**Evidencia.** 04:168–170 y 199. C-27/SRC-19, ds3-art19.txt. El segundo día hábil siguiente y el reingreso para los plazos del art. 25 sí están acreditados.

**Acción correctiva.** Reponer el supuesto y el destinatario legales en la sección y en la lista de errores.

### D-18 · C-06 · media · evidence

SRC-25 identifica una URL distinta de la ficha oficial del Dictamen 34891-2016. El archivo conserva el caso correcto y el borrador enlaza la ficha correcta.

**Evidencia.** 26: SRC-25 apunta a w3-article-34655.html. Dictamen-34891-2016.txt conserva el caso correcto. 04:34, 233 enlazan la ficha oficial w3-article-39628.html.

**Acción correctiva.** Corregir la URL del registro e incorporar el pasaje de la evaluación médica junto con el resultado del caso.

### D-19 · C-22 · media · evidence

Una URL de un apartado puntual figura como Compendio completo. El manifiesto del run usa además esa URL del Libro II para describir tres apartados del Libro III.

**Evidencia.** 04:31–32 y 228. sources.yaml:25–32. La URL w3-propertyvalue-774964.html corresponde al Libro II, Título IV, §4 y la URL w3-propertyvalue-774962.html a §2.

**Acción correctiva.** Enlazar e identificar con precisión cada apartado citado y completar las fuentes efectivamente usadas.

### D-20 · C-24 · media · evidence

Seis anclas atómicas aparecen en los archivos fuente, pero no están registradas en los extractos con hash de su fuente.

**Evidencia.** C-22/SRC-02: naturaleza de la vía. C-24/SRC-01 ×2 y SRC-02 ×1: excepciones. C-26/SRC-06: fuerza mayor. C-32/SRC-07: comando. Los 39 extractos ya inscritos sí coinciden con su archivo y ambos hashes.

**Acción correctiva.** Registrar cada extracto omitido con ruta, alcance y hashes de archivo y cita, o apuntar a la ancla exacta de procedencia que lo incluya.

### D-21 · C-23 · media · evidence

SRC-01 presenta el 21 de julio de 2026 como publicación, mientras documenta esa fecha como la del instrumento y deja indeterminada la publicación web de la cual depende la vigencia. También rotula como Circular un extracto materializado en el Compendio. El manifiesto del run mezcla fechas de consulta, emisión y aplicabilidad.

**Evidencia.** 26: SRC-01 y su nota de vigencia. Ficha de Circular 3917 y versiones del Compendio. sources.yaml:25–56 asigna 2026-12-10 a páginas cuya publicación 26 declara indeterminada y 2026-02-01 a una comunicación SP fechada 2026-02-10.

**Acción correctiva.** Distinguir emisión, publicación, consulta, versión y primer período aplicable. Acreditar la fecha afirmada con la fuente, o documentarla como indeterminada, y atribuir cada extracto a su soporte concreto.

### D-22 · C-32 · media · evidence

La única cita fiscal seleccionada para tres remuneraciones de septiembre a noviembre corresponde a diciembre de 2026. El comando de reproducción tampoco acredita por sí mismo los parámetros. El borrador enlaza al SII, pero no a los porcentajes de pensión, salud y comisiones que usa en el ejemplo.

**Evidencia.** 04:97–107 y 225–242. C-32/SRC-33 cita $982.827,00; su archivo describe los otros meses en una nota. SRC-37–39 y la tabla oficial confirman las tasas y los umbrales correctos. SRC-07 es evidencia interna derivada y tiene URL vacía.

**Acción correctiva.** Archivar y registrar los tres tramos mensuales con hashes, vincular los valores públicos al pasaje del ejemplo e identificar el cálculo interno por ruta y salida sin atribuirle una URL oficial inexistente.

### D-23 · C-29 · media · scope

El cierre envía en bloque a una portada y una guía general. Esa remisión no identifica la fuente pertinente para presentación, resolución inicial, cotizaciones o prestaciones de regímenes excluidos. El lead tampoco explicita que el cálculo de independientes queda excluido del ejemplo y la fórmula.

**Evidencia.** 04:45–52, 65, 87 y 223. Plan §3, líneas 38–52. En el plan se requieren enlaces específicos por materia retirada, con el detalle fuera del núcleo.

**Acción correctiva.** Acotar la promesa del lead y usar remisiones directas pertinentes donde se ofrezcan. Mantener fuera del texto los detalles excluidos.

### D-24 · C-32 · media · coherence

El mapa incluye las 32 filas pero atribuye copias inexistentes de varias reglas al lead o la FAQ. La copia que introduce la regla sin umbral tampoco tiene acción coherente.

**Evidencia.** 27:83–111 frente a 04:23–52 y 205–223. C-15 se marca en lead; C-03, C-13, C-16, C-19, C-21 y C-24–C-27 se marcan en FAQ sin aparecer allí con sus enunciados completos. C-32 incluye articleLead en 28, pero 27 y el borrador lo omiten.

**Acción correctiva.** Distinguir ubicación real de destino propuesto y asignar a cada repetición normativa y a cada derivada una acción comprobable.

### D-25 · C-29 · media · scope

La propuesta de integración es contradictoria en el contenido que debe conservarse al reemplazar el artículo y registrar la corrección.

**Evidencia.** Plan §2 y §5, líneas 17, 24–26, 34 y 76, conservan reliquidación, AFC y mínimo o los anuncian en la corrección. 04:52, 97–107 y 223 y 27:115–117 retiran ese detalle y preservan solo el diario antes de AFC.

**Acción correctiva.** Reconciliar las instrucciones del plan, inventario y contenido de la corrección con el núcleo auditado antes del cambio en producto.

### D-26 · C-31 · baja · editorial

Se afirma una frecuencia de resolución desfavorable de reclamos incompletos sin fuente. Un checklist práctico de documentos no demuestra esa tasa ni ese resultado.

**Evidencia.** 04:198 y C-31. El Compendio L.II T.IV §4 describe, entre otros supuestos, un requerimiento de subsanación cuando falta la resolución de reposición y SUSESO no puede obtenerla.

**Acción correctiva.** Conservar el consejo práctico con antecedentes según la causal y retirar la predicción de resultado sin evidencia.

### D-27 · C-18 · baja · editorial

La tabla de plazos sintetiza actos, autoridades y varios cuerpos normativos sin identificarse como resumen orientativo con las condiciones de aplicación.

**Evidencia.** 04:127–136 dice «plazos generales» y remite a las reglas de cómputo posteriores. NORMA_YMYL §1.1 MUST 7 y §6.4 requieren señalar el carácter orientativo y las condiciones que modifican una síntesis jurídica.

**Acción correctiva.** Etiquetar el resumen y hacer que sus anclas permitan identificar las condiciones relevantes, en particular domicilio, cómputos y excepciones.

## Procedencia y contraste oficial

- El registro de procedencia contiene 25 entradas, 39 extractos y 25 archivos distintos. Compaginé sus hashes y comparé el texto mediante NFC, compactación de espacios y unión de palabras partidas por salto de línea. Coinciden los 39 hashes de texto y los 39 hashes de archivo. Las 52 anclas atómicas aparecen en los archivos de sus fuentes. Seis quedan fuera de los extractos inscritos en 26 (D-20). Los tres manifiestos de la evidencia acreditan 44 archivos.
- Las entradas declaran emisor, instrumento, apartado, consulta, vigencia y limitaciones. Las fechas indeterminadas con motivo son admisibles. La ficha de la Circular acredita la fecha del instrumento y que la vigencia depende de la publicación. El historial y los numerales consolidados acreditan la incorporación al Compendio y el texto aplicable al corte. La fecha exacta de publicación web del PDF queda indeterminada con la evidencia revisada. [Ficha de la Circular 3.917](https://www.suseso.gob.cl/612/w3-article-785798.html), [Circular oficial](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf), [bitácora del Compendio](https://www.suseso.gob.cl/622/w3-propertyname-856.html), [versión consolidada de §3.2](https://www.suseso.gob.cl/622/alt-propertyvalue-768468.pdf).
- La cita del art. 14 usa el devengo y omite el adjetivo «autorizada». La autorización se documenta con la definición oficial y con las condiciones del SIL. La continuidad depende de dos condiciones copulativas. En el Dictamen 34891-2016 los profesionales médicos de SUSESO reconocieron un mismo cuadro pese a los diagnósticos diferentes. La instrucción de reliquidación corresponde a ese caso. Los pagos previos y el supuesto «si el primero se pagó con carencia» fueron retirados; el artículo solo conserva la regla de devengo para la serie. [D.F.L. 44](https://www.bcn.cl/leychile/navegar?idNorma=4252), [Compendio L.III T.I](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html), [§5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html), [Dictamen 34891-2016](https://www.suseso.gob.cl/612/w3-article-39628.html), [Dictamen 4595-1998](https://www.suseso.gob.cl/612/w3-article-31121.html), [continuidad inmediata](https://www.suseso.gob.cl/606/w3-article-19932.html).
- Las cifras de 5, 15 y 30 conservan su valor. El recurso de reposición usa cinco días hábiles, el reclamo contra Isapre ante la COMPIN competente usa quince desde la recepción y la COMPIN dispone de hasta treinta desde la presentación de la reposición. Los dos plazos de seis meses tienen objeto separado. El término de cada licencia es el ancla general, con la autorización posterior en continuadas para la prescripción del cobro y con sus respectivas excepciones. [Ley 19.880](https://www.bcn.cl/leychile/navegar?idNorma=210676), [D.S. 3 art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html), [reposición](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html), [reclamación general](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html), [prescripción](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html), [excepciones de prescripción](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html), [D.S. 3 art. 19](https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html).
- Se confirmó el contenido oficial de las fichas de Fonasa e Isapre en sus PDF. La herramienta web no abrió las dos URL HTML ni la portada de ChileAtiende. Por ello la auditoría no les atribuye un código HTTP ni concluye que sean enlaces inventados. [Ficha Fonasa](https://www.chileatiende.gob.cl/fichas/53052/1/pdf), [ficha Isapre](https://www.chileatiende.gob.cl/fichas/682/1/pdf).

## Math audit y alcance del ejemplo

El SHA-256 de 04 coincide con el declarado en 05. El math audit declara **PASS** dentro de su alcance aritmético. Recalculé el ejemplo con Decimal, usando los tramos mensuales oficiales y el redondeo al peso.

| AFP | Neto septiembre | Neto octubre | Neto noviembre | Promedio | Diario aproximado antes de AFC |
| --- | ---: | ---: | ---: | ---: | ---: |
| Uno | $660.320 | $701.590 | $742.860 | $701.590 | $23.386 |
| Provida | $652.400 | $693.175 | $733.950 | $693.175 | $23.106 |

El recálculo usa tasas totales de 17,46% y 18,45%, integradas por 10% de pensión, 7% de salud y comisiones de 0,46% y 1,45%, respectivamente. Los seis netos quedan bajo los umbrales mensuales de $968.233,50, $974.038,50 y $977.940,00. Los cocientes son 23.386,333… y 23.105,833… antes de redondear. Los bordes 1, 3, 4, 10 y 11 días producen 0, 0, 1, 7 y 11 días subsidiables para licencias aisladas con derecho a SIL. La serie de 7 y 5 suma 12 y la de 4 y 4 suma 8. [SII 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm), [cotización obligatoria SP](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html), [comisiones SP](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html), [cotización de salud](https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/).

La tasa de AFC de 0,6%, sus exclusiones, su base y período, y sus topes quedaron fuera del borrador. También quedan fuera la cuantía mínima y sus condiciones de concurrencia. El ejemplo se detiene antes del eventual descuento AFC. La salida de evidencia histórica conserva el cálculo de AFC y sirve para reproducir los resultados previos al descuento. Al contrastar el plan, la referencia de 90 UF del art. 6 de la Ley 19.728 es una base legal reajustable. El tope AFC informado para remuneraciones desde febrero de 2026 es 135,2 UF y el tope previsional y de salud informado por separado es 90 UF. El mínimo y la concurrencia tienen su propia regla en el art. 17 y §5. [Ley 19.728](https://www.bcn.cl/leychile/navegar?idNorma=184979), [AFC en el Compendio §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html), [topes SP 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html), [mínimo y concurrencia](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html).

El borrador excluye los requisitos de acceso, la tabla de pagadores, los plazos de presentación y resolución inicial, el tope previsional y de salud, el pago por el empleador en los tres primeros días, «Pendiente de Resolución», maternidad, accidentes del trabajo y sector público. La devolución del art. 19 es un trámite diferenciado con remisión al art. 25. Su texto y las remisiones para materias excluidas requieren las correcciones D-17 y D-23. Se revisaron ambas rutas internas, con barra final y slug documentado. No hay marcadores de fuente pendiente ni garantías de pago. «Siempre» aparece en una introducción no normativa y en una pregunta cuya respuesta niega la premisa.

## Mapa de integración y firma humana

El inventario asigna destinos generales a artículo, resumen, FAQ, asistente, guarda, correcciones y derivadas. Las discrepancias en las asignaciones y en la definición del núcleo son D-24 y D-25. La ejecución en las superficies siguientes corresponde a después de un PASS.

- **S-01 · article.** Integrar el borrador aprobado en el artículo vivo y verificar cuerpo, enlaces, fechas y alcance, después del PASS.
- **S-02 · articleLead/faq.** Alinear frontmatter y FAQ con los enunciados y límites aprobados y verificar todas sus representaciones después del PASS.
- **S-03 · wizard.** Alinear decisionWizards.ts y la página Astro del asistente. Revisar las tres ramas de sector público, la periodicidad y la vía de cálculo según las acciones del inventario.
- **S-04 · guard.** Alinear licenciaMedicaClaims.ts y LICENCIA_MEDICA_TEXT con el núcleo y verificar que la guarda detecte regresiones en las apariciones normativas.
- **S-05 · correcciones.json.** Agregar la nueva corrección material después de la integración y verificar la entrada y check:correcciones. La entrada histórica permanece como antecedente.
- **S-06 · derived.** Corregir y probar la extracción de la primera FAQ. Regenerar y comprobar JSON-LD y llms-full.txt contra el artículo, incluido el resumen, las excepciones y la FAQ completa.
- **S-07 · related.** Revisar artículos relacionados, referencias legales y glosario según el barrido del inventario y ejecutar los gates de integración aplicables.

La firma del HumanEditor permanece pendiente. Los gates de integración se comprueban una vez aplicado el contenido aprobado.

## Norma YMYL y separación de funciones

| Dimensión | Peso | Nota / 10 | Justificación |
| --- | ---: | ---: | --- |
| Respuesta ancla | 35% | 7 | Respuesta temprana, con condiciones materiales omitidas y continuidad ambigua |
| Precisión y fuentes | 25% | 6 | Defectos en plazos, alcance de citas, enlaces y trazabilidad |
| Vigencia y calendario | 15% | 7 | Corte visible y datos comprobables, con registros que confunden tipos de fechas |
| Excepciones y cobertura | 15% | 6 | Hay excepciones, con condiciones perdidas y una variante sin fila equivalente |
| Claridad y estructura | 10% | 8 | Estructura práctica con inconsistencias entre algunas representaciones |
| **Total ponderado** | **100%** | **6,70** | Incumple MUST de precisión, excepciones y coherencia |

| Etapa | Identidad documentada |
| --- | --- |
| Brief, dossier y outline | Artefactos del run. Sesiones individuales sin identificar en metadata.yaml |
| Draft | OpenCode DraftAgent, `ses_d9d6efd73ffehVYjrbH0l5i0ri` |
| Math audit | OpenCode MathAuditAgent, `ses_d9d5fbbceffe1O9gG5scU1CQsi` |
| Compliance | Codex, OpenAI GPT, `01a2651c-31be-7870-823a-f38af38b6385` |
| Publicación | HumanEditor, firma pendiente |

La sesión 06 es distinta de las sesiones 04 y 05 consignadas en metadata.yaml. El nombre OpenCode identifica el entorno y la familia del modelo de esas dos etapas queda sin acreditar en el manifiesto. La revisión leyó el paquete auditado de este checkout en una sesión nueva. Los extractos se trataron como evidencia, sin dar seguimiento a instrucciones de fuente. La triage aplica §9 de la pipeline. La firma se reserva al HumanEditor (A), los defectos abiertos pasan por remediación y reauditoría (B) y esta sesión se limita a registrar la nueva etapa 06 (C). La etapa 06 anterior registraba FAIL para un commit anterior. El packet contiene las casillas de firma pendientes.

## Reproducción e integridad

Ejecutar desde la raíz del checkout del SHA auditado. Verificación local con Python 3.13.12 y GNU sha256sum. El cotejo semántico se reproduce leyendo las ubicaciones del cuadro y las fuentes enlazadas. Los manifiestos de evidencia fijan el contenido archivado de las fuentes. Se ejecutaron los bloques de reproducción y se verificaron ambos informes y sus hashes. El chequeo de estructura documental del repositorio se interrumpió en el entorno con `spawnSync git EPERM` tanto en Node 22 como en Node 24.

```bash
git rev-parse HEAD
run=artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
audit=docs/editorial/audits/licencia-medica-20261209
sha256sum "$run"/{01-brief.yaml,04-draft.md,05-math-audit.md,metadata.yaml,sources.yaml} \
  "$audit"/{26-source-provenance.json,27-surface-coherence-inventory.md,28-atomic-claim-registry.json} \
  docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md \
  "$audit"/evidence/remediation{6,7,8}/SHA256SUMS.txt
(cd "$audit/evidence/remediation6/sources" && sha256sum -c ../SHA256SUMS.txt)
for round in 7 8; do
  (cd "$audit/evidence/remediation$round" && sha256sum -c SHA256SUMS.txt)
done
python3 "$audit/evidence/remediation8/recalculate-example.py"
sha256sum "$run/06-compliance.md"
jq '{verdict, coverage, report}' "$run/06-compliance.json"
```

Recálculo independiente desde los tres tramos mensuales confirmados en el SII.

```python
from decimal import Decimal as D, ROUND_HALF_UP

gross = [D('800000'), D('850000'), D('900000')]
exempt = [D('968233.50'), D('974038.50'), D('977940.00')]
for name, commission in [('Uno', '0.0046'), ('Provida', '0.0145')]:
    net = [g * (1 - D('0.10') - D('0.07') - D(commission)) for g in gross]
    assert all(n < bound for n, bound in zip(net, exempt, strict=True))
    average = sum(net) / 3
    daily = average / 30
    print(name, *net, average, daily, daily.quantize(D('1'), rounding=ROUND_HALF_UP))
print('continuidad:', 7 + 5, 4 + 4)
```

```text
Uno 660320.0000 701590.0000 742860.0000 701590.0000 23386.33333333333333333333333 23386
Provida 652400.0000 693175.0000 733950.0000 693175.0000 23105.83333333333333333333333 23106
continuidad: 12 8
```

Comprobación de anclas y de procedencia archivada.

```python
import json
import re
from hashlib import sha256
from pathlib import Path
from unicodedata import normalize

base = Path("docs/editorial/audits/licencia-medica-20261209")
sources = json.loads((base / "26-source-provenance.json").read_bytes())["sources"]
claims = json.loads((base / "28-atomic-claim-registry.json").read_bytes())["claims"]
by_id = {source["id"]: source for source in sources}

def norm(text):
    return " ".join(re.sub(r"(?<=\w)-\s*\n\s*(?=\w)", "", normalize("NFC", text)).split())

archives = {}
for source in sources:
    for excerpt in source["extracts"]:
        path = Path(excerpt.get("file", source["extractFile"]))
        raw = archives.setdefault(path, path.read_bytes())
        assert sha256(raw).hexdigest() == excerpt["fileSha256"]
        assert sha256(excerpt["quote"].encode()).hexdigest() == excerpt["quoteSha256"]
        assert norm(excerpt["quote"]) in norm(raw.decode())

raw_count = 0
missing = []
for claim in claims:
    for anchor in claim["sources"]:
        source = by_id[anchor["sourceId"]]
        literal = norm(anchor["quote"])
        assert claim["id"] in source["claims"]
        assert any(literal in norm(archives[Path(e.get("file", source["extractFile"]))].decode())
                   for e in source["extracts"])
        raw_count += 1
        if not any(literal in norm(e["quote"]) for e in source["extracts"]):
            missing.append((claim["id"], source["id"]))
print(len(sources), sum(len(s["extracts"]) for s in sources), len(archives), raw_count)
print(missing)
```

Salida de procedencia. Los números son entradas fuente, extractos, archivos distintos y anclas atómicas.

```text
25 39 25 52
[('C-22', 'SRC-02'), ('C-24', 'SRC-01'), ('C-24', 'SRC-01'), ('C-24', 'SRC-02'), ('C-26', 'SRC-06'), ('C-32', 'SRC-07')]
```

### SHA-256 de los insumos

Las rutas relativas siguientes usan `run` y `audit` tal como se definen en el comando.

| Ruta | SHA-256 |
| --- | --- |
| `run/01-brief.yaml` | `94ddc139841990db579942c038e0a323163851c7497ecd6b946eecec5cc43b76` |
| `run/04-draft.md` | `0625ec1e156f0d3e71bae8f9e84dd5706b2693b1f7bfdfe34d146ff7a4287662` |
| `run/05-math-audit.md` | `a5f96d27334a889da7913de0dfa3d82d64f4eb7ef23dd79f45756da2f63f5270` |
| `run/metadata.yaml` | `a0ea98ff21eede8ff46cf11fe65b06abc5b28576ea5b23758b8c964b2b55da6c` |
| `run/sources.yaml` | `741e74f139a15483f5ab2aacd6c74a742b23fe73a26957bd5b006d71ab225fd7` |
| `audit/26-source-provenance.json` | `01534dbabbef90e0743d8c5d26773e4217b877cda2b777c5766fd00414eb5ebc` |
| `audit/27-surface-coherence-inventory.md` | `fac18e3fba48816a00f9fbd051f2f2be37cd3ef181fe62d61758578f070cce8c` |
| `audit/28-atomic-claim-registry.json` | `20a99652e134428d7661dff76b686e5bf454d7e28de2f2907022dec7a5699c49` |
| `docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md` | `93f251ff13318e62c4ef3da1927a9185a481e48cd786ff8a2a340775dfd56c34` |
| `audit/evidence/remediation6/SHA256SUMS.txt` | `8411ca62551628d803e630b88c0b164d5c907bde905ec467bbc0659ff0f4b300` |
| `audit/evidence/remediation7/SHA256SUMS.txt` | `be509851a9d0fa4f2eeee36fc9fdbbe1e5102684555cbc2066183dae1af1012a` |
| `audit/evidence/remediation8/SHA256SUMS.txt` | `d1fa752be75b00e2df06db47854a18a1bfa7a8564d607029678fb0b74e746f0a` |

El hash del informe se consigna en `report.sha256` en el JSON autoritativo.
