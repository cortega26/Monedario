# Métricas históricas del ledger de deuda (hasta 2026-09-30)

Bloque retirado de `docs/TECH_DEBT_BACKLOG.md` el 2026-12-23: se mantenía a mano y
había quedado desfasado (decía 1 abierto de 113 con 3 abiertos y 1 bloqueado).
Se conserva como registro.

## Métricas (copia literal)

### Total de items por urgencia (abiertos)

_Actualizado 2026-09-30 desde las entradas `## TD-` (abierto = `Backlog*`, `Pendiente`, `ABIERTO*`, `En curso`)._

- **P0:** 0
- **P1:** 0
- **P2:** 1
- **P3:** 0
- **Sin urgencia declarada:** 0
- **Total abiertos:** 1 de 113 entradas (`TD-0001`..`TD-0113`)
- **Cerrados/completados:** 112

### Estado de avance (2026-09-30)

- **Completados/cerrados:** 112 entradas, incluidas `TD-0097` (2026-09-25), `TD-0109`/`TD-0111`/`TD-0112`, `TD-0107` (2026-09-29) y `TD-0100`/`TD-0104`/`TD-0110`/`TD-0095`/`TD-0096`/`TD-0103`/`TD-0108` (2026-09-30).
- **Abiertos:** ninguno de CI; `TD-0113` se cerró el 2026-11-21 al retirarse el runner self-hosted.
- **Cerrados sin ejecutar (premisa/ROI):** `TD-0067` (2026-06-25 — los use-cases ya retornan números puros; el formateo ya vive en las páginas), `TD-0081` (2026-06-25 — CI no usa esa secuencia y el único check lento es escritor; ahorro seguro ~0.2 s) y `TD-0079` (bloqueado por incompatibilidad WOFF2/Satori).
- **Nota histórica:** `TD-0072` cerrado el 2026-06-23 (los 2 scripts restantes son código activo, no one-off).
- **Nota histórica:** `TD-0095` y `TD-0096` abiertos el 2026-07-01, tras implementar `ADR-20260701-editorial-evergreen-tier.md` — ver entradas abajo.

> `FIX-MDX`: corregido comentario HTML (`<!-- -->`) en `que-es-el-apv.mdx:25` que rompía el build.
> `FIX-LINKS-CALC`: ampliado `check-internal-links.mjs` para cubrir validación de rutas `/calculadoras/`.
> `FIX-LINKS-GUIAS`: ampliado `check-internal-links.mjs` para aceptar rutas `/guias/<cluster>/<slug>/` respaldadas por archivos `.astro` y añadido regression test en `tests/scripts/check-internal-links.test.ts`.
> `TD-0030`: corregidas assertions `doubledPayment.totalPaid` en regression test tarjeta de crédito (casos 1 y 3).
> `TD-0032`: normalizado formato Prettier en 13 archivos con drift mecánico; `format:check` pasa limpio.
> `TD-0033`: `pnpm run format:check` vuelve a pasar limpio el 2026-04-03; el drift mecánico ya no reproduce.
> `TD-0034`: refrescado `docs/reports/routes_snapshot_before.json` a 34 rutas y `pnpm run check:routes` vuelve a responder sin altas espurias el 2026-04-03.
> `TD-0035`: actualizado `toHaveLength(13)` → `toHaveLength(15)` en `CalculatorPortfolio.test.ts` para reflejar las 15 calculadoras vigentes en el portfolio.
> `TD-0036`: re-sincronizadas las aserciones numéricas en `hero-image-pool.test.ts` (pool entries: 12/28, canonicalCombinationCount: 56, requestedAssetCount: 112, approvedModelCount: 28, byTemplate A: 24) y los strings de prompts en `hero-images-config.test.ts` (Composition, Scene B, Scene C) con la configuración actual. `pnpm run test` pasa limpio: 37 archivos, 166 tests.
> Revalidación 2026-04-09: `pnpm run test`, `pnpm run lint` y `pnpm run format:check` pasan limpios. Los ítems `TD-0035` a `TD-0038` quedaron resueltos en el árbol actual y el backlog se corrige para reflejar ese baseline.
> Auditoría F22 (2026-04-12): los 9 hallazgos documentados en `docs/operations/reports/f22-calculator-audit-2026-04-12.md` ya estaban resueltos en el árbol al momento del registro. `TD-0044` a `TD-0052` se marcan directamente como Completados.
> `TD-0055`: regenerado `scripts/hero-images/prompts.json` desde el planner vigente y reforzada la capa anti-drift con `POLICY_REGISTRY` + `check:policy-registry`; `pnpm run check:hero-prompts` vuelve a `OK` el 2026-04-23.
> `TD-0056`: baseline pre-change del 2026-04-30 detecta 5 fallas preexistentes en `tests/integration/homepage-content.test.ts` por drift entre el contrato del test y el estado actual de artifacts editoriales publicados.
> `TD-0053`: resuelto por commits `5644792c` (length-sort en `matchPhraseSet`) y `35231cc4` (reorden de array) — el test ya pasa.
> `TD-0054`: resuelto por `TD-0055` (commit `a3937548`) — `check:hero-prompts` retorna OK.
> Modernización estratégica 2026-05-11: se cerró `TD-0058`, se decidió la política canónica de artefactos editoriales por `docs/adr/ADR-20260511-editorial-artifact-location-policy.md`, y `TD-0057` quedó reclasificado como backfill editorial real, no como drift de rutas.
> `TD-0039`: cerrado el 2026-05-11 con `artifacts/lighthouse/td-0039-2026-05-11.md`; las 5 rutas medidas por `lighthouserc.mobile.cjs` quedaron en Performance 100, LCP mediana <= 1.656s, SI <= 1.206s, TBT 0ms y CLS 0.
> `TD-0057`: backfill canónico ejecutado el 2026-05-11 por `scripts/backfill-td-0057.mjs` (run_id `20260511-1000-backfill`). Los 46 artículos YMYL publicados tienen ahora artefactos canónicos reales en `artifacts/editorial/<slug>/20260511-1000-backfill/` (01-brief.yaml, 02-dossier.md, sources.yaml, metadata.yaml). `EDITORIAL_ENFORCE=1 pnpm run check:editorial-artifacts` retorna `compliant=46 non_compliant=0`. No se marcaron gates humanos automáticamente; separación de deberes preservada.

### Top riesgos restantes

- Auditoría de drift 2026-05-20 **cerrada al 100%** (`TD-0084`..`TD-0094`) el 2026-05-30. Riesgos restantes: ninguno en deuda técnica de código (`TD-0079` permanece bloqueado por WOFF2/Satori). `TD-0075`/`TD-0077` cerrados el 2026-06-25 (`ADR-20260625-astro-features-adoption.md`); `TD-0067` y `TD-0081` cerrados el 2026-06-25 (premisa/ROI invalidados, sin ejecutar).
- Backlog abierto al 2026-09-25 (9 ítems): `TD-0107` (P1, timeliness semántico), `TD-0108`/`TD-0109` (P2), `TD-0095`/`TD-0096`/`TD-0103`/`TD-0110` (P3), `TD-0100`/`TD-0104` (sin urgencia declarada). Detalle en cada entrada.
- Actualización de julio 2026: actualizar `imm` en `economic-parameters.snapshot.json` cuando se publique el decreto de reajuste del IMM.
- Revisión humana de publish-packets de los 46 artículos YMYL (gate editorial, Carlos Ortega).

### Siguiente orden recomendado (2026-05-16)

- **Quick wins restantes:** ninguno.
- **Quick win parcial:** `TD-0072` requiere decidir si se refactoriza `editorial-copy-rules.mjs` y si `download-og-fonts.mjs` debe seguir como regenerador activo de fuentes OG.
- **P2 con decisión arquitectural:** ~~`TD-0075` (`inlineStylesheets`), `TD-0077` (Astro features)~~ **cerrados 2026-06-25** — medidos con Lighthouse y decididos en `ADR-20260625-astro-features-adoption.md` (mantener `inlineStylesheets:"never"`, adoptar `prefetch`, diferir `viewTransitions`).
- **Bloqueado/reevaluar:** `TD-0079` no debe ejecutarse tal como está: `src/utils/loadGoogleFont.ts` rechaza WOFF2 para Satori, por lo que los `.ttf` de Inter son necesarios para OG mientras no cambie el flujo.
- Revisión humana de publish-packets de los 46 artículos YMYL (gate editorial, Carlos Ortega).
- Actualizar `imm` en snapshot cada julio con el nuevo decreto presidencial.
- Resolver warnings no bloqueantes vigentes (`topicRole` faltante y descripciones sobre 155 caracteres) o promoverlos a TD si dejan de ser mera higiene editorial.
