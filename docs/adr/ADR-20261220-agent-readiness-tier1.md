# ADR-20261220-agent-readiness-tier1

Date: 2026-12-20
Status: Proposed

## Context

El escaneo de Agent Readiness (`https://isitagentready.com/monedario.cl`) del
2026-12-20 arrojó **42 / 100** (*Nivel 1 — Basic Web Presence*, 5/12 checks
puntuados en PASS). Los 5 checks que ya pasaban correspondían a `robots.txt`,
`Sitemap`, `Link headers` (`ADR-20261211`), reglas de bots IA y `API Catalog`
RFC 9727 (`ADR-20261209`).

Entre los 7 checks puntuados en FAIL había una regresión reciente y tres
capacidades estáticas/cliente implementables sin introducir runtime en edge ni
nuevas URLs indexables:

1. **Content Signals en `robots.txt`** pasó a FAIL tras revertir *Training = Block*
   en Cloudflare el 2026-12-19 por un falso positivo de HTTP 403 contra Googlebot
   smartphone y Bingbot (`output/operations/cloudflare-support-ticket-2026-12-19.md`),
   lo que retiró el prefijo administrado de `robots.txt`.
2. **Agent Skills index** (`/.well-known/agent-skills/index.json`, RFC v0.2.0)
   devolvía 404.
3. **ARD — Agentic Resource Discovery** (`/.well-known/ai-catalog.json`)
   devolvía 404.
4. **WebMCP** no detectaba herramientas registradas al cargar `/`.

Los otros tres checks puntuados —Markdown Negotiation, MCP Server Card y
DNS-AID— quedan fuera de esta fase porque requieren cómputo en Cloudflare Pages
Functions (la zona está en plan Free sin *Markdown for Agents* nativo), un
servidor MCP operativo o registros DNS `SVCB` fuera del repositorio, coherente
con las restricciones documentadas en
`docs/backlog/DIAGNOSTICO-agent-readiness-20261212.md`.

## Decision

Implementar las cuatro mejoras de **Tier 1 (estáticas y cliente local)** dentro
del modelo 100 % estático actual de Cloudflare Pages:

1. **Content Signals en origen (`src/pages/robots.txt.ts`):** declarar
   `Content-Signal: search=yes, ai-train=no` dentro del bloque `User-agent: *`.
   Se omite `ai-input` deliberadamente para no otorgar permisos amplios fuera de
   `CC BY-NC 4.0`, alineado con `DIAGNOSTICO-agent-readiness-20261212.md`.
2. **Agent Skills Discovery RFC v0.2.0:** publicar
   `public/.well-known/agent-skills/index.json` y
   `public/.well-known/agent-skills/indicadores-economicos-chile/SKILL.md`
   documentando el consumo real de `/api/indicadores-hoy.json`, el parseo de
   cadenas `es-CL`, las reglas de vigencia y las limitaciones YMYL. El índice
   incluye el `digest` `sha256:<hex>` exacto del `SKILL.md`, validado por test
   unitario y por `check-postbuild`. Se permite esta ruta de `SKILL.md` en
   `scripts/check-docs-structure.mjs`.
3. **ARD (`public/.well-known/ai-catalog.json`):** publicar el catálogo
   `specVersion: "1.0"` listando exclusivamente recursos públicos existentes
   (`indicadores-hoy.openapi.json`, `/.well-known/api-catalog`,
   `/.well-known/agent-skills/index.json` y `/llms.txt`) con identificadores
   `urn:air:monedario.cl:...`, tipos MIME reales y `representativeQueries`.
   En `src/layouts/Layout.astro`, anunciar `<link rel="ai-catalog">` en la
   portada sin alterar el contrato `Link: ... rel="api-catalog"` de
   `ADR-20261211`.
4. **Encabezados en `public/_headers`:** reglas exactas para
   `/.well-known/ai-catalog.json` (`application/ai-catalog+json; charset=utf-8`),
   `/.well-known/agent-skills/index.json` (`application/json; charset=utf-8`) y
   `/.well-known/agent-skills/indicadores-economicos-chile/SKILL.md`
   (`text/markdown; charset=utf-8`), todas con `Access-Control-Allow-Origin: *`
   (acotado a estos documentos públicos de descubrimiento, conservando
   `! Access-Control-Allow-Origin` en `/*`), `Cache-Control: public, max-age=300`
   y `X-Robots-Tag: noindex`.
5. **WebMCP progresivo local (`src/scripts/webmcp.ts`):** registrar solo cuando
   el navegador expone `window.toolManager`, `document.modelContext` o
   `navigator.modelContext` tres herramientas de solo lectura y cálculo local
   (`get_indicadores_economicos_chile`, `convertir_uf_clp`, `convertir_utm_clp`)
   respaldadas únicamente por `GET /api/indicadores-hoy.json` (mismo origen).
   Se omite completamente en `privacyMode` (`/privado/*`) para preservar
   `INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS` y no agrega scripts inline (CSP
   intacta).
6. **Guardas de build y regresión:** `tests/pages/agent-readiness.test.ts` y el
   check `agent-readiness-artifacts` en `scripts/check-postbuild.mjs` verifican
   esquema, resolubilidad en `dist/`, integridad SHA-256 y `Content-Signal`.

## Consequences

- El puntaje proyectado en `isitagentready.com` sube de **42 / 100 (5/12)** a
  **75 / 100 (9/12)** tras el despliegue, sin costo de cómputo en edge, sin
  nuevas URLs indexables y sin dependencias externas en runtime.
- Cualquier edición futura a `SKILL.md` exige actualizar su `digest` SHA-256 en
  `index.json`; en caso contrario fallan tanto Vitest como `check-postbuild`.
- Si se añaden nuevos skills bajo `public/.well-known/agent-skills/`, se debe
  agregar su regla exacta en `public/_headers` y su entrada con `digest` en
  `index.json`.
- Quedan documentadas como fases independientes y opcionales: Tier 2
  (Markdown Negotiation / MCP read-only vía Cloudflare Pages Functions) y
  Tier 3 (DNS-AID vía registros `SVCB` en Cloudflare DNS).

## Alternatives considered

- **Activar Bot Preference Sync en Cloudflare para recuperar Content Signals:**
  descartado tras el incidente de 403 a crawlers verificados del 2026-12-09;
  versionar `Content-Signal` en origen es determinista y auditable.
- **Publicar una MCP Server Card sin endpoint MCP real:** descartado por
  integridad técnica; los catálogos solo anuncian recursos reales y operativos.
- **Implementar Markdown Negotiation ahora vía Pages Functions:** diferido a
  Tier 2 por implicar paso de sitio puramente estático a runtime en edge y
  pruebas dedicadas de aislamiento de caché en plan Free.

## Verification

- `pnpm exec vitest run tests/pages/agent-readiness.test.ts tests/pages/api-catalog.test.ts tests/scripts/check-postbuild.test.ts tests/scripts/check-docs-structure.test.ts`
- `pnpm run check:ci`
- `pnpm run build` (incluye `check:indexable-url-freeze` y `check:postbuild`)
- `pnpm run check:routes` y `pnpm run check:rss`
- Tras despliegue autorizado en producción: verificar HTTP GET/HEAD de
  `/robots.txt`, `/.well-known/ai-catalog.json`,
  `/.well-known/agent-skills/index.json` y el `SKILL.md`, y re-escanear en
  `https://isitagentready.com/monedario.cl`.

## Rollback

Revertir el cambio elimina los artefactos `.well-known` nuevos, `src/scripts/webmcp.ts`,
el `<link rel="ai-catalog">`, la línea `Content-Signal` en `robots.txt.ts` y
las reglas/guardas asociadas, restaurando exactamente el estado previo sin
afectar rutas públicas, RSS ni contratos de API.
