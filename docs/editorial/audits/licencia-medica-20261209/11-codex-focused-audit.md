<!-- Conservación del informe: texto íntegro del mensaje final de la sesión de Codex (OpenAI) del 2026-12-10 12:23 UTC,
     extraído sin modificaciones desde ~/.codex/sessions/2026/12/10/rollout-2026-12-10T09-13-49-01a25fdf-c25b-7202-bf5c-9c533206bacf.jsonl.
     Auditado: SHA 6a804eab2e64f0c61bc6b35262bee4b1de03279b. Conclusiones sin alterar. Las rutas /tmp/monedario-pr857-codex.eFiBSY/ citadas
     por el informe pertenecen a esa sesión; los archivos que se pudieron recuperar están en evidence/codex/. El bloque oai-mem-citation final
     es metadato interno de Codex y se conserva tal cual. -->

# Auditoría editorial independiente — Monedario PR #857

**Veredicto: FAIL.** Quedan **1 defecto de producto alto, 4 medios y 2 bajos**, además de **2 defectos bajos del paquete de auditoría**. El defecto principal afecta a afiliados a Isapre: el artículo y el asistente indican que pueden acudir a SUSESO tras la primera resolución de COMPIN, aunque todavía corresponde presentar una reposición ante esa misma COMPIN. Seguir esa instrucción puede dejar vencer el plazo de cinco días hábiles.

**Auditor:** Codex, GPT-6, OpenAI. Sesión independiente de la redacción y de las cuatro auditorías Anthropic, con independencia de familia. El identificador exacto de la variante del modelo no está expuesto en esta sesión.

**Objeto:** `cortega26/Monedario`, rama `fix/risk-tiers-licencia-medica`, SHA `6a804eab2e64f0c61bc6b35262bee4b1de03279b`. Antes de abrir el worktree, GitHub confirmó que el PR estaba abierto como borrador, con destino `main` y el SHA solicitado. GitHub Actions registró éxito en CI, Docs CI, Python CI y Security Scans para ese SHA. [PR #857](https://github.com/cortega26/Monedario/pull/857) · [Ejecución de CI](https://github.com/cortega26/Monedario/actions/runs/48442944027)

## Fuentes y criterio normativo

Consulté las fuentes oficiales el **10 de diciembre de 2026, hora de Chile**. Usé las rondas anteriores para identificar afirmaciones que debía comprobar.

| Materia | Evidencia primaria y alcance |
|---|---|
| **Prescripción del subsidio** | El D.F.L. N.º 1 de 2005, art. 155 inc. 2, fija seis meses «desde el término de la respectiva licencia». El Libro III, Título I, §8 aplica el plazo a la solicitud y al cobro efectivo. Para licencias continuadas, la Circular 3.917 ordena el cómputo individual y contempla la autorización posterior para el cobro. El D.F.L. se dictó en 2005 y se publicó en 2006, lo que explica la etiqueta del Compendio. [LeyChile](https://www.bcn.cl/leychile/navegar?idNorma=249177) · [Art. 155 en SUSESO](https://www.suseso.gob.cl/622/w3-propertyvalue-221588.html) · [Compendio, Libro III, §8](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html) |
| **Reclamación ante SUSESO** | La Circular 3.917, vigente desde el **21-07-2026**, establece seis meses corridos desde el término de cada licencia rechazada o reducida, también si son continuadas. Aplica a personas trabajadoras del sector público y privado afiliadas a Fonasa o Isapre. El Compendio exige que «se encuentren agotadas las instancias de reclamo ante la COMPIN». Si varias partes presentaron reposición, deben resolverse todas. [Circular firmada, pp. 3–4](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf) · [Compendio, Libro II, Título IV](https://www.suseso.gob.cl/622/w3-propertyvalue-774960.html) · [§4, admisibilidad](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html) |
| **Fonasa e Isapre** | Fonasa presenta reposición en **5 días hábiles** desde la notificación de COMPIN. En Isapre, el primer reclamo se presenta ante la COMPIN del domicilio fijado en el contrato de salud, en **15 días hábiles** desde la recepción del pronunciamiento de la Isapre. Si el pronunciamiento de COMPIN sigue siendo desfavorable, corresponde la reposición ante la misma COMPIN, también en **5 días hábiles**. COMPIN tiene **30 días hábiles** desde la presentación para resolver la reposición, conforme a los arts. 25 y 59 de la Ley 19.880. La Circular 3.926 sobre la coordinación del trámite Isapre–COMPIN tiene vigencia desde el **04-01-2027**. [D.S. N.º 3, art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html) · [Compendio, Libro II, Título IV, §2](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html) · [Ley 19.880](https://www.bcn.cl/leychile/navegar?idNorma=210676) · [Secuencia publicada por SUSESO](https://www.suseso.gob.cl/605/w3-article-784808.html) · [Circular 3.926](https://www.suseso.gob.cl/612/w3-article-790656.html) |
| **Excepciones** | El Libro II, Título IV, §4 contempla gestiones útiles que suspenden la prescripción y caso fortuito o fuerza mayor. Incluye el atraso de COMPIN **si excede el plazo para pronunciarse e impide reclamar dentro de los seis meses**. Excluye de ese plazo las licencias previas a una pensión de invalidez, rechazadas o reducidas, cuando el dictamen de invalidez es definitivo y legalmente ejecutoriado. Para **cobro**, el Libro III, Título I, §9 dispone que las gestiones útiles oportunas «interrumpirán el plazo de prescripción» y enumera supuestos de caso fortuito o fuerza mayor. [Compendio, Libro II, §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html) · [Compendio, Libro III, §9](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html) |

**Discrepancias entre fuentes.** Para el cómputo general por licencia, el art. 155 fija el anclaje legal y la Circular 3.917 modifica expresamente el Compendio. La FAQ 19935 y otro párrafo del §8 todavía remiten al término de la última licencia autorizada. La instrucción modificatoria posterior respalda el cómputo individual como regla general, pero el texto oficial consolidado conserva la discrepancia. Además, el §9.2.10 mantiene un supuesto específico de protección de la maternidad que cuenta desde el término del descanso postnatal. Corresponde acotar la guía a licencias de origen común y conservar constancia de la discrepancia. Para Isapre, la frase general del §3 sobre acudir a SUSESO se lee con el requisito específico de admisibilidad del §4. La guía de SUSESO y la ficha de COMPIN en ChileAtiende confirman la secuencia completa. [Circular 3.917](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf) · [FAQ 19935](https://www.suseso.gob.cl/606/w3-article-19935.html) · [Compendio, Libro III, §§8–9](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html) · [Compendio, Libro II, §3](https://www.suseso.gob.cl/622/w3-propertyvalue-774963.html) · [ChileAtiende, ficha 682](https://www.chileatiende.gob.cl/fichas/682)

## Resultado por remediación

| Remediación | Resultado en el SHA auditado |
|---|---|
| **Q1 — Cómputo individual** | **Resuelta en su objeto original.** El artículo limita la autorización posterior al cómputo del cobro en licencias continuadas. Para reclamar ante SUSESO, fija el término de cada licencia. Persisten defectos en la presentación de las excepciones y en el cierre documental. |
| **Q2 — Carencia en licencias continuadas** | **Parcial.** El cuerpo, `articleLead` y el asistente acotan la suma de días a la carencia. El cuerpo todavía excluye de forma categórica diagnósticos distintos, incluso cuando integran el mismo cuadro clínico. El registro de correcciones conserva la redacción amplia «las licencias solo se unen». |
| **Q3 — Devolución y estado pendiente** | **Resuelta.** El art. 19 respalda que el empleador o la persona independiente complete el formulario devuelto dentro del segundo día hábil siguiente. El estado formal «Pendiente de Resolución» corresponde a COMPIN o su Unidad de Licencias Médicas cuando prorroga el plazo. [D.S. N.º 3, art. 19](https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html) · [Compendio, Libro II, Título II, §5.2](https://www.suseso.gob.cl/622/w3-propertyvalue-774939.html) |
| **Q4 — Cotización de cesantía** | **Parcial.** La cita al §7.2 y la exclusión de la AFC de la base neta son correctas. La condición nueva se formula por licencia y pierde el caso en que una continuación genera el subsidio que permite descontar la AFC de todo el reposo. [Compendio, Libro III, §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html) |
| **Q5 — Guarda de regresión** | **Parcial.** Se agregó cobertura literal para el hub, el límite de 11 años y los días sin subsidio. La prueba deja pasar contradicciones normativas en las mismas superficies que afirma proteger. |
| **Remediación 5 — Vías, plazos y excepciones** | **Parcial, con un defecto alto.** El cuerpo separa los plazos y describe la reposición Fonasa. El paso a paso y el asistente permiten interpretar que el primer reclamo Isapre basta para acudir a SUSESO. El paso a paso también presenta el plazo sin excepciones y «Errores comunes» cambia su fecha de inicio. |

La FAQ visible remite al apartado de plazos y no introduce un cómputo propio. La página Astro del asistente monta `LICENCIA_MEDICA_WIZARD_CONFIG`, por lo que reproduce el defecto de esa configuración. El hub presenta los enlaces sin añadir plazos. `llms-full.txt.ts` incorpora el cuerpo del artículo y propaga sus contradicciones. La rama del asistente dedicada al **monto** del subsidio se revisó como materia distinta del rechazo o reducción del reposo. El issue #860 quedó fuera del alcance.

## Defectos abiertos y redacción propuesta

1. **LM-01 · Alta · `product` · Artículo, paso a paso y asistente.** El artículo, líneas 116 y 129, y `decisionWizards.ts`, líneas 203–208, permiten saltar la reposición Isapre. La expresión «tu reposición» también omite que puede haberla interpuesto otra parte y que deben resolverse todas las presentadas. Reemplazar la secuencia y usar el mismo criterio en las ramas del asistente y en el registro público de correcciones. [Compendio, Libro II, §§2 y 4](https://www.suseso.gob.cl/622/w3-propertyvalue-774960.html) · [ChileAtiende, ficha 682](https://www.chileatiende.gob.cl/fichas/682)

   > Si estás en Fonasa y la COMPIN rechazó o redujo tu licencia, presenta reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. Si estás en Isapre, reclama primero ante la COMPIN del domicilio indicado en tu contrato de salud, dentro de 15 días hábiles desde que recibiste la resolución de la Isapre. Si la COMPIN mantiene total o parcialmente el rechazo o la reducción, presenta reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. La COMPIN tiene hasta 30 días hábiles desde la presentación para resolver la reposición. Puedes presentar una reclamación general ante SUSESO si la decisión sigue afectándote y la COMPIN ya resolvió todas las reposiciones presentadas. Adjunta la resolución de reposición, un escrito fundado y los antecedentes que correspondan a la causal.

2. **LM-02 · Media · `product` · Artículo, asistente y registro de correcciones.** El texto nuevo omite la excepción de pensión de invalidez. El paso 4 y el asistente vuelven a presentar los seis meses como un límite absoluto. El artículo tampoco distingue claramente el efecto de las gestiones útiles sobre el cobro del tratamiento excepcional del plazo de reclamación. Añadir las dos reglas al cuerpo y enlazarlas desde el paso 4 y el asistente. Incorporar el art. 155, la Circular 3.917 y los §§4, 8 y 9 en las fuentes de la entrada de corrección. [Compendio, Libro II, §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html) · [Compendio, Libro III, §9](https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html)

   > Para solicitar y cobrar el subsidio de origen común rige, por regla general, un plazo de 6 meses corridos. Una gestión útil oportuna y acreditada puede interrumpir la prescripción. El caso fortuito o la fuerza mayor acreditados pueden impedir que se aplique.  
   > Para reclamar ante SUSESO, la regla general es de 6 meses corridos desde el término de cada licencia. El cómputo ordinario puede dejar de aplicarse por gestiones útiles, caso fortuito o fuerza mayor. Esto incluye el atraso de la COMPIN cuando excede su plazo para resolver y te impide reclamar a tiempo. Si tienes una pensión de invalidez con dictamen definitivo y legalmente ejecutoriado, puedes reclamar por licencias anteriores a la pensión que fueron rechazadas o reducidas sin quedar sujeto a ese plazo de 6 meses.

3. **LM-03 · Media · `product` · Artículo y reproducción en `llms-full.txt`.** «Errores comunes», línea 144, atribuye el inicio del plazo a la notificación sin identificar el trámite. Contradice el cómputo desde el término de la licencia en el apartado principal. Es un texto anterior que quedó en conflicto con la remediación. [Circular 3.917](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf) · [D.S. N.º 3, art. 40](https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html)

   > Distingue las fechas. Para el reclamo inicial contra la Isapre, usa la fecha en que recibiste su pronunciamiento. Para la reposición ante COMPIN, usa la fecha de notificación de la resolución que impugnas. Para la reclamación general ante SUSESO, usa como regla general la fecha de término de cada licencia.

4. **LM-04 · Media · `product` · Cuerpo, `articleLead`, asistente y registro.** Un cambio de diagnóstico puede corresponder al mismo cuadro clínico. SUSESO ordenó reliquidar un caso con dos diagnósticos distintos tras establecer esa continuidad. La regla categórica del artículo puede hacer que se descarten días subvencionables. Usar en las cuatro superficies el siguiente criterio. [Compendio, Libro III, §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html) · [Dictamen 34891-2016, vigencia no alterada](https://www.suseso.gob.cl/612/w3-article-39628.html)

   > Si las licencias se suceden sin interrupción y corresponden al mismo cuadro clínico, sus días se suman para determinar la carencia. Un diagnóstico distinto puede corresponder al mismo cuadro clínico. Si hay una interrupción o se trata de cuadros clínicos distintos, la carencia se evalúa por separado.

5. **LM-05 · Baja · `product` · Artículo, línea 93.** La condición agregada por Q4 omite que una continuación puede activar el descuento por los días de una licencia anterior que por sí sola no devengó subsidio. En el caso reproducido de 3 + 4 días, la cotización de cargo del trabajador es **$1.260**, frente a **$720** si se excluyen los tres primeros días. [Compendio, Libro III, §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html) · [Ley 19.728, arts. 5, 8 y 9](https://www.bcn.cl/leychile/navegar?idNorma=184979)

   > Si corresponde descontar tu cotización personal del seguro de cesantía, la entidad pagadora la descuenta del subsidio. Para un contrato indefinido afecto, se calcula sobre la remuneración imponible para ese seguro del mes anterior al inicio de la licencia o, si no la hay, sobre la remuneración pactada en el contrato. El descuento cubre todo el período de incapacidad. Si una continuación genera al menos un día de subsidio, se incluyen los días de carencia de la licencia anterior. Cuando el reposo no genera subsidio, la entidad pagadora no tiene un subsidio del cual descontar esa cotización.

6. **LM-06 · Media · `product` · Fórmula del artículo, asistente y registro.** La redacción anterior al delta presenta como fijos los tres meses calendario anteriores. El D.F.L. 44 dice «los tres meses calendario más próximos». SUSESO permite buscar hasta seis meses hacia atrás cuando faltan meses con remuneración o subsidio y exige conservar los meses con ingresos parciales. El asistente también dice «menos cotizaciones e impuesto» sin precisar cuáles, lo que deja abierta una lectura que resta la AFC. El ejemplo de septiembre a noviembre sigue siendo correcto. [D.F.L. N.º 44, arts. 7–8](https://www.bcn.cl/leychile/navegar?idNorma=4252) · [Compendio, Libro III, §§3.2 y 7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768461.html)

   > Para trabajadores dependientes, el subsidio diario se obtiene dividiendo por 30 el promedio de las remuneraciones mensuales netas, de los subsidios o de ambos, según corresponda, de los tres meses calendario más próximos al mes de inicio de la licencia. Si faltan meses con remuneración o subsidio, se puede buscar hasta seis meses hacia atrás. Se incluyen los meses con ingresos parciales. Para el cálculo, la remuneración neta es la imponible menos las cotizaciones personales de pensión y salud y el impuesto correspondiente. La cotización personal del seguro de cesantía, cuando procede, se descuenta después del subsidio.

7. **LM-07 · Baja · `product` · Guarda y campo `prevention` del registro.** Vitest pasó **9/9** con el contenido original. En copias temporales, la misma guarda pasó con seis mutaciones independientes: salto de la reposición Isapre, inicio del plazo desde la notificación en el paso 4, inversión del efecto de la gestión útil, devolución en diez días, descuento AFC sin subsidio y contradicción en el registro. El control que cambió el literal exacto del cómputo sí falló. La prueba numérica verifica aritmética con constantes propias. Las pruebas de texto verifican presencia o ausencia de frases. [Script de prueba](/tmp/monedario-pr857-codex.eFiBSY/probar_guardas.py) · [Salida](/tmp/monedario-pr857-codex.eFiBSY/guardas.txt)

   > La guarda comprueba por separado que cada vía conserva sus etapas y plazos, que el cobro y la reclamación tienen anclajes distintos, que las excepciones se mantienen en los pasos resumidos y que el registro público coincide con el artículo y el asistente.

   Incorporar esos casos como aserciones por sección y por resultado del asistente, incluidos los casos de devolución y AFC. Publicar ese texto en `prevention` cuando las seis mutaciones sean detectadas.

8. **AP-01 · Baja · `audit-package` · Paquete 08.** V10 fue corregido. El paquete 08 afirma que el propietario resolvió el conflicto oficial y que el paso 4 y el asistente quedaron alineados. También remite a firmar `02-result.json`, cuyo `scope.commit` corresponde a la primera ronda sobre `2912ab9d`. Sustituir esas indicaciones por:

   > La Circular 3.917 respalda el cómputo individual como regla general. El Compendio conserva un párrafo discrepante y un supuesto específico de maternidad. La auditoría independiente de `6a804eab2e64f0c61bc6b35262bee4b1de03279b` documenta defectos pendientes en la vía Isapre, las excepciones y las superficies relacionadas. Toda firma humana debe identificar el SHA efectivamente revisado. `02-result.json` documenta la primera ronda sobre `2912ab9d`.

9. **AP-02 · Baja · `audit-package` · Manifiesto de evidencias.** Ejecutado desde `evidence/delta/sources`, `sha256sum -c ../02-sources-sha256.txt` verificó **37 archivos** y encontró **16 ausentes**. Corresponden a los HTML retirados por `6c7d6cf2`. Los hashes conservan valor histórico, pero el manifiesto completo ya no se puede validar en el checkout auditado. Propuesta para el paquete y el manifiesto:

   > El manifiesto histórico incluye 16 HTML retirados en `6c7d6cf2`. Para validar la evidencia presente en este SHA, usa el manifiesto de archivos conservados. Para verificar los HTML históricos, recupera los blobs del árbol anterior a ese retiro y compáralos con el manifiesto original.

## Recálculo independiente

Ejecuté `python3 -I recalculo.py` con `Decimal` y redondeo al peso al final. Usé 10% de pensión, 0,46% de comisión AFP Uno y 7% de salud. Los tres imponibles están bajo el umbral mensual de IUSC incluso antes de las deducciones. La cotización AFC se calculó aparte sobre el imponible del mes anterior. [D.L. N.º 3.500, art. 17](https://www.suseso.gob.cl/612/w3-article-490777.html) · [Comisiones AFP](https://www71.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html) · [Cotización de salud](https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/) · [UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) · [Tabla IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm)

```text
2026-09 imponible=800000 pensión=83680.00 salud=56000.00 umbral_IUSC=968233.50 IUSC=0 neta=660320.00
2026-10 imponible=850000 pensión=88910.00 salud=59500.00 umbral_IUSC=974038.50 IUSC=0 neta=701590.00
2026-11 imponible=900000 pensión=94140.00 salud=63000.00 umbral_IUSC=977940.00 IUSC=0 neta=742860.00
promedio=701590.00 diario_exacto=23386.33333333333333333333333 diario_redondeado=23386
diario_si_se_restara_AFC_de_la_base=23216 AFC_por_día_de_reposo=180.00
reposo=3 días_subsidiados=0 SIL=0 AFC=0 SIL_tras_AFC=0
reposo=7 días_subsidiados=4 SIL=93545 AFC=1260 SIL_tras_AFC=92285
diferencia_ejemplos=4947 sobreestimación_pct=21.15
término=2026-08-10 autorización=2026-09-05 plazo_base_SUSESO=2027-02-10 cobro_criterio_individual=2027-03-05
término=2026-09-10 autorización=2026-09-08 plazo_base_SUSESO=2027-03-10 cobro_criterio_individual=2027-03-10
continuación=3+4 AFC_todo_reposo=1260 AFC_si_se_excluye_primera_licencia=720
```

Los vencimientos son ejemplos del cómputo base, antes de aplicar excepciones. El monto publicado de **$23.386 diarios** y la diferencia de **$4.947** en el registro se reproducen. [Código del recálculo](/tmp/monedario-pr857-codex.eFiBSY/recalculo.py) · [Salida original](/tmp/monedario-pr857-codex.eFiBSY/recalculo.txt) · [Código Civil, art. 48](https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8717776&idVersion=2025-08-28)

## Método y verificación del repositorio

- Usé la lectura remota del PR y sus workflows, un clon local de solo lectura de los objetos de origen y un worktree separado en `/tmp/monedario-pr857-codex.eFiBSY/worktree`. Fijé el SHA con `git worktree add --detach` y lo verifiqué con `git rev-parse HEAD`. Leí los seis documentos requeridos y revisé `git diff 2d342235..HEAD -- src tests`, además de las superficies relacionadas.
- Entorno de ejecución: Linux `7.0.0-43-generic`, Git `2.43.0`, Python `3.13.12`, Node `22.20.0` y Vitest `4.1.11`. Corrí Vitest con `--no-cache` en una copia desechable de los archivos del SHA. Ejecuté `node scripts/check-audit-artifacts.mjs`, `node scripts/check-correcciones.mjs` y `git diff --check 2d342235..HEAD -- src tests`. Los tres pasaron. Los validadores comprueban estructura y trazabilidad técnica. La auditoría fue de fuente y configuración, sin build ni validación sobre producción.
- `git status --porcelain=v1 --branch --untracked-files=all` produjo los mismos estados limpios al inicio y al cierre en ambos árboles. `git diff --exit-code HEAD --` salió con código 0 en ambos y el `HEAD` principal se mantuvo en `45efc6683d9da7f333a75816938967461eb60cc0`. Todos los archivos auxiliares quedaron en `/tmp`. No se modificaron archivos del repositorio, no hubo commit, push, merge ni despliegue, y `humanSignoff` sigue en `null`.

## Resumen

Quedan defectos materiales de severidad **alta y media**. El salto de la reposición Isapre, los plazos contradictorios y las excepciones omitidas pueden cambiar cómo actúa un lector ante un rechazo. El protocolo `AI_AUDIT_PROTOCOL` §§2–3 y la `NORMA_YMYL` §§1.1 y 6 bloquean el avance a aprobación en este SHA. **Hay evidencia suficiente para que el propietario revise y adjudique los hallazgos. La firma humana para publicación queda pendiente de la remediación y su verificación.**

<oai-mem-citation>
<citation_entries>
skills/monedario-ymyl-independent-audit/SKILL.md:19-39|note=[audit isolation and independent verification procedure]
MEMORY.md:1504-1507|note=[exact checkout and primary source verification preferences]
</citation_entries>
<rollout_ids>
01a1c856-9823-77e3-bd71-c5ee9433ab9e
01a1c803-20b7-7ba3-8545-b6ce43f6efdd
</rollout_ids>
</oai-mem-citation>