# ADR-20261221-agent-readiness-tier2-edge-mcp-markdown

Date: 2026-12-21
Status: Proposed
Supersedes (scoped): el aplazamiento de Markdown Negotiation y MCP en
`docs/backlog/DIAGNOSTICO-agent-readiness-20261212.md`, solo bajo las
condiciones acotadas descritas en esta decisión.

## Context

Tras el despliegue de Agent Readiness Tier 1 (`ADR-20261220`, PR #915), el
escaneo de `https://isitagentready.com/monedario.cl` subió de **42 / 100
(5/12)** a **75 / 100 (9/12, Nivel 2 — Bot-Aware)**. Los tres checks puntuados
restantes son:

1. **Markdown Negotiation (`Content`):** `GET /` con `Accept: text/markdown`
   seguía devolviendo `text/html; charset=utf-8`. La zona `monedario.cl` opera
   en **Cloudflare Free**, donde *Markdown for Agents* nativo no está incluido.
2. **MCP Server Card (`API, Auth, MCP & Skill Discovery`):** el catálogo ARD
   `/.well-known/ai-catalog.json` no declaraba ninguna entrada
   `application/mcp-server-card+json`. Por integridad técnica, no corresponde
   publicar una Server Card SEP-2127 sin un endpoint MCP Streamable HTTP real y
   operativo.
3. **DNS-AID (`Discoverability`):** depende de registros DNS `SVCB` en la zona
   Cloudflare de `monedario.cl` (Tier 3, infraestructura fuera de git).

`DIAGNOSTICO-agent-readiness-20261212.md` documentó tres riesgos clave antes de
habilitar negociación Markdown o MCP:
- **Envenenamiento de caché en plan Free:** Cloudflare no separa claves de
  caché edge por `Vary: Accept` por defecto en plan Free; cachear la variante
  Markdown en `/` podría servir texto plano a navegadores humanos.
- **Señal de entrenamiento permisiva:** evitar cualquier conversión que inyecte
  `ai-train=yes`.
- **Superficie operativa y privacidad:** impedir que el cómputo en edge toque
  `/privado/*` (`INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS`), queme cuota en assets
  estáticos o realice llamadas externas.

## Decision

Adoptar **Cloudflare Pages Functions acotadas explícitamente vía
`public/_routes.json`** exclusivamente para dos rutas (`/` y `/mcp`), manteniendo
el 100 % del resto del sitio (artículos, guías, calculadoras, `/privado/*`,
assets `/_astro/*`, imágenes, fuentes y APIs estáticas) en entrega estática
directa del CDN:

1. **Enrutamiento acotado (`public/_routes.json`):**
   ```json
   { "version": 1, "include": ["/", "/mcp"], "exclude": [] }
   ```
   Ninguna otra ruta invoca Pages Functions ni consume cuota diaria del plan
   Free. `/privado/*` queda aislado por construcción.
2. **Markdown Negotiation en `/` (`functions/index.ts`):**
   - Parsea `Accept` según RFC 9110 (`prefersMarkdown`): solo activa Markdown
     cuando `text/markdown` aparece explícitamente con `q > 0` y prioridad
     mayor o igual a `text/html` (`*/*` y `text/markdown;q=0` siempre devuelven
     HTML).
   - Para la variante Markdown (`GET` y `HEAD`), sirve el artefacto estático
     `/llms.txt` desde `env.ASSETS` (cero red externa, cero parseo HTML
     dinámico, cero lógica duplicada) con `Content-Type: text/markdown;
     charset=utf-8`, `Vary: Accept`, `Content-Signal: search=yes, ai-train=no`
     y **`Cache-Control: no-store`** (impide almacenar la variante Markdown en
     caché edge y elimina el riesgo de envenenamiento de HTML).
   - Para la variante HTML por defecto, delega en `context.next()` (conservando
     todas las cabeceras de `public/_headers`, incluidos hashes CSP, HSTS y
     `Link: rel="api-catalog"`) y agrega `Vary: Accept`.
3. **Servidor MCP Streamable HTTP de solo lectura (`functions/mcp.ts` → `/mcp`):**
   - Implementa JSON-RPC 2.0 sobre Streamable HTTP (protocolo `2025-03-26`),
     sin estado y sin autenticación, con tope estricto de cuerpo de 16 KB,
     CORS (`*`), `Cache-Control: no-store`, `X-Robots-Tag: noindex`, `GET` →
     `405 Method Not Allowed`, `OPTIONS` → `204` y notificaciones → `202`.
   - Expone exclusivamente 3 herramientas de solo lectura (`initialize`, `ping`,
     `tools/list`, `tools/call`): `get_indicadores_economicos_chile`,
     `convertir_uf_clp` y `convertir_utm_clp`, leyendo únicamente el archivo
     estático `/api/indicadores-hoy.json` vía `env.ASSETS` (sin egress externo
     ni registro de entradas financieras del usuario).
4. **MCP Server Card SEP-2127 (`public/mcp/server-card`):**
   - Archivo estático sin extensión con `$schema` oficial v1,
     `name: "cl.monedario/indicadores"`, `version: "1.0.0"`, `description` ≤ 100
     caracteres y `remotes: [{ type: "streamable-http", url: "https://monedario.cl/mcp" }]`,
     sin listar primitivas (`tools`/`resources`/`prompts`) conforme a SEP-2127.
   - Regla exacta en `public/_headers`:
     `Content-Type: application/mcp-server-card+json; charset=utf-8`,
     `Access-Control-Allow-Origin: *`, `Cache-Control: public, max-age=3600` y
     `X-Robots-Tag: noindex`.
   - Registrado en `public/.well-known/ai-catalog.json` con identificador
     `urn:air:monedario.cl:indicadores:mcp` y tipo
     `application/mcp-server-card+json` para descubrimiento vía `ai-catalog`.
5. **Guardas de build y regresión:** `scripts/check-postbuild.mjs` valida la
   Server Card SEP-2127 y que `dist/_routes.json` incluya únicamente `/` y
   `/mcp`. `tests/pages/agent-readiness.test.ts` cubre toda la negociación
   RFC 9110, las cabeceras de caché/seguridad y el protocolo JSON-RPC de `/mcp`.

## Consequences

- El puntaje proyectado en `isitagentready.com` sube de **75 / 100 (9/12)** a
  **92 / 100 (11/12)** y desbloquea **Nivel 3 (Agent-Readable)** tras el
  despliegue.
- El sitio pasa de puramente estático a Cloudflare Pages + 2 Functions acotadas
  exclusivamente a `/` y `/mcp` dentro de la cuota del plan Free (100.000
  invocaciones/día).
- No se agregan URLs HTML indexables ni cambian rutas ni el feed RSS.
- El único check restante para **100 / 100 (12/12)** es **DNS-AID** (registros
  `SVCB` en Cloudflare DNS).

## Alternatives considered

- **Interceptar todo el sitio con `functions/_middleware.ts` sin `_routes.json`:**
  descartado porque consumiría invocaciones de Functions en cada asset estático
  (`/_astro/*`, imágenes, fuentes) y aumentaría el acoplamiento con `/privado/*`.
- **Activar *Markdown for Agents* nativo de Cloudflare:** no disponible en el
  plan Free actual de la zona.
- **Publicar solo la Server Card sin implementar `/mcp`:** descartado por
  integridad técnica; todo recurso anunciado debe operar realmente.

## Verification

- `vitest run` (incluye `tests/pages/agent-readiness.test.ts`,
  `tests/pages/api-catalog.test.ts`, `tests/scripts/check-postbuild.test.ts`)
- `wrangler pages functions build` (compilación real del bundle de Pages Functions)
- `eslint` + `prettier --check` + `astro build` + `check-postbuild.mjs dist`
- Tras despliegue en producción: verificar `GET`/`HEAD` de `/` con y sin
  `Accept: text/markdown`, `GET /mcp/server-card`, `POST /mcp` (`initialize` y
  `tools/list`), `check:headers:prod` y re-escaneo en `isitagentready.com`.

## Addendum — Rollback de Markdown Negotiation en `/` (2026-12-21)

La verificación inmediata post-despliegue en producción detectó que una **Cache
Rule de zona en Cloudflare** sobrescribió `Cache-Control: no-store` por
`cache-control: max-age=300` en `/` y sirvió la respuesta `text/markdown`
cacheada (`cf-cache-status: HIT`) ante una solicitud `Accept: text/html`
(incumpliendo `check:headers:prod` por ausencia de `Content-Security-Policy` y
confirmando el riesgo de envenenamiento de caché en plan Free documentado en
`DIAGNOSTICO-agent-readiness-20261212.md`).

Siguiendo el protocolo de rollback inmediato:
- Se eliminó `functions/index.ts` y se acotó `public/_routes.json`
  exclusivamente a `["/mcp"]`.
- `/` vuelve a entrega 100 % estática HTML con todos sus hashes CSP intactos.
- `/mcp` (Streamable HTTP) y `/mcp/server-card` (SEP-2127 en `ai-catalog.json`)
  permanecen activos y verificados en producción.
- Reactivar Markdown Negotiation en `/` queda bloqueado hasta ajustar la Cache
  Rule de Cloudflare en la zona (excluir solicitudes con `Accept: text/markdown`
  de la regla de caché edge o usar plan Pro+ con *Markdown for Agents* nativo).

## Addendum 2 — Reactivación tras Cache Rule de bypass (2026-12-21)

Se desplegó en la zona Cloudflare `monedario.cl` la Cache Rule
`Bypass cache for Markdown negotiation on homepage` (ID
`5880ac9b2de74b1796035ef8ae69b974`, **Orden 3 — última** para prevalecer sobre
`Cache HTML pages for 1h at edge, 5min in browser` bajo semántica *last match
wins* de `http_request_cache_settings`):

- Expresión: `(http.request.uri.path eq "/" and any(http.request.headers["accept"][*] contains "text/markdown"))`
- Acción: `Bypass cache`

Tras la purga de caché de `https://monedario.cl/`, la matriz en vivo confirmó
aislamiento completo: `GET`/`HEAD` con `Accept: text/markdown` devuelve
`cf-cache-status: DYNAMIC` mientras `Accept: text/html` mantiene `MISS`/`HIT`
con todos los hashes CSP intactos (`check:headers:prod` OK). Con este control
verificado se reactiva `functions/index.ts` y `public/_routes.json` con
`["/", "/mcp"]`.

## Rollback

Revertir el PR elimina `functions/`, `public/_routes.json`,
`public/mcp/server-card`, la entrada MCP en `ai-catalog.json` y la regla en
`public/_headers`, devolviendo el sitio inmediatamente a Cloudflare Pages 100 %
estático sin afectar rutas ni datos.
