## Resumen

<!-- Qué cambia y por qué. Enlaza el plan o issue si existe. -->

## Alcance

- Dentro:
- Fuera:

## Evidencia

<!-- Comandos ejecutados y resultado. Mínimo: `pnpm run check:ci`. Si toca rutas/RSS/build: `pnpm run build` y `pnpm run check:rss`. Docs-only: gates de docs-governance (Constitución §6.1). -->

## Riesgo y rollback

- Riesgo:
- Rollback:

## Checklist

- [ ] Leí [CONTRIBUTING.md](https://github.com/cortega26/Monedario/blob/main/CONTRIBUTING.md) y declaré el alcance.
- [ ] Si corrige un error material en contenido publicado, lo registré en `src/data/correcciones.json` (los cambios solo cosméticos de NORMA_YMYL §5.4 están exentos).
- [ ] Si cambia rutas, contratos, capas o semántica de CI, incluye ADR y, si rompe compatibilidad, un bloque `BREAKING CHANGE:`.
- [ ] Si es contenido YMYL, los artefactos del pipeline están referenciados y ningún gate de `07-publish-packet.md` fue marcado por un agente.

<!-- Change Control Record completo: docs/development/CHANGE_CONTROL_PROTOCOL.md -->

## Issue relacionado

Closes: #
