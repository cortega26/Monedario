# Incidente 2026-12-09 — 403 de Cloudflare Bot Management a crawlers verificados

**Estado:** mitigado y verificado (2026-12-19). Ticket a Cloudflare pendiente.
**Zona:** `monedario.cl` (`9d53871bed75e9ad5d4cc5da84a18fcf`, plan Free).
**Ventana de impacto:** 2026-12-09 ~16:00 UTC → 2026-12-19 ~00:35 UTC.
**Causa raíz:** política **Training = Block** en AI Crawl Control (AI Crawler and
Agent access policies) → regla **“Block AI training crawlers”**
(`8fcb869e55804a6d94f482a0a25aa53a`) del ruleset **“Cloudflare Bot Management
rules for all plans”** (`3e677e63d4e9479382576f3fa66279e7`, fase
`http_request_sbfm`). La regla clasificó como AI training a crawlers
verificados de búsqueda (Googlebot smartphone al 100 %, Bingbot ~99 %,
Applebot parcial) y devolvió 403 `securitySource=firewallManaged`.
**Fix aplicado:** Training **Block → Disallow** (mantiene la señal de
robots/Bot Preference Sync sin bloqueo HTTP).

## Impacto

- GSC W49 (semana limpia, 2026-11-30 → 12-06): 654 clics / 241.600
  impresiones / 158 páginas.
- GSC W50 (2026-12-07 → 12-13, contaminada desde el 9-dic ~16:00 UTC):
  346 clics / 135.525 impresiones / 148 páginas.
- Inspección W50 (17-dic): 52 URLs en «Blocked due to access forbidden (403)»;
  indexadas 172 → 120.
- Cloudflare Analytics post-fix (2026-12-19 00:38–17:03 UTC): Bingbot 381
  respuestas sin 403; Googlebot smartphone 136×200 + 78×202; Googlebot total
  188×200 + 79×202; Applebot 84×200; cero 403.
- GSC URL Inspection (19-dic): 6 URLs clave PASS / «Enviada e indexada»,
  incluida `/calculadoras/sueldo-liquido/` (lastCrawl 20:08 UTC).

## Cronología

- **2026-12-09:** cambio de política Training a Block en AI Crawl Control.
  Desde ~16:00 UTC, 403 `firewallManaged` a Googlebot smartphone y Bingbot.
- **2026-12-09 → 18:** caída de impresiones GSC; diagnóstico 18-dic con GSC
  (URL Inspection), Cloudflare Analytics y Security Events del dashboard.
- **2026-12-19 00:16–00:38 UTC:** Skip de fases `http_request_firewall_managed`
  (no aplica a la fase SBFM; intentos fallidos) → Skip con
  `http_request_sbfm` + `http_request_firewall_managed` (verificado) →
  reversión Training Block → Disallow (~00:35 UTC) → eliminación de los
  rulesets temporales (00:38:34 UTC); zona sin reglas custom.
- **2026-12-19 19:43 UTC:** merge PR #905 (títulos UTM/UF con período); sin
  relación causal con el incidente.

## Evidencia

- Evento de ejemplo (dashboard Security → Events): ray
  `a6c22bd2fb62ceeb`, IP 207.46.13.54 (AS8075 Microsoft, Bingbot), `GET
  /posts/descuentos-de-sueldo/`, ruleset
  `3e677e63d4e9479382576f3fa66279e7` («Cloudflare Bot Management rules for
  all plans»), regla `8fcb869e55804a6d94f482a0a25aa53a` («Block AI training
  crawlers»), acción Block.
- Cloudflare Analytics: 403 `securitySource=firewallManaged` para UA
  `Android 6.0.1` (Googlebot smartphone) desde 2026-12-09 ~16:00 UTC; Bingbot
  2.001×403 vs 31 OK el 16–17-dic.
- GSC: `robotsTxtState=ALLOWED` en las URLs afectadas; el 403 era HTTP, no
  robots.

## Qué no fue causa

- `robots.txt` y `llms.txt` sin cambios desde 2026-10-01; sin cambios en
  layouts/config.
- `X-Robots-Tag: noindex` limitado a `/.well-known/api-catalog` y al OpenAPI.
- Deploy del sitio (11–12-dic) posterior al inicio (9-dic).
- Sin WAF custom ni cambios de zone settings después de 2026-09-22.

## Datos contaminados

- **W50 (7–13-dic) y W51 (14–20-dic)** no son comparables para CTR,
  impresiones, clics ni conclusiones de contenido/demanda/ranking.
- Baseline limpia pre-incidente: **W48–W49**. Recuperación esperada desde
  **W52** (21–27-dic), con rezago normal de GSC.
- Anotado en el issue semanal #894 (`Weekly search ops: 2026-W50`).

## Prevención y pendientes

- Enviar ticket a Cloudflare con la evidencia (borrador local en
  `output/operations/cloudflare-support-ticket-2026-12-19.md`): pedir
  corrección del falso positivo sobre crawlers verificados.
- Revisar AI Crawl Control → Metrics en los próximos días: crawlers de
  búsqueda en Allowed; Training en Disallow. **No** volver a Training = Block
  sin verificar el efecto en crawlers de búsqueda.
- Monitorear GSC URL Inspection e impresiones en W52+.
