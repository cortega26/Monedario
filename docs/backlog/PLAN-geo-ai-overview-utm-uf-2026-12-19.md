# PLAN — GEO: cita en AI Overview para los conversores UTM/UF

**Estado:** F1 ejecutado (GEO-EXP-1) — pendiente de integración y medición
**Fecha:** 2026-12-19
**Superficies:** `/calculadoras/conversor-utm/`, `/calculadoras/conversor-uf/`
**Precedentes:** `docs/backlog/PLAN-growth-utm-ctr-2026-09-16.md` (F1 revertido),
`docs/reports/F5-UTM-READING-2026-09-30.md`,
`docs/operations/runbooks/serp-snapshot.md`,
`docs/operations/reports/incidents/2026-12-09-cloudflare-403-crawlers.md`.

## Evidencia (2026-12-19)

Muestra SERP `collect-serp-snapshot` (google.cl, es-CL, escritorio; 6 consultas;
brief local `output/external-intelligence/serp/brief-2026-W50.md`, internal-only):

| Consulta | Función SERP | Cita a Monedario | Oficiales en top 10 |
|---|---|---|---|
| valor utm hoy | AI Overview + PAA | no | sii.cl #1, si3.bcentral.cl #2, bcentral.cl #4 |
| utm hoy | AI Overview + PAA | no | sii.cl #1, si3.bcentral.cl #3, bcentral.cl #9 |
| valor utm | AI Overview + PAA | no | sii.cl #1, bcentral.cl #2, si3.bcentral.cl #4 |
| utm a peso chileno | AI Overview + PAA | no | bcentral.cl #2, sii.cl #9 |
| uf hoy | answer_box (currency_converter) + knowledge_graph + PAA | no | sii.cl #1, si3.bcentral.cl #2 |
| valor uf | AI Overview (referencias no parseadas en la captura) | no | — |

- En las 4 consultas UTM el AI Overview cita sii.cl, bcentral.cl, contable.app,
  valor-utm.cl, utmhoy.cl y utmchile.cl. Monedario no aparece en el top 10 de la
  muestra (GSC W49: posición media 8,2–10,4; la muestra SERP no equivale a la
  posición media de GSC).
- Auditoría de HTML público (19-dic):
  - Propio: H1 «Conversor UTM a Pesos Chilenos» / «Conversor UF a Pesos
    Chilenos»; H2 «Valor UTM/UF hoy y conversión a pesos»; banner con
    valor+fecha+fuente; tabla; FAQ; JSON-LD `WebSite`, `Organization`,
    `WebApplication`, `FAQPage`, `BreadcrumbList`.
  - Citados: H1 «Valor UTM Hoy: $72.802» / «Valor UTM hoy» / «¿Cuánto vale la
    UTM hoy?»; JSON-LD con `DefinedTerm` y `Dataset` además de
    `WebApplication`/`FAQPage`; algunos muestran el valor del mes siguiente ya
    publicado por el SII.
- Atribución de fuente: el banner visible muestra «Fuente: Banco Central de
  Chile · dato de referencia» (procedencia BCCh desde #859/84aee6ca), mientras
  la meta description y el FAQ dicen «valor oficial del SII». El SII fija y
  publica la UTM; el BCCh publica la serie. Revisar coherencia antes de tocar
  copy visible.

## Objetivo y medición

- Objetivo: aparecer citado en el AI Overview de al menos 1 de las 4 consultas
  UTM (o entrar al top 10 estable) sin empeorar CTR/posición.
- Medición: brief SERP lunes/jueves (timer local `growth:collect:serp --auto
  --run`) → presencia en `ai_overview.references`; GSC semanal (W52+ limpia)
  CTR y posición por query×página.
- Guardarraíl: posición media de `valor utm` no empeora >2 puestos por 2
  semanas consecutivas; CTR no cae bajo 0,4 % (SEO-EXP-1). Revert del cambio
  si se cumple.

## Hipótesis y experimentos (uno a la vez, no paralelo)

1. **GEO-EXP-1 — Respuesta directa visible arriba (candidato principal).** Hoy
   el valor vigente está en el banner de la columna derecha (en móvil, después
   del formulario). Añadir una frase-respuesta en el hero (derivada del
   snapshot): «La UTM de diciembre de 2026 es $72.802, según el SII.» (y
   análogo UF). Requiere revisión editorial por ser copy visible; sin cambio de
   cifras ni fuente. Medir citas AIO y CTR.
2. **GEO-EXP-2 — Alinear H1 con la intención.** H1 «Conversor UTM a Pesos
   Chilenos» → «Valor UTM hoy: $72.802» (como los citados). Riesgo: F1
   (sep-2026) cambió H1 junto al snippet y se revirtió; ejecutar solo H1,
   después de GEO-EXP-1 y con ventana propia.
3. **GEO-EXP-3 — Datos estructurados de paridad.** Añadir `DefinedTerm`
   (UTM/UF) y `Dataset` (variableMeasured, temporalCoverage, fuente)
   consistentes con el contenido visible y `check-economic-source-consistency`.
   No cambia copy visible.
4. **GEO-EXP-4 — Valor del mes siguiente publicado** (SII). Hipótesis H1 del
   `PLAN-utm-next-published-value-seo-review-2026-10-29.md`; requiere fuente,
   snapshot y revisión YMYL (A3). No ejecutar en este ciclo.

Fuera de alcance: URLs nuevas, cambios de slugs/canonical, datos/fórmulas,
reactivar Training=Block, compra de enlaces.

## Próximo paso

F1: ejecutar GEO-EXP-1 (frase-respuesta en hero) en rama con PR y medición
pre-declarada; antes, confirmar con el owner la redacción y la atribución de
fuente (SII/BCCh).

## Progress log

- 2026-12-19 — **F1 ejecutado (GEO-EXP-1)** en `src/pages/calculadoras/conversor-utm.astro`
  y `src/pages/calculadoras/conversor-uf.astro`: frase-respuesta visible en el
  slot del hero (patrón de `dividendo-hipotecario`), derivada del snapshot:
  UTM «La UTM de diciembre de 2026 es $72.802, valor oficial del SII. Fuente:
  Banco Central de Chile.»; UF «La UF de hoy (19 de diciembre de 2026) es
  $41.582,10. Fuente: Banco Central de Chile.». Sin cambios de H1, title,
  description, JSON-LD, FAQ, datos, rutas ni canonical. Gates: `astro check` 0
  errores; `check:reader-facing-copy` 0 issues; `check:dialect` OK;
  `check:economic-source-consistency` OK; build 334 páginas; Vitest 2359
  passed / 1 skipped. La ventana de medición inicia con el deploy; leer SERP
  lunes/jueves y GSC desde W52.
