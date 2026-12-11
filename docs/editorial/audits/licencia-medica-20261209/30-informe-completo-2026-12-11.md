# Informe completo — PR #857, guía de licencia médica

Fecha: 2026-12-11 · Rama: `fix/risk-tiers-licencia-medica` · HEAD: `67cfbafc` · Estado: **NO PUBLICABLE / OPCIÓN D EN CURSO**. Sin fusión, despliegue ni firma humana.

## 1. Resumen ejecutivo

El objetivo era cerrar la resolución de causa raíz de la guía `licencia-medica-desde-que-dia-pagan` en cuatro fases: modelo normativo, proyección y guardas, veredicto estructurado y PASS independiente. La fase 1 no alcanzó PASS después de cinco revisiones del modelo y cuatro auditorías de compliance. El artículo vivo no se modificó. El trabajo se conserva en la rama del PR #857, con commits y push, sin fusión ni despliegue.

**Cifras clave**

| Hito | Resultado |
|---|---|
| Revisiones del modelo | 5 (4 sobre el modelo completo, 1 sobre el registro cerrado) |
| Veredictos del modelo | 5 FAIL |
| Auditorías de compliance | 4 |
| Veredictos de compliance | 4 FAIL (31, 27, 16 y 17 defectos) |
| Aserciones inventariadas del artículo | 64 |
| Registro mínimo final | 26 claims (22 `proven`, 4 `out_of_scope`) |
| Matriz inicial Opción D | 64 filas, sin firmar |
| Artículo vivo modificado | No |
| Fusión / despliegue / firma | No |

La última decisión del usuario fue **Opción D: reescritura legal completa** con fuente primaria y firma por claim. El plan está en `docs/backlog/PLAN-licencia-medica-option-d-2026-12-11.md` (commit `22112bf6`) y la matriz inicial de 64 filas en `29-option-d-claim-matrix.md` (commit `67cfbafc`).

## 2. Mandato y condiciones

- Resolver la causa raíz de PR #857, no aplicar parches de prosa.
- Decisiones jurídicas: C8-02 (vía y evento del cálculo), C8-03 (reliquidación condicionada), C8-06 (trazabilidad del art. 6, ejemplo y §8) y C9-01 (base de la primera licencia en continuadas).
- Fase 1: modelo completo, sin tocar artículo, `articleLead`, FAQ, asistente, registro ni matriz.
- Fase 2: proyectar el modelo validado a todas las superficies, con guardas y cobertura por claim.
- Fase 3: veredicto estructurado, no prosa libre.
- Fase 4: commit/push solo en la rama del PR, CI completo y auditoría de cierre independiente. Sin fusión, despliegue ni firma humana.
- No debilitar controles, no alterar conclusiones históricas, no tocar otros PR ni el issue #860.
- Detener tras dos ciclos adicionales sin PASS y diagnosticar la causa raíz.

## 3. Fase 1 — modelo normativo

### 3.1 Modelo inicial

El commit `69f87494` agregó el modelo completo de la fase 1: reglas, condiciones, excepciones, eventos, plazos, vigencias, fuentes y relaciones, con un test estructural. El modelo creció a 15 claims, 117 componentes, 72 aserciones y 12 relaciones.

### 3.2 Revisiones 1–4

| Revisión | Commit | Veredicto | Hallazgos |
|---|---|---|---|
| 1 | `69f87494` | FAIL | F1-01–F1-14 |
| 2 | `763a6733` | FAIL | F1-01–F1-14 |
| 3 | `0cb79c84` | FAIL | F1-01–F1-12 |
| 4 | `7ede45f7` | FAIL | M-01–M-12 |

La revisión 4 confirmó las cuatro decisiones centrales, la integridad de IDs, la cobertura declarada, los 16 plazos, las 11 relaciones, las 77 mutaciones y las 41 citas localizables. Los defectos abiertos ya no eran erratas: eran condiciones de aplicación, evidencia de vigencia y alcance del modelo.

### 3.3 Diagnóstico de causa raíz (modelo)

El diagnóstico `19-phase1-model-root-cause-diagnosis.md` identificó:

1. **Modelo abierto.** El modelo intentaba cubrir el Compendio completo (143 componentes) en lugar de una lista cerrada de claims. Cada revisión agregaba casos de borde y la siguiente encontraba nuevos defectos.
2. **Fechas mezcladas.** Un solo campo `effectiveFrom` cumplía cuatro funciones: fecha de instrumento, versión, vigencia y consulta.
3. **Inferencia más allá de la fuente.** El modelo completaba lo que la fuente no decía con interpretaciones razonables pero no acreditadas.
4. **Protocolo de revisión.** El prompt exigía cero defectos sobre un universo legal no acotado, no sobre un contrato de evidencia.

La conclusión fue detener los parches y pasar a una matriz de evidencia por claim.

### 3.4 Opción A2+ — registro cerrado

Se construyó:

- `20-article-assertion-inventory.md`: 64 aserciones del artículo, `articleLead`, FAQ y metadatos.
- Extractos nuevos para los 8 huecos de fuente: D.S. 3 arts. 11/13/24/25/39/54, D.F.L. 44 arts. 4/15/17, D.F.L. 1/2005 art. 149, SUSESO SIL, D.L. 3.500 art. 16.
- `21-closed-claims.json`: 37 claims (32 `proven`, 2 `not_proven`, 3 `out_of_scope`).
- `23-phase1-scope-signoff.json`: firma de alcance del responsable del producto.
- `01h-codex-closed-model-review-prompt.md`: P1–P4, con `indeterminate` aceptable.
- Refactor `4092725e`: modelo de 143 componentes archivado fuera de `src/`; registro cerrado como fuente viva; test P1–P4, hash del snapshot y aislamiento del archivo histórico.

La revisión 5 del registro cerrado (`c6e56cf5`) devolvió **FAIL con 58 defectos**: 32 P3 (fechas sin respaldo o `null` sin marca) y 26 P4 (claims compuestos que excedían la cita). El diagnóstico `25-phase1-a2-root-cause-diagnosis.md` concluyó que el límite de 40 claims había forzado a agrupar proposiciones y que el registro no tenía procedencia por fuente.

## 4. Opción C — recorte del artículo

### 4.1 Plan y superficies

- `bbb8d9e3`: plan de Opción C, núcleo de ~20 claims y retiro de materias secundarias.
- `af944dfc`: registro de procedencia de fuentes y inventario de coherencia de superficies.
- `27-surface-coherence-inventory.md`: artículo, `articleLead`, FAQ, asistente, guarda, `correcciones.json`, derivadas y otros posts.

### 4.2 Borrador, math audit y registro atómico

- `3c13992f`: borrador recortado, math audit (PASS) y registro atómico inicial.
- `04-draft.md`: artículo recortado, sin AFC detallada, mínimo, reliquidación, atribución de monto ni inadmisibilidad SUSESO.
- `05-math-audit.md`: PASS; verificó netos, promedios, diarios antes de AFC, tasas 10%/7%/0,46%/1,45%, tramo exento y ejemplo 7+5.
- `28-atomic-claim-registry.json`: claims atómicos con `sourceId`, cita y `semanticSupport`.
- `26-source-provenance.json`: organismo, instrumento, artículo, URL, publicación, vigencia, consulta, extracto y hashes.

### 4.3 Auditorías de compliance

| Auditoría | Commit auditado | Veredicto | Defectos | Observaciones |
|---|---|---|---|---|
| 1 | `a533f768` | FAIL | 31 | 11 claims sin fila, 28 hashes de cita, math audit obsoleto, coherencia de superficies |
| 2 | `34d171d7` | FAIL | 27 | AFC, mínimo, reliquidación, SUSESO, plazos, mapa de integración |
| 3 | `8a2ed3f2` | FAIL | 16 | devengo vs pago, fórmula, búsqueda 6 meses, vía Isapre, prescripción, devolución |
| 4 | `da1a1800` | FAIL | 17 | derecho al SIL, autorización, excepciones SUSESO, prescripción de continuadas, vía Isapre/COMPIN, devolución condicionada |

Los informes están en `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/06-compliance.json` y `06-compliance.md`, y en los commits `2ec2559a`, `879e426a`, `848e4c95` y `2cd1ddf8`.

### 4.4 Impasse

El recorte mínimo eliminó condiciones que la auditoría exige para que el artículo sea legalmente completo. Agregarlas reabre los defectos anteriores; seguir recortando deja el artículo sin responder la intención de búsqueda. La cuarta auditoría confirmó que el problema no es una errata: es un **impasse de alcance** entre minimalismo y completitud legal. Se detuvo el pipeline y se presentó la decisión al usuario.

## 5. Opción D — reescritura legal completa

El usuario eligió restaurar el artículo completo con una fuente primaria y una firma por claim.

- **Plan:** `docs/backlog/PLAN-licencia-medica-option-d-2026-12-11.md` (`22112bf6`).
- **Matriz inicial:** `29-option-d-claim-matrix.md` (`67cfbafc`), 64 filas con A-ID, claim provisional, cobertura, fuente y acción.
- **Firma jurídica:** revisión independiente de Codex + firma humana por claim o del conjunto.
- **Alcance restaurado:** carencia y continuidad; ámbito, pagadores y requisitos; cálculo y AFC; rechazo/reducción; prescripción; trámites; checklist y fuentes.
- **Fuentes faltantes o por reforzar:** empleador y tres primeros días (F19933), “Pendiente de Resolución” (Compendio L.II T.II §5.2), tabla de pagadores, requisitos de independientes/dependientes, plazos de presentación/resolución, tope de pensión/salud, prescripción y SUSESO.

La matriz de 64 filas es un punto de partida, no el registro canónico. Aún no tiene `sourceId`, cita literal, `semanticSupport` ni firma.

## 6. Estado actual

- **HEAD:** `67cfbafc`.
- **Rama:** `fix/risk-tiers-licencia-medica`, empujada a `origin`.
- **Artículo vivo:** intacto, con el contenido anterior. La guía sigue publicada (`draft: false`); el borrador recortado no se aplicó.
- **Asistente, guarda, FAQ, `correcciones.json`, derivadas:** intactos; las acciones de integración están en `27-surface-coherence-inventory.md` y en las observaciones de compliance.
- **Sin fusión, despliegue ni firma humana.**
- **Paquete para aprobación humana:** no existe todavía. La Opción D está en la fase de matriz.

## 7. Riesgos y controles

1. **El artículo vivo conserva el contenido anterior.** Las auditorías se hicieron sobre modelos y borradores, no sobre el artículo publicado. No se debe inferir que el artículo vivo ya está corregido.
2. **La rama no es publicable.** Los commits son evidencia y trabajo en curso; no hay PASS de compliance.
3. **La Opción D es un proyecto nuevo.** Requiere matriz completa, auditoría legal de Codex, firma humana, redacción, math audit, compliance, integración y gates.
4. **La separación de funciones se mantuvo:** DraftAgent, MathAuditAgent, ComplianceAgent (Codex) y firma humana son instancias distintas.
5. **Los controles no se debilitaron:** el modelo de 143 componentes está archivado, pero el registro mínimo, la procedencia, los tests y las auditorías se conservan.

## 8. Qué falta para que el paquete esté listo

1. Convertir las 64 filas en claims atómicos con `sourceId`, cita literal, `semanticSupport`, fechas y estado.
2. Identificar `not_proven`; agregar fuentes primarias o retirar la aserción.
3. Auditoría legal de Codex sobre la matriz.
4. Firma humana por claim o del conjunto.
5. Redactar el artículo completo desde la matriz firmada.
6. Math audit independiente.
7. Compliance independiente con Codex.
8. Integrar artículo, asistente, guarda, FAQ, `correcciones.json` y derivadas; ejecutar gates.
9. Aprobación humana final.

## 9. Recomendación

Continuar la Opción D con la matriz de 64 filas como contrato de evidencia. No redactar ni publicar hasta que la matriz esté firmada y el compliance devuelva PASS. Si la matriz deja más de 10 claims `not_proven` después de buscar fuentes, detener la Opción D y reconsiderar el alcance con el usuario.

## 10. Anexo — commits principales

| Commit | Contenido |
|---|---|
| `69f87494` | Modelo inicial fase 1 |
| `763a6733` | Revisión del modelo tras FAIL 1 |
| `0cb79c84` | Revisión del modelo tras FAIL 2 |
| `7ede45f7` | Revisión del modelo tras FAIL 3 |
| `8511eb23` | Diagnóstico de causa raíz del modelo |
| `9e8358b1` | Inventario de aserciones del artículo |
| `63b20dfe` | Extractos faltantes y plan A2+ |
| `eaf59bf0` | Registro cerrado de 37 claims |
| `4092725e` | Refactor al registro cerrado |
| `c6e56cf5` | Prompt P1–P4 |
| `e36ab45e` | Diagnóstico A2+ tras revisión 5 |
| `bbb8d9e3` | Plan Opción C |
| `af944dfc` | Procedencia y coherencia de superficies |
| `3c13992f` | Borrador recortado, math audit y claims |
| `2ec2559a` | Compliance 1 (FAIL 31) |
| `879e426a` | Compliance 2 (FAIL 27) |
| `848e4c95` | Compliance 3 (FAIL 16) |
| `2cd1ddf8` | Compliance 4 (FAIL 17) |
| `22112bf6` | Plan Opción D |
| `67cfbafc` | Matriz inicial Opción D (64 filas) |
