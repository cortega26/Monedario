# ADR-20261209-api-catalog-rfc9727

Date: 2026-12-09
Status: Proposed

## Context

Monedario publica un endpoint de solo lectura, `GET /api/indicadores-hoy.json`
(UF, UTM y, si el snapshot lo incluye, dólar observado), consumido por el propio
sitio y accesible sin autenticación. No existía forma estándar de descubrirlo
de manera automatizada: `https://monedario.cl/.well-known/api-catalog` respondía
404 en producción (verificado el 2026-12-09) y el chequeo «API Catalog» de
Agent Readiness de Cloudflare no podía pasar.

RFC 9727 define `/.well-known/api-catalog` como un documento Linkset
(RFC 9264, `application/linkset+json`) que enlaza los endpoints de un publicador
con `service-desc` (descripción para máquinas) y `service-doc` (documentación
para personas), y exige que un `HEAD` a esa URI devuelva el `Link` con
`rel="api-catalog"`.

Hechos verificados que condicionan el diseño:

- El sitio es 100 % estático (Cloudflare Pages, sin adaptador). El handler de
  `/api/indicadores-hoy.json` se ejecuta **al construir**: `generatedAt` es la
  hora del build, no de la solicitud ni de la observación. Los encabezados
  efectivos son los de `public/_headers`.
- `public/.well-known/security.txt` y `/og-image` (extensionless, con
  `Content-Type` fijado en `_headers`) demuestran que ambos mecanismos
  funcionan en producción.
- `public/_headers` retira `Access-Control-Allow-Origin` (`! ...`): el endpoint
  no emite CORS.
- Otros dos endpoints existen en `src/pages/api/`: `deploy-health.json`
  (latido operativo del snapshot, consumido por un workflow y un Worker) y
  `uf-historico-lookup.json` (feed interno de una calculadora; en el despliegue
  estático ignora los parámetros de consulta y devuelve la serie completa).
  Ninguno está pensado para consumo externo.

## Decision

1. Publicar `public/.well-known/api-catalog` como archivo estático (Linkset
   RFC 9264, forma del Apéndice A.1 de RFC 9727) con **un solo contexto**:
   ancla `https://monedario.cl/api/indicadores-hoy.json`, `service-desc` →
   `https://monedario.cl/api/indicadores-hoy.openapi.json`
   (`application/json`) y `service-doc` →
   `https://monedario.cl/como-usamos-los-datos/#api-indicadores-hoy`
   (`text/html`). No se incluye `status`: no hay endpoint público de estado
   (`deploy-health.json` es infraestructura y no se reutiliza).
2. Publicar `public/api/indicadores-hoy.openapi.json` (OpenAPI 3.1) que describe
   únicamente el contrato observado: solo `GET`, solo respuesta `200`, valores
   como cadenas es-CL, `dolar` opcional, `delta` nulo o `{text, direction}`,
   `source ∈ {live, snapshot, fallback}`. No declara autenticación, SLA, límite
   de tasa ni precisión numérica.
3. Documentar para personas en una sección con `id="api-indicadores-hoy"` de la
   página **ya existente** `/como-usamos-los-datos/`. No se crea ninguna URL
   indexable nueva (congelamiento vigente); el catálogo y el OpenAPI son
   archivos no HTML fuera del sitemap.
4. En `public/_headers`, reglas de ruta exacta: el catálogo fija
   `Content-Type: application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"`,
   `Link: <https://monedario.cl/.well-known/api-catalog>; rel="api-catalog"` y
   `Cache-Control: public, max-age=300`; el OpenAPI fija
   `application/json; charset=utf-8` y la misma caché. Las reglas estáticas
   aplican a GET y HEAD, lo que satisface RFC 9727 §2 sin cómputo en runtime.
5. Guardas: `tests/pages/api-catalog.test.ts` (estructura del catálogo, anclas
   canónicas, allowlist de APIs públicas, validez del OpenAPI y compatibilidad
   con el handler real en variantes sin dólar / delta nulo / `fallback`) y el
   check `api-catalog-artifacts` en `scripts/check-postbuild.mjs` (los recursos
   enlazados existen en `dist` y ningún recurso técnico entra al sitemap).

6. `X-Robots-Tag: noindex` **solo** en el catálogo y en el OpenAPI. Evaluación:
   `noindex` controla la indexación, no el acceso: no impide que agentes o
   clientes de API los descarguen (el control de rastreo es `robots.txt`, sin
   cambios) y RFC 9727 no lo prohíbe. Beneficio: ningún documento técnico entra
   al índice de búsqueda como página delgada ni suma ruido de cobertura en GSC,
   coherente con el precedente de `/og-image` y con el congelamiento de URLs.
   Riesgo residual: algún cliente podría interpretar `noindex` como «no usar»;
   no hay evidencia de que el chequeo de Agent Readiness lo haga y se verifica
   tras el despliegue (el escaneo debe seguir en `pass`). Reversión: quitar la
   línea. `/api/indicadores-hoy.json` no se modifica.

Fuera de alcance: nuevas APIs de calculadoras, MCP/WebMCP, OAuth, Link headers
de otros recursos, cambios de contrato del endpoint, de `robots.txt` o de
políticas de privacidad.

## Consequences

- Los clientes pueden descubrir y entender el endpoint sin heurísticas, y el
  chequeo de Cloudflare debería pasar. Esto no implica mejoras de SEO, citas ni
  tráfico: cualquier efecto se mide con `docs/reports/AI-CITATION-TRACKING.md`.
- Mantenimiento: si cambia el contrato de `indicadores-hoy.json`, el test de
  compatibilidad falla hasta actualizar el OpenAPI y la sección documentada.
  Un endpoint nuevo en `src/pages/api/` falla el test de clasificación hasta
  declararlo público (con su propio contrato) o interno.
- Las URLs absolutas están escritas en los archivos estáticos; un cambio de
  dominio rompe los tests (derivados de `SITE.website`) en vez de publicar
  enlaces obsoletos silenciosamente.
- Pendiente de decisión humana: la licencia de redistribución de los datos de
  origen no está verificada; la documentación lo dice explícitamente y remite a
  las condiciones de cada organismo en lugar de afirmar una licencia.
- Observación fuera de alcance: el texto previo de `/como-usamos-los-datos/`
  describe `mindicador.cl` como único camino de obtención, mientras el Worker
  usa el BCCh (SiETE) como fuente prioritaria de UF y dólar cuando hay
  credenciales. La sección nueva no repite esa afirmación; la reconciliación del
  texto previo queda como trabajo separado.

## Alternatives considered

- **Endpoint Astro `src/pages/.well-known/api-catalog.ts`** (URLs derivadas de
  `SITE` en el build): descartado; añade una ruta al router sin necesidad, y el
  mismo resultado se garantiza con un archivo estático más un test que compara
  contra `SITE.website`.
- **Catalogar también `deploy-health.json` y `uf-historico-lookup.json`**:
  descartado; son infraestructura/feed interno sin intención de consumo externo.
- **Página HTML nueva para la documentación**: descartada por el congelamiento
  de URLs indexables.
- **`application/vnd.oai.openapi+json` como tipo del OpenAPI**: descartado; se
  anuncia el mismo tipo que se sirve (`application/json`).
- **Sin `X-Robots-Tag` en los recursos técnicos**: evaluado y descartado a favor
  de aplicar `noindex` (ver Decisión 6).

## Verification

- `pnpm exec vitest run tests/pages/api-catalog.test.ts tests/scripts/check-postbuild.test.ts`
- `pnpm run check:ci`, `pnpm run build` (incluye `check:indexable-url-freeze` y
  `check-postbuild`), `pnpm run check:rss`, `pnpm run check:routes`.
- HTTP local con emulación de Pages (`wrangler pages dev dist`): GET y HEAD de
  `/.well-known/api-catalog` con 200, tipo y `Link` esperados, sin redirección.
- Producción tras un despliegue autorizado: `curl -fsS -D -` y
  `curl -fsSI` sobre el catálogo, GET de los enlaces `service-desc` y
  `service-doc`, y el escaneo de Agent Readiness más «Rescan» en el panel de
  Cloudflare.

## Rollback

Revertir el commit único del cambio: elimina el catálogo, el OpenAPI, las reglas
de `_headers`, la sección documental y las guardas. No hay datos ni rutas que
restaurar; el contrato de `/api/indicadores-hoy.json` no cambia.
