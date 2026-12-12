# Publish Packet — candidato final de aprobación

- Run id: `20261212-0016-pr836`
- Slug: `sueldo-imponible-chile`
- Source article: `src/data/blog/sueldo-imponible-chile.md`
- Candidate PR: #836 (Draft; no fusionar)
- Base de auditorías: `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea` (MathAudit PASS; Compliance PASS 9,50/10).
- Base: `main@76d160f4`
- Delta de cierre O-1/O-2/O-3/O-7: `586788ff6a73e5c547116150c323956af69547d8`. Revisión independiente del delta por un segundo agente Codex en modo lectura el 2026-12-12, conforme para O-1 a O-3 y O-7. Comprobó el registro de las evidencias aportadas, sin nueva consulta propia a BCN. No cambian las conclusiones normativas ni la auditoría general.
- Candidato aprobado por HumanEditor: `27e9314f0fe4c2a4624ff8f69135f464374432f2`.
- Fecha de corte del paquete: 2026-12-12
- `humanSignoff`: date `2026-12-12`; reviewer `Carlos Ortega (HumanEditor)`; scope: vigencia editorial del candidato `27e9314f` al `2026-12-12`, incluidas O-3 y O-7. No autoriza publicación, Ready, merge ni deploy.

## Estado del paquete

Status: **PUBLICATION AUTHORIZED — Ready/squash merge authorized; production verification pending.** La autorización de publicación del 2026-12-12 es distinta de la aprobación de vigencia editorial. El paquete autorizado es `8f933fe1`; la checklist §8 se completa con la evidencia del expediente. No se modifican Cloudflare, #857, #860 ni #867.

- MathAudit final: **PASS** (`05-math-audit.md`; delta de cierre sobre `0858ce6f`, con auditoría integral previa sobre `a501061e`). El delta O-1/O-2/O-3/O-7 fue revisado por un segundo agente Codex en modo lectura; no se reabrió la auditoría general.
- ComplianceAgent final: **PASS**, 9,50/10 (`06-compliance.md`; sesión Claude Code Sonnet 5.5 `ba78e0e1-d14e-4ec4-8eaa-d5bfca7cc63e`), sobre la base `0858ce6f`.
- Cero defectos bloqueantes de producto. O-3 y O-7 resueltas. La firma de vigencia está registrada; la autorización de publicación es un acto separado.
- `TODO:SOURCE` abiertos: **0**.
- D9 queda separado en [#870](https://github.com/cortega26/Monedario/issues/870).

## 1. Reconciliación con main

- `e9f6e1de` se fusionó con `main@76d160f4` en `f330b0c4` (merge commit, sin conflictos). El único cambio que ingresó desde main fue el snapshot económico `economic-parameters.snapshot.json`.
- Snapshot económico vigente verificado: UF `$41.525,97` (2026-12-12), UTM `$72.802` (2026-12-01), UTA `$834.504` (2025-12-01), IPC `0,6%` (2026-11-01), topes `90,0 UF` / `135,2 UF`. La UTM y la UTA usadas por el artículo no cambian; la UF no interviene en sus afirmaciones.
- El snapshot editorial derivado conserva UTM `72.802` (2026-12-01) y UTA `834504` (2025-12-01), coincidentes con el snapshot económico. `check:economic-source-consistency` PASS.
- No se modificaron Cloudflare, #857, #860 ni #867. No se cambió `validAsOf` artificialmente.

## 2. MathAudit final

- Informe: `05-math-audit.md` (nuevo). Cadena histórica:
  - `05-math-audit-2026-12-12-initial.md`: CONDITIONAL + delta APV A PASS.
  - `05-math-audit-2026-12-12-full-fail.md`: FAIL sobre `f330b0c4` (registro AFC y bordes IUSC).
  - `05-math-audit-2026-12-12-a501061e.md`: PASS integral sobre `a501061e`.
  - `05-math-audit-2026-12-12-abf932ea-fail.md`: FAIL (invalidez parcial AFC; regímenes especiales IUSC).
  - `05-math-audit-2026-12-12-f90e7d50-fail.md`: FAIL (art. 47 LIR; cita art. 2 AFC).
  - `05-math-audit-2026-12-12-a2f82f6d.md`: PASS delta.
  - `05-math-audit-2026-12-12-fc5e3b23-fail.md` y `05-math-audit-2026-12-12-c3548c13-fail.md`: FAIL de atribución del bono de asistencia.
  - `05-math-audit.md`: PASS delta final sobre `0858ce6f`.
- Rol: MathAuditAgent, sesión nueva efímera de solo lectura, adversarial.
- Modelo: `gpt-6-luna` (Codex CLI 0.173.0), sin contexto de redacción. Comando: `codex exec -m gpt-6-luna --sandbox read-only --ephemeral --skip-git-repo-check`; el proveedor no expone un ID de sesión persistente.
- Candidato auditado: `0858ce6f`, árbol limpio.
- Fecha: 2026-12-12.
- Fuentes primarias: SII UTM/UTA/IUSC/AT2026; Circular SII 42/2026; SP topes/comisiones; Superdesalud; AFC Chile; BCN Ley 19.728, D.L. 3.500, LIR arts. 42 bis y 47, D.L. 830 art. 37; DT Ord. N° 373/2017 y exclusiones del seguro; Guía Práctica Renta 2026.
- Veredicto: **PASS** en el alcance delta; cero errores y cero condiciones abiertas. La cobertura integral proviene de la auditoría PASS sobre `a501061e` más las reauditorías delta posteriores.
- Verificaciones: tramos y rebajas del IUSC; exención inclusiva hasta 13,5 UTM; igualdad exacta ($0); RLI ±$1; sensibilidad UTM $72.835/$72.836; redondeo $18,12 → $18; art. 47 LIR condicionado a mayor impuesto; excepción de invalidez parcial AFC; aprendices/menores/obra o faena; regímenes especiales IUSC; APV B 15%; bono de asistencia con alcance de caso; HTML renderizado; índice; 45 correcciones; hero.

## 3. ComplianceAgent final

- Informe: `06-compliance.md` (nuevo). Históricos:
  - `06-compliance-2026-12-12-blocked.md`: intento sin veredicto por autenticación.
  - `06-compliance-2026-12-12-conditional.md`: CONDITIONAL sobre `a501061e` (10 defectos).
  - `06-compliance-2026-12-12-reaudit-conditional.md`: CONDITIONAL sobre `a2f82f6d` (5 defectos menores).
  - `06-compliance.md`: PASS sobre `0858ce6f`, 9,50/10.
- Rol: ComplianceAgent, Claude Code, sesión nueva autenticada efímera de solo lectura, adversarial.
- Modelo/sesión: `claude-sonnet-5-5` / `ba78e0e1-d14e-4ec4-8eaa-d5bfca7cc63e`.
- Candidato de contenido auditado: `0858ce6f`, árbol limpio; commit de evidencia posterior.
- Fecha: 2026-12-12.
- Scorecard NORMA_YMYL: **9,50/10** (respuesta ancla 9,5; precisión + fuentes 9,6; vigencia 9,4; excepciones 9,5; claridad 9,4).
- Veredicto: **PASS**; cero defectos de producto y cero `TODO:SOURCE`. D9 `OUT-OF-SCOPE`; dos `HUMAN-ONLY GATE` (`validAsOf`/timeliness y MUST 9).
- Separación de funciones: DraftAgent (Codex GPT-6, sesión de redacción), MathAuditAgent (Codex GPT-6, sesión nueva efímera) y ComplianceAgent (Claude Code Sonnet 5.5, sesión nueva efímera) son instancias distintas. El MathAudit comparte familia con el draft, pero usó sesión nueva sin exposición al contexto, lo que la política admite. La asignación canónica de Outline/Draft a Claude no se cumplió (fueron Codex); no es una violación de separación de funciones, pero se documenta.

## 4. Hallazgos materiales resueltos

1. **Registro de la corrección AFC (MathAudit, material).** Se agregó `sueldo-imponible-afc-cobertura`.
2. **Bordes de la tabla IUSC (MathAudit, menor).** Nota «Lectura de los tramos» y precisión en la entrada del ejemplo IUSC.
3. **Atribución legal del art. 41 (Compliance, material).** La definición distingue remuneración/exclusiones de la base de cada régimen.
4. **Fuentes genéricas (Compliance, bloqueante).** Topes, comisiones, salud y AFC tienen enlaces específicos.
5. **Excepciones AFC (Compliance, bloqueante).** Invalidez parcial, TCP, aprendices, menores de 18 años, 11 años/cotización N° 133, 0,8% FCS y CAI 1,11%; cita al art. 2.
6. **Bono de asistencia (Compliance, material).** Criterio de contraprestación, alcance de caso del Ord. DT N° 373/2017 y exclusión expresa del art. 41.
7. **Períodos y tope 90 UF (Compliance, menor).** Período 2026 y aclaración de que el tope limita cotizaciones, no la renta afecta al ISC.
8. **Regímenes especiales IUSC / APV B (Compliance, menor).** Tasas y montos de la Circular 42/2026; art. 47 condicionado a mayor impuesto; Impuesto Único por Retiro de APV B del 15%.
9. **Redondeo y CAI (Compliance, menor).** Impuesto final $18 con art. 37 D.L. 830; CAI 1,11% separada.
10. **Draft y respuesta ancla (Compliance, menor).** `04-draft.md` sincronizado; `articleLead.answer` con RLI y 13,5 UTM.

`correcciones.json` contiene 45 entradas y registra las correcciones materiales. D9 es un defecto preexistente del generador de resúmenes (`context/published-articles-index.json`), fuera del alcance del artículo; se documenta y no se corrige a mano.

## 4 bis. Observaciones no bloqueantes y verificaciones humanas

El informe ComplianceAgent (`06-compliance.md`, §4) dejó ocho observaciones que no bloquean el PASS, pero que el HumanEditor debe conocer antes de firmar:

| ID | Observación | Estado / acción |
|---|---|---|
| O-1 | Diagrama AFC | Armonizado con la prosa para obra o faena. |
| O-2 | Fundamento de los componentes | Añadido art. 42 junto al 41 en cuatro filas remunerativas. |
| O-3 | MUST 7 | Nota orientativa solicitada incorporada inmediatamente bajo la tabla. |
| O-4 | El bullet AFC es denso (~170 palabras). | Informativa; división opcional. |
| O-5 | `sources.yaml` decía “asignaciones razonables”; el art. 41 no usa “razonables”. | Corregido en el artefacto (no se publica). |
| O-6 | `05-math-audit.md` incluye un “Registro del orquestador” separado del informe del auditor. | Informativa; el bloque está rotulado y no altera el veredicto. |
| O-7 | Art. 47 LIR y art. 20 L DL 3.500 | Verificación externa realizada por **ChatGPT como asistente de IA**, no por HumanEditor, el 2026-12-12. La versión fechada de la LIR (`idVersion=2026-11-01`) no renderizó; el texto de LeyChile sin ese parámetro confirmó el art. 47. Extractos y versiones en `02-dossier.md`. La aprobación humana es independiente y se registra en §7 y `metadata.yaml`. |
| O-8 | `reviewPolicy.computedAt` es 2026-10-19. No alimenta `check:editorial-timeliness` ni `lastReviewed`; es informativo. | Sin acción; se verificó que el gate usa `validAsOf`/`reviewDate`. |

Desde f2ca1331 solo cambian en producto la nota, las referencias y el diagrama indicados, con sus metadatos de portada. Los informes PASS se conservan con su alcance original.

Sobre el hash de portada: `071e5d03…` es el `sourceContentHash` del artículo (manifest, brief, prompt y ficha de revisión); `c247110f…` es el hash del archivo AVIF. Son hashes distintos por diseño y no indican inconsistencia.


En 586788ff se verificaron el build (334 páginas, 9.818 enlaces, 26 controles), la aparición única de la nota justo después de la tabla en HTML, el control editorial estricto, las rutas, RSS, el registro de artículos y la vigencia y procedencia del snapshot. Tras la firma humana, `check:editorial-timeliness` se ejecutó con `validAsOf=2026-12-12` y pasó (`drift=0`, `stale=0`).

## 5. Controles ejecutados para la aprobación y el cierre

| Control | Resultado |
|---|---|
| `pnpm run format:check` | PASS |
| `EDITORIAL_ENFORCE=1 pnpm run check:editorial` | PASS estricto; 54 artículos, 48 YMYL conformes, 0 incumplimientos; 2 avisos preexistentes no bloqueantes |
| `pnpm run check:frontmatter` | PASS |
| `pnpm run check:correcciones` | PASS (45 entradas) |
| `pnpm run check:article-registration` | PASS (54, drift=0, stale=0) |
| `pnpm run check:legal-constants` | PASS (4 constantes, 16 mirrors) |
| `pnpm run check:legal-citations` | PASS (23 leyes, 54 blog, 65 páginas, 21 registry) |
| `pnpm run check:risk-tiers` | PASS (54 posts, 22 calculadoras, 0 waivers) |
| `pnpm run check:no-postid-urls` | PASS (281 archivos, 0 patrones prohibidos) |
| `pnpm run check:routes` | PASS (54 rutas, sin cambios) |
| `pnpm run astro check` | PASS (689 archivos, 0 errores, 0 warnings) |
| `pnpm run check:workers` | PASS (16 pruebas, 3 typechecks, 0 fallos) |
| `pnpm run check:economic-source-consistency` | PASS (6 datasets) |
| `pnpm run check:catalog-drift` | PASS (51 publicados, 11 hubs) |
| `pnpm run check:official-host-registry` | PASS (40 hosts, .gob.cl/.gov.cl) |
| `pnpm run check:homepage-surface-freshness` | PASS (4 fechas derivadas) |
| `pnpm run check:small-details` | PASS warn-only (0 bloqueantes; 2 avisos preexistentes) |
| `pnpm run check:hero-images` / `check:hero-prompts` / `check:image-curation` / `check:image-delivery` | PASS |
| `pnpm run check:ci` | **PASS completo**; 229 archivos de test, 2.340 pruebas PASS, 1 omitida; `check:editorial-timeliness` PASS (`drift=0`, `stale=0`); 45 correcciones |
| `pnpm run build` | PASS; 334 páginas, 9.818 enlaces, Pagefind 53 páginas, 26 controles post-build |
| `pnpm run check:rss` | PASS (53 ítems; 1 adición permitida; 0 removals) |
| `pnpm run check:economic-snapshot-freshness` | PASS |
| `git diff --check` | PASS |

## 6. Timeliness: resuelto por la firma humana

Con `articleLead.validAsOf = 2026-12-12` y el aviso visible actualizado, `pnpm run check:editorial-timeliness` pasa: `published=54 stale=0 drift=0 missingValidAsOf=0`, `reviewDate=2026-12-12`, observación UTM 2026-12-01, `valueMatches=true`. El fallo anterior era exclusivamente la fecha de revisión (2026-11-20) frente a la observación UTM (2026-12-01); la Circular SII 42/2026, fechada 2026-11-09, ya publicaba la tabla de diciembre. No se cambió `validAsOf` de forma artificial: se fijó en la fecha real de la revisión humana aprobada.

## 7. Aprobación editorial registrada

**Fecha:** 2026-12-12. **Responsable:** Carlos Ortega (HumanEditor). **Candidato aprobado:** `27e9314f0fe4c2a4624ff8f69135f464374432f2`.

> Como HumanEditor, tras revisar el expediente editorial y las evidencias aportadas, apruebo la vigencia editorial del candidato 27e9314f0fe4c2a4624ff8f69135f464374432f2 al 12 de diciembre de 2026, incluidas las resoluciones O-3 y O-7. Autorizo actualizar `articleLead.validAsOf`, el aviso visible y registrar mi firma editorial. Esta aprobación no autoriza todavía marcar Ready, fusionar ni desplegar #836.

**Atribución de O-7:** la verificación externa de O-7 fue realizada por **ChatGPT como asistente de IA**, no por HumanEditor, el 2026-12-12. La versión fechada de la LIR (`idVersion=2026-11-01`) no renderizó en el visor; el texto de LeyChile sin ese parámetro permitió confirmar la disposición del art. 47. La aprobación humana es independiente y se registra en esta sección y en `metadata.yaml`.

Grupos de afirmaciones confirmados:
- definición y exclusiones de remuneración del artículo 41 y clasificación de bonos, incluido el bono de asistencia;
- ahorro AFP obligatorio y comisiones;
- aporte de salud y bases por contrato;
- topes imponibles de 2026;
- ocho tramos/factores del IUSC y regímenes especiales;
- UTM, umbral exento y ejemplos;
- modalidades, bonificación, retiro y topes APV;
- AFC: cobertura, excepciones, CAI y tope;
- límites y advertencias del alcance del artículo.

## 7 bis. Autorización de publicación

- **Fecha:** 2026-12-12.
- **Responsable:** Carlos Ortega (HumanEditor y propietario de Monedario).
- **Paquete autorizado:** `8f933fe1aee882f92bd25db74fb7541bb047e367`; contenido y aprobación: `eb58b664f88a6964a9cc037293768464476ea940`; base: `main@76d160f4`.
- **Alcance:** ratifica la aprobación editorial, autoriza completar la checklist de publicación, marcar #836 Ready y fusionar por squash. No autoriza cambios sustantivos adicionales ni intervenciones en Cloudflare, #857, #860 o #867.
- **Diferencia:** esta autorización de publicación es distinta de la firma de vigencia editorial del §7.

## 8. Checklist de publicación (solo HumanEditor puede marcar)

La firma de **vigencia editorial** está registrada en §7 y la **autorización de publicación** en §7 bis. Los gates se completan con la evidencia del expediente:

- [X] Brief listo — `01-brief.yaml`; `check:editorial-artifacts` strict PASS.
- [X] Dossier listo — `02-dossier.md`; O-7 atribuido a ChatGPT como asistente de IA.
- [X] Outline listo — `03-outline.md`.
- [X] Draft listo — `04-draft.md` sincronizado con el blog.
- [X] Math audit listo o no aplica — `05-math-audit.md` PASS (base `0858ce6f`; delta O-1/O-2/O-3/O-7 revisado).
- [X] Compliance listo — `06-compliance.md` PASS, 9,50/10.
- [X] Fuentes completas — `sources.yaml` 18 entradas; `check:legal-citations` y `check:editorial` PASS.
- [X] Benchmark observations separadas de fuentes oficiales — N/A; el brief declara que no se usaron benchmarks.
- [X] `localDelta` visible en el entregable final — aviso, ejemplo de diciembre, AFC/APV y correcciones visibles.
- [X] Ownership/no-canibalizacion revisado — artículo owner existente, `canonicalTopic` sin cambio; `check:article-registration` drift=0 y `check:catalog-drift` PASS.
- [X] Fecha de corte visible para lectores — HTML: «Fecha de corte 12 de diciembre de 2026» y aviso 2026-12-12.
- [X] Prompt-injection review completo — MathAudit/Compliance: `PROMPT_INJECTION_CANDIDATE: ninguno`.
- [X] `pnpm run check:hero-images` y `pnpm run check:hero-prompts` OK con el artículo en `draft: false` — PASS.
- [X] HumanEditor sign-off — aprobación editorial 2026-12-12 y autorización de publicación 2026-12-12 (ver §7 y §7 bis).

## 9. Rollback y riesgo

- Riesgo: alto por sensibilidad YMYL (ejemplo tributario, AFC, APV y regímenes especiales). Mitigación: auditorías independientes, fuentes primarias, 45 correcciones registradas y firma humana.
- Rollback: revertir los commits del candidato en la rama (no en main) y restaurar el artículo, las correcciones y los snapshots anteriores desde git. No restaurar ejemplos obsoletos sin una nueva corrección registrada. Si se detecta un defecto después de publicar, registrar una nueva entrada en `correcciones.json`.

## 10. Evidencia histórica conservada

- `05-math-audit-2026-12-12-initial.md`, `05-math-audit-2026-12-12-full-fail.md`, `05-math-audit-2026-12-12-a501061e.md`, `05-math-audit-2026-12-12-abf932ea-fail.md`, `05-math-audit-2026-12-12-f90e7d50-fail.md`, `05-math-audit-2026-12-12-a2f82f6d.md`, `05-math-audit-2026-12-12-fc5e3b23-fail.md`, `05-math-audit-2026-12-12-c3548c13-fail.md`.
- `06-compliance-2026-12-12-blocked.md`, `06-compliance-2026-12-12-conditional.md`, `06-compliance-2026-12-12-reaudit-conditional.md`.
- `07-publish-packet-2026-12-12-initial.md`.
- Delta O-1/O-2/O-3/O-7: `586788ff` y `27e9314f`; revisión independiente del delta por un segundo agente Codex. Aprobación humana: 2026-12-12, Carlos Ortega (HumanEditor), registrada en §7 y `metadata.yaml`.
- Los informes nuevos identifican candidato, modelo, sesión, fuentes, fecha y veredicto. No se borró ni se reescribió la evidencia anterior.

## Nota

Este paquete no autoriza publicación. La firma de vigencia editorial está registrada; la autorización de publicación, Ready, merge y deploy es un acto separado. No se modificó Cloudflare ni se intervinieron #857, #860 o #867.
