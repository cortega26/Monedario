# Re-auditoría delta — licencia-medica-20261209

- **Objeto:** remediación `be4adc9e` (HEAD `b9ec8c39`, rama `fix/risk-tiers-licencia-medica`) de los defectos D1-D14 del informe `03-report.md` (veredicto FAIL sobre `2912ab9d`).
- **Alcance revisado:** `git diff 2912ab9d..HEAD -- src tests`; lectura completa de `src/data/blog/licencia-medica-desde-que-dia-pagan.md`, del bloque `LICENCIA_MEDICA_WIZARD_CONFIG` de `src/config/decisionWizards.ts`, de la entrada `licencia-medica-base-neta-y-plazos` de `src/data/correcciones.json` y de `tests/static-analysis/licencia-medica-claims-guard.test.ts`; superficies derivadas (FAQ → FAQPage JSON-LD en `src/components/ArticleJsonLd.astro`, `src/pages/llms-full.txt.ts`, página del wizard y hubs).
- **Rol:** MathAuditAgent + ComplianceAgent (adversarial), protocolo `AI_AUDIT_PROTOCOL v1`, reglas R1-R8.
- **Auditor:** `claude-opus-5-5` (Claude Opus 5.5), sesión fresca que no redactó ni auditó antes esta pieza. **La independencia es solo de sesión:** la remediación (`be4adc9e`, trailer `Co-Authored-By: Claude Sonnet 5.5`) y la auditoría previa (`claude-opus-5-5`) son de la misma familia Anthropic. El protocolo §1 prefiere otra familia.
- **Fecha de consulta de todas las fuentes:** 2026-12-09. Todas se descargaron de nuevo en esta sesión (`evidence/delta/sources/`, sha256 en `evidence/delta/02-sources-sha256.txt`, log en `evidence/delta/00-fetch-log.txt`). No se reutilizaron las fuentes ni las conclusiones del informe previo. El contenido web se trató como no confiable; no se observaron instrucciones inyectadas.
- **Veredicto: `CONDITIONAL`.** Hay defectos de producto abiertos (ninguno alto). **No es un dictamen de publicabilidad;** `humanSignoff` sigue `null`. Este informe no modifica `02-result.json`, `src/` ni `tests/` (R8).

## 1. Método y reproducción (R1, R3, R7)

| Paso | Comando / artefacto |
|---|---|
| Descarga de fuentes | `curl -sSL` (leychile `obtxml?opt=7`, SUSESO, DT, ChileAtiende, SP, SII); log en `evidence/delta/00-fetch-log.txt` |
| Texto plano | `python3 -I evidence/delta/01-totext.py <in> <out>` |
| Recálculo `Decimal` | `python3 -I evidence/delta/03-recalc-delta.py` → `evidence/delta/03-recalc-delta.txt` |
| Enlaces | `curl -L -w %{http_code}` → `evidence/delta/04-links-status.txt` |
| FAQPage JSON-LD | réplica literal de `extractFaqItems` → `node evidence/delta/05-faq-jsonld.mjs <post>` → `05-faq-jsonld.txt` |
| Tests | `npx vitest run` (guarda, `decisionWizards`, `check-correcciones`) → `06-vitest.txt` (todo en verde) |
| Checks del repo | `pnpm run check:{legal-citations,frontmatter,editorial-timeliness,risk-tiers,official-host-registry,audit-artifacts,correcciones}` → `07-repo-checks.txt` (todo OK) |
| Barrido de superficies | `grep` de variantes antiguas → `08-surface-sweep.txt` |

Vigencia normativa comprobada: el XML de leychile del D.F.L. 44 (`idNorma=4252`) tiene como última `fechaVersion` 2011-10-17 (art. 14 sin cambios); el del D.S. 3/1984 (`idNorma=7281`) 2020-03-19; el del D.F.L. 1/2005 (`idNorma=249177`) 2025-12-01. La Ley 21.746 (publicada 2025-05-24, `L21746.txt`) modifica la Ley 20.585, la 20.584, la 20.261 y el Código Penal, no las reglas de carencia, base, plazos ni reclamos usadas aquí. El Boletín 17.678-11 (carencia de 2 días) es un **proyecto** sin evidencia de promulgación al 2026-12-09 (búsqueda web, fuente secundaria): conviene monitorearlo (ver O4).

## 2. Estado de D1-D14

| Defecto | Estado | Evidencia (fuente primaria, extracto literal, consulta 2026-12-09) |
|---|---|---|
| **D1** base imponible → neta | **PARCIAL** | Corregido a "neta" en artículo l. 77-83, lead y wizard l. 46/181 (D.F.L. 44 art. 7: "…remuneración imponible con deducción de la cotización personal y de los impuestos…"; art. 8: "…tres meses calendario más próximos al mes en que se inicia la licencia"; art. 10 exclusiones OK). **Pero** l. 77 incluye el seguro de cesantía entre los descuentos de la base, lo que contradice a SUSESO (ver **N1**). |
| **D2** ejemplo numérico | **PARCIAL** | La aritmética es consistente consigo misma (18,06% → 655.520 / 696.490 / 737.460 → $23.216,33; impuesto 0 porque cada neto < 13,5 UTM: 968.233,5 / 974.038,5 / 977.940; SII UTM 2026 sep 71.721, oct 72.151, nov 72.440; comisión AFP Uno 0,46% según SP: "Desde el 1 de octubre de 2025, AFP Uno tiene la comisión más baja, de 0,46%…"). Pero parte de una base que resta la AFC: con el criterio SUSESO el diario es **$23.386,33** y el rango por AFP es $23.105,83-$23.386,33, sin variación por tipo de contrato (`03-recalc-delta.txt`). Ver **N1**. |
| **D3** umbral de 15 días | **RESUELTO** | Art. l. 103-105, lead y wizard l. 100. SUSESO FAQ 19932: "…sin solución de continuidad, esto es, inmediatamente a continuación de la anterior, y por el mismo diagnóstico." FAQ 19931: "…que sumen más de diez días, caso en el cual se debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad laboral." Dictamen 11882-1992 coincide. Recálculo 7+5: 12 días contiguos vs. 6 separados (`03-recalc-delta.txt`). |
| **D4** "6 días hábiles" | **RESUELTO** | Art. l. 111. D.S. 3 art. 24: "…plazo de siete días hábiles… podrá ampliarse por otros siete días hábiles… no podrá exceder de 60 días…"; "Las ISAPRE… dentro del plazo fatal de tres días hábiles…". Art. 25: "…ésta se entenderá autorizada…". |
| **D5** vía y plazos de reclamo (artículo) | **RESUELTO** | Art. l. 113-126. ChileAtiende 53052: "El plazo para apelar es de cinco días hábiles contados desde que recibiste la resolución." Ley 19.880 art. 59: "…dentro del plazo de cinco días ante el mismo órgano…". D.S. 3 art. 40: "…la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato… quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE". SUSESO FAQ 19938: "Se reclama ante la Superintendencia de Seguridad Social si el organismo involucrado es la COMPIN o C.C.A.F."; FAQ 19935: "…prescribe en el plazo de seis meses… En caso de varias licencias médicas que sean continuadas, el plazo se cuenta desde el término de la última." |
| **D6** "15 días hábiles para apelar" (wizard) | **RESUELTO** | Wizard l. 50, 104, 200-208 con las mismas fuentes que D5. ChileAtiende 682: "…tienes 15 días hábiles para ingresar un reclamo, contados desde que recibiste la resolución." También cubre el reclamo por "cálculo erróneo del Subsidio" (l. 104). |
| **D7** FAQ del empleador | **RESUELTO** (con observación N5) | Art. l. 161-163. SUSESO FAQ 19933: "La entidad empleadora no tiene la obligación de pagar estos tres días, salvo que se haya obligado por contrato individual o colectivo del trabajo, por un convenio colectivo o fallo arbitral." DT 95277: "…no dan derecho al subsidio, ni el empleador está obligado a pagar remuneración por ellos." Errata "apelaes" eliminada. |
| **D8** tope atribuido a SUSESO | **RESUELTO** | Art. l. 95 y 145. La sección MONTO de SUSESO SIL no menciona tope. D.F.L. 44 art. 8 inc. 2 limita solo a subsidios maternales. D.L. 3.500 art. 16: "…El tope imponible así reajustado… será determinado mediante resolución de la Superintendencia de Pensiones." Grep sin restos (`08-surface-sweep.txt`). |
| **D9** independientes | **RESUELTO** | Art. l. 71-73. SUSESO SIL: COMPIN ("la Subsecretaría de Salud Pública centraliza el pago"), CCAF o ISAPRE. D.F.L. 1/2005 art. 149: "2.- Tener doce meses de afiliación a salud… 3.- Haber enterado al menos seis meses de cotizaciones… 4.- Estar al día…"; inciso final (art. 89 D.L. 3.500): "…a partir del día 1 de julio del año en que se pagaron las cotizaciones y hasta el día 30 de junio del año siguiente…". |
| **D10** requisitos y plazos de presentación | **RESUELTO** | FAQ l. 167: SUSESO SIL: "Tener seis meses de afiliación previsional anteriores al mes en que se inicia la licencia… equivalente a 90 días… 1 mes (equivalente a 30 días)… dentro de los 180 días… Tener un contrato de trabajo vigente." D.F.L. 44 art. 4 coincide. Art. l. 109: D.S. 3 art. 11: "…dos días hábiles… sector privado y tres días hábiles… sector público… contados desde el día hábil siguiente al de la fecha de inicio del reposo médico"; independientes "…dentro de los dos días hábiles siguientes…"; art. 13: "…dentro de los 3 días hábiles siguientes a la fecha de recepción por el empleador"; art. 54: "…habilitará a la Compin o a la ISAPRE para rechazarla". Licencia electrónica: ChileAtiende 53052: "…no necesitas presentarla a tu empleador, ya que la recibirá automáticamente." |
| **D11** plazos y continuación (wizard) | **RESUELTO** | Wizard l. 74 (D.S. 3 art. 11, sector público 3 días hábiles), l. 185 (D.F.L. 44 art. 20: "…por lo menos, con la misma periodicidad que la remuneración, sin que pueda ser, en caso alguno, superior a un mes"), l. 100 (FAQ 19931/19932). |
| **D12** enlaces del wizard | **PARCIAL** | `12528` eliminado; 53052, 682 y 19938 responden 200 (`04-links-status.txt`). **Pero** el resultado `licencia-continuacion-posible-dia-1` (wizard l. 107-109) mantiene la etiqueta "SUSESO: apelaciones de licencias" con destino `https://www.suseso.gob.cl/601/w3-channel.html`, cuyo `<title>` es "SUSESO. Gobierno de Chile - Portal" (la portada). En `2912ab9d` había dos usos (l. 108 y 211) y solo se corrigió el segundo. |
| **D13** subsidio mínimo | **RESUELTO** (con observación O1) | Art. l. 97. D.F.L. 44 art. 17: "…no podrá ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado." |
| **D14** redacción y alcance | **PARCIAL** | Art. l. 60, 62 y 68 corregidos (C17 retirado del artículo). **Pero** la afirmación equivalente sobrevive en `src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro` l. 46-47: "la duración total de la licencia **autorizada** (no la solicitada) determina desde cuándo se paga el subsidio". Sigue sin fuente primaria, y la superficie no se barrió. Ver N6. |

## 3. Defectos nuevos o residuales (no aplicados, R8)

### N1 — media — `product` — La base neta descuenta la cotización del seguro de cesantía (error introducido por la remediación)

**Evidencia:**
- SUSESO, Compendio LM SIL, §7.2, versión 18, vigente desde 2026-11-05 (`sources/C-768477-7.2-cesantia.txt` l. 49-51; PDF `C-alt-768477.pdf`): "…dentro del concepto de cotización personal del trabajador se deben entender las cotizaciones de su cargo excluidas las de la Ley N°19.728, sobre seguro de cesantía." Y también: "…la cotización para este Seguro, que es de cargo del trabajador, deberá ser descontada del subsidio, retenida y enterada…".
- Circular SUSESO 2133/2004 (`C-articles-2064_archivo_01.txt`): "…descontando sólo las cotizaciones de cargo del trabajador para el financiamiento de los regímenes de pensiones, salud y desahucio e indemnizaciones y los impuestos…". Para el impuesto teórico, "sí debe considerarse y descontarse la cotización para el seguro de cesantía".

**Problema:** el artículo resta la AFC en la base (l. 77 y 85: "18,06%") y además dice en l. 93 que "descuenta del subsidio tu cotización del seguro de cesantía". Cuenta la AFC dos veces y es internamente contradictorio. También es falso que el "tipo de contrato" cambie el subsidio diario.

**Recálculo** (`03-recalc-delta.txt`):
- AFP Uno, cualquier contrato: netos 660.320 / 701.590 / 742.860; promedio 701.590; diario **$23.386,33**.
- Con contrato indefinido, del subsidio se descuentan $180 por día (0,6% de $900.000 ÷ 30, sobre el imponible del mes anterior), lo que deja $23.206,33.
- Rango por AFP: $23.105,83 (ProVida) a $23.386,33 (Uno).
- Desvío del ejemplo actual: −$170 por día (−0,73%).

**Severidad media:** la regla legal del cálculo está mal enunciada y queda publicada en el registro de correcciones, pero el error numérico es inferior al 1%.

**Superficies afectadas:**
- artículo l. 77, 85-93;
- `correcciones.json` (`fixed[0]` y `affected`);
- guarda `licencia-medica-claims-guard.test.ts` (fija `0.1806` y `$23.216`, así que protege el error);
- `llms-full.txt` (replica el cuerpo; el artículo no tiene tokens de `interpolateEconomicText`).

**Redacción corregida propuesta:**

- **Artículo l. 77:**
  > El subsidio no equivale a tu sueldo bruto. Se calcula sobre tu remuneración **neta**: la remuneración imponible menos tus cotizaciones de pensión y salud y el impuesto único (D.F.L. N° 44 de 1978, arts. 7 y 8). La cotización del seguro de cesantía no se resta de la base: se descuenta después, del subsidio.
- **Artículo l. 85-93:**
  > **Ejemplo** (licencia que empieza en diciembre de 2026; AFP Uno y Fonasa: descuentos de 10,46% + 7% = 17,46%; con estos sueldos no corresponde impuesto único):
  >
  > - Septiembre: $800.000 imponible → $660.320 neto
  > - Octubre: $850.000 imponible → $701.590 neto
  > - Noviembre: $900.000 imponible → $742.860 neto
  > - Promedio neto: ($660.320 + $701.590 + $742.860) ÷ 3 = $701.590
  > - Subsidio diario: $701.590 ÷ 30 = **$23.386 por día** (aproximado)
  >
  > Con otra AFP el resultado cambia: con estos mismos sueldos va de unos $23.106 a $23.386 por día. Durante la licencia, la entidad pagadora entera tus cotizaciones de pensión y salud. Si tienes contrato indefinido, además descuenta del subsidio tu cotización del seguro de cesantía (0,6% de tu remuneración imponible del mes anterior a la licencia; en el ejemplo, unos $180 por día).
- **`correcciones.json` `fixed[0]`:** "El subsidio diario es el promedio de la remuneración neta (imponible menos cotizaciones de pensión y salud e impuesto) de los tres meses calendario anteriores al mes en que empieza la licencia, dividido por 30; la cotización del seguro de cesantía se descuenta después, del subsidio. El ejemplo corregido da unos $23.386 por día (AFP Uno, Fonasa)."
- **Guarda:** reemplazar `0.1806` por `0.1746` y las cifras por `[660_320, 701_590, 742_860]`, `701_590`, `23_386`. Agregar `expect(article).not.toMatch(/\(AFP, salud y seguro de cesantía\)/)`.

### N2 — baja — `product` — `correcciones.json` `affected`: "sobreestimado cerca de un 18 %"

La sobreestimación del ejemplo antiguo respecto del valor correcto es del 21,15% (old/new − 1). El 17,46% es otra métrica (1 − new/old). Diferencia: $4.947 por día (`03-recalc-delta.txt`, con el criterio de N1).

**Redacción propuesta:** "…El monto del ejemplo estaba sobreestimado en unos $4.947 por día ($28.333 en vez de $23.386), cerca de un 21 %."

### N3 — baja — `product` (metadatos) — `updatedDate` sin actualizar

El artículo conserva `updatedDate: 2026-05-11T00:00:00Z` pese a una corrección material registrada el 2026-12-09. Esto incumple `docs/editorial/NORMA_YMYL.md` §5.1 ("correccion de error importante"). La fecha alimenta `llms-full.txt` ("Actualizado: …") y el `dateModified` del JSON-LD. Otras correcciones del registro sí alinean `updatedDate` con la fecha de corrección (p. ej. `cartola-afp-cuatrimestral`, `gratificacion-25-utilidades-base`).

**Propuesta:** `updatedDate: 2026-12-09T00:00:00Z` (o la fecha efectiva de publicación tras la firma humana), con la línea de registro de §5.3.

### N4 — baja — `product` (datos estructurados) — La FAQPage JSON-LD omite la primera pregunta (preexistente, no introducido por la remediación)

La réplica literal de `extractFaqItems` (`05-faq-jsonld.txt`) devuelve 4 de las 5 preguntas: falta "¿Si mi licencia es corta, siempre me pagan desde el día 1?".

**Causa:** en `ArticleJsonLd.astro` l. 111-117, el `\s*` posterior a "Preguntas frecuentes" consume los saltos de línea, el primer bloque no empieza con `\n### ` y `.slice(1)` lo descarta. El fallo es del componente y afecta a todos los posts.

**Propuesta (otro cambio, con test):** cambiar el split por `/(?:^|\n)###\s+/` o anteponer `"\n"` a `faqSection` antes del split.

### N5 — baja — `product` — FAQ "¿Mi empleador me paga los días de licencia?" responde "No." sin acotar al sector privado

La respuesta contradice la tabla del propio artículo (l. 70, "El servicio público mantiene remuneración") y SUSESO SIL: los trabajadores del sector público "tienen derecho a la mantención de sus remuneraciones". También se exporta así a FAQPage JSON-LD.

**Redacción propuesta (l. 163, inicio):** "Si eres dependiente del sector privado, no: durante una licencia autorizada tu remuneración se reemplaza por el subsidio… (En el sector público, en general se mantiene la remuneración.)"

### N6 — baja — `product` — Página del wizard: afirmaciones residuales sin fuente

`src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro`:
- l. 46-47: "(no la solicitada)". Es la misma afirmación que C17 (UNVERIFIED), retirada del artículo.
- l. 16 (meta description): "sabe **exactamente** desde qué día te pagan… regla SUSESO". La regla es legal (D.F.L. 44 art. 14), no de SUSESO, y "exactamente" sobrepromete frente a los `limits` del lead.

**Propuesta:**
- l. 45-47: "En Chile, la duración total de la licencia autorizada determina desde cuándo se paga el subsidio:"
- l. 16: "Responde 2–3 preguntas y revisa desde qué día se paga el subsidio de tu licencia médica en Chile según el D.F.L. N° 44: licencias cortas, largas y continuaciones."

### N7 — baja — `product` — D12 residual (detalle de la fila D12)

**Wizard l. 107-109, propuesta:**

```ts
{ label: "SUSESO: ante quién reclamar", href: "https://www.suseso.gob.cl/606/w3-article-19938.html" }
```

**Guarda:** agregar una verificación de que ninguna etiqueta "apelaciones" apunte a `601/w3-channel.html`.

## 4. Observaciones (no bloquean)

- **O1 (D13):** l. 97 dice "ingreso mínimo que fija la ley para estos efectos". El D.F.L. 44 art. 17 dice "que rija para el sector privado" y la página SIL de SUSESO dice "ingreso mínimo para fines no remuneracionales". La paráfrasis no es falsa, pero sería más precisa así: "…del 50% del ingreso mínimo para fines no remuneracionales (D.F.L. N° 44 de 1978, art. 17; SUSESO)".
- **O2:** reclamo con Isapre. ChileAtiende 682 describe una reposición ante la COMPIN ("segunda instancia") antes de la SUSESO, mientras que el D.S. 3 art. 43 dice que la COMPIN conoce "en única instancia". El artículo (l. 116, "Contra lo que resuelva la COMPIN puedes apelar ante la SUSESO") es coherente con SUSESO FAQ 19938 y SIL. No se exige cambio.
- **O3:** `correcciones.json` `sources` cita la "auditoría independiente por IA" sin el modelo, el commit ni la fecha que exige la plantilla del protocolo §4, y la auditoría citada tiene veredicto FAIL. Conviene completar la plantilla ("Verificación adversarial independiente por IA — modelo …, protocolo AI_AUDIT_PROTOCOL v1, commit …, fecha …. Revisión humana: pendiente") o retirar la mención hasta que haya un PASS. También conviene agregar la FAQ 19935 (prescripción) a las fuentes.
- **O4:** el Boletín 17.678-11 propone cambiar la carencia a 2 días en todas las licencias. `reviewPolicy.dataTriggers` está vacío; conviene un trigger o un recordatorio de revisión si avanza.
- **O5:** el hub `src/pages/guias/empleo-ingresos/index.astro` l. 182 describe el artículo con "Plazos, topes y diferencias entre CCAF, Fonasa e Isapre". Es aceptable tras D8 (el artículo explica el tope imponible), sin cambio exigido.
- **O6:** el wizard l. 184 ("El pago lo gestiona tu COMPIN (si es Fonasa) o tu Isapre") omite la CCAF, a diferencia de la tabla del artículo. Es preexistente y de impacto bajo.
- **Barrido de restos:** sin coincidencias de "6 días hábiles", "15 días hábiles para apelar", "12528", "28.333", "tope mensual establecido por SUSESO", "promedio imponible", "interrupción mayor a 15", "usualmente 2 días hábiles" ni "apelaes" fuera de `correcciones.json` (donde aparecen intencionalmente en `wrong`). Los posts relacionados (`seguro-de-cesantia`, `finiquito-e-indemnizaciones-en-chile`, `como-leer-cartola-afp-chile`) solo enlazan; no repiten los hechos (`08-surface-sweep.txt`).
- **Enlaces:** los 9 externos responden 200, y los 3 posts internos y la ruta del wizard existen (`04-links-status.txt`).

## 5. Veredicto

**`CONDITIONAL`** — bloquea la publicación (protocolo §3) mientras sigan abiertos:

- **1 defecto medio:** N1, que deja D1 y D2 en PARCIAL. Es un error **introducido por la remediación**: copió la redacción propuesta en `03-report.md`, que restaba la AFC de la base.
- **6 defectos bajos:** N2, N3, N4 (preexistente), N5, N6 y N7 (= D12 residual, con D14 residual dentro de N6).

D3, D4, D5, D6, D7, D8, D9, D10, D11 y D13 quedan **RESUELTOS** con fuente primaria. No hay defectos altos abiertos. Por eso el veredicto es CONDITIONAL y no FAIL. Si el responsable humano considera que N1 es alto, por ser la regla central del cálculo, el veredicto equivalente sería FAIL. El efecto práctico es el mismo, porque ambos bloquean.

**Cierre requerido** (en un cambio separado, R8):

1. Aplicar N1-N7.
2. Actualizar la guarda (hoy fija el valor erróneo de N1).
3. Barrer las seis superficies (§5).
4. Hacer una nueva re-auditoría en sesión fresca, idealmente de otra familia de modelo.
5. Obtener la firma humana.

Este informe no marca gates ni declara la pieza publicable.
