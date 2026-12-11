# Diagnóstico de causa raíz — fase 1 A2+ (registro cerrado de 37 claims)

Fecha: 2026-12-10 · Estado: **DETENIDO SIN PASS.** La quinta revisión independiente devolvió `FAIL` sobre el commit `c6e56cf5430da075bd90b6fcf2f22c84dd3e80ba`. No hay proyección al artículo, `articleLead`, FAQ, asistente, registro ni matriz. No hay `push`, fusión, despliegue ni firma de publicación.

El veredicto estructurado se conserva en `24-codex-closed-model-verification.json` y el informe narrativo en `24-codex-closed-model-verification.md`. No se alteraron.

## 1. Qué se intentó

Después de cuatro FAIL del modelo de 143 componentes, se adoptó la Opción A2+:

- inventario de 64 aserciones del artículo (`20-article-assertion-inventory.md`);
- cinco extractos nuevos para cubrir los 8 huecos de fuente;
- registro cerrado de 37 claims (`21-closed-claims.json`), con 32 `proven`, 2 `not_proven` y 3 `out_of_scope`;
- firma de alcance del responsable del producto (`23-phase1-scope-signoff.json`);
- prompt P1–P4 y veredicto JSON estricto (`01h-codex-closed-model-review-prompt.md`);
- archivo del modelo de 143 componentes fuera de `src/` y test de aislamiento.

La revisión 5 pasó **P1** (igualdad de los 37 IDs, estados y hash del snapshot) y **P2** (las 50 citas aparecen en los 24 extractos). Falló **P3** (32 defectos) y **P4** (26 defectos): 58 defectos abiertos.

## 2. Qué falló

### P3 — 32 claims con fechas sin respaldo o `null`

El registro usó `null` para instrumento o versión y no adjuntó constancia de consulta por extracto. La revisión exige que cada fecha esté evidenciada o marcada `indeterminate`, y que la consulta conste en la fuente. Los 32 claims `proven` tienen al menos un defecto P3.

Esto no es una errata de un campo: el registro no tiene un modelo de procedencia por fuente. Las fechas se copiaron del modelo anterior, no de una ficha de evidencia por extracto.

### P4 — 26 claims que exceden su cita

El límite de 40 claims forzó a agrupar proposiciones. El resultado repitió el defecto que el advisor había advertido: un claim compuesto no puede ser sostenido por una cita única.

Ejemplos de la revisión:

- **C-03:** la cita ordena reliquidar el caso de una interesada; no enuncia el umbral de más de 10 días como regla general.
- **C-04:** la cita constata que dos diagnósticos de ese caso pertenecen al mismo cuadro; no atribuye a SUSESO la determinación ni generaliza.
- **C-05:** la cita ordena sumar en continuidad; no establece la regla inversa de evaluar por separado.
- **C-07:** la cita incluye la Unidad de Licencias Médicas y condiciona la asignación a la afiliación a CCAF; el enunciado presenta una lista incompleta.
- **C-08:** las citas no contienen el requisito de “estar al día” ni la regla de boletas en los términos del enunciado.

El patrón es el mismo de las rondas anteriores: **inferencia más allá de la fuente**, agravada por la agrupación.

## 3. Causa raíz

1. **El tope de 40 claims entró en conflicto con la atomicidad.** Para mantener 37 filas se fusionaron proposiciones que debían ser claims separados. La revisión 5 deshizo esas fusiones y encontró 26 excesos. Un claim atómico por proposición habría producido ~60–80 filas, por encima del límite de parada.
2. **El registro no tiene procedencia por fuente.** Las fechas de instrumento, versión, vigencia y consulta se declararon a nivel de claim, pero no se derivan de una ficha de evidencia por extracto. P3 afecta a los 32 claims.
3. **El artículo afirma más de lo que el expediente puede sostener en un modelo acotado.** El inventario ya lo mostró: 64 aserciones, 8 sin fuente y 14 con respaldo parcial. La firma de alcance aprobó la lista, pero no resolvió la falta de atomicidad ni la procedencia.
4. **La firma de alcance fue global, no por claim.** Se aprobó un registro con 26 claims que ya eran compuestos. Una firma por claim habría obligado a revisar cada proposición y su cita antes de la revisión 5.
5. **El límite de parada se alcanzó antes de la revisión 5.** El advisor había advertido: si el inventario supera 40 claims o hay ≥3 aserciones sin fuente, hay que escalar a la Opción C, no inflar la lista. El inventario dio 64 aserciones y 8 sin fuente; se continuó con A2+ por decisión de producto, pero la revisión confirmó que el objeto seguía siendo demasiado ancho.

## 4. Por qué no corresponde un sexto parche

- La quinta revisión no falló por una cita mal copiada: falló porque la unidad de análisis (37 claims compuestos) no es la unidad de evidencia (una proposición + una cita).
- Dividir los 26 claims en ~60–80 atómicos resolvería P4, pero rompe el límite de 40 y reabre el problema de escala que motivó el corte.
- Agregar fechas a los 32 claims resolvería P3, pero no P4.
- Un sexto ciclo sobre el mismo artículo produciría el mismo patrón: más claims atómicos, más fuentes, más fechas, y un nuevo límite de parada.

## 5. Salidas posibles

### Opción C — recortar el artículo a un núcleo atómico

Retirar o delegar a fuente oficial las materias que no se pueden modelar con evidencia primaria completa:

- plazos de presentación y resolución;
- tabla de pagadores;
- requisitos de independientes y dependientes;
- empleador y los tres primeros días;
- checklist y errores comunes.

El artículo quedaría en ~15 claims atómicos (carencia, continuidad, base, AFC, rechazo/reducción, prescripción) y el modelo podría ser un registro de ~15 filas con una cita por fila y fechas por fuente. Exige alta material en `correcciones.json` y revisión editorial, porque la página está publicada (`draft: false`).

### Opción D — reescritura legal/editorial con firma por claim

Una persona con criterio jurídico reescribe el artículo a un conjunto cerrado de claims atómicos y firma cada fila (enunciado, cita, cuatro fechas). Después se construye el registro y se audita. Es la única variante que preserva el artículo completo sin inflar el modelo a 60–80 filas.

### Opción E — modelo de 60–80 claims atómicos

Aceptar que el artículo completo requiere un registro más grande, con una ficha de procedencia por fuente y una cita por proposición. Es un proyecto nuevo, no una remediación: supera el límite de 40 y requiere más extractos y más tiempo.

## 6. Recomendación

**No lanzar una revisión 6 sobre el registro actual.** La decisión de producto debe ser una de:

1. **Opción C** (recomendada si el objetivo es cerrar la fase 1 este ciclo): recortar el artículo a ~15 claims atómicos, con alta material y revisión editorial.
2. **Opción D** (recomendada si el artículo debe conservarse completo): reescritura legal/editorial con firma por claim antes de construir el modelo.
3. **Opción E** (solo si hay capacidad para un proyecto de 60–80 claims atómicos y nuevas fuentes): ampliar el registro y la evidencia, aceptando que ya no es una remediación acotada.

## 7. Estado y reversión

- Commit auditado: `c6e56cf5430da075bd90b6fcf2f22c84dd3e80ba`.
- Registro firmado: `21-closed-claims.json`, hash `728f37a0…`.
- Verificación 5: `24-codex-closed-model-verification.json` y `.md`.
- El modelo de 143 componentes está archivado en `evidence/remediation8/archive/`; no tiene importadores en `src/`.
- El artículo y las superficies editoriales no se tocaron.
- No hay `push`, fusión, despliegue ni firma de publicación.
- Punto de reversión de código: `eaf59bf0` (registro cerrado) o `4092725e` (refactor del registro). El modelo anterior está archivado y es recuperable.

## 8. Conclusión

A2+ mejoró la trazabilidad (P1 y P2 pasan) pero no resolvió la causa raíz: el artículo afirma más de lo que un modelo acotado puede sostener con una cita por claim. El registro de 37 claims compuestos reprodujo el patrón de inferencia que las cuatro rondas anteriores ya habían señalado. La salida no es un sexto parche: es recortar el artículo a un núcleo atómico o reescribirlo con firma por claim.
