# Tercera auditoría (HEAD definitivo): licencia-medica-20261209

- **Pieza auditada:**
  - `src/data/blog/licencia-medica-desde-que-dia-pagan.md`: cuerpo, FAQ, metadatos y `articleLead`.
  - Bloque `LICENCIA_MEDICA_WIZARD_CONFIG` de `src/config/decisionWizards.ts`.
  - `src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro`.
  - Superficies derivadas: FAQPage JSON-LD (`ArticleJsonLd.astro`), `llms-full.txt.ts`, el hub `guias/empleo-ingresos/index.astro`, `correcciones.json` y la guarda de tests.
- **Commit auditado:**
  - HEAD `7508f36a2db00e7a97a14a2df92490791e4f1150`, que solo agrega `01c-third-audit-prompt.md` sobre el commit definitivo `840e6a45ca63baa4ab830ef4aea3a057cf745fe0`.
  - `git diff --stat 840e6a45 HEAD -- src tests` está vacío (`evidence/third/00-env.txt`).
- **Rol:** MathAuditAgent + ComplianceAgent (adversarial), protocolo `AI_AUDIT_PROTOCOL v1`, reglas R1–R8, siguiendo `01c-third-audit-prompt.md`.
- **Fecha de consulta de todas las fuentes:** 2026-12-09. La hora UTC de cada descarga está en `evidence/third/00-fetch-log.txt`.
- **Veredicto: `CONDITIONAL`.** Hay 2 defectos de producto medios, 4 de producto bajos y 3 del paquete de auditoría (bajos). **No es un dictamen de publicabilidad:** `humanSignoff` sigue `null` y no se marca ningún gate.

## 0. Declaración de independencia y modelo

- **Modelo de esta sesión:** `claude-opus-5-5` (Claude Opus 5.5, Anthropic). Es el último modelo que el sistema declaró en la sesión. En un tramo anterior de la misma sesión, el entorno se identificó como `claude-fable-5-2` (Fable 5.2), también de Anthropic. Quedan registradas ambas identidades.
- **Independencia:** solo de **sesión**. Es una sesión fresca, que no redactó ni auditó antes esta pieza y no tiene historial de la redacción.
  - **No hay independencia de familia:** el redactor (Claude Sonnet 5.5), las rondas 1 y 2 (`claude-opus-5-5`) y esta ronda son todos de Anthropic. Con `claude-opus-5-5`, esta ronda usa además el **mismo modelo** que las rondas 1 y 2.
  - El prompt pedía un modelo de otra familia. Se intentó con Codex (OpenAI), que falló por límite de uso hasta 2026-12-10 08:56. El protocolo §1 prefiere otra familia; esta limitación debe pesar en la firma humana.
- **Uso de rondas previas:** no se usaron `evidence/sources` ni `evidence/delta/sources` como prueba. Todas las fuentes se descargaron de nuevo con `curl` en esta sesión. Las URL de rondas previas solo sirvieron como punto de partida para localizar páginas.
- **Contenido web:** se trató como no confiable y no se observaron instrucciones inyectadas.

## 1. Método y reproducción (R1, R3, R7)

| Paso | Comando / artefacto (en `evidence/third/`) |
|---|---|
| Entorno y diff | `00-env.txt` (Linux 7.0.0-43, Python 3.13.12, curl 8.5.0, sin `node_modules`) |
| Descarga | `curl -sS -L -A <UA genérico>` → `sources/`; log con código HTTP, tamaño y tipo en `00-fetch-log.txt`; lista base en `00-urls.txt` |
| Texto plano | `python3 -I 01-totext.py <in> <out>`; los PDF con `pdftotext -layout` |
| Manifiesto | `02-sources-sha256.txt` (sha256 de cada archivo descargado) |
| Recálculo `Decimal` | `python3 -I 03-recalc.py > 03-recalc.txt` |
| Enlaces | `04-links.txt` → `04-links-status.txt` (código HTTP + `<title>`) |
| Guarda | `python3 -I 05-guard-replica.py <repo> > 05-guard-replica.txt` |
| Citas literales | `python3 -I 06-quote-check.py sources > 06-quote-check.txt`: **66/66 OK** (espacios normalizados, contra el archivo fuente completo) |

**Sobre la guarda:** vitest no se ejecutó porque la copia aislada no tiene `node_modules`. En su lugar, `05-guard-replica.py` replica en Python las aserciones de texto de `tests/static-analysis/licencia-medica-claims-guard.test.ts`, y todas pasan.

**Limitaciones:**
- La Ley 19.880 (`idNorma=210676`) respondió 401 dos veces. El plazo de reposición se ancla en el Compendio SUSESO (Libro II, Título IV §1-§2), que transcribe el art. 59, y en ChileAtiende 53052.
- WebSearch no se usó.
- La vigencia normativa se comprobó con las versiones consolidadas de leychile:
  - D.F.L. 44 (`idNorma=4252`): última `fechaVersion` 2011-10-17.
  - D.S. 3/1984 (`idNorma=7281`): 2020-03-19.
  - D.F.L. 1/2005 (`idNorma=249177`): 2025-12-01.
  - Ley 19.728 (`idNorma=184979`): tiene una versión futura del art. 10, con fecha 2027-04-01. Conserva la regla de deducción del subsidio (verificado en el XML).
  - Ley 21.746 (`idLey=21746`, publicada el 2025-05-24): modifica la Ley 20.585, la 20.584, la 20.261 y el art. 202 del Código Penal. No toca la carencia, la base, los plazos del D.S. 3 ni los reclamos.

## 2. Verificación de claims (fuente primaria, extracto literal, consulta 2026-12-09)

| ID | Claim (superficie) | Estado | Fuente y extracto literal |
|---|---|---|---|
| T-C1 | Carencia: día 4 si dura ≤10 días; día 1 si dura >10 (lead l. 24, cuerpo l. 57-58, FAQ, wizard, página del wizard) | OK | [D.F.L. 44 art. 14](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252): "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo." Bordes en `03-recalc.txt` §7: 10 días → 7 días subsidiados; 11 → 11. |
| T-C2 | **Base neta SIN restar la AFC**; la AFC se descuenta después, del subsidio (l. 77) | OK | D.F.L. 44 art. 7: "Remuneración neta, para la determinación de las bases de cálculo, es la remuneración imponible con deducción de la cotización personal y de los impuestos correspondientes a dicha remuneración." [Compendio SUSESO LM SIL §7.2](https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html): "dentro del concepto de cotización personal del trabajador se deben entender las cotizaciones de su cargo excluidas las de la Ley N°19.728, sobre seguro de cesantía." y "la cotización para este Seguro, que es de cargo del trabajador, deberá ser descontada del subsidio, retenida y enterada en la Sociedad Administradora del Seguro por la respectiva entidad pagadora de subsidios." [Ley 19.728](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=184979) art. 8: "deberá ser retenida y enterada en la Sociedad Administradora, por la respectiva entidad pagadora de subsidios."; art. 10: "el empleador o la entidad pagadora de subsidios deducirán las cotizaciones de cargo del trabajador, de la remuneración o subsidio por incapacidad laboral transitoria". **Objeción revisada:** la página SIL de SUSESO dice "remuneración imponible menos las cotizaciones previsionales e impuestos personales", y la Ley 19.728 art. 5 llama "previsionales" a las cotizaciones AFC. Prevalece la instrucción específica del Compendio §7.2, confirmada por el §3.1 ("la cotización personal corresponde a todas aquellas que son de cargo del trabajador para previsión o salud"), por la Circular 2133/2004 y por la misma página SIL ("debe descontar del subsidio y enterar en la Administradora de Fondos de Cesantía (AFC), la cotización para el seguro de cesantía"). |
| T-C3 | Promedio de los 3 meses calendario anteriores al mes de inicio ÷ 30; excluye gratificaciones (l. 79-83) | OK (ver O7) | D.F.L. 44 art. 8: "promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia."; art. 16 (trigésima parte); art. 10: "tales como gratificaciones, bonificaciones o aguinaldos de Navidad o Fiestas Patrias, no se considerarán". |
| T-C4 | Ejemplo numérico: $660.320 / $701.590 / $742.860, promedio $701.590 y **$23.386/día** | OK | `03-recalc.txt` §1: 17,46% (10% + 0,46% AFP Uno + 7% Fonasa), netos exactos 660.320 / 701.590 / 742.860, promedio 701.590 y diario 23.386,333…, que redondea a 23.386. [SP](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html): "Desde el 1 de octubre de 2025, AFP Uno tiene la comisión más baja, de 0,46% de la remuneración o renta imponible de la persona." |
| T-C5 | "Con estos sueldos no corresponde impuesto único" | OK | `03-recalc.txt` §2: la renta líquida imponible máxima, $742.860, queda bajo el tramo exento de cada mes según la tabla [SII 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm): sep. $968.233,50; oct. $974.038,50; nov. $977.940,00. Lo mismo ocurre con todas las AFP y con o sin AFC. |
| T-C6 | Rango por AFP: "de unos $23.106 a $23.386" | OK | `03-recalc.txt` §3: el mínimo es ProVida (18,45%, $23.105,83) y el máximo AFP Uno ($23.386,33). Fuente SP: "AFP Provida: 1,45%". |
| T-C7 | AFC: 0,6% del imponible del mes anterior, "unos $180 por día", solo con contrato indefinido | OK con excepciones omitidas (ver **T2**) | `03-recalc.txt` §5: 0,6% × 900.000 / 30 = 180. Ley 19.728 art. 8 inc. 2: "correspondiente al mes anterior a aquél en que se haya iniciado la licencia médica"; art. 5 a): "Un 0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida con,excepción de los trabajadores de casa particular."; art. 9: "Estas cotizaciones deberán enterarse durante un período máximo de once años en cada relación laboral." Compendio §7.2: con contrato a plazo, la entidad pagadora no entera esta cotización. |
| T-C8 | Tope: no lo fija SUSESO; opera el tope imponible de la SP (l. 95) | OK | [D.L. 3.500 art. 16](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7147): "será determinado mediante resolución de la Superintendencia de Pensiones." El inciso 2 del art. 8 del D.F.L. 44 limita solo los subsidios maternales. |
| T-C9 | Subsidio mínimo (l. 97) | OK (O1 sigue) | D.F.L. 44 art. 17: "no podrá ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado." |
| T-C10 | Licencias continuadas: inmediatamente a continuación y por el mismo diagnóstico; si suman >10 días se reliquida desde el día 1 (lead, l. 103-105, wizard l. 100) | OK (ver O5) | [FAQ 19932](https://www.suseso.gob.cl/606/w3-article-19932.html): "cuando ha sido extendida sin solución de continuidad, esto es, inmediatamente a continuación de la anterior, y por el mismo diagnóstico." [FAQ 19931](https://www.suseso.gob.cl/606/w3-article-19931.html): "que sumen más de diez días, caso en el cual se debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad laboral." [Dictamen 11882-1992](https://www.suseso.gob.cl/612/w3-article-28803.html): "Solo en tal evento y siempre que la suma de ellas exceda de los 10 días de descanso, procede el reconocimiento de los tres primeros días de la licencia inicial". Recálculo 7+5: 12 días contiguas, 6 separadas (`03-recalc.txt` §8). |
| T-C11 | Presentación: 2 días hábiles en el sector privado y 3 en el público (desde el día hábil siguiente); el empleador tiene 3 días hábiles; el independiente 2; fuera de plazo habilita el rechazo (l. 109) | OK | [D.S. 3](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7281) art. 11: "dentro del plazo de dos días hábiles, en el caso de trabajadores del sector privado y tres días hábiles, respecto de trabajadores del sector público, en ambos casos, contados desde el día hábil siguiente al de la fecha de inicio del reposo médico."; independientes: "directamente a la Compin o ISAPRE correspondiente, para su autorización dentro de los dos días hábiles siguientes a la fecha de inicio del reposo."; art. 13: "dentro de los 3 días hábiles siguientes a la fecha de recepción por el empleador."; art. 54: "habilitará a la Compin o a la ISAPRE para rechazarla." La licencia electrónica según [ChileAtiende 53052](https://www.chileatiende.gob.cl/fichas/53052): "no necesitas presentarla a tu empleador, ya que la recibirá automáticamente." |
| T-C12 | **COMPIN 7 días hábiles** (+7, hasta 60); **Isapre 3 días hábiles** (plazo fatal); silencio = autorizada (l. 111) | OK | D.S. 3 art. 24: "tendrán un plazo de siete días hábiles para pronunciarse sobre las licencias, el que se contará desde la fecha en que el respectivo formulario se reciba en su oficina. Este plazo podrá ampliarse por otros siete días hábiles"; "el que no podrá exceder de 60 días"; Isapre: "dentro del plazo fatal de tres días hábiles, contados desde la fecha de presentación y recepción conforme en sus oficinas, de la respectiva licencia." Art. 25: "sin que la entidad competente emita el pronunciamiento respectivo sobre la licencia, ésta se entenderá autorizada". |
| T-C13 | **Reclamo Fonasa: reposición ante la COMPIN en 5 días hábiles** (l. 115; wizard l. 50, 201-207) | OK | ChileAtiende 53052: "El plazo para apelar es de cinco días hábiles contados desde que recibiste la resolución." [Compendio, Libro II, Título IV §2](https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html): "El plazo para la presentación del recurso de reposición ante la COMPIN es de 5 días contados desde la notificación de la respectiva resolución." |
| T-C14 | **Reclamo Isapre: ante la COMPIN del domicilio del contrato en 15 días hábiles**; luego, ante la SUSESO (l. 116; wizard) | OK | D.S. 3 art. 40: "Es competente para conocer de estos reclamos la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato." y "El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE". Art. 41: reclamo por escrito ante la COMPIN. [Compendio, Libro II, Título IV §3](https://www.suseso.gob.cl/622/w3-propertyvalue-774963.html): "En todo caso, de la resolución que dicte la COMPIN se puede apelar ante la Superintendencia de Seguridad Social." [ChileAtiende 682](https://www.chileatiende.gob.cl/fichas/682): "tienes 15 días hábiles para ingresar un reclamo, contados desde que recibiste la resolución." |
| T-C15 | Prescripción: 6 meses desde el término de la licencia, "**(si son licencias continuadas, desde el término de la última)**" (l. 117) | **DIVERGENT** (ver **T1**) | D.F.L. 1/2005 art. 155 inc. 2, citado literal en el [Compendio, Libro III, Título I §8](https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html): "El derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia". El mismo §8, cuyo párrafo 3 fue reemplazado por la [Circular 3917 del 21-07-2026](https://www.suseso.gob.cl/612/w3-article-785798.html), dice: "Tratándose de licencias médicas continuadas, el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica." [Libro II, Título IV §4](https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html): el plazo ante la SUSESO "es de 6 meses, contados desde la fecha de término de la respectiva licencia" y "Respecto del caso de licencias médicas continuadas, el plazo para efectuar las reclamaciones ante la Superintendencia de Seguridad Social, deberá computarse de manera individual para cada licencia médica emitida." Circular 3917: "el plazo de 6 meses … deberá entenderse como días corridos." **Fuentes en conflicto:** la [FAQ 19935](https://www.suseso.gob.cl/606/w3-article-19935.html) ("En caso de varias licencias médicas que sean continuadas, el plazo se cuenta desde el término de la última.") y un párrafo posterior del mismo §8 ("…debe contabilizarse desde el término del reposo de la última de las licencias médicas continuas autorizadas.", cuyos ejemplos son todos maternales) siguen con la regla antigua. La instrucción más reciente y específica, que reemplazó justamente el párrafo sobre licencias continuadas, es la individual. |
| T-C16 | Paso 3: Fonasa → "recurso de reposición ante la COMPIN (5 días hábiles) **o reclamo ante la SUSESO**" (l. 125) | **DIVERGENT** (ver **T3**) | Compendio, Libro II, Título IV §4 (admisibilidad de la reclamación general): "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN, es decir, debe existir un pronunciamiento de dichas entidades respecto de un recurso de reposición". |
| T-C17 | Quién paga: tabla con dependientes Fonasa (COMPIN o CCAF), Isapre, sector público e independientes (l. 66-71) | OK | [SUSESO SIL](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html): sector público: "Durante los períodos de incapacidad laboral, tienen derecho a la mantención de sus remuneraciones."; entidades: COMPIN, CCAF e ISAPRE. |
| T-C18 | Independientes: art. 149 del D.F.L. 1/2005 y la ventana 1 de julio–30 de junio (l. 73) | OK | D.F.L. 1/2005 art. 149: "Tener doce meses de afiliación a salud anteriores al mes en el que se inicia la licencia;" y "a partir del día 1 de julio del año en que se pagaron las cotizaciones y hasta el día 30 de junio del año siguiente a dicho pago." |
| T-C19 | Requisitos del dependiente (FAQ l. 167) | OK | D.F.L. 44 art. 4: "se requiere un mínimo de seis meses de afiliación y de tres meses de cotización dentro de los seis meses anteriores a la fecha inicial de la licencia médica correspondiente."; SUSESO SIL (90 días; 1 mes dentro de 180 días para quienes trabajan por turnos o jornadas; contrato vigente). |
| T-C20 | FAQ del empleador: no paga los 3 días salvo pacto; acotado al sector privado (l. 163) | OK | [FAQ 19933](https://www.suseso.gob.cl/606/w3-article-19933.html): "La entidad empleadora no tiene la obligación de pagar estos tres días, salvo que se haya obligado por contrato individual o colectivo del trabajo, por un convenio colectivo o fallo arbitral."; [DT 95277](https://www.dt.gob.cl/portal/1628/w3-article-95277.html): "no dan derecho al subsidio, ni el empleador está obligado a pagar remuneración por ellos." |
| T-C21 | Wizard: periodicidad del pago (l. 185) | OK | D.F.L. 44 art. 20: "Los subsidios se pagarán, por lo menos, con la misma periodicidad que la remuneración, sin que pueda ser, en caso alguno, superior a un mes." |
| T-C22 | FAQ: seguro de cesantía y licencia, "Son trámites distintos que se pueden activar al mismo tiempo" (l. 159) | **UNVERIFIED** (ver **T4**) | No se encontró una fuente primaria que lo afirme. D.F.L. 1/2005 art. 155 inc. 1: las prestaciones son incompatibles "con el subsidio de cesantía, el que podrá ser solicitado cuando aquellas terminen." (podría referirse al antiguo régimen del D.F.L. 150; Ley 19.728 art. 49). El Compendio, Libro III, Título I §10 dice: "Por regla general, no corresponde autorizar licencias médicas a un trabajador cesante". La búsqueda acotada en ChileAtiende y SP no arrojó una ficha. |
| T-C23 | "Confundir 'observación' con 'rechazo definitivo'" (l. 143) | **UNVERIFIED** (ver **T5**) | El D.S. 3 art. 16 y el Compendio, Libro II, Título II §5 no contemplan una "observación". Prevén autorizar, rechazar, reducir o ampliar, el estado "Pendiente de Resolución" y la devolución por antecedentes incompletos (D.S. 3 art. 13). |
| T-C24 | Enlaces del artículo y del wizard | OK | `04-links-status.txt`: 8 URL externas responden 200 con un `<title>` coherente; 3 posts internos existen. |

## 3. Estado de cierre de hallazgos previos (según mi verificación)

| ID | Estado | Base |
|---|---|---|
| D1 (base imponible → neta) | **RESUELTO** | T-C2/T-C3. El artículo ya no resta la AFC de la base, y lo dice expresamente. |
| D2 (ejemplo numérico) | **RESUELTO** | T-C4/T-C5/T-C6: $23.386 reproducido exacto con `Decimal`, y el rango por AFP también. |
| D3 (umbral de 15 días) | **RESUELTO** | T-C10 (véase O5 sobre "cuadro clínico"). |
| D4 (6 días hábiles) | **RESUELTO** | T-C12. |
| D5 (vía y plazos de reclamo) | **REABIERTO / PARCIAL** | Los plazos de 5 días (Fonasa) y 15 días (Isapre ante la COMPIN) están bien (T-C13/T-C14). Siguen abiertos dos problemas: la regla de prescripción para licencias continuadas contradice la Circular 3917 (**T1**), y el paso 3 ofrece la SUSESO como alternativa a la reposición (**T3**). Ambos textos vienen de la redacción que propuso `03-report.md` y que la ronda delta aprobó con la FAQ 19935. |
| D6 (wizard, 15 días hábiles) | **RESUELTO** | T-C13/T-C14. Wizard l. 50, 104, 201 y 207. |
| D7 (FAQ del empleador) | **RESUELTO** | T-C20. |
| D8 (tope atribuido a SUSESO) | **RESUELTO** | T-C8. |
| D9 (independientes) | **RESUELTO** | T-C17/T-C18. |
| D10 (requisitos y plazos de presentación) | **RESUELTO** | T-C11/T-C19. |
| D11 (plazos y continuación en el wizard) | **RESUELTO** | T-C11, T-C21 y T-C10. Queda O2 (CCAF omitida en l. 184). |
| D12 (enlaces rotos) | **RESUELTO** | Ya no hay `12528` ni `601/w3-channel.html` en el wizard (`05-guard-replica.txt`; `04-links-status.txt`). |
| D13 (subsidio mínimo) | **RESUELTO** | T-C9 (O1 sigue). |
| D14 (redacción y alcance) | **RESUELTO** | l. 60-62 y 68. |
| D15 (`00-scope.json` S6 = `idNorma=6903`) | **ABIERTO** (`audit-package`) | S6 sigue apuntando a `idNorma=6903`, que corresponde al **Decreto Ley 2394** (`sources/L6903.xml`), no al D.F.L. 44. |
| D16 (etiqueta de S7) | **ABIERTO** (`audit-package`) | S7 dice "compendio", pero la URL `612/w3-article-692303.html` devuelve el título "SUSESO: Normativa y jurisprudencia - Dictamen 671-2022". |
| D17 (`scope.files` incompleto) | **ABIERTO** (`audit-package`) | `scope.files` sigue sin `src/config/decisionWizards.ts`, `src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro`, `src/pages/llms-full.txt.ts` ni `src/components/ArticleJsonLd.astro`, y V10 no se corrigió. Ni la ronda delta ni el paquete 08 reportan D15-D17. |
| N1 (AFC restada de la base) | **RESUELTO** | T-C2/T-C4. La guarda fija 0,1746 y prohíbe "(AFP, salud y seguro de cesantía)". |
| N2 (sobreestimación del 21%) | **RESUELTO** | `03-recalc.txt` §6: el valor antiguo/nuevo − 1 = 21,15% y la diferencia es de $4.947. Coincide con `correcciones.json` `affected`. |
| N3 (`updatedDate`) | **RESUELTO** | `updatedDate: 2026-12-09T00:00:00Z`; `validAsOf: 2026-12-09`. |
| N4 (FAQPage JSON-LD omite la 1.ª pregunta) | Fuera de alcance (issue #860) | Persiste: `ArticleJsonLd.astro` l. 117 `split(/\n###\s+/).slice(1)`. No se cuenta contra el artículo. |
| N5 (FAQ del empleador sin acotar al sector) | **RESUELTO** | l. 163 empieza con "Si eres dependiente del sector privado, no". |
| N6 (página del wizard: "no la solicitada" y "exactamente") | **RESUELTO en la página / residual en el hub** | La página del wizard l. 15-16 y 45-47 ya está corregida. El hub `guias/empleo-ingresos/index.astro` l. 65 todavía promete "obtén la regla exacta para tu caso" (**T6**). |
| N7 (etiqueta y enlace de SUSESO en el wizard) | **RESUELTO** | l. 107-109 → `w3-article-19938.html` (200, "¿Ante quién se reclama…"). |
| C16 (días de una licencia rechazada) | **CERRADO** | El texto actual (l. 163: "no se paga subsidio por esos días mientras no se revierta la resolución mediante un recurso o reclamo") tiene respaldo primario. D.S. 3 art. 17: una licencia autorizada "puede o no dar derecho a percibir el subsidio o remuneración que proceda, según el caso." Compendio §7.2 trata el caso "de licencias médicas originalmente rechazadas que se autorizan posteriormente en un proceso de reconsideración o reclamación" y dice que la obligación nace cuando se devenga el subsidio. ChileAtiende 53052: "Si tu licencia médica fue rechazada, reducida o autorizada sin derecho a subsidio, ingresa un recurso de reposición". |
| C17 (reducción de días) | **Forma explícita retirada; residual implícito UNVERIFIED (observación O3)** | Ya no aparece "no la solicitada" (`05-guard-replica.txt`). Pero el lead (l. 24), el cuerpo (l. 57-58) y la pregunta del wizard siguen aplicando el umbral 10/11 a la duración **autorizada**. No encontré una línea del Compendio ni un dictamen que fije qué duración cuenta para la carencia cuando la licencia se reduce. La lectura es defendible, porque solo la licencia autorizada da derecho a subsidio (D.S. 3 art. 16: "reducir o ampliar el período de reposo solicitado"; D.F.L. 1/2005 art. 149 n.° 1), pero no tiene un extracto que la fije. |
| C21 ("30 días corridos") | **CERRADO** | Retirado del wizard. Se reemplazó por la regla del art. 20 (T-C21). |

## 4. Defectos abiertos y redacción corregida propuesta (sin aplicar, R8)

### T1 — media — `product` — La prescripción de licencias continuadas contradice la Circular SUSESO 3917/2026 (reabre D5)

- **Dónde:** artículo l. 117, "(si son licencias continuadas, desde el término de la última)". La línea pasa a FAQ/JSON-LD solo si se cita; aparece en `llms-full.txt` porque este replica el cuerpo.
- **Problema:** desde el 21-07-2026, SUSESO instruye dos cosas: que el plazo de 6 meses (días corridos) para reclamar ante la SUSESO se compute **por cada licencia**, y que la prescripción del cobro en licencias continuadas corra **de manera individual**, desde el término de cada licencia o desde su autorización, si es posterior (T-C15). El error del artículo favorece una espera indebida: quien tiene una cadena de licencias rechazadas puede dejar vencer el plazo de las primeras.
- **Atenuante:** hay fuentes oficiales en conflicto (FAQ 19935 y un párrafo residual del §8). Lo califico `media`, pero el responsable humano puede elevarlo a `alta` porque es un plazo que extingue derechos.
- **Redacción propuesta (reemplaza el tercer punto de l. 117):**
  > - En todo caso, el derecho a cobrar el subsidio prescribe a los **6 meses** (corridos) desde el término de cada licencia, o desde su autorización si esta llegó después. Si tienes licencias continuadas, cuenta el plazo **por separado para cada una**. Ese mismo plazo de 6 meses rige para reclamar ante la SUSESO contra lo que resolvió la COMPIN (D.F.L. N° 1 de 2005, de Salud, art. 155; SUSESO, Circular N° 3.917 de 2026).
- **Guarda sugerida:** `expect(article).not.toContain("desde el término de la última")`.
- **`correcciones.json`:** `fixed[2]` dice "el plazo de prescripción de 6 meses". Conviene precisar "contado por cada licencia".

### T2 — baja — `product` — Excepciones omitidas en el descuento de la AFC

- **Dónde:** artículo l. 93, "Si tienes contrato indefinido, además descuenta del subsidio tu cotización del seguro de cesantía".
- **Problema:** el 0,6% del trabajador no existe para quienes trabajan en casa particular (Ley 19.728 art. 5 a) y se entera como máximo durante 11 años en cada relación laboral (art. 9). Con carencia, además, se descuenta por todo el período de incapacidad (Compendio §7.2). Ejemplo en `03-recalc.txt` §5: una licencia de 7 días paga 4 días de subsidio y descuenta 7 días de AFC.
- **Redacción propuesta:**
  > Si tienes contrato indefinido, además descuenta del subsidio tu cotización del seguro de cesantía (0,6% de tu remuneración imponible del mes anterior a la licencia; en el ejemplo, unos $180 por cada día de licencia, incluidos los días sin subsidio). No aplica si trabajas en casa particular ni si ya cotizaste 11 años en ese empleo (Ley N° 19.728, arts. 5, 8 y 9).

### T3 — media — `product` — El paso 3 presenta la SUSESO como alternativa a la reposición ante la COMPIN (Fonasa)

- **Dónde:** artículo l. 125, "si estás en Fonasa, recurso de reposición ante la COMPIN (5 días hábiles) **o reclamo ante la SUSESO**".
- **Problema:** para rechazos y reducciones de la COMPIN, la reclamación general ante la SUSESO exige haber agotado la reposición (T-C16). Quien siga la alternativa "o" puede ver declarada inadmisible su reclamación y perder el plazo de 5 días hábiles de la reposición. El texto además contradice l. 115 y el paso 4 del propio artículo.
- **Redacción propuesta (paso 3):**
  > 3. **Presenta el reclamo ante el organismo que corresponde y dentro del plazo:** si estás en Fonasa, recurso de reposición ante la COMPIN (5 días hábiles); si estás en Isapre, reclamo ante la COMPIN de tu domicilio (15 días hábiles). Pide un comprobante con folio y fecha.
- **Guarda sugerida:** `expect(article).not.toMatch(/\(5 días hábiles\) o reclamo ante la SUSESO/)`.
- **Nota:** el wizard l. 104 sigue siendo correcto para discrepancias de **cálculo** con la COMPIN o la CCAF (FAQ 19938: "Se reclama ante la Superintendencia de Seguridad Social si el organismo involucrado es la COMPIN o C.C.A.F.").

### T4 — baja — `product` — FAQ sobre seguro de cesantía y licencia sin fuente (UNVERIFIED)

- **Dónde:** artículo l. 159, "Son trámites distintos que se pueden activar al mismo tiempo." La FAQ también se exporta a FAQPage JSON-LD.
- **Problema:** la compatibilidad simultánea no tiene respaldo primario (T-C22).
- **Redacción propuesta:**
  > Si la licencia se suma a un término de contrato, revisa en paralelo la guía de [finiquito e indemnizaciones](/posts/finiquito-e-indemnizaciones-en-chile/). Si la licencia empezó antes del término del contrato, el subsidio se sigue pagando hasta que termine la licencia (D.F.L. N° 44 de 1978, art. 15). Para el [seguro de cesantía](/posts/seguro-de-cesantia/), confirma con la AFC desde cuándo puedes solicitarlo en tu caso.

### T5 — baja — `product` — "Observación" no es un estado oficial de la licencia (UNVERIFIED)

- **Dónde:** artículo l. 143.
- **Redacción propuesta:**
  > - **Confundir una licencia "pendiente de resolución" o devuelta por datos incompletos con un rechazo definitivo.** En esos casos la licencia aún no está resuelta: completa los antecedentes que te pidan (D.S. N° 3 de 1984, arts. 13 y 24).

### T6 — baja — `product` — Residual de N6 en el hub

- **Dónde:** `src/pages/guias/empleo-ingresos/index.astro` l. 65, "obtén la regla exacta para tu caso".
- **Redacción propuesta:**
  > Responde 2–3 preguntas y revisa qué regla aplica a tu caso: duración, continuación y sector.

### D15, D16 y D17 — baja — `audit-package` — Siguen abiertos (§3)

- **Propuesta:**
  - S6: `https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252`.
  - S7: cambiar la etiqueta a "SUSESO — Dictamen 671-2022", o cambiar la URL al Compendio (`https://www.suseso.gob.cl/622/w3-propertyvalue-768460.html`).
  - Agregar a `scope.files` los archivos del wizard, `llms-full.txt.ts` y `ArticleJsonLd.astro`, y corregir V10.

## 5. Observaciones (no bloquean)

- **O1:** l. 97 dice "ingreso mínimo que fija la ley para estos efectos". Es más preciso decir "ingreso mínimo para fines no remuneracionales" (SUSESO SIL: "no puede ser inferior a la trigésima parte del 50% del ingreso mínimo para fines no remuneracionales.").
- **O2:** wizard l. 184, "El pago lo gestiona tu COMPIN (si es Fonasa) o tu Isapre". Omite la CCAF, que sí está en la tabla del artículo.
- **O3:** residual implícito de C17 (ver §3). El humano decide si basta la lectura "licencia autorizada".
- **O4:** el wizard no tiene ruta para independientes, aunque el artículo (l. 60) dice que la regla 10/11 también les aplica.
- **O5:** el Compendio, Libro III, Título I §5 usa "mismo cuadro clínico" ("En caso de licencias médicas continuas, es decir sin solución de continuidad y por el mismo cuadro clínico, deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia."), y el §10 aplica el criterio "al 'mismo diagnóstico' y también al mismo 'cuadro clínico'". El artículo, la FAQ 19932 y el Dictamen 11882 dicen "mismo diagnóstico". Para no excluir casos válidos, se puede escribir "por el mismo diagnóstico o cuadro clínico".
- **O6:** `correcciones.json` `sources` cita una "auditoría independiente por IA" sin el modelo, el commit ni la fecha que pide la plantilla §4 del protocolo. Ninguna ronda fue de otra familia; corresponde decir "independiente de sesión".
- **O7:** el Compendio §3.2 dice que los tres meses "pueden no ser necesariamente los inmediatamente anteriores al inicio de la licencia médica, debiendo en todo caso, ser los más próximos al inicio de ella, por lo que es posible buscar remuneraciones y/o subsidios hacia atrás, hasta por 6 meses." La fórmula del artículo ("tres meses calendario anteriores") es correcta para el caso típico, pero no cubre meses sin remuneración.
- **O8:** las etiquetas "SUSESO: información sobre licencias médicas" (wizard l. 55 y 189) apuntan a la FAQ 19938 ("¿Ante quién se reclama…?"). No es falso, pero la etiqueta es imprecisa.
- **O9:** la página del wizard muestra un emoji "⚠️" (l. 34). Es una nota de estilo, no de exactitud.

## Resumen

- **Veredicto: `CONDITIONAL`.** Bloquea la publicación mientras sigan abiertos los defectos de producto (protocolo §3). Si el responsable humano califica T1 como `alta`, porque es un plazo que extingue derechos, el veredicto equivalente sería `FAIL`. El efecto práctico es el mismo: ambos bloquean.
- **Defectos abiertos por severidad:**
  - **Alta:** ninguno.
  - **Media (2, `product`):**
    - T1: prescripción de licencias continuadas, contraria a la Circular 3917/2026; reabre D5.
    - T3: el paso 3 ofrece la SUSESO como alternativa a la reposición.
  - **Baja (4, `product`):**
    - T2: excepciones de la AFC.
    - T4: FAQ sobre seguro de cesantía UNVERIFIED.
    - T5: "observación".
    - T6: "regla exacta" en el hub.
  - **Baja (3, `audit-package`):** D15, D16 y D17 siguen abiertos en `00-scope.json`.
- **Errores nuevos (no detectados por las rondas 1 y 2):**
  - T1 y T3. Ambos vienen de la redacción que propuso `03-report.md` y que la ronda delta dio por RESUELTA.
  - T2, T4 y T5, que son texto preexistente nunca verificado.
  - El residual T6.
  - El registro de que D15-D17 nunca se cerraron.
- **Verificado OK:**
  - **Regla central de cálculo:** la base es neta, **sin restar el seguro de cesantía**, que se descuenta después, del subsidio (D.F.L. 44 art. 7; Compendio §7.2; Ley 19.728 arts. 8 y 10).
  - **Ejemplo:** **$23.386/día**, recalculado con `Decimal` (23.386,33), con un rango por AFP de $23.106 a $23.386.
  - **Plazos:** COMPIN 7 días hábiles e Isapre 3 (D.S. 3 arts. 24-25); reclamo Fonasa en 5 días hábiles ante la COMPIN; reclamo Isapre en 15 días hábiles ante la COMPIN (D.S. 3 arts. 40-41); presentación en 2/3 días hábiles.
  - **Reglas de pago:** carencia 10/11, licencias continuadas, requisitos, tope y mínimo.
  - **Cierres:** D1-D4, D6-D14, N1-N3, N5 y N7; C16 y C21 cerrados.
  - **Residuales:** C17, residual implícito UNVERIFIED (observación); N4, fuera de alcance (#860).
- **Independencia:** solo de sesión. Es la misma familia (Anthropic) que el redactor y el mismo modelo (`claude-opus-5-5`) que las rondas 1 y 2. Codex (OpenAI) no estuvo disponible por límite de uso.
- **Cierre requerido:** aplicar T1-T6 en un cambio separado (R8), barrer las seis superficies (§5 del protocolo), agregar las guardas sugeridas, corregir D15-D17, hacer una nueva re-auditoría (idealmente de otra familia) y obtener la firma humana. Este informe no marca `humanSignoff` ni declara la pieza publicable.
