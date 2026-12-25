# DIAGNÓSTICO — Revisión integral de la documentación · 2026-12-23

**Base:** `main@d863bc4c` · **Tipo:** auditoría de solo lectura (no se editó, movió ni
borró ningún documento) · **Estado:** propuesta; nada de esto está aplicado.

Criterio de "burocrático": el del propio repositorio, Constitución §0 —
*"If a rule cannot be enforced, it must not exist."* No se propone eliminar la firma
humana ni la separación de funciones YMYL; solo se señalan su duplicación, sus
contradicciones y su costo. Cualquier reducción de esos controles queda como decisión
del owner.

---

## 0. Resumen ejecutivo

Además de los errores puntuales, la documentación tiene tres problemas de fondo:

1. **Las fechas de gobernanza vencen sin decisión y rompen producción.** El FOCO ESTRICTO
   venció el 2026-11-02 sin que se registrara decisión alguna. Ese mismo día venció la
   excepción de `/posts/cotizacion-voluntaria-afp-independiente/`: desde entonces todos los
   builds de Pages fallaron y el sitio mostró UF y dólar de fines de octubre durante 8 días
   (`ADR-20261110`, commit `91e23303`). La documentación sigue declarando como vigente un
   régimen que expiró, y el gate lo aplica de forma permanente (inventario aprobado vs
   sitemap, sin fecha de término global).
2. **La jerarquía de autoridad premia lo obsoleto.** `AGENTS.md:3` fija
   `Constitución > AGENTS > context/*.md > código`. Dentro de `context/` conviven
   `PROJECT_CONTEXT_MASTER.md` (410 líneas de checkpoints de marzo a mayo) y
   `CURRENT_STATE.md`, que mezcla una cabecera de agosto con datos de noviembre. Ambos
   "le ganan" formalmente al código.
3. **Las reglas declaradas bloqueantes no se aplican, y las que sí se aplican están
   dispersas.** La regla 3.1 dice que omitir el *Change Control Record* "bloquea el merge",
   pero solo **11 de 54** PR humanos fusionados recientemente lo incluyen (búsqueda en inglés
   y en español), y la plantilla de PR no lo contiene. Hay **nueve puertas de entrada** para
   agentes con mapas de gates distintos, **tres sistemas de cadencia editorial** y **cinco
   backlogs**.

### Las 10 de mayor impacto

| # | Hallazgo | Tipo | Acción |
|---|---|---|---|
| 1 | FOCO vencido el 2026-11-02 y aún vigente como *hard stop* (`AGENTS.md:15`, `STRATEGIC_FOCUS_2026Q3.md`, ~30 planes condicionados a "post-2026-11-02"). No hay decisión registrada (`ADR-20261102` sigue `Proposed — BORRADOR`). El acoplamiento entre fechas y gates ya provocó un incidente en producción | Obsoleto + riesgo operativo | **Decisión del owner** (D1, D2) |
| 2 | Precedencia `context > código` con contexto vencido dentro de `context/` | Estructural | Corregir la precedencia (ADR) y archivar o reescribir |
| 3 | `actions-quota-bridge.md:8-10` declara como "Current live configuration" `ACTIONS_RUNNER_LABEL=monedario-ci-isolated`, pero el valor real es `ubuntu-24.04` desde el 2026-11-21 (verificado con `gh variable list`). `monedario-isolated-ci.md` sí dice "RETIRED", y `docs/backlog/README.md:18` repite "todos los jobs usan el runner self-hosted" | Contradicción operativa | Corregir |
| 4 | El recetario "agregar artículo" falla: `task-cookbook.md:21` usa `scaffold-editorial-artifacts.mjs {slug}`, pero el script exige `--slug` y termina con error. Además omite el registro de riesgo (`check:risk-tiers`: "contenido nuevo sin nivel no pasa CI") y `check:article-registration` | Instrucción rota | Corregir |
| 5 | Pipeline editorial: §3, `CONTRACT.EDITORIAL.DOSSIER`, los scripts y los 59 artefactos usan `02-dossier.md`, pero los playbooks de las etapas 02 y 05 (`EDITORIAL_AI_PIPELINE.md:185,233`) ordenan producir y leer `02-research.md` | Contradicción | Corregir |
| 6 | Tres sistemas de cadencia editorial incompatibles. Solo uno se hace cumplir (`src/config/editorial-timeliness-policy.json`: 30/90/180/365 días). `content-refresh-cadence.md` (trimestral/semestral por mes calendario) es lectura obligatoria en `AGENT_ENTRYPOINTS` "article-refresh". `phase1-refresh-policy.md` (SLA de 72 h, reparto 65/25/10, "Fase 1" de marzo) también sigue vivo. `RISK_TIERS` §5 dice que lo preferido es *event-driven* | Contradicción | Unificar (fuente = JSON) |
| 7 | Change Control Record de 8 pasos + apéndice competitivo, "obligatorio, la omisión bloquea el merge", presente en 11/54 PR; la plantilla de PR es la de AstroPaper | Burocracia no aplicada | Decisión del owner (D3) |
| 8 | Nueve puertas de entrada con gates distintos (`CLAUDE.md`, `AGENTS.md`, `START_HERE`, `AGENT_PREFLIGHT`, `AGENT_ENTRYPOINTS.md/.json`, `AGENT_TASK_INDEX`, `MODULE_INDEX`, `task-cookbook`, `docs/README`) y tres "secuencias de primera lectura" | Duplicación | Fusionar (requiere ajustar `POLICY_REGISTRY`) |
| 9 | `FINANCIAL_DATA_VERIFICATION_POLICY` declara CVFD el snapshot económico. FDV-001 exige dos fuentes en un comentario de cabecera (imposible en JSON) y FDV-002 prohíbe commits de valores sin verificación humana, pero el snapshot lo comitea a diario el worker `monedario-snapshot-bot`. Además, faltan `PayrollRules.ts` y `src/data/economic-history/*.json` en su tabla "obligatoria" | Regla imposible de cumplir + obsoleta | Reescribir según la realidad automatizada |
| 10 | `TECH_DEBT_BACKLOG.md` tiene 2.720 líneas y 117 entradas, ~112 cerradas. Sus métricas dicen "1 de 113 abiertos" (L47), pero hay 3 abiertas (TD-0114, 0116, 0117) y 1 bloqueada (TD-0079). `TD-0119` se cita en `pnpm-workspace.yaml:6` y no existe en el ledger | Inútil + inconsistente | Separar en abierto/archivo y corregir |

---

## 1. Decisiones que solo puede tomar el owner

| ID | Decisión | Por qué importa |
|---|---|---|
| D1 | **FOCO / freeze de URLs:** ¿se renueva con fecha nueva, se cierra o pasa a política permanente sin fecha? | Hoy nadie sabe si una URL nueva está prohibida por política vigente o por inercia. Las fechas de expiración acopladas a gates ya tumbaron los deploys una vez |
| D2 | **Decisión de monetización** (`ADR-20261102`, `DECISION-monetization-2026-11-02.md`), con 7 semanas de atraso; o declararla diferida con fecha nueva | Growth Engine Fase 1, embeds y el dataset citable esperan "la decisión del 2026-11-02"; `OPS-CALENDAR.md` termina ese día |
| D3 | **Change Control Record (3.1, 8.2, 8.3) + Task Brief de 12 campos (6.3) + listas Implemented/Not implemented (6.4):** ¿se vuelven cumplibles (plantilla + check, versión corta para cambios pequeños) o se eliminan? | Son reglas que cada agente lee y casi nadie cumple |
| D4 | **Escala de riesgo editorial única.** Hoy conviven baja/media/alta (pipeline §5: "baja: pipeline required") y R1–R4 (`RISK_TIERS`, control proporcional). Una opción es aplicar el pipeline completo solo en R4, **a costa de quitar la auditoría independiente y la firma obligatoria a piezas R3 (inversión, deuda)**. La otra es mantener el pipeline en R3–R4 y simplificar solo R1–R2 | Contradicción directa sobre cuánto proceso exige una pieza; impacta el *throughput* editorial |
| D5 | **Lighthouse móvil ≥ 99 / TBT = 0** (regla 5.4): ¿meta o gate? El mismo párrafo la declara warn-only | Exige evidencia en cada cambio de layout que nadie verifica |
| D6 | Estado de los ADR `Proposed` ya implementados: `ADR-20261209-api-catalog-rfc9727` (#852 fusionado), `ADR-20261211-homepage-api-catalog-link-header` (#866), `ADR-20261220-agent-readiness-tier1` (#915), `ADR-20261221-…-tier2` (#917), `ADR-20261027-payroll-rules-single-source` (`check:payroll-consistency` activo), `ADR-20261026-weekly-uf-ingestion` (`refresh-uf-history.yml`) | Un ADR `Proposed` con código en producción no deja claro qué decisión rige |
| D7 | Scorecard NORMA_YMYL "≥ 9,5/10" con ponderaciones fijas (35/25/15/15/10): ¿se conserva como gate numérico? | Es una precisión aparente: lo califica una IA, sin calibración. Ha producido ciclos de compliance con 9,325, 9,45, etc. Las reglas MUST ya son binarias |
| D8 | `DIAGNOSTICO-mantenimiento-2026-12-12.local.md` (59 líneas, sin versionar) difiere del versionado (143). ¿Se conserva algo? | No se revisó el contenido; no eliminar sin mirarlo |

---

## 2. Información obsoleta

| Archivo:línea | Qué dice | Realidad | Acción |
|---|---|---|---|
| `AGENTS.md:15` | FOCO "through 2026-11-02" | Vencido; el gate sigue | D1 |
| `context/CURRENT_STATE.md:3` | "Date: 2026-08-02"; calibración W28; cadencia "decisión 2026-08-01" | Editado el 2026-11-21 (incluye el retiro del runner), pero conserva la cabecera de agosto y datos de julio | Reescribir en ≤15 líneas con fecha única. Anclado por `check-context.mjs` (debe existir) |
| `context/PROJECT_CONTEXT_MASTER.md` (410 líneas) | Checkpoints de marzo a mayo; cita `.bak`, `RevealOnScroll.astro`, `index.png.ts`, `monedario-og.jpg` (inexistentes) | Es un changelog, no contexto; sin anclaje en scripts. Lo enlazan `CONVERSATION_MANAGEMENT`, `calculator-portfolio-policy`, `project-structure` y `plans/README` | Archivar y actualizar esos 4 enlaces |
| `context/AGENT_PREFLIGHT.md:7` | "Last updated: 2026-04-23" | Faltan el freeze de URLs, `correcciones.json` y `no-console`, aunque `CLAUDE.md:19` la llama "Full hard-stop list" | Actualizar o quitar "Full" |
| `context/MODULE_INDEX.md:67` | `tests/e2e/redirect-links.e2e.test.ts` | Hoy en `tests/static-analysis/` | Corregir |
| `context/INVARIANTS.md` (índice) | `INVARIANT.URLCHECK.EXTERNAL_LINK_POLICY`: "phase 1 non-blocking" | El cuerpo (L805) y `ci.yml:332-367` (`external-url-check-pr`) dicen fase 2, bloqueante | Corregir el índice |
| `context/INVARIANTS.md` (índice) | `SEPARATION_OF_DUTIES`: "same agent **role**" | Desde el 2026-04-25 el cuerpo usa la noción de *instancia* | Corregir el nombre corto |
| `docs/codebase/STACK.md:8,13` | pnpm 10.30.2, Astro 6 | pnpm 11.7.0, Astro 7 (`START_HERE` prohíbe fijar majors) | Corregir o quitar versiones |
| `docs/codebase/CONCERNS.md:12` | "no expone plantilla de entorno" | `.env.example` existe | Eliminar la línea |
| `docs/codebase/TESTING.md:3-4,21-30,108` | Cita "AGENTS.md §5 Regla 5.2"; árbol con `tests/e2e/`; `infrastructure` "actualmente .gitkeep" | AGENTS sin secciones; `e2e` no existe; faltan `static-analysis`, `privacy`, `resilience`, `accessibility`, `workers`, `pages`, `unit` y `utils` | Reescribir el árbol |
| `docs/codebase/STRUCTURE.md:19`, `INTEGRATIONS.md:102` | `tests/e2e/`, `src/utils/transformers/fileName.ts` | No existen | Corregir |
| `docs/codebase/ARCHITECTURE.md:86,151,166`, `INTEGRATIONS.md:26,43` | La única fuente externa es Mindicador | El snapshot diario lo genera el worker con el BCCh/SiETE como primario (`ADR-20261209-utm-bcch-primary`, `ADR-20261027-uf-official-source-bcch`) | Agregar la ruta worker → BCCh → snapshot |
| `docs/development/REGRESSION_PREVENTION.md:24,73` | No hay gate numérico de cobertura (A1, 2026-02-28) | `vitest.config.ts:55` umbral 80 %; `check:ci` corre `test:coverage` | Reescribir 5.2 y eliminar A1 |
| `docs/development/CONVERSATION_MANAGEMENT.md:20` | Checkpoint en `context/PHASE*_CLOSURE_REPORT.md` | Movido a `archive/context/` | Ver §4 |
| `docs/development/BACKLOG_EDITORIAL.md` | 16 ítems, todos DONE; enlaces a `operations/audits/closed/...` inexistente; "última auditoría 2026-03-04" | Histórico. Lo cita `content-refresh-cadence` §4 como lugar donde registrar revisiones | Archivar y redirigir ese registro a `correcciones.json`/plan |
| `docs/governance/FINANCIAL_DATA_VERIFICATION_POLICY.md:5,26` | Archivos gobernados "as of 2026-04-11" | Faltan `PayrollRules.ts` y `economic-history/*.json`; el snapshot es automático | Ver hallazgo 9 |
| `docs/governance/STRATEGIC_FOCUS_2026Q3.md` | Vigencia 2026-08-02 → 2026-11-02 | Vencido | D1 |
| `docs/operations/runbooks/actions-quota-bridge.md:3-10` | Runner aislado vivo | Retirado el 2026-11-21 | Cabecera "RETIRADO" (lo enlazan 4 planes y TD; no mover sin actualizar) |
| `docs/operations/runbooks/weekly-search-performance-ritual.md:3,30-40` | Cadencia "vigente hasta terminar julio de 2026"; decisión el 2026-08-01 | Sin decisión registrada; el workflow sigue corriendo cada lunes | Registrar la cadencia real |
| `docs/operations/runbooks/phase1-refresh-policy.md` | "Fase 1" (marzo): reparto 65/25/10, "no abrir cluster nuevo" | Fase cerrada | Archivar (hallazgo 6) |
| `docs/operations/OPS-CALENDAR.md` | Calendario que termina el 2026-11-02 | Sin filas futuras; lo lee `scripts/ops_reminders.py` | Renovar o dejar vacío con fecha |
| `docs/backlog/README.md:3,18,78` | "Última actualización: 2026-09-29"; runner self-hosted; "OBS-01 activo" | Hay secciones de diciembre más abajo; GitHub-hosted; OBS-01 cerrado (DONE 2026-07-27) | Reescribir como índice corto |
| `docs/editorial/CHANGELOG_POLICY.md:4,56` | Gobierna `src/pages/cambios.astro` y `src/data/changelog.ts` | No existen; hoy está `/correcciones/` | Archivar o reescribir |
| `docs/editorial/AI_AUDIT_PROTOCOL.md:157` | Página de auditorías bloqueada "por FOCO hasta 2026-11-02" | Depende de D1 | Actualizar tras D1 |
| `docs/editorial/NORMA_YMYL.md:275-279` (§9) | "Guardar este archivo como `docs/editorial/NORMA_YMYL.md` (o similar)" | Restos del chat que generó la norma | Eliminar §9 |
| `docs/operations/README.md:9-10` | `docs/operations/audits/` y `issues/` | No existen | Corregir |
| `spec.md` (raíz) | PR #668 "validación pendiente, borrador" | #668 fusionado el 2026-10-19 | Vaciar (la regla 2.14 exige borrarlo al cerrar; anclado por `check-docs-structure` y dos tests: vaciar, no borrar) |
| `todo.md` (raíz) | 4 tareas abiertas de la "Corrección UTM" | Probablemente superadas por #774 ("published by HumanEditor decision, pipeline incomplete"); `ADR-20261029-correcciones-dynamic-glossary-routes` sigue `Proposed` | El owner confirma y luego se trasladan al plan o se cierran |
| `plans/README.md` | 137–139 "TODO — gate post-W40 (2026-10-05)"; 111 esperando W37 | Gates vencidos hace 2,5 meses. **El 139 no está implementado** (`/archives/` no figura en `indexability.ts`) | Reclasificar: pendiente con gate nuevo, o rechazado |
| ADR `Proposed` implementados | Ver D6 | — | D6 |
| `.github/prompts/*.prompt.md` (abril-mayo) | Citan `deploy.yml`, `og-fallback.jpg` y artículos inexistentes | Prompts de auditorías cerradas | Archivar |
| `.github/skills/hero-image-audit/SKILL.md:123,149` | `src/tools/hero-images/config.mjs` | Hoy en `scripts/hero-images/` | Corregir o archivar |
| `memory/project_seo_sprint2_2026.md` | Memoria de sesión de mayo versionada | Sin anclaje ni enlaces | Archivar |

---

## 3. Contradicciones

| # | A dice | B dice | Evidencia |
|---|---|---|---|
| C1 | Etapa 02 produce `02-research.md` (pipeline L185, L233) | §3, contrato DOSSIER, scaffold y 59 runs: `02-dossier.md` | `scaffold-editorial-artifacts.mjs:471` |
| C2 | baja/media/alta, "baja: pipeline required" (pipeline §5) | R1–R4 proporcional; R1/R2 = "revisión editorial normal" | D4 |
| C3 | R1–R4 = niveles de riesgo (`RISK_TIERS`) | R1–R8 = reglas anti-alucinación (`AI_AUDIT_PROTOCOL` §2) | "R4" es ambiguo; renombrar uno (p. ej., `AH-1…8`) |
| C4 | `DEFINITION_OF_DONE` §1: mínimo **2** fuentes oficiales por artículo | `NORMA_YMYL` MUST 4: al menos **1** por regla crítica; `RISK_TIERS`: R1 "fuente razonable", R2 "fuente citada" | Tres umbrales |
| C5 | `PUBLISH_CHECKLIST` §1: publicar = `build` + `lint` | Pipeline §4: `check:frontmatter`, `check:editorial`, `check:dialect`, `check:routes`, `check:rss` | Tres conjuntos distintos de gates de publicación |
| C6 | Pipeline §2 (L41): aplicar ADR-20261217 "solo tras la aceptación del owner y su integración" | `ADR-20261217` ya está `Accepted` | Condicional obsoleto |
| C7 | §9.5 (L382): la prohibición de firmar gates viene de "AGENTS.md Rule 2.8" | La regla 2.8 trata del pipeline obligatorio y vive en `AGENT_EXECUTION_PROTOCOL.md`; la prohibición de firmar está en los *hard stops* de `AGENTS.md` | Cita equivocada |
| C8 | `AGENT_PREFLIGHT.md:17-20` cita `AGENTS.md §2.8/§2.9`; 6 docs de `docs/development/` y `docs/codebase/TESTING.md` (7 en total) dicen "AGENTS.md §3…§9" | `AGENTS.md` ya no tiene secciones numeradas | Referencias colgantes |
| C9 | AGENTS L98: "Severity 4–5 blocks feature work" | `TECH_DEBT_GOVERNANCE` 7.3: solo "in touched area"; Constitución §8: "no más de un release cycle"; FDV §9: toda violación FDV = severidad ≥ 4 | Combinadas, una violación FDV bloquearía todo el trabajo de features |
| C10 | `task-cookbook.md:73` "Suite pre-merge completa" = lint + boundaries + format + test + check | El espejo real es `check:ci` (31 pasos); `REGRESSION_PREVENTION` 5.1 da una tercera lista | Tres listas "completas" |
| C11 | Preflight, Entrypoints y Task Index: bootstrap con `pnpm run check` | `check` y también `build` corren `check:images`, que borra los PNG de `public/images/hero` (`png-to-avif.mjs:153`). `START_HERE` y `bootstrap-checklist` advierten solo sobre `check` | Advertencia incompleta y mapas que piden lo destructivo primero |
| C12 | `AGENT_ENTRYPOINTS` "calculator-logic" incluye `check:context` | Preflight y Task Index no | Mapas divergentes |
| C13 | Rule 2.13 y AGENTS: planes en `docs/backlog/` | Rule 2.14: `plans/*.md` también es spec | Dos sistemas de planes |
| C14 | README: `check:ci` con ~20 gates enumerados | `package.json`: 31 pasos (faltan `risk-tiers`, `correcciones`, `payroll-consistency`, `image-curation`, `image-delivery`, `audit-artifacts` y `pnpm-release-age-excludes`) | Enumeración manual que deriva |
| C15 | `.github/CONTRIBUTING.md` (AstroPaper, en inglés: Discussions, "blog post") | `CONTRIBUTING.md` de la raíz, en español | GitHub muestra el de `.github/`; idem `CODE_OF_CONDUCT` y `SECURITY` |
| C16 | `CLUSTER_DECLARED` (`INVARIANTS.md:405-410`) pasa a bloqueante al 95 % de cobertura | `check:editorial-structure` hoy: `cluster_coverage_pct=100`, sigue warning-first | *Sunset* cumplido y no aplicado |
| C17 | Artefactos de auditoría IA en `docs/editorial/audits/<scope-id>/` (`AI_AUDIT_PROTOCOL` §3) | Artefactos 05/06 en `artifacts/editorial/<slug>/<run-id>/` (pipeline §3) | Dos árboles para la misma evidencia |
| C18 | `FDV-002`: ningún valor CVFD sin verificación humana previa | El snapshot (CVFD) lo comitea un bot a diario | Hallazgo 9 |
| C19 | §9.1 del pipeline: `CONDITIONAL` = sin defectos bloqueantes, solo TODO:SOURCE pendientes | §2 y `AI_AUDIT_PROTOCOL` R6: `CONDITIONAL` = defectos abiertos que bloquean | Dos definiciones del mismo veredicto |

Menor: `ADR-20260412` cita `CONTRACT.INTERNAL_URLCHECK`, que no existe en `CONTRACTS.md` (verificado con orden `LC_ALL=C`). Los otros dos IDs no definidos aparecen solo en archivos históricos.

---

## 4. Burocracia (reglas no aplicables o no aplicadas)

| Regla | Problema | Propuesta |
|---|---|---|
| CHANGE_CONTROL 3.1 + COMMIT_PR 8.2/8.3 | 8 secciones + apéndice de 7 campos en cada PR; 11/54 lo cumplen; sin plantilla | D3 |
| CONTEXT_ENGINEERING 6.3 / 6.4 | Task Brief de 12 campos (6 de benchmark) en "cada solicitud"; "Implemented/Not implemented" en cada respuesta | D3 |
| CONTEXT_ENGINEERING 6.1/6.2, CONVERSATION 9.1/9.2/9.4 | Consejos de uso de chat no verificables | Eliminar ambos documentos; lo útil cabe en una línea de AGENTS |
| CONVERSATION 9.3 | Checkpoint obligatorio en `PROJECT_CONTEXT_MASTER` | Es la causa del changelog de 410 líneas; eliminar |
| AGENT_EXECUTION 2.13 | Plan en `docs/backlog/` para toda tarea de más de 3 archivos | Explica los 125 archivos de backlog; umbral multi-sesión o multi-PR |
| REGRESSION 5.4 | Lighthouse móvil ≥ 99 con evidencia en cada cambio de layout; el mismo texto dice warn-only | D5 |
| REGRESSION 5.5 | Correr toda la suite antes de editar y registrar como deuda cada fallo preexistente | "Si `main` está rojo, anótalo en el PR" |
| TECH_DEBT 7.5 | Doc-gardening "por sprint", PR "revisables en menos de un minuto" | No hay sprints; `doc-gardening.yml` ya corre los jueves: citar el workflow |
| Constitución §1, §3, §4.2, §5.2, §7, §11 | Plantilla genérica: DDD (agregados), "Database access", "controllers", ejemplo "Account balance"; "Linting (no warnings allowed)" con `eslint .` sin `--max-warnings 0`; "Violations must fail CI" sin check | Recortar a lo que realmente hacen cumplir `check:boundaries`, `astro check`, `test:coverage` y el lint |
| Orden de autoridad repetido | Cada documento reescribe su cadena (`COMPETITIVE_ADAPTATION_POLICY` define 6 niveles; Pipeline, INVARIANTS, CONTRACTS, PUBLISH_CHECKLIST, task-cookbook y DECISION-* la repiten) | Una sola vez, en AGENTS |
| "Invariantes" no invariantes | De 47 entradas, 11 son manuales o de advertencia (`Active (manual)`, `(warning)`, `warning-first`); `COMPETITIVE_ADAPTATION_POLICY` es "warning-first" desde abril | Pasar a "guías" o darles fecha de endurecimiento |
| NORMA_YMYL §7 | Scorecard ≥ 9,5 con pesos fijos | D7 |
| NORMA_YMYL §5.3 | Cada cambio de `updatedDate` exige un registro de una línea "en backlog/registro" sin decir dónde | Unificar con `correcciones.json` (material) y el commit (resto) |
| Pipeline editorial YMYL | 8 roles, 7 artefactos, Stage 00, prueba de independencia (familia, modelo, versión, sesión, SHA, ID externo de ejecución, hashes), dos ADR condicionales y tres árboles de evidencia. #872 lleva 11 días en borrador; #886 se cerró tras ciclos FAIL/CONDITIONAL | **No eliminar la separación de funciones ni la firma humana.** Consolidar en un solo documento operativo, resolver C1-C7, C17 y C19, y someter el alcance a D4 |

---

## 5. Documentos inútiles o fuera de lugar

| Documento | Problema | Acción (enlaces entrantes vivos a ajustar) |
|---|---|---|
| `docs/architecture/documentation-restructure-workbook.md` (56 rutas rotas) | Libro de trabajo de una migración terminada en marzo | Archivar (`docs/architecture/README`, `project-structure`) |
| `docs/operations/geo-opt-bug-report-2026-06-29.md`, `geo-opt-false-positive-*.md` | Reportes de bugs de una herramienta externa (`src/scoring.js`, `scripts/build.js` no son de este repo) | Archivar (`geo-audit-…-plan-mejoras`, `claude-seo-usage`) |
| `docs/latest_audits/` (`deep-research-report (8).md`, `Auditoría SEO Monedario Chile.md`) | Descargas sueltas con nombres de navegador; fuera de la taxonomía | Mover a `docs/research/` (`CSP_CLOUDFLARE_JSD`, `plans/README`) |
| `context/DOMAIN_CONTRACT_BOUNDARIES.md` (7 líneas) y `docs/architecture/DOMAIN_CONTRACT_BOUNDARIES.md` | Duplicado | Dejar uno |
| `context/INTER_CLUSTER_LINKING.md` + `CONTRACT.EDITORIAL.INTER_CLUSTER_LINKING` + invariantes `LINKING.*` | La misma política tres veces | Una fuente |
| `.github/copilot-instructions.md` | Tercer archivo de instrucciones para agentes | Puntero a AGENTS |
| `BACKLOG_EDITORIAL`, `BACKLOG_SITE_AUDIT`, `docs/backlog/`, `plans/`, `TECH_DEBT_BACKLOG` | Cinco backlogs | Unificar |
| `plans/` 114-134 DONE fuera de `plans/archive/` | Ruido en el índice activo | Archivar los DONE; reclasificar 111 y 137-139 |
| `docs/backlog/DIAGNOSTICO-mantenimiento-2026-12-12.md` | "Registro canónico" escrito como bitácora telegráfica de SHA y runs; mezcla plan, evidencia y estado | Separar el estado vigente (corto) del log |

---

## 6. Enlaces rotos (escaneo mecánico)

Escaneo de **124 documentos vivos** (raíz, `context/`, `docs/{development,governance,codebase,architecture}`,
`docs/operations/` primer nivel + runbooks/templates, `docs/editorial/` primer nivel, `.github/`,
`TECH_DEBT_BACKLOG`, `docs/backlog/README`, `plans/README`), resolviendo también las rutas relativas
y excluyendo los ejemplos de rutas prohibidas: **136 rutas rotas en 20 archivos**. De ellas, 87 están
en tres documentos que conviene archivar (workbook 56, reportes geo-opt 31). Las 49 restantes se
reparten en 17 documentos vivos, detallados en §2. No se cuentan ADR, reportes ni históricos.
El script del anexo reporta 138 en 21 archivos porque además lista dos rutas ilustrativas de
`AGENT_EXECUTION_PROTOCOL.md` (`scripts/check-x.mjs`, `docs/backlog/PLAN-slug-migration.md`).

---

## 7. Plan de acción propuesto

Constitución §6.1 permite gates de docs-governance **solo** para `AGENTS.md`, el Markdown de
`context/` y `docs/`, `POLICY_REGISTRY.json` y `GATE_MANIFEST.json`. Todo lo que toque `.github/`,
`plans/`, `memory/`, `README.md`, `CLAUDE.md`, `START_HERE.md`, `spec.md`, `todo.md`, JSON de
`context/` o scripts requiere los gates completos.

Anclajes verificados (no mover sin ajustar): `CURRENT_STATE.md` → `check-context.mjs`;
`AGENT_ENTRYPOINTS.*`, `AGENT_PREFLIGHT.md`, `AGENT_TASK_INDEX.md` → `POLICY_REGISTRY.json` +
`check-policy-registry.mjs`; `spec.md`/`todo.md` → `check-docs-structure.mjs` + 2 tests;
`OPS-CALENDAR.md` → `scripts/ops_reminders.py`; `content-refresh-cadence.md` → `AGENT_ENTRYPOINTS`.

| Lote | Contenido | Gates | Decisión |
|---|---|---|---|
| L1a — Correcciones factuales en `docs/`/`context/` | §2 (rutas, versiones, runner, cobertura, cookbook `--slug` + registro de riesgo, índice de INVARIANTS, codebase), C1, C6-C8, C19 | docs-governance (§6.1) | No |
| L1b — Correcciones fuera de §6.1 | `README` (C14), `CLAUDE.md:19`, `START_HERE`, vaciar `spec.md`, `.github/skills` | Completos | No (`todo.md` tras confirmar D8/#774) |
| L2 — Archivo | §5 + planes DONE + ledger de deuda en abierto/cerrado + TD-0119 + métricas | Mixto | No |
| L3 — Puertas de entrada | Una sola entrada (AGENTS) con un mapa de gates derivado de `GATE_MANIFEST.json`; START_HERE para humanos; el resto como punteros | Completos (toca JSON + `check-policy-registry`) | **Sí**: cambia la gobernanza |
| L4 — Precedencia | "El código manda sobre el comportamiento real; una divergencia doc-código es un defecto a reportar"; `context/` solo para contratos e invariantes | docs-governance + ADR | **Sí** |
| L5 — Burocracia | Recortes de §4 | Según archivo | **Sí** (D3, D5, D7) |
| L6 — Editorial | Una escala de riesgo, un gate de publicación, una cadencia (fuente = JSON), un árbol de evidencia; endurecer `CLUSTER_DECLARED` | Completos si toca scripts | **Sí** (D4) |
| L7 — Estrategia | FOCO, monetización, ADR `Proposed` | docs-governance | **Sí** (D1, D2, D6) |

---

## 8. Método y cobertura real

- **Leído completo:** `AGENTS.md`, `CLAUDE.md`, `START_HERE.md`, `README.md`, `spec.md`, `todo.md`,
  Constitución, `context/{CURRENT_STATE,AGENT_ENTRYPOINTS,AGENT_PREFLIGHT,MODULE_INDEX}`,
  `NORMA_YMYL`, los 9 documentos de reglas de `docs/development/`,
  `docs/governance/{README,AUTHORITY_MODEL,STRATEGIC_FOCUS_2026Q3}`, `docs/README.md`,
  `PUBLISH_CHECKLIST`, `DEFINITION_OF_DONE`, `EDITORIAL_PIPELINE_APPLICABILITY`,
  `docs/editorial/README`, `task-cookbook`, `bootstrap-checklist`, `content-refresh-cadence`,
  `phase1-refresh-policy`, `AGENT_TASK_INDEX`, `docs/codebase/{STACK,CONCERNS}`,
  `.github/{PULL_REQUEST_TEMPLATE,copilot-instructions}`.
- **Leído parcialmente** (encabezados + secciones relevantes): `EDITORIAL_AI_PIPELINE` (§1-5, §8
  etapas 02 y 06, §9 completo), `INVARIANTS` (índice + 3 invariantes), `CONTRACTS` (estructura +
  DOSSIER + INTER_CLUSTER), `RISK_TIERS` (§1-3, §5-6), `AI_AUDIT_PROTOCOL` (§1-5),
  `FINANCIAL_DATA_VERIFICATION_POLICY`, `COMPETITIVE_ADAPTATION_POLICY`,
  `weekly-search-performance-ritual`, `actions-quota-bridge`, `monedario-isolated-ci`,
  `economic-data-freshness`, `docs/codebase/{TESTING,ARCHITECTURE,INTEGRATIONS,STRUCTURE}`,
  `BACKLOG_EDITORIAL`, `docs/backlog/README`, `plans/README`, `TECH_DEBT_BACKLOG` (estructura y
  métricas), `.github/CONTRIBUTING`, `DIAGNOSTICO-mantenimiento-2026-12-12` (líneas truncadas a
  240 caracteres) y los ADR de diciembre y `Proposed`.
- **Escaneo mecánico:** rutas referenciadas en 124 documentos vivos (§6); scripts `pnpm` en los `.md`
  fuera de históricos y artefactos; versiones; estados de las 117 entradas de deuda; estados de
  `plans/` y `docs/backlog/` (por fecha y línea de estado); IDs de invariantes y contratos.
- **No revisado:** `artifacts/editorial/` (177), `docs/reports/` (79), `docs/archive/` (68),
  `plans/archive/` (102), el cuerpo de `docs/backlog/` (125, solo clasificados por fecha y estado),
  `docs/editorial/{audits,artifacts,reviews}` (287), `docs/research/`, `docs/domain/`, `docs/adr/`
  anteriores a diciembre (salvo los citados), los demás runbooks (`hero-images`, `urlcheck`,
  `serp-snapshot`, `data-signals-*`, `security-scans`, `CSP_CLOUDFLARE_JSD`, `claude-seo-usage`,
  `analytics-worker-deployment`, `calculator-portfolio-policy`, `apps-mcp-operations`,
  `deployment-manifest`), `docs/operations/{reddit-monitor,analytics,reports,logs}/` y los
  `docs/operations/*.md` de crecimiento y medición (`GROWTH-ENGINE`, `EXTERNAL-INTELLIGENCE-CONTRACT`,
  `UTILITY_LED_EXPERIMENT_REGISTRY`, etc.). Algunos de estos runbooks **sí guían trabajo
  operativo**; su revisión queda pendiente.
- **Verificaciones en vivo:** `gh variable list` (runner); `gh pr list` (Change Control Record en
  11/54 PR humanos de los últimos 60 fusionados, búsqueda en inglés y español); `gh pr view`
  #668, #872 y #886; búsqueda de PR del catálogo de API (#852, #866) y agent readiness (#915, #917);
  `check:editorial-structure` (cobertura de cluster al 100 %); `check:editorial-timeliness`
  (`bancos-y-fintech-chile` con SLA vencido el 2026-12-14); `check-obs01-freeze`;
  `git log --since=2026-11-02` sobre gobernanza; lectura de `package.json`, `vitest.config.ts`,
  `ci.yml` y `scripts/{scaffold-editorial-artifacts,png-to-avif,check-indexable-url-freeze}.mjs`.

### Anexo — script de enlaces rotos (§6)

```python
# Ejecutar desde la raíz del repositorio: python3 refcheck.py
import re, subprocess, os
ls = lambda *a: subprocess.run(['git', 'ls-files', *a], capture_output=True, text=True).stdout.split('\n')
LIVE = ('context/', 'docs/development/', 'docs/governance/', 'docs/codebase/', 'docs/architecture/',
        '.github/', 'docs/operations/runbooks/', 'docs/operations/templates/')
EXTRA = {'docs/README.md', 'docs/TECH_DEBT_BACKLOG.md', 'docs/AI_ENGINEERING_CONSTITUTION.md',
         'docs/backlog/README.md', 'plans/README.md'}
def living(f):
    return f and ('/' not in f or f.startswith(LIVE) or f in EXTRA
                  or (f.startswith(('docs/operations/', 'docs/editorial/')) and f.count('/') == 2))
tracked = set(ls()); dirs = {t.rsplit('/', i)[0] for t in tracked for i in range(1, t.count('/') + 1)}
pat = re.compile(r'`((?:\./)?(?:docs|context|scripts|src|tests|plans|workers|\.github|artifacts|archive|public)/[^`\s*{}<>$]+)`')
for f in filter(living, ls('*.md')):
    if f == 'docs/governance/AUTHORITY_MODEL.md': continue
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        for p in pat.findall(line):
            q = re.sub(r'[#:].*$', '', p.removeprefix('./')).rstrip('/.,;)')
            if '...' in q or 'YYYY' in q: continue
            if q in tracked or q in dirs or os.path.exists(q) or os.path.exists(os.path.join(os.path.dirname(f), q)): continue
            print(f'{f}:{n} {q}')
```
