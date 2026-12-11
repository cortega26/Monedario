# Compliance independiente — licencia médica

**Veredicto de compliance: FAIL** · 16 defectos abiertos. El archivo [06-compliance.json](06-compliance.json) es la fuente autoritativa del veredicto.

Status: BLOCKED — DEFECTS FOUND

Role: ComplianceAgent (Codex, sesión independiente, revisión adversarial)

Protocolo: AI_AUDIT_PROTOCOL v1 · Fase: article-compliance

Commit auditado: `8a2ed3f2c87b3b9e16ec2ebc16014f1b89a81a20`

Auditoría y consulta externa: 2026-12-11 (America/Santiago) · Corte del borrador: 2026-12-10

El borrador tiene una fila normativa faltante, diferencias en el cómputo de plazos e inconsistencias entre la formulación y sus fuentes. La aritmética del ejemplo se reprodujo. El dictamen bloquea el paso a integración. La firma del HumanEditor y la autorización de publicación son etapas posteriores.

## Independencia y alcance de trabajo

| Etapa | Evidencia de asignación |
|---|---|
| Investigación y estructura | Dossier y outline del run disponibles; la metadata no identifica sesiones separadas para ambos artefactos. |
| Redacción | OpenCode DraftAgent, sesión `ses_d9d6efd73ffehVYjrbH0l5i0ri` según `metadata.yaml`. |
| Cálculo | OpenCode MathAuditAgent, sesión `ses_d9d5fbbceffe1O9gG5scU1CQsi` según `metadata.yaml`. |
| Compliance | OpenAI GPT, Codex; sesión `01a2652f-4786-7352-9d16-e43fa266a118`, sin intervención en redacción o Math Audit. |
| HumanEditor | Fuera de esta auditoría. |

La revisión aplica la Constitución, las instrucciones del repo, NORMA_YMYL y AI_AUDIT_PROTOCOL. Se trabajó en el checkout indicado, limpio al inicio y en HEAD separado. La fecha de auditoría es la de ejecución, posterior al corte del borrador mostrado en la plantilla. Se escribieron solamente los dos artefactos del paso 06.

## Cobertura y entailment

| Métrica | Total |
|---|---:|
| Afirmaciones legales o de cálculo regulado distintas en el borrador | 22 |
| Filas que el registro etiqueta `proven` | 21 |
| Filas que el registro etiqueta `out_of_scope` | 4 |
| Afirmaciones del borrador sin fila `proven` | 1 |
| Filas `proven` sin ocurrencia en el borrador | 0 |

Se contaron unidades según la granularidad del registro, con C-26 como identificador de auditoría para el enunciado sin fila. Una repetición en la tabla, la FAQ o el checklist conserva el ID del cuerpo. Una fila `proven` desafiada se cuenta como fila del registro, con su defecto de alcance, cita o redacción en la matriz. C-06 y C-22 delimitan el alcance editorial. C-23 y C-24 identifican listas editoriales; cuando una lista repite una regla (reposiciones, plazos, devolución o continuidad), se contrasta bajo el ID normativo de esa regla. Las recomendaciones documentales de las líneas 175–185 se formularon como preparación del expediente y no como requisitos universales de admisibilidad.

| Claim | Ocurrencias en 04-draft.md | Lectura de la evidencia | Resultado |
|---|---|---|---|
| C-01 | 24, 67–79, 201 | SRC-11 fija el inicio del devengo y el corte de 10 días. La redacción promete pago sin acotar el supuesto. | D-01 |
| C-02 | 77, 201 (implícita) | Días 1 a 3 se deducen de la regla de día 4 para la licencia corta evaluada aisladamente. | D-02 |
| C-03 | 77 | Una licencia aislada de 1 a 3 días termina antes del primer día subsidiable. La frase en el cuerpo pierde esa condición. | D-02 |
| C-04 | 24, 68, 113, 192, 201, 205 | SRC-04 enuncia las dos condiciones y la suma para carencia. Sin regla inversa general ni equivalencia automática entre diagnósticos. | Sustentado |
| C-05 | 24, 68, 115, 192, 201, 205 | La combinación de SRC-04 y SRC-11 implica el devengo desde el primer día de la serie si supera 10 días. La glosa «mismo instrumento» excede ese efecto. | D-03 |
| C-07 | 24, 83 | SRC-05 recoge el art. 7 y separa cesantía. SRC-37/SRC-38 prueban tasas, con alcance distinto de la definición de cotizaciones efectivamente deducibles. | D-04 |
| C-08 | 24, 87, 105, 207–209 | SRC-03/SRC-34 sustentan promedio de montos devengados en los tres meses anteriores más próximos y el divisor 30. La FAQ confunde percibir y devengar. | D-05 |
| C-09 | 89, 209 | SRC-03 apoya seis meses y conservación de ingresos parciales. El contexto del extracto restringe el salto a meses sin importe computable. | D-06 |
| C-10 | 91 | SRC-10 excluye estipendios ocasionales o de período superior al mes. El Compendio precisa el tratamiento de variables mensuales y cláusulas tácitas. | D-07 |
| C-11 | 91, 209 | SRC-15 excluye expresamente el subsidio de cesantía de la base. La exclusión tiene objeto distinto de la cotización AFC. | Sustentado |
| C-12 | 95–105 | SRC-07 y el recálculo respaldan ambos resultados antes de AFC con los supuestos de ejemplo. El escenario de AFC del script no se reproduce en el artículo. | Resultado verificado; D-13 para su evidencia |
| C-13 | 109 | SRC-12 reproduce el art. 15 y sostiene que el subsidio dura hasta el término de la licencia correspondiente aunque termine el contrato. | Sustentado |
| C-14 | 125, 140, 170, 189, 213 | SRC-28/SRC-44/SRC-32 sostienen reposición ante la misma COMPIN, cinco días hábiles y día siguiente a la notificación en la vía descrita. | Sustentado |
| C-15 | 126, 144, 170, 189, 194, 213 | SRC-22/SRC-23 sostienen el reclamo inicial, órgano del domicilio contractual y 15 días hábiles desde recepción. Para el plazo rige el art. 40; la cita añadida al art. 59 de la Ley 19.880 es de la vía de reposición. | Sustentado |
| C-16 | 146 | SRC-22 sostiene trabajador o cargas si Isapre rechaza/modifica, y empleador si estima que no debió autorizarse o que el reposo autorizado excede el necesario. «Excesiva» se refiere al período. | Sustentado con ese alcance |
| C-17 | 127, 148, 170, 189, 213 | SRC-32 remite a la reposición ante el mismo órgano y SRC-44 al cómputo. Mantener el rechazo total o parcial es un supuesto de resolución desfavorable cubierto por la regla. | D-08 |
| C-18 | 128, 152 | SRC-28 y SRC-32 respaldan máximo de 30 días desde presentación; SRC-44 acredita que los días son hábiles. El plazo es el del recurso. | Sustentado |
| C-19 | 129, 154–158, 171, 189, 213 | SRC-02/SRC-01 sostienen el rol de control, el agotamiento y la regla general de seis meses por rechazo o reducción; la Circular enumera excepciones al cómputo. | D-09 |
| C-20 | 119, 130, 134–136, 195 | SRC-09/SRC-01 sostienen plazo general y el disparador alternativo para continuadas. La regla de prescripción tiene excepciones propias. | D-10 |
| C-21 | 160–162, 191 | SRC-19 corrobora la secuencia ante datos requeridos, devolución al destinatario, segundo día hábil y cómputo desde el reingreso. Hay alcance discordante y la devolución inmediata quedó omitida. | D-11, D-14 |
| C-25 | 95–105 | SRC-37/SRC-38/SRC-39 identifican insumos de tasas. Los meses y sueldos son supuestos y los tramos exentos se corroboraron en la tabla oficial. El registro atribuye un resumen a SRC-33 como si fuera literal. | D-12, D-13 |
| C-26 | 79 | La extensión expresa de la regla a afiliados privados de Fonasa e Isapre queda fuera de las filas nominalmente proven. C-06 es exclusivamente una declaración de alcance. | D-15 |

## Defectos abiertos

### D-01 — C-01 — severidad alta

El ancla y la tabla presentan el día 1 o 4 como fecha de pago de cualquier licencia con esa duración. El artículo 14 solo fija desde cuándo se devenga un subsidio que corresponde. El borrador tampoco acota esta regla en el primer bloque de articleLead.answer; el alcance privado aparece recién en la explicación de la fórmula.

04-draft.md:24,67–79,201; SRC-11. La Circular 3.917, considerandos de la p. 2, distingue la autorización previa de la licencia y el derecho a impetrar el subsidio. Delimitar el supuesto de subsidio procedente sin añadir un catálogo de requisitos y distinguir devengo de desembolso. [D.F.L. 44, art. 14](https://www.suseso.gob.cl/622/w3-propertyvalue-222054.html) · [Circular 3.917](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf)

### D-02 — C-03 — severidad media

La frase absoluta sobre licencias de 1 a 3 días y los primeros 3 días de toda licencia corta omite que se evalúa individualmente solo en el supuesto descrito como aislado en la FAQ. Para un primer reposo de 3 días al que siguen 8 sin interrupción y por el mismo cuadro, C-04 y C-05 producen 11 días de serie, con devengo desde el primero si corresponde el subsidio.

04-draft.md:68,77,111–115,199–205; registro C-02/C-03; SRC-11 y SRC-04. Explicitar el supuesto de licencia aislada al repetir ambos bordes. [Compendio III.I §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html)

### D-03 — C-05 — severidad media

Las dos citas permiten deducir el inicio del devengo cuando la serie supera 10 días. No acreditan que la serie sea «un mismo instrumento», como dice semanticSupport, ni que el pago de días ya liquidados se materialice desde el día 1. El borrador usa en todo el recorrido «se paga» pese a excluir la reliquidación.

04-draft.md:24,68,115,192,201,205,215; C-05 cita SRC-04 y SRC-11. Registrar la inferencia acotada a carencia y evitar una lectura operativa sobre pagos previos. Dictamen 34.891-2016: resolución de un caso concreto, no regla general sobre cuándo procede reliquidar. [Compendio III.I §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html) · [Dictamen 34.891-2016](https://www.suseso.gob.cl/612/w3-article-39628.html)

### D-04 — C-07 — severidad media

La cita seleccionada define cotización personal e impuestos en general; las citas del 10% y 7% prueban tasas, no el desglose exhaustivo de lo que se deduce para SIL ni que corresponda descontar pensión en todos los supuestos.

04-draft.md:24,83; SRC-05, SRC-37 y SRC-38. Compendio III.I §3.1 A define las cotizaciones a cargo del trabajador y excluye el descuento de pensión cuando el trabajador se acogió a la opción de no cotizar. Citar ese anclaje directo y explicitar que se descuentan las cotizaciones e impuesto que correspondan. [Compendio III.I §3.1](https://www.suseso.gob.cl/622/w3-propertyvalue-768467.html)

### D-05 — C-08 — severidad alta

La fórmula omite que la remuneración y los subsidios se imputan al mes en que se devengaron y que los meses son anteriores al inicio. La pregunta de FAQ sobre subsidios que «recibí» y su «sí» pueden inducir a contar el mes del pago en lugar del mes del devengo.

04-draft.md:24,87,207–209; SRC-03, SRC-34 y D.F.L. 44 art. 8 (remediation7/sources/dfl44-art8.txt). La regla requiere datos existentes al inicio y montos devengados en los tres meses calendario anteriores más próximos. El ejemplo sí utiliza meses anteriores. [D.F.L. 44, art. 8](https://www.bcn.cl/leychile/navegar?idNorma=4252) · [Compendio III.I §3.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html)

### D-06 — C-09 — severidad media

«Si en esos meses faltan remuneraciones o subsidios» admite buscar un mes más antiguo cuando falta uno de los dos conceptos aunque haya importe computable del otro. La instrucción del Compendio limita el retroceso a meses sin ingresos computables; un ingreso parcial de un día se debe conservar.

04-draft.md:89,209; enunciado C-09 y contexto completo de SRC-03, Compendio III.I §3.2. Precisar el disparador por mes y mantener la ventana máxima de seis meses anteriores. [Compendio III.I §3.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html)

### D-07 — C-10 — severidad baja

La lista abreviada de ejemplos puede leerse como exclusión general de bonificaciones y gratificaciones por su nombre. El criterio es su carácter ocasional o el período al que corresponden; un bono mensual de productividad puede integrar la base.

04-draft.md:91; SRC-10 y Compendio III.I §3.1 B, recogido también en el inicio de L3T1-3-excerpt-3.2.txt. Calificar los ejemplos por su periodicidad u ocasionalidad. [Compendio III.I §3.1](https://www.suseso.gob.cl/622/w3-propertyvalue-768467.html)

### D-08 — C-17 — severidad alta

Para la misma reposición, la tabla de Isapre y el cuerpo/FAQ dicen «desde la notificación», mientras C-17, la regla de Fonasa y Errores comunes indican el día siguiente. La tabla trata el texto como inicio del cómputo. La referencia al art. 39 del D.S. 3 corresponde al reclamo contra la Isapre, no fija los cinco días de esta reposición.

04-draft.md:125–128,140,148,189,213; SRC-44 (Ley 19.880 art. 25), SRC-28 (art. 59) y SRC-32 (Compendio II.IV §2). Unificar el evento y el cómputo en todas las ocurrencias; el reclamo inicial conserva su regla propia de 15 días desde la recepción. [Ley 19.880](https://www.bcn.cl/leychile/navegar?idNorma=210676) · [Compendio II.IV §2](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html)

### D-09 — C-19 — severidad media

La síntesis de Errores comunes reitera el inicio del plazo ante SUSESO sin indicar que es la regla general. El bloque y la FAQ lo califican de general, pero no advierten que ese cómputo puede ceder incluso si la demora de COMPIN impide acudir dentro de seis meses. El registro no ancla la expresión «corridos» ni identifica el contexto de excepciones que limita la regla.

04-draft.md:129–132,154–158,170–171,189,213; Circular 3.917, pp. 2–3, y Compendio II.IV §4 B. Conservar el plazo general y el agotamiento para la vía examinada, indicando el carácter no exhaustivo del cómputo también en resúmenes. [SUSESO, Compendio II.IV §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html) · [Circular 3.917](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf)

### D-10 — C-20 — severidad alta

El cuerpo reconoce el inicio alternativo para una licencia continuada autorizada después de su término, pero la tabla y Errores comunes dicen solo «término de cada licencia». Además, la prescripción se formula sin matiz general o mención de las excepciones por gestiones útiles y caso fortuito o fuerza mayor, que pueden impedir aplicarla.

04-draft.md:119,130–136,195; SRC-09, Circular 3.917 II y Compendio III.I §§8–9 (remediation6/sources/L3T1-9.txt). Homogeneizar el dies a quo y delimitar la síntesis. Mantener separados los eventos de inicio del cobro y de la reclamación ante SUSESO. [SUSESO, Compendio III.I §§8–9](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html) · [Circular 3.917](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf)

### D-11 — C-21 — severidad media

El borrador excluye a independientes y los plazos de resolución inicial, pero incluye al independiente como destinatario de la devolución y fija cuándo empieza el cómputo de resolución del art. 25 del D.S. 3. El plan §10 decidió preservar ese supuesto; el alcance publicado no lo reconoce como excepción.

04-draft.md:50,63,79,160–162,191,215; Plan §10; SRC-19. El art. 19 respalda la actuación para datos requeridos que no obran en poder de la Unidad, COMPIN o Isapre, y exige devolución inmediata. Delimitar el supuesto y su alcance o retirarlo del cuerpo, checklist y registro coherentemente. [D.S. 3, art. 19](https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html)

### D-12 — C-25 — severidad media

El extracto de SRC-33 presenta como cita del SII una nota que resume tres umbrales. Las filas de septiembre, octubre y noviembre no están transcritas de la tabla oficial: el único renglón mensual copiado corresponde a diciembre. En el borrador la única fuente enlazada junto al ejemplo es el SII, que no respalda las tasas de pensión, salud y las comisiones.

04-draft.md:95–105,217–232; 26-source-provenance.json SRC-33, SRC-37 a SRC-39; remediation8/sources/sii-iusc-2026.txt. La consulta directa del 11-12 corroboró los tres umbrales y las fuentes oficiales informan las tasas. Archivar las tres filas originales con su mes e identificar junto al ejemplo las fuentes de tasas. El 1 de enero indicado en validity.from no está acreditado como vigencia del extracto; la evidencia de los umbrales tiene período mensual. [SII, IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) · [SP, comisiones](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html)

### D-13 — C-25 — severidad baja

La salida de un script está registrada como fuente con URL canónica vacía y fecha de cálculo en el campo de publicación. El comando que cita C-25 no sostiene ningún umbral ni tasa. El cálculo sirve como evidencia derivada de C-12, con identidad y fecha propias, y no cumple el contrato de procedencia de una fuente primaria.

26-source-provenance.json SRC-07; C-12/C-25; remediation8/recalculate-example.py y sources/recalculate-example.out.txt. Distinguir publicación de la norma, consulta, fecha de cálculo y ruta reproducible. No presentar la salida como validación de parámetros normativos.

### D-14 — C-21 — severidad media

La procedencia confunde la publicación del decreto base con la vigencia de la redacción citada. SRC-19, SRC-22 y SRC-23 asignan desde 1984 a los artículos 19, 39 y 40 reproducidos en versión consolidada. LeyChile anota modificaciones posteriores, entre ellas el D.S. N° 168 de Salud de 2006.

26-source-provenance.json, validity.from de SRC-19, SRC-22 y SRC-23; D.S. 3 en LeyChile, arts. 19, 39 y 40 y sus notas marginales. Conservar la publicación original del instrumento y documentar por separado la versión consultada y el inicio de las modificaciones aplicables, o declarar la precisión de fecha indeterminada. [D.S. 3, texto consolidado](https://www.bcn.cl/leychile/navegar?idNorma=7281) · [Decreto modificatorio N° 168](https://www.bcn.cl/leychile/navegar?i=248163)

### D-15 — C-26 — severidad media

La aplicabilidad de la regla de carencia a dependientes privados tanto en Fonasa como en Isapre es una afirmación normativa explícita sin fila proven que comprenda esa condición. C-01 mapea el umbral; C-06 solo delimita la audiencia editorial.

04-draft.md:79; 28-atomic-claim-registry.json C-01 y C-06. C-26 es la etiqueta de inventario asignada en esta auditoría al enunciado sin fila. Añadir un anclaje literal compuesto que sustente la aplicabilidad o suprimir la afirmación separada.

### D-16 — C-25 — severidad media

El mapa cubre los IDs y prevé las acciones posteriores, pero atribuye afirmaciones ausentes a articleLead y la FAQ. C-12 figura en articleLead sin ejemplo ni importes; C-25 figura en articleLead en el registro y ausente en el inventario. La FAQ no contiene las reglas completas que el mapa le atribuye para C-03, C-07, C-08, C-10, C-13, C-16, C-18, C-20 y C-21. C-22 a C-24 se agrupan como nota y límites, aunque los dos últimos son listas del cuerpo con afirmaciones cruzadas.

04-draft.md:23–50,175–195,197–215; 27-surface-coherence-inventory.md:81–105; campo surface del registro. Distinguir presencia real, referencia parcial y proyección deliberada; mapear C-26 si permanece. El defecto es del mapa, no de las superficies pendientes de integración.

## Alcance y coherencia

- **Carencia y continuidad.** El resultado 10 → día 4 y 11 → día 1 corresponde a días de devengo cuando existe derecho. La suma por continuidad exige ausencia de interrupción y mismo cuadro clínico. El Dictamen 34.891-2016 documenta una calificación y reliquidación en el caso examinado. El borrador retiró la regla inversa, la equivalencia entre diagnósticos, la condición sobre un primer pago con carencia y el ejemplo 7+5=12. Se revisó el efecto residual de la expresión «se paga» en D-01 a D-03. [D.F.L. 44, art. 14](https://www.suseso.gob.cl/622/w3-propertyvalue-222054.html) · [Compendio, adquisición del derecho](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html) · [Dictamen 34.891-2016](https://www.suseso.gob.cl/612/w3-article-39628.html)
- **AFC y mínimo.** El borrador excluye 0,6%, excepciones contractuales, base, período sujeto a cotización y topes de 90/135,2 UF. «Antes de AFC» delimita el ejemplo y el script conserva el escenario histórico de $180. Las reglas de mínimo y concurrencia también se retiraron. La cita a topes previsionales en la lista de fuentes no se usa como parámetro ni delegación. [Compendio, cotización de cesantía](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html) · [D.F.L. 44, art. 17](https://www.bcn.cl/leychile/navegar?idNorma=4252) · [Topes definitivos 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html)
- **Reposiciones y reclamo inicial.** Los dos períodos de cinco días hábiles son reposiciones ante el órgano que dictó las respectivas resoluciones, con cómputo desde el día siguiente a la notificación. Los 15 días hábiles se refieren al reclamo inicial de Isapre y se vinculan con la recepción de su pronunciamiento. Los 30 días hábiles desde la presentación son el máximo para que la COMPIN resuelva la reposición. D-08 identifica la divergencia de inicio entre superficies. [Ley 19.880, arts. 25 y 59](https://www.bcn.cl/leychile/navegar?idNorma=210676) · [Compendio, reposición ante la COMPIN](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html) · [D.S. 3, art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html)
- **Dos plazos de seis meses.** La Circular 3.917 mantiene cómputos individuales para las licencias continuadas. Solo el pasaje de prescripción de las continuadas que cita C-20 fija como evento alternativo la autorización posterior a su término. En la vía SUSESO por rechazo o reducción, las excepciones al plazo general abarcan gestiones útiles, caso fortuito o fuerza mayor, demora de la COMPIN que impida reclamar a tiempo y la situación de invalidez en los términos de la Circular. Para prescripción, el Compendio trata el efecto interruptivo de gestiones útiles y la improcedencia por caso fortuito o fuerza mayor. Debe preservarse esa diferencia, incluida la diferencia terminológica entre las fuentes. Seis meses corridos no se computan como 180 días. [Circular 3.917, pp. 2–3](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf) · [Compendio, reclamación general](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html) · [Compendio, prescripción y excepciones](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html) · [Código Civil, arts. 48–50](https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8717776&idVersion=2025-08-28)
- **Materias retiradas.** El borrador no desarrolla requisitos de acceso, tabla de pagadores, presentación ordinaria, pago del empleador en los primeros tres días, «Pendiente de Resolución», maternidad, accidentes ni sector público. La nota de alcance no envía al lector a averiguar detalles normativos que el artículo prometa cubrir. La devolución excepcional conserva una referencia operativa al inicio de la resolución inicial y al trabajador independiente, que explica el conflicto D-11. [D.S. 3, arts. 19 y 25](https://www.bcn.cl/leychile/navegar?idNorma=7281)
- **Higiene.** Los dos enlaces de navegación interna del borrador terminan en `/`. No se detectaron marcadores TODO ni promesas literales de garantía. «Siempre» aparece en una oración no normativa y en una pregunta cuya respuesta es negativa. El significado de pago incondicionado sí se audita en D-01. Las fichas de ChileAtiende tienen identificación oficial recuperable por PDF indexado, con el límite de disponibilidad HTML documentado en S-07. [Ficha Fonasa, PDF](https://www.chileatiende.gob.cl/fichas/53052/1/pdf#page=1) · [Ficha Isapre, PDF](https://www.chileatiende.gob.cl/fichas/682/1/pdf#page=1)

## Procedencia y evidencia numérica

Los 22 registros de procedencia contienen 35 extractos de 22 archivos distintos. Coinciden los 35 hashes de archivo declarados y los 35 hashes de cita. Todas las citas registradas aparecen en sus archivos al normalizar espacios y Unicode NFC. También coinciden los enlaces de ida y vuelta entre ambos registros. Esa coincidencia verifica el contenido archivado y permite detectar alteraciones; un texto reproducido por el repositorio puede seguir siendo una paráfrasis de la fuente original (D-12). Los manifiestos de `remediation6`, `remediation7` y `remediation8` verifican 13, 7 y 24 entradas, respectivamente.

Los registros externos identifican organismo, instrumento, artículo o sección, URL, consulta, limitaciones y discrepancias. Se aceptó `indeterminate` donde la limitación consta. La fecha de publicación del D.F.L. 1 de 2005 figura como no acreditada en el extracto de SRC-09. LeyChile confirma el 24-04-2006 como publicación y el 23-09-2005 como promulgación. Las notas oficiales de actualización del Compendio acreditan el 21-07-2026 como vigencia de **ambas** modificaciones de la Circular 3.917. Su fecha de publicación web exacta queda consignada como no acreditada en el paquete auditado. La nota del Libro III mejora la evidencia de SRC-01 si se incorpora en una iteración posterior. [LeyChile, D.F.L. 1](https://www.bcn.cl/leychile/Navegar?idNorma=249177&idParte=8653816&idVersion=) · [SUSESO, notas de actualización](https://www.suseso.gob.cl/622/w3-propertyvalue-800666.html) · [Circular 3917](https://www.suseso.gob.cl/612/w3-article-785798.html)

El `05-math-audit.md` registra **PASS** para la aritmética del mismo blob de borrador (`0208ef7c` y el commit auditado contienen idéntico SHA-256). El recálculo independiente con `Decimal` confirmó los seis netos, los dos promedios, el tramo exento y el redondeo al peso.

| Mes de 2026 | Imponible supuesto | Neto AFP Uno | Neto AFP Provida | Umbral mensual exento |
|---|---:|---:|---:|---:|
| Septiembre | $800.000 | $660.320 | $652.400 | $968.233,50 |
| Octubre | $850.000 | $701.590 | $693.175 | $974.038,50 |
| Noviembre | $900.000 | $742.860 | $733.950 | $977.940,00 |
| Promedio | | $701.590 | $693.175 | |
| Diario antes de AFC | | $23.386,333… → $23.386 | $23.105,833… → $23.106 | |

Las tasas del ejemplo suman 17,46% (10% + 0,46% + 7%) y 18,45% (10% + 1,45% + 7%). Los seis netos quedan bajo sus respectivos umbrales. La consulta a comisiones confirmaba los porcentajes publicados y fechaba el 0,46% de Uno desde el 01-10-2025. La tabla de comisiones consultada no fecha individualmente el inicio de 1,45% de Provida. El ejemplo lo plantea como supuesto y la revisión aritmética se mantiene dentro de esos supuestos. [SII, tabla de IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) · [Superintendencia de Pensiones, cotización obligatoria](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html) · [Superintendencia de Pensiones, comisiones AFP](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html) · [Superintendencia de Salud, cotización de salud](https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/)

El Math Audit §1.3 pasa los plazos por **consistencia de magnitudes**. El contraste legal de eventos de inicio revela D-08 y D-10. La nota del §5 que describe un `sources.yaml` vacío no coincide con ese archivo en el checkout (S-06). Las fuentes consultadas se trataron como evidencia; no se detectaron instrucciones incidentes en el objeto de revisión.

## Scorecard NORMA_YMYL §7

| Dimensión | Peso | Puntaje / 10 | Evidencia |
|---|---:|---:|---|
| Respuesta ancla | 35% | 8,0 | Umbral e inicio visibles; devengo, condición y licencia aislada requieren precisión. |
| Precisión y fuentes | 25% | 6,0 | Aritmética reproducida y reglas principales localizadas; faltan anclajes completos, concordancia de cómputo y una fila normativa. |
| Vigencia y calendario | 15% | 8,0 | Corte explícito, Circular contrastada y meses tributarios identificados; discordancias en versiones del D.S. 3 y metadatos tributarios. |
| Excepciones y cobertura | 15% | 6,5 | Continuidad visible; formulación de prescripción, delimitación de devolución y mapa incompletos. |
| Claridad y estructura | 10% | 8,0 | Tabla orientativa, pasos y FAQ legibles; resúmenes omiten condiciones que sí importan al decidir. |
| **Total ponderado** | **100%** | **7,28** | El mínimo editorial aplicable a PASS es 9,5. |

## Integración posterior a PASS

El inventario asigna las acciones para artículo, lead, FAQ, asistente, guarda, correcciones y derivadas, y ordena su ejecución después de compliance. La alineación pendiente se registra abajo como no bloqueante. D-16 corresponde a contradicciones en las asignaciones del propio mapa.

- **S-01 · article.** Integrar el cuerpo, articleLead, metadatos y FAQ del artículo vivo únicamente con un mapa reconciliado y tras obtener PASS. El inventario prevé sustituir el borrador en el paso 3.
- **S-02 · wizard.** Alinear decisionWizards.ts y revisar la página del asistente después de PASS. Conservar las rutas pertinentes y retirar de sus resultados los detalles de sector público y presentación, la periodicidad y la vía de cálculo señaladas en el inventario.
- **S-03 · guard.** Alinear la guarda y LICENCIA_MEDICA_TEXT al núcleo aprobado, retirar aserciones fuera de alcance y comprobar la cobertura bidireccional del registro en el cambio de integración.
- **S-04 · correcciones.json.** Registrar la nueva corrección material licencia-medica-recorte-alcance-verificado y ejecutar check:correcciones en integración. El historial se conserva como antecedente.
- **S-05 · derived.** Revisar el extractor de FAQ, regenerar llms-full.txt y JSON-LD, y contrastar artículos, glosario y otras copias. Ejecutar los gates del plan y remitir el paquete al HumanEditor en el orden del inventario.
- **S-06 · audit-package.** Completar y conciliar sources.yaml en el paso 5 del mapa: el archivo actual contiene entradas, fechas de corte usadas como fechas de fuente y una entrada del Libro III que enlaza al Libro II §4. El brief y la nota del Math Audit sobre sources.yaml quedaron desactualizados respecto del recorte y del contenido del archivo.
- **S-07 · audit-package.** Se identificaron las fichas oficiales de ChileAtiende 53052 y 682 por sus PDF indexados. La apertura directa de ambas URLs HTML fue indeterminada; la descarga desde el checkout falló en DNS. Revisarlas en el gate de enlaces. No se acreditó un 404 ni se usaron esas fichas como anclaje principal.
- **S-08 · audit-package.** El paquete identifica clientes y sesiones distintas de redacción, cálculo y compliance. La familia subyacente de OpenCode no está declarada en metadata.yaml. El paquete de firma puede consignarla si dispone de ese dato.

## Huellas SHA-256 de los insumos

| Archivo | SHA-256 |
|---|---|
| `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/04-draft.md` | `de43f3d9cbbfb5a2feb5debb2e0a3f465d8e69366d368cb6f9b56c45cf5f6fab` |
| `docs/editorial/audits/licencia-medica-20261209/28-atomic-claim-registry.json` | `c114d1901dd18b41ea20408d06a92de55353027f8e5401f12881bc045bd46e38` |
| `docs/editorial/audits/licencia-medica-20261209/26-source-provenance.json` | `e7ec49f20855424bc6f9c4cd3b94ce46070e642ca5c31a0d9492353a335cd80f` |
| `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/05-math-audit.md` | `c3d6d426084669162611cd46066036a7feaf1c16e74109d7cbdc7bfdcbdcac5a` |
| `docs/editorial/audits/licencia-medica-20261209/27-surface-coherence-inventory.md` | `85cec3b92317c443654a9c700c184fc96a3766547f8a910d3d8383c358c6ea32` |
| `docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md` | `dacb49bd71ff7f91ff9d9782f1a39438fe38a298ac732fbe23ff2b4015e5ba14` |
| `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/01-brief.yaml` | `94ddc139841990db579942c038e0a323163851c7497ecd6b946eecec5cc43b76` |
| `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/sources.yaml` | `741e74f139a15483f5ab2aacd6c74a742b23fe73a26957bd5b006d71ab225fd7` |
| `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/metadata.yaml` | `a0ea98ff21eede8ff46cf11fe65b06abc5b28576ea5b23758b8c964b2b55da6c` |

## Reproducción

Ejecutar desde la raíz del checkout con Bash y Python 3. Los identificadores del inventario y las comparaciones normativas se reproducen siguiendo las líneas de la matriz y las fuentes enlazadas. El comando valida los insumos contra el commit, coteja las citas con sus archivos y repite el cálculo principal.

```bash
run=artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
audit=docs/editorial/audits/licencia-medica-20261209
git rev-parse HEAD
git diff --check
sha256sum "$run"/{04-draft.md,05-math-audit.md,06-compliance.md} \
  "$audit"/{26-source-provenance.json,27-surface-coherence-inventory.md,28-atomic-claim-registry.json} \
  docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md
(cd "$audit/evidence/remediation6/sources" && sha256sum -c ../SHA256SUMS.txt)
(cd "$audit/evidence/remediation7" && sha256sum -c SHA256SUMS.txt)
(cd "$audit/evidence/remediation8" && sha256sum -c SHA256SUMS.txt)
python3 "$audit/evidence/remediation8/recalculate-example.py"
python3 - "$run" "$audit" <<'PY'
from collections import Counter
from decimal import Decimal as D, ROUND_HALF_UP
from hashlib import sha256
from pathlib import Path
from subprocess import check_output
from unicodedata import normalize
import json
import sys

run, audit = map(Path, sys.argv[1:])
result = json.loads((run / "06-compliance.json").read_text())
assert result["verdict"] in {"PASS", "FAIL"}
assert (result["verdict"] == "PASS") == (len(result["defects"]) == 0)
assert f'**Veredicto de compliance: {result["verdict"]}**' in (run / "06-compliance.md").read_text()
for key in ("draft", "claimRegistry", "sourceRegistry", "mathAudit", "report"):
    item = result[key]
    data = Path(item["path"]).read_bytes()
    assert sha256(data).hexdigest() == item["sha256"], key
    if key != "report":
        assert data == check_output(
            ["git", "show", f'{result["auditedCommit"]}:{item["path"]}']
        ), key

def normalized(s):
    return " ".join(normalize("NFC", s).split())

registry = json.loads((audit / "28-atomic-claim-registry.json").read_text())
provenance = json.loads((audit / "26-source-provenance.json").read_text())
sources = {}
for source in provenance["sources"]:
    files = []
    for extract in source["extracts"]:
        path = Path(extract.get("file", source["extractFile"]))
        data = path.read_bytes()
        quote = extract["quote"]
        assert sha256(data).hexdigest() == extract["fileSha256"], path
        assert sha256(quote.encode()).hexdigest() == extract["quoteSha256"], path
        normalized_file = normalized(data.decode())
        assert normalized(quote) in normalized_file, path
        files.append(normalized_file)
    sources[source["id"]] = files

forward = set()
for claim in registry["claims"]:
    for cite in claim["sources"]:
        sid = cite["sourceId"]
        assert any(normalized(cite["quote"]) in data for data in sources[sid]), claim["id"]
        forward.add((sid, claim["id"]))
reverse = {(s["id"], c) for s in provenance["sources"] for c in s["claims"]}
assert forward == reverse
statuses = Counter(c["status"] for c in registry["claims"])
assert dict(statuses) == {"proven": 21, "out_of_scope": 4}
assert result["coverage"]["articleLegalClaims"] == (
    result["coverage"]["provenClaims"] - result["coverage"]["unusedProvenClaims"]
    + result["coverage"]["unmappedArticleClaims"]
)
print(f"{len(sources)} fuentes; {sum(map(len, sources.values()))} extractos; {dict(statuses)}")

gross = list(map(D, ("800000", "850000", "900000")))
threshold = list(map(D, ("968233.50", "974038.50", "977940.00")))
for name, commission, expected in [("Uno", "0.0046", 23386), ("Provida", "0.0145", 23106)]:
    rate = D("0.10") + D("0.07") + D(commission)
    net = [g * (1 - rate) for g in gross]
    assert all(n < t for n, t in zip(net, threshold))
    average = sum(net) / len(net)
    daily = average / D("30")
    rounded = daily.quantize(D("1"), rounding=ROUND_HALF_UP)
    assert rounded == expected
    print(name, "netos", *net, "promedio", average, "diario", daily, "al peso", rounded)

# Bordes aritméticos de una licencia aislada con derecho a SIL.
assert [max(0, n - 3) if n <= 10 else n for n in (1, 2, 3, 4, 10, 11)] == [0, 0, 0, 1, 7, 11]
PY
```

Salida del recálculo independiente: Uno `660320.0000 701590.0000 742860.0000 701590.0000 23386.33333333333333333333333 23386`; Provida `652400.0000 693175.0000 733950.0000 693175.0000 23105.83333333333333333333333 23106`. El hash SHA-256 de este informe se consigna en `06-compliance.json`.
