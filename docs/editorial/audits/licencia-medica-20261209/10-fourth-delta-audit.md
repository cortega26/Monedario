# Cuarta auditoría (delta final): licencia-medica-20261209

- **Pieza auditada:**
  - Delta `840e6a45..2d342235` en `src/` y `tests/`: artículo, `correcciones.json`, hub `guias/empleo-ingresos/index.astro` y la guarda (`evidence/fourth/00-delta-src-tests.diff`).
  - Lectura adversarial completa de `src/data/blog/licencia-medica-desde-que-dia-pagan.md` (cuerpo, FAQ, metadatos y `articleLead`).
  - Bloque `LICENCIA_MEDICA_WIZARD_CONFIG` de `src/config/decisionWizards.ts` (l. 3-230).
  - `src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro`.
- **Commit auditado:** HEAD `2d3422355723098acb4f605df57c6379c485d574`. La base del delta es `840e6a45ca63baa4ab830ef4aea3a057cf745fe0`.
  - El delta en `scripts/` solo toca metadatos de la imagen hero (hashes, `method`, `wordCount`) y no contiene claims (`evidence/fourth/00-env.txt`).
- **Rol:** MathAuditAgent + ComplianceAgent (adversarial), protocolo `AI_AUDIT_PROTOCOL v1`, reglas R1–R8.
- **Fecha de consulta de las fuentes:** 2026-12-09, hora de Chile (21:09-21:17 −03). En UTC ya era el 2026-12-10 00:09-00:17 (`evidence/fourth/00-fetch-log.txt`).
- **Veredicto: `CONDITIONAL`.** Quedan 1 defecto de producto medio (Q1), 4 de producto bajos (Q2-Q5) y 2 del paquete de auditoría (QP1-QP2).
  - **No es un dictamen de publicabilidad:** `humanSignoff` sigue `null`, no se marca ningún gate y no se declara la pieza publicable.

## 0. Declaración de independencia y modelo

- **Modelo de esta sesión:** `claude-opus-5-5` (Claude Opus 5.5, Anthropic).
- **Independencia:** solo de **sesión**. Es una sesión fresca, que no redactó ni auditó antes esta pieza y no tiene historial de la redacción ni de las remediaciones.
  - **No hay independencia de familia:** el redactor (Claude Sonnet 5.5), las rondas 1 a 3 y esta ronda son todos de Anthropic. Las rondas 1 a 3 usaron además el **mismo modelo** que esta (`claude-opus-5-5`).
  - Codex/OpenAI no estuvo disponible por límite de uso. El protocolo §1 prefiere otra familia, y esta limitación debe pesar en la firma humana.
- **Uso de rondas previas:** no se usaron `evidence/sources`, `evidence/delta/sources` ni `evidence/third/sources` como prueba. Todas las fuentes se descargaron de nuevo con `curl` en esta sesión, a un directorio aislado. Las URL previas solo sirvieron para localizar páginas.
- **Contenido web:** se trató como no confiable y no se observaron instrucciones inyectadas.
- **Ámbito de independencia:** la redacción que la ronda 3 propuso para T1-T6 (que el redactor copió casi literal) se auditó como texto nuevo. La aprobación de la ronda 3 no se tomó como prueba.

## 1. Método y reproducción (R1, R3, R7)

| Paso | Comando / artefacto (en `evidence/fourth/`) |
|---|---|
| Entorno, SHA y delta | `00-env.txt`, `00-delta-src-tests.diff` (Linux 7.0.0-43, Python 3.13.12, curl 8.5.0, pdftotext 24.02.0; sin `node_modules`) |
| Descarga | `curl -sS -L -A <UA genérico>` a un directorio aislado; código HTTP, tamaño y tipo en `00-fetch-log.txt` |
| Texto plano | `python3 -I 01-totext.py <in> <out>`; el PDF de la Circular con `pdftotext -layout` |
| Manifiesto | `02-sources-sha256.txt`: sha256 de cada descarga cruda y de cada texto guardado |
| Vigencia de la Ley 19.728 | `02b-ley19728-versiones.txt`. Los arts. 5 (versión 2020-09-21), 8 (2001-05-14) y 9 (2020-09-21) están vigentes; solo el art. 10 tiene una versión futura (2027-04-01) |
| Recálculo `Decimal` | `python3 -I 03-recalc.py > 03-recalc.txt` |
| Enlaces | `04-links.txt` → `04-links-status.txt` (código HTTP + `<title>`; posts internos) |
| Guarda | `python3 -I 05-guard-replica.py <repo> > 05-guard-replica.txt`: todas las aserciones de la guarda pasan, más los chequeos del auditor (AUD) |
| Citas literales | `python3 -I 06-quote-check.py sources > 06-quote-check.txt`: **41/41 OK**, con espacios normalizados y contra el archivo fuente completo |

**Fuentes guardadas (`evidence/fourth/sources/`, todas de menos de 300 kB):**
- Los textos completos de las páginas SUSESO, DT y ChileAtiende, el D.F.L. 44, el D.S. 3, la Circular 3917 (`Circ3917-pdf.txt`), SP y SII.
- **Ley 19.728** (312 kB en texto) y **D.F.L. 1/2005** (455 kB): solo extractos de los arts. 5-10 y 149-155. Se re-descargan con las URL de `00-fetch-log.txt`, y el sha256 del original está en `02-sources-sha256.txt`.
- No se guardaron los HTML/XML/PDF crudos. El PDF de la Circular pesa 315 kB.

**Vigencia** (leychile, `fechaVersion` y `derogado="no derogado"`): D.F.L. 44 (2011-10-17), D.S. 3/1984 (2020-03-19), D.F.L. 1/2005 (2025-12-01). Para la Ley 19.728, ver la fila anterior.

**Limitaciones:**
- Vitest no se ejecutó (no hay `node_modules`). Su lugar lo toma la réplica en Python.
- No se usó WebSearch.

## 2. Verificación de T1-T6 y D15-D17 (fuente primaria, extracto literal, consulta 2026-12-09)

| ID | Cambio en HEAD | Estado | Fuente y extracto literal |
|---|---|---|---|
| **T1** (prescripción en licencias continuadas) | l. 117: "prescribe a los **6 meses** (corridos) desde el término de cada licencia, o desde su autorización si esta llegó después. Si tienes licencias continuadas, cuenta el plazo **por separado para cada una**. Ese mismo plazo de 6 meses rige para reclamar ante la SUSESO contra lo que resolvió la COMPIN (D.F.L. N° 1 de 2005, de Salud, art. 155; SUSESO, Circular N° 3.917 de 2026)." | **PARCIAL: cierra T1 pero introduce Q1 (media)** | Las partes correctas: "por separado para cada una", "(corridos)" y la cita del art. 155 y de la Circular. [Circular 3917, 21-07-2026](https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf): "el plazo de 6 meses indicado en el referido inciso segundo del artículo 155 deberá entenderse como días corridos." [D.F.L. 1/2005](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=249177) art. 155 inc. 2: "El derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia." [Compendio Libro III, Título I §8](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html): "Tratándose de licencias médicas continuadas, el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica." **Lo que no está bien:** la alternativa "o desde su autorización" solo está prevista para las licencias **continuadas**. El texto nuevo la aplica a toda licencia y, por la remisión "ese mismo plazo", también al reclamo ante la SUSESO. Para este reclamo, la fuente fija el cómputo solo desde el término (ver Q1). |
| **T2** (excepciones de la AFC) | l. 93: "…unos $180 por cada día de licencia, incluidos los días sin subsidio). No aplica si trabajas en casa particular ni si ya cotizaste 11 años en ese empleo (Ley N° 19.728, arts. 5, 8 y 9)." | **RESUELTO** (la cita queda incompleta: ver Q4) | [Ley 19.728](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=184979), art. 5 a): "Un 0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida con,excepción de los trabajadores de casa particular." Art. 8: "deberá ser retenida y enterada en la Sociedad Administradora, por la respectiva entidad pagadora de subsidios." y "correspondiente al mes anterior a aquél en que se haya iniciado la licencia médica". Art. 9 inc. 3: "Estas cotizaciones deberán enterarse durante un período máximo de once años en cada relación laboral." Los días sin subsidio no salen de la ley sino del [Compendio §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html): "corresponde descontar del subsidio a que tenga derecho el trabajador, la cotización para el seguro de cesantía respecto de la totalidad del período de incapacidad." Recálculo (`03-recalc.txt` §4): 0,6% × 900.000 = 5.400 al mes y **180 al día**. Una licencia de 7 días da 4 días de subsidio ($93.545) y 7 días de AFC ($1.260). |
| **T3** (la SUSESO como alternativa a la reposición) | Paso 3 (l. 125): se eliminó "o reclamo ante la SUSESO". | **RESUELTO** | [Compendio Libro II, Título IV §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html): "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN". El texto queda coherente con l. 115 y con el paso 4. La guarda lo fija. |
| **T4** (FAQ sobre cesantía, UNVERIFIED) | l. 159: "Si la licencia empezó antes del término del contrato, el subsidio se sigue pagando hasta que termine la licencia (D.F.L. N° 44 de 1978, art. 15). Para el seguro de cesantía, confirma con la AFC desde cuándo puedes solicitarlo en tu caso." | **RESUELTO** | [D.F.L. 44](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252) art. 15: "Los subsidios durarán hasta el término de la correspondiente licencia médica, aun cuando haya terminado el contrato de trabajo." [Compendio Libro III, Título I §10](https://www.suseso.gob.cl/622/w3-propertyvalue-768481.html), que lo aplica: "cuando ésta se inicia antes de la fecha del término de sus servicios y se trata de un reposo continuo y por el mismo cuadro clínico." Se retiró la frase "Son trámites distintos que se pueden activar al mismo tiempo", que no tenía fuente. La remisión a la AFC no afirma nada. Es coherente con el D.F.L. 1/2005 art. 155 inc. 1 ("con el subsidio de cesantía, el que podrá ser solicitado cuando aquellas terminen."). |
| **T5** ("observación") | l. 143: "Confundir una licencia 'pendiente de resolución' o devuelta por datos incompletos con un rechazo definitivo. En esos casos la licencia aún no está resuelta: completa los antecedentes que te pidan (D.S. N° 3 de 1984, arts. 13 y 24)." | **RESUELTO en lo sustantivo; cita y alcance imprecisos (Q3)** | [D.S. 3](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7281) art. 13: "serán causal de devolución de la licencia por no cumplir ésta con los correspondientes requisitos." Art. 24: el plazo de la COMPIN se prorroga "por el lapso necesario para el cumplimiento de esas diligencias, el que no podrá exceder de 60 días". [Compendio Libro II, Título II §5](https://www.suseso.gob.cl/622/w3-propertyvalue-774939.html): "Corresponde estampar el N°5 = Pendiente de Resolución, cuando la Unidad de Licencias Médicas o la COMPIN, según corresponda, han prorrogado el plazo" y "Las ISAPRE no pueden utilizar el N°5 Pendiente de Resolución". Lo que falta precisar está en Q3. |
| **T6** ("regla exacta" en el hub) | Hub l. 65: "Responde 2–3 preguntas y revisa qué regla aplica a tu caso: duración, continuación y sector." | **RESUELTO** (sin guarda: ver Q5) | `05-guard-replica.txt` [AUD]: "regla exacta" ya no aparece en el hub. Un barrido de `src/` no encuentra variantes de la pieza. La única coincidencia, `calculatorPortfolio.ts` l. 524, trata de arriendos y no tiene relación. |
| **D15** (S6 = `idNorma=6903`) | S6 → `obtxml?opt=7&idNorma=4252` | **RESUELTO** | La URL responde 200 y su XML es el D.F.L. 44 (`L4252-dfl44.txt`). |
| **D16** (etiqueta de S7) | La etiqueta pasa a "SUSESO — Dictamen 671-2022" | **RESUELTO** | `<title>`: "SUSESO: Normativa y jurisprudencia - Dictamen 671-2022" (200). |
| **D17** (`scope.files` incompleto y V10) | Se agregaron a `scope.files` el wizard, la página del wizard, `llms-full.txt.ts` y `ArticleJsonLd.astro` | **PARCIAL (QP1)** | El texto de V10 es idéntico al anterior; el diff solo lo reformateó. `03-report.md` l. 224 pedía corregirlo, porque "atribuye al artículo cifras que el artículo no contiene". El artículo de `2912ab9d` (l. 154) no fijaba cifras. |

## 3. Defectos abiertos y redacción corregida propuesta (sin aplicar, R8)

### Q1 — media — `product` — La prescripción generaliza "o desde su autorización" a toda licencia y al reclamo ante la SUSESO (error nuevo, introducido en la remediación de T1)

- **Dónde:** artículo l. 117. Se replica en `llms-full.txt`, que copia el cuerpo.
- **Problema:** el art. 155 inc. 2 y el Compendio §8 (párrafo 1: "transcurridos los seis meses desde el término del respectivo reposo, precluye el derecho a cobro por parte del beneficiario.") cuentan el plazo **desde el término de la respectiva licencia**. La alternativa "o bien desde la fecha de su autorización, si ésta se efectuare posterior" aparece **solo** en el párrafo que empieza "Tratándose de licencias médicas continuadas".
  - Para el **reclamo ante la SUSESO**, la Circular 3917 (Libro II, Título IV §4) dice sin alternativa: "es de 6 meses, contados desde la fecha de término de la respectiva licencia."
  - La [FAQ 19938](https://www.suseso.gob.cl/606/w3-article-19938.html) dice lo mismo: "El reclamo debe efectuarse antes de que transcurran 6 meses desde el término de la licencia médica".
  - El texto nuevo dice "desde el término de cada licencia, o desde su autorización si esta llegó después" para cualquier licencia, y luego "Ese mismo plazo de 6 meses rige para reclamar ante la SUSESO".
- **Riesgo:** el error va en la dirección permisiva, sobre un plazo extintivo. Una licencia **reducida** tiene una autorización parcial posterior a su término. Quien cuente los 6 meses desde esa resolución puede presentar su reclamo ante la SUSESO fuera de plazo.
  - Ejemplo (`03-recalc.txt` §6): término 2026-01-20 y autorización 2026-02-27. El plazo correcto vence el 2026-07-20; el que se infiere del texto vence el 2026-08-27, 38 días después. Con la prórroga máxima de la COMPIN (D.S. 3 art. 24: hasta 60 días), la diferencia llega a unos 2 meses.
- **Por qué media y no baja:** contradice una instrucción primaria específica y vigente (Libro II, Título IV §4, introducido por la misma Circular que el texto cita) sobre un plazo que extingue derechos. Es la misma clase de defecto que la ronda 3 calificó como media en T1.
  - **Atenuante:** la propia Circular exceptúa el cómputo cuando existen "gestiones útiles que suspendan el plazo de prescripción". Incluye el caso de la reclamación ante la COMPIN que excede su plazo. El responsable humano puede bajarlo a `baja` si considera que este atenuante cubre el caso típico.
- **Redacción propuesta (reemplaza el tercer punto de l. 117):**
  > - En todo caso, el derecho a cobrar el subsidio prescribe a los **6 meses** (corridos) desde el término de la respectiva licencia. Si tienes licencias continuadas, el plazo se cuenta **por separado para cada una**, desde su término o desde su autorización, si esta fue posterior. Para reclamar ante la SUSESO contra lo que resolvió la COMPIN también tienes **6 meses**, contados desde el término de cada licencia (D.F.L. N° 1 de 2005, de Salud, art. 155; SUSESO, Circular N° 3.917 de 2026).
- **Guarda sugerida:** `expect(article).not.toContain("o desde su autorización si esta llegó después"); expect(article).toContain("contados desde el término de cada licencia");`. La guarda existente "por separado para cada una" sigue pasando.
- **Conflicto de fuentes (se mantiene):** la [FAQ 19935](https://www.suseso.gob.cl/606/w3-article-19935.html) ("En caso de varias licencias médicas que sean continuadas, el plazo se cuenta desde el término de la última.") y el párrafo residual del mismo §8 siguen con la regla antigua. Ese párrafo dice: "En el caso de licencias médicas extendidas sin solución de continuidad y por el mismo cuadro clínico de origen común o maternal, […] debe contabilizarse desde el término del reposo de la última de las licencias médicas continuas autorizadas." Lo confirmé en mi propia descarga del 2026-12-09. La lectura individual de la Circular es la más reciente y específica, y para el lector es la conservadora. El artículo hace bien en seguirla.

### Q2 — baja — `product` — "Ambas cuentan como una sola" sin acotar a la carencia, en tensión con "por separado para cada una"

- **Dónde:** `articleLead.answer` (l. 24: "ambas cuentan como una sola."), cuerpo l. 103 ("ambas se consideran una sola licencia") y wizard l. 100 ("ambas se consideran una sola").
- **Problema:** la fusión de licencias continuadas tiene respaldo para determinar la carencia. [Compendio Libro III, Título I §5](https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html): "deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia."; FAQ 19931: "se debe reliquidar el primer subsidio". Para la prescripción y el reclamo, en cambio, cada licencia se cuenta por separado (l. 117). Dicho sin acotar en el lead, "una sola" invita a volver a aplicar la regla antigua.
- **Redacción propuesta:**
  - l. 24: "Cuando una licencia se otorga inmediatamente a continuación de otra por el mismo diagnóstico, sus días se suman para decidir desde qué día se paga."
  - l. 103: "…y **por el mismo diagnóstico**, sus días se suman para decidir desde qué día se paga. Si juntas suman **más de 10 días**, la entidad debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad (…)."
  - Wizard l. 100: "Cuando una licencia se otorga inmediatamente a continuación de otra por el mismo diagnóstico, sus días se suman para decidir desde qué día se paga. Si en total superan 10 días, el primer subsidio se reliquida y se paga desde el primer día de la licencia original."
  - Todas conservan "inmediatamente a continuación", así que la guarda sigue pasando.

### Q3 — baja — `product` — T5: falta el art. 19, el plazo de devolución y quién completa; "pendiente de resolución" es solo de la COMPIN

- **Dónde:** artículo l. 143.
- **Problema:** la devolución para completar datos, con su plazo y su responsable, está en el **art. 19** del D.S. 3, no en el 13 ni en el 24: "se devolverá de inmediato el formulario al empleador o al trabajador independiente, para que lo complete dentro del 2° día hábil siguiente." Al trabajador dependiente no le corresponde "completar los antecedentes": lo hace el empleador. Además, la Isapre no puede usar el estado "Pendiente de Resolución" (Compendio Libro II, Título II §5).
- **Redacción propuesta:**
  > - **Confundir una licencia devuelta para completar datos, o una licencia «pendiente de resolución» en la COMPIN, con un rechazo definitivo.** En esos casos la licencia aún no está resuelta. Si la devuelven, quien la tramitó (tu empleador, o tú si eres independiente) debe completarla dentro del segundo día hábil siguiente (D.S. N° 3 de 1984, arts. 13, 19 y 24).

### Q4 — baja — `product` — T2: la cita no respalda "incluidos los días sin subsidio"

- **Dónde:** artículo l. 93.
- **Problema:** la regla de descontar la AFC por todo el período de incapacidad viene del Compendio §7.2, no de la Ley 19.728 arts. 5, 8 y 9 (R4).
  - Además, si la licencia no genera ningún día de subsidio (3 días o menos), no hay descuento. §7.2: "n o procederá que la entidad pagadora de subsidios entere la cotización para el seguro de cesantía, por cuanto no existe subsidio del cual efectuar el descuento." (la errata "n o" está en la fuente). El texto actual no lo contradice, porque habla de descontar "del subsidio", pero conviene precisarlo.
- **Redacción propuesta:**
  > Si tienes contrato indefinido, además descuenta del subsidio tu cotización del seguro de cesantía (0,6% de tu remuneración imponible del mes anterior a la licencia; en el ejemplo, unos $180 por cada día de licencia, incluidos los días sin subsidio, siempre que la licencia genere al menos un día de subsidio). No aplica si trabajas en casa particular ni si ya cotizaste 11 años en ese empleo (Ley N° 19.728, arts. 5, 8 y 9; SUSESO, Compendio de licencias médicas y SIL, Libro III, Título I, 7.2).

### Q5 — baja — `product` (superficie «Motor y tests», protocolo §5 b) — La guarda nueva no cubre T6 ni partes de T2

- **Dónde:** `tests/static-analysis/licencia-medica-claims-guard.test.ts`, bloque "T1-T6 de la tercera auditoría".
- **Problema:**
  - La guarda no lee el hub, así que T6 no tiene guarda de regresión.
  - De T2 solo fija "casa particular". El límite de 11 años y los días sin subsidio quedan sin fijar.
  - El protocolo §5 b exige una guarda por hallazgo.
- **Propuesta (agregar al bloque):**
  ```ts
  const hub = readFileSync("src/pages/guias/empleo-ingresos/index.astro", "utf8").replace(/\s+/g, " ");
  expect(hub).not.toContain("regla exacta");
  expect(article).toContain("11 años en ese empleo");
  expect(article).toContain("incluidos los días sin subsidio");
  expect(article).not.toContain("o desde su autorización si esta llegó después"); // Q1
  ```

### QP1 — baja — `audit-package` — D17 solo se cerró en parte: V10 sigue igual

- **Dónde:** `00-scope.json`, vector V10.
- **Redacción propuesta del `claim` de V10:** "Requisitos de acceso. El artículo original solo decía que 'los requisitos de meses cotizados pueden afectar tu derecho al subsidio', sin cifras. Hay que verificar los requisitos que enuncia el texto corregido: dependientes, 6 meses de afiliación, 3 meses de cotización dentro de los 6 anteriores y contrato vigente; independientes, art. 149 del D.F.L. 1/2005."

### QP2 — baja — `audit-package` — El paquete 08 es inexacto y está desactualizado

- **Dónde:** `08-package-for-human-approval.md`.
- **Problema:**
  - La fila "Remediación 3" dice "T1–T6 y D15–D17 aplicados", pero D17 está parcial (QP1).
  - El punto 1 de "Lo que NO está resuelto" sigue diciendo que N1–N7 "no han pasado por una tercera sesión fresca", aunque la ronda 3 ya los auditó. Eso contradice la sección de la ronda 3 agregada arriba.
- **Propuesta:**
  - Agregar una fila "4 (delta) | `claude-opus-5-5`, sesión fresca | `2d342235` | CONDITIONAL | Q1 media; Q2-Q5 bajas; QP1-QP2".
  - Reemplazar el punto 1 por: "La cuarta ronda (delta) dejó Q1 (media) y Q2-Q5 (bajas) abiertos; se requiere aplicarlos y una verificación final (idealmente de otra familia de modelo) o revisión humana directa de ese diff."
  - Corregir "D15–D17 aplicados" por "D15–D16 aplicados; D17 parcial (V10)".

## 4. Lectura adversarial final de la pieza completa

Todas las afirmaciones del artículo, la FAQ, el `articleLead`, el wizard y su página tienen fuente primaria o son orientación sin contenido normativo. Se exceptúan Q1-Q4 y las observaciones de §5.

| Afirmación (superficie) | Estado | Fuente primaria (consulta 2026-12-09) |
|---|---|---|
| Carencia: día 4 si dura ≤10 días; día 1 si dura >10 (lead, l. 57-58, FAQ l. 151, wizard, página del wizard) | OK | D.F.L. 44 art. 14: "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo."; FAQ 19931. |
| Aplica también a los independientes (l. 60) | OK | D.F.L. 1/2005 art. 149: el subsidio de los afiliados "dependientes o independientes" se rige "por las normas del Decreto con Fuerza de Ley N° 44, de 1978". |
| Requisitos de los independientes (l. 73) | OK | D.F.L. 1/2005 art. 149, n.° 2-4 y el inciso sobre el art. 89 del D.L. 3.500 ("a partir del día 1 de julio del año en que se pagaron las cotizaciones y hasta el día 30 de junio del año siguiente a dicho pago."). |
| Base neta sin restar la AFC (l. 77; wizard l. 46 y 181) | OK (ver O11 sobre el wizard) | Compendio §7.2: "dentro del concepto de cotización personal del trabajador se deben entender las cotizaciones de su cargo excluidas las de la Ley N°19.728, sobre seguro de cesantía." |
| Ejemplo: $660.320 / $701.590 / $742.860, promedio $701.590 y **$23.386/día**; rango por AFP de $23.106 a $23.386; sin impuesto único (l. 85-93) | OK | `03-recalc.txt` §1-§3. AFP Uno 0,46% y Provida 1,45% ([SP](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html)). Exención hasta 13,5 UTM: sep. $968.233,50, oct. $974.038,50 y nov. $977.940,00 ([SII UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm)). |
| `correcciones.json`: sobreestimación de $4.947, cerca del 21% | OK | `03-recalc.txt` §5: diferencia 4.947 y 21,15%. |
| Tope (l. 95) y mínimo (l. 97) | OK (O1 sigue) | D.F.L. 44 art. 17: "no podrá ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado." |
| Licencias continuadas (l. 103-105; wizard) | OK en lo sustantivo (Q2 en la redacción; O5) | FAQ 19931 y 19932; Compendio §5. |
| Plazos de presentación y de pronunciamiento (l. 109-111) | OK | D.S. 3 arts. 11, 13, 24 y 25 (re-leídos en `L7281-ds3.txt`). |
| Reclamos: Fonasa, reposición en 5 días hábiles; Isapre, ante la COMPIN en 15 días hábiles; después, la SUSESO (l. 115-116 y 125-126; wizard l. 50, 104, 201-207) | OK | FAQ 19938: "se debe reclamar ante la COMPIN que corresponda al domicilio señalado por la persona afiliada en el contrato de salud, dentro del plazo de 15 días hábiles". El wizard l. 104 está bien en ambas ramas para discrepancias de cálculo: con la COMPIN o la CCAF se reclama ante la SUSESO; con la Isapre, ante la COMPIN en 15 días hábiles. |
| Prescripción y plazo ante la SUSESO (l. 117) | **DIVERGENT** | Ver **Q1**. |
| FAQ del empleador (l. 163) y requisitos del dependiente (l. 167) | OK | SUSESO SIL: "Tener seis meses de afiliación previsional anteriores al mes en que se inicia la licencia."; FAQ 19933; DT 95277. |
| FAQ del término de contrato (l. 159) | OK | D.F.L. 44 art. 15 (T4). |
| Enlaces externos (8) e internos (3) | OK | `04-links-status.txt`: los 8 externos responden 200 con un `<title>` coherente, y los 3 posts internos existen con `draft: false`. |

## 5. Observaciones (no bloquean)

**Observaciones de la ronda 3:**
- **O1 (sigue):** l. 97, "ingreso mínimo que fija la ley para estos efectos". El D.F.L. 44 art. 17 dice "que rija para el sector privado", y SUSESO aplica el ingreso mínimo para fines no remuneracionales.
- **O2 (sigue):** wizard l. 184, "El pago lo gestiona tu COMPIN (si es Fonasa) o tu Isapre." Omite la CCAF. Propuesta: "El pago lo gestiona tu COMPIN o tu Caja de Compensación (si es Fonasa) o tu Isapre."
- **O3 (sigue):** la reducción de días y la carencia. El humano decide si basta la lectura "licencia autorizada".
- **O4 (sigue):** el wizard no tiene ruta para independientes.
- **O5 (sigue):** para no excluir casos válidos, se puede decir "mismo diagnóstico o cuadro clínico" (Compendio §5 y §10).
- **O6 (sigue y se amplía):** `correcciones.json` `sources` no menciona el modelo, el commit ni la fecha (§4 del protocolo), y no cita la Circular N° 3.917 de 2026, el D.F.L. N° 1 de 2005 art. 155 ni la Ley N° 19.728. Esas tres fuentes respaldan los cambios descritos en `fixed[0]` y `fixed[2]`.
- **O7 (sigue):** los tres meses "más próximos", buscando hasta 6 meses hacia atrás (Compendio §3.2).
- **O8 (sigue):** wizard l. 55 y 189, la etiqueta "SUSESO: información sobre licencias médicas" apunta a la FAQ 19938, cuyo título es "¿Ante quién se reclama por el rechazo y el cálculo del subsidio?".
- **O9 (sigue):** emoji "⚠️" en la página del wizard (l. 34).

**Observaciones nuevas:**
- **O10:** paso 4 (l. 126), "con antecedentes nuevos que justifiquen el reposo".
  - La exigencia de "nuevos antecedentes" del Compendio se refiere a la reposición contra la resolución de la propia SUSESO: "sólo procede el recurso de reposición adjuntando nuevos antecedentes".
  - Para la reclamación general, el Compendio pide una "Presentación escrita y fundada" y el "Informe médico del tratante legible, actualizado y con fecha", entre otros documentos.
  - No es falso como consejo. Una redacción más fiel sería: "con un escrito fundado, el informe actualizado de tu médico tratante y la resolución de la reposición".
- **O11:** wizard l. 46 y 181, "(imponible menos cotizaciones e impuesto)". No excluye la AFC, como sí lo hace el artículo (l. 77). Propuesta: "(imponible menos cotizaciones de pensión y salud e impuesto)".
- **O12:** l. 117 omite las excepciones de la Circular 3917. Son la gestión útil, el caso fortuito o la fuerza mayor, y la exclusión del plazo para pensionados de invalidez. La omisión favorece la prudencia del lector, así que es opcional.
- **O13:** l. 142, "Una apelación incompleta suele resolverse negativamente." Es una generalización editorial sin fuente (UNVERIFIED, de bajo impacto). Puede quedar como consejo ("Envía todos los respaldos: la entidad resuelve con lo que tiene a la vista") o retirarse.

## Resumen

- **Veredicto: `CONDITIONAL`.** Bloquea la publicación mientras sigan abiertos los defectos de producto (protocolo §3). No marca `humanSignoff` ni declara la pieza publicable.
- **Cierre de la ronda 3:**
  - **Resueltos:** T3, T4, T6, D15 y D16; también T2 y T5 en lo sustantivo.
  - **Con residuales nuevos:** T1 (Q1), T5 (Q3) y T2 (Q4). D17 sigue parcial (QP1).
- **Defectos abiertos por severidad:**
  - **Alta:** ninguno.
  - **Media (1, `product`):** **Q1**. La prescripción generaliza "o desde su autorización" a toda licencia y al reclamo ante la SUSESO, en contra del art. 155, del Compendio §8 y del Libro II, Título IV §4 (Circular 3917) y de la FAQ 19938.
  - **Baja (4, `product`):**
    - Q2: "una sola" sin acotar a la carencia.
    - Q3: cita y alcance de la devolución y del estado "pendiente de resolución".
    - Q4: cita de "incluidos los días sin subsidio".
    - Q5: la guarda no cubre T6 ni partes de T2.
  - **Baja (2, `audit-package`):**
    - QP1: V10.
    - QP2: el paquete 08 es inexacto y está desactualizado.
- **Errores nuevos introducidos por las ediciones:**
  - Q1, introducido en la remediación de T1. Viene de la redacción que propuso la ronda 3 y que el redactor copió.
  - Q2, la tensión interna que creó esa misma corrección.
  - La imprecisión de las citas en Q3 y Q4.
  - La afirmación inexacta del paquete 08 (QP2).
- **Verificado OK por recálculo y fuente propia:** ninguna cifra cambió en el delta. El recálculo con `Decimal` reproduce:
  - el ejemplo, **$23.386/día**;
  - el rango por AFP, de $23.106 a $23.386;
  - la AFC, $180/día;
  - la diferencia de $4.947 (21,15%).

  Los artículos citados (D.F.L. 44 arts. 14, 15 y 17; Ley 19.728 arts. 5, 8 y 9, vigentes; D.S. 3 arts. 13 y 24; D.F.L. 1/2005 arts. 149 y 155) existen y dicen lo que se afirma, con los matices de Q3 y Q4. Los 41 extractos literales están verificados por código y los enlaces responden 200.
- **Independencia:** solo de sesión. Es la misma familia (Anthropic) que el redactor y el mismo modelo (`claude-opus-5-5`) que las rondas 1 a 3. Codex (OpenAI) no estuvo disponible por límite de uso.
- **Defectos materiales:** **sí queda un defecto material abierto de severidad media (Q1, `product`) y ninguno de severidad alta.** Si el responsable humano lo baja a `baja` por el atenuante de la gestión útil, no quedarían defectos materiales. Aun así, el veredicto seguiría siendo `CONDITIONAL` mientras Q1-Q5 no se apliquen (R8: en un cambio separado) y se verifiquen.
