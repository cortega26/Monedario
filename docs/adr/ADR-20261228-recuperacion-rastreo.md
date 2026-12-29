# ADR-20261228-recuperacion-rastreo

Date: 2026-12-28
Status: Proposed

## Context

Cloudflare registró tres 404 de solicitudes con agente Bingbot en las últimas 24 horas. Se reprodujeron ambos 404 y se verificaron los destinos públicos con GET (200).

## Decision

Aplicar dos reglas 301 exactas en `public/_redirects` para `/sitemap.xml` hacia `/sitemap-index.xml` y para `/tuplatainforma/leyes/ley-19728-seguro-cesantia/` hacia la misma ley bajo `/leyes/`. Se mantienen los slugs, las canónicas y el RSS conforme a la Constitución §4.3.

## Consequences

Se recuperan enlaces antiguos sin añadir documentos indexables. Un 301 puede quedar en caché. Para revertir, retirar ambas reglas y volver a desplegar.

## Alternatives considered

Un comodín para todo el prefijo antiguo podría enviar al crawler a páginas inexistentes.

## Verification

Ejecutar `pnpm run check:no-postid-urls`, `pnpm run check:routes` y `pnpm run check:rss` tras el build. En Preview y producción comprobar un solo salto 301 a cada destino 200.
