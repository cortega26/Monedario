# Current State

Date: 2026-12-23

Solo hechos de cambio lento. Lo volátil (tráfico semanal, SLA editoriales, PR abiertos) se consulta en su fuente: gates (`pnpm run check:ci`), `docs/backlog/README.md` y los exports de `output/operations/data-signals/`. No copiar cifras semanales aquí.

- **Estrategia:** la ventana `FOCO ESTRICTO / VALIDACIÓN UTILITY-LED` (`docs/governance/STRATEGIC_FOCUS_2026Q3.md`) terminó el 2026-11-02 sin decisión registrada sobre su continuidad ni sobre monetización (`docs/adr/ADR-20261102-monetization-promise.md` sigue `Proposed`). Mientras el owner no decida, el gate `check:indexable-url-freeze` sigue exigiendo que toda URL indexable esté en `docs/reports/indexable-url-inventory.json` o tenga una excepción aprobada y vigente en `docs/governance/url-freeze-exceptions.json`. Una excepción vencida rompe el build (incidente del 2026-11-02 al 2026-11-10, `docs/adr/ADR-20261110-deploy-health-and-ingestion-resilience.md`).
- **CI:** todos los workflows corren en GitHub-hosted `ubuntu-24.04` desde el 2026-11-21 (`ACTIONS_RUNNER_LABEL`); los runners autoalojados están retirados.
- **Despliegue:** Cloudflare Pages construye `main`; los Workers de `workers/` se despliegan por separado con `pnpm run worker:*:deploy` (wrangler) y `worker-deploy-drift.yml` detecta código sin desplegar.
- **Datos económicos:** el Worker `economic-snapshot-refresh` comitea el snapshot a diario (UF, dólar y UTM desde BCCh/SiETE; IPC desde INE). SLO y modos de falla: `docs/operations/runbooks/economic-data-freshness.md`.
- **Editorial:** cada artículo publicado y cada calculadora tienen nivel R1–R4 en `src/config/editorial-risk-registry.json`; las cadencias de revisión viven en `src/config/editorial-timeliness-policy.json`; las correcciones materiales se publican en `/correcciones/`.
- **Descubrimiento para agentes:** catálogo de API RFC 9727 (#852, #866) y Agent Readiness Tier 1/Tier 2 (#915, #917) integrados.
- **Deuda abierta:** ver `docs/TECH_DEBT_BACKLOG.md` (al 2026-12-23: TD-0114, TD-0116, TD-0117 abiertas; TD-0079 bloqueada).
- **Historia anterior:** `archive/context/` y los ADR de `docs/adr/`.
