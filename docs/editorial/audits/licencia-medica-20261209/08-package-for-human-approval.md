# Paquete final para aprobación humana — licencia-medica-desde-que-dia-pagan

Fecha: 2026-12-09 · PR: #857 (borrador) · Estado: **PENDIENTE DE FIRMA HUMANA** (nadie ha firmado; ningún gate `[X]`).

## Historial de rondas
| Ronda | Auditor | Commit auditado | Veredicto | Resultado |
|---|---|---|---|---|
| 1 | `claude-opus-5-5`, sesión fresca | `2912ab9d` | FAIL | 14 defectos de producto (6 altos) + 3 del paquete |
| Remediación 1 (redactor, otra sesión) | — | `be4adc9e` | — | D1–D14 aplicados |
| 2 (delta) | `claude-opus-5-5`, otra sesión fresca | `b9ec8c39` | CONDITIONAL | D3–D11, D13 resueltos; D1/D2 parciales (la remediación restó el seguro de cesantía de la base: N1), D12/D14 parciales; N2–N7 nuevos; N4 preexistente |
| Remediación 2 (redactor) | — | ver HEAD del PR | — | N1–N3, N5–N7 aplicados; N4 queda fuera (ver abajo) |

La independencia de ambas auditorías es **de sesión**, misma familia de modelo (Anthropic) que el redactor. Quedan registradas en `03-report.md` y `07-delta-reaudit.md`, con extractos literales verificados por código en `evidence/`.

## Ronda 3 (HEAD 840e6a45) y remediación
| Ronda | Auditor | Commit auditado | Veredicto | Resultado |
|---|---|---|---|---|
| 3 | `claude-opus-5-5` (sesión fresca; misma familia: Codex/OpenAI falló por límite de uso hasta 2026-12-10 08:56) | `840e6a45` | CONDITIONAL | 0 altos, 2 medios (T1 prescripción de licencias continuadas contraria a la Circular SUSESO 3.917/2026; T3 SUSESO como alternativa a la reposición), 4 bajos (T2, T4, T5, T6) y D15–D17 del paquete. Verificado OK: base neta sin seguro de cesantía, ejemplo $23.386, plazos |
| Remediación 3 (redactor) | — | ver HEAD del PR | — | T1–T6 y D15–D16 aplicados; D17 parcial (V10, cerrado en la remediación 4) (T1 verificado literalmente contra la Circular: «se cuenta de manera individual desde la fecha de término de cada una») |

| 4 (delta) | `claude-opus-5-5`, otra sesión fresca (misma familia; Codex/OpenAI no disponible) | `2d342235` | CONDITIONAL | T3, T4, T6, D15, D16 resueltos; 1 medio (Q1: la prescripción generalizaba «o desde su autorización» a toda licencia y al reclamo ante la SUSESO), 4 bajos (Q2–Q5) y 2 del paquete (QP1–QP2); cifras sin cambios ($23.386/día) |
| Remediación 4 (redactor) | — | ver HEAD del PR | — | Q1–Q5 y QP1–QP2 aplicados; **sin quinta verificación independiente** |

**Estado:** las rondas 3 y 4 NO fueron favorables y la remediación 4 no ha pasado por otra auditoría. Este paquete **no está listo para firma automática**: se requiere una verificación final (idealmente de otra familia de modelo) o revisión humana directa del diff de la remediación 4 (Q1–Q5). **Q1 conserva un conflicto entre fuentes oficiales** (FAQ 19935 y el párrafo residual del Compendio §8 mantienen «desde el término de la última»; la Circular 3.917/2026 y el art. 155 indican cómputo por licencia): el texto sigue la regla más reciente y conservadora; el humano debe confirmarlo. Los `.html` crudos descargados de las fuentes se retiraron de `evidence/` (CodeQL los marcaba por el JavaScript de terceros de esas páginas); quedan los textos extraídos y los manifiestos sha256. La evidencia de la ronda 3 omite las fuentes de más de 400 kB (D.F.L. 1/2005, D.L. 3.500, Ley 19.728) para no inflar el repositorio; se re-descargan con `evidence/third/00-fetch-log.txt`.

## Remediación 5 (a partir del contraste del owner con el Compendio SUSESO)
El owner confirmó el criterio de cómputo **individual por licencia** con tres fuentes del Compendio vigente (art. 155; Libro II, Título IV; Libro III, Título I §8) y pidió verificar que el texto distinga la prescripción del cobro del plazo para reclamar ante SUSESO. Aplicado: (a) dos plazos de 6 meses separados; (b) el reclamo ante SUSESO solo procede tras el pronunciamiento de la COMPIN sobre la reposición (agotamiento de instancias; la COMPIN debe resolver la reposición en no más de 30 días); (c) excepciones por gestiones útiles, caso fortuito, fuerza mayor y retraso de la COMPIN; (d) paso 4 y asistente alineados. Con esto, **el conflicto de fuentes de Q1 queda resuelto por decisión del owner** (la FAQ 19935 y el párrafo residual del §8 son la regla antigua). **Pendiente:** la auditoría focalizada de otra familia (Codex/OpenAI) sobre Q1–Q5 y esta remediación; prompt en `01d-codex-focused-audit-prompt.md` (disponible desde el 2026-12-10 08:56). El informe se guardará como `11-codex-focused-audit.md` sin que el auditor modifique el repositorio.

## Qué se corrigió (resumen para quien firma)
- Base de cálculo: remuneración **neta** (imponible menos cotizaciones de pensión y salud e impuesto único); el seguro de cesantía **no** se resta de la base, se descuenta después del subsidio (SUSESO Compendio LM SIL §7.2). Ejemplo: $23.386/día (antes $28.333).
- Licencias continuadas (continuidad inmediata + mismo diagnóstico), plazos de pronunciamiento (COMPIN 7, Isapre 3 días hábiles), vías y plazos de reclamo (Fonasa 5, Isapre 15 días hábiles ante la COMPIN; prescripción 6 meses), tope (no es de SUSESO), independientes, requisitos y plazos de presentación, FAQ del empleador (acotada al sector privado), wizard (textos y enlaces), `updatedDate`.
- Registro: `src/data/correcciones.json` → `licencia-medica-base-neta-y-plazos`. Guarda: `tests/static-analysis/licencia-medica-claims-guard.test.ts`.

## Lo que NO está resuelto (decide el humano)
1. **Sin verificación independiente final.** La cuarta ronda (delta) dejó Q1 (media) y Q2–Q5 (bajas), ya aplicados por el redactor sin nueva auditoría. Recomendado: una verificación final (idealmente otra familia de modelo) o revisión humana directa de ese diff.
2. **N4 (preexistente, fuera de alcance):** `ArticleJsonLd.astro` omite la primera pregunta de la FAQ en el JSON-LD de todos los posts. Requiere un cambio separado con test.
3. **UNVERIFIED de la ronda 1 — cerrados/justificados:**
   - **C16** (días de una licencia rechazada): reformulado a lo que respaldan las fuentes — «no se paga subsidio por esos días mientras no se revierta la resolución mediante un recurso o reclamo» (ChileAtiende ficha 53052: una licencia «rechazada, reducida o autorizada sin derecho a subsidio» se impugna con recurso de reposición). Ya no afirma tratamientos distintos sin fuente.
   - **C17** (reducción de días; «no la solicitada»): afirmación **retirada** del artículo y de la página del wizard (0 ocurrencias verificadas con grep); el texto actual solo dice que la resolución fija los días y el monto.
   - **C21** («30 días corridos» de pago en el wizard): **retirada**; sustituida por la regla del D.F.L. 44 art. 20 (pago con la misma periodicidad que la remuneración y nunca superior a un mes).
4. Divulgación pública de las auditorías: solo con la plantilla de `AI_AUDIT_PROTOCOL` §4 y tras la firma.

## Verificación técnica (rama + main)
`pnpm run check:ci` completo; gates editoriales (`check:editorial` con `EDITORIAL_ENFORCE=1`, `check:risk-tiers` waivers=0, timeliness, hero-prompts, image-curation/delivery); suite de tests. Ver comentario del PR para SHA y resultados.

## Para firmar
Rellenar `humanSignoff` en `02-result.json` (fecha + responsable) solo tras tu revisión. Este paquete no lo hace.
