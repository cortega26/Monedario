# MathAuditAgent — informe independiente final

## Expediente de ejecución

- Rol: MathAuditAgent.
- Modelo: OpenAI GPT-6 (`gpt-6-luna`), Codex CLI 0.173.0.
- Sesión: nueva, efímera (`--ephemeral`), sin persistencia y sin contexto de redacción; ID no expuesto.
- Candidato auditado: `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea`, árbol limpio (`git status --porcelain` vacío al iniciar).
- Base: `main@76d160f4` (`76d160f49ca0cda16597e74c625e5eb4f94545da`).
- Fecha: 2026-12-12.
- Alcance de esta pasada: reauditoría delta de cierre de la frase sobre exclusiones del bono de asistencia y control de regresiones.
- Historial completo: `05-math-audit-2026-12-12-initial.md` (CONDITIONAL + delta APV PASS); `05-math-audit-2026-12-12-full-fail.md` (FAIL sobre `f330b0c4`); `05-math-audit-2026-12-12-a501061e.md` (PASS integral sobre `a501061e`); `05-math-audit-2026-12-12-abf932ea-fail.md` (FAIL); `05-math-audit-2026-12-12-f90e7d50-fail.md` (FAIL); `05-math-audit-2026-12-12-a2f82f6d.md` (PASS delta); `05-math-audit-2026-12-12-fc5e3b23-fail.md` (FAIL); `05-math-audit-2026-12-12-c3548c13-fail.md` (FAIL). Cada pasada se emitió sobre un árbol limpio.
- Veredicto de esta pasada: **PASS**. La cobertura integral proviene de la auditoría PASS sobre `a501061e` más las reauditorías delta posteriores, todas cerradas.

---

## MathAuditAgent — reauditoría delta final

**Estado:** revisión independiente, solo lectura. **Candidato:** `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea` (árbol limpio). **Base:** `main@76d160f4`. **Fecha:** 2026-12-12. **Modelo/sesión:** GPT-6, sesión nueva y efímera; ID no expuesto. **Alcance:** cierre de la frase sobre exclusiones y controles de regresión solicitados. No firmé gates humanos ni autoricé publicación.

| Defecto | Estado | Evidencia |
|---|---|---|
| Exclusión genérica de remuneración | **RESUELTO** | El artículo ahora limita la excepción a una “exclusión expresa del artículo 41” y da como ejemplo las prestaciones familiares legales. No extiende la excepción a cualquier beneficio legal. |
| Prestaciones familiares legales | **VERIFICADO** | La asignación familiar aparece excluida en la tabla del artículo; concuerda con la exclusión expresa del art. 41 CT. |
| Gratificación cubierta por la excepción | **RESUELTO** | La tabla conserva “Gratificación legal provisionada — Sí” y la frase restringe la exclusión al art. 41; la gratificación es remuneración conforme a ese artículo. |
| Corrección `sueldo-imponible-bono-asistencia` | **RESUELTO** | `src/data/correcciones.json` contiene la misma frase; no usa una excepción más amplia. |
| Núcleo aritmético y demás controles pedidos | **SIN REGRESIÓN OBSERVADA** | El motor y sus pruebas permanecen sin cambios frente a la base. El HTML disponible muestra la frase nueva y la gratificación imponible. |

## Regresiones

No observé cambios en el motor de tramos, el umbral inclusivo de 13,5 UTM, la comparación de igualdad y ±$1, la sensibilidad UTM $72.835/$72.836, cotizaciones/RLI, redondeo $18,12 → $18, históricos UTM/UTA ni snapshots. Las verificaciones anteriores del expediente cubren esos valores; en esta pasada comprobé que el motor y sus pruebas no cambiaron. El índice y las 45 correcciones no mostraron regresión en el delta. El hash activo del hero sigue siendo `36eaf111…`.

**Inyección:** no encontré texto sospechoso en las fuentes examinadas; `PROMPT_INJECTION_CANDIDATE: ninguno`.

**Defectos nuevos:** ninguno identificado en el alcance.

**Veredicto: PASS** para esta reauditoría delta.

**Límites:** no ejecuté pruebas ni afirmo que terminó la reconstrucción de `dist/`. El HTML del artículo estaba disponible y contiene la frase nueva y la fila de gratificación; no tomé el HTML de correcciones como evidencia de su representación final. No hice verificación externa de publicación o runtime.

---

## Registro del orquestador

- La cadena de auditoría cubrió: PASS integral sobre `a501061e`; FAIL sobre `abf932ea` (invalidez parcial AFC y regímenes especiales IUSC); FAIL sobre `f90e7d50` (art. 47 y cita art. 2 AFC); PASS sobre `a2f82f6d` (delta de esos cuatro puntos); FAIL sobre `fc5e3b23` y `c3548c13` (atribución del bono de asistencia y alcance de “beneficio legal”); PASS final sobre `0858ce6f`.
- El contenido auditado no cambió después de `0858ce6f`; los commits posteriores solo agregan evidencia y el paquete final.
- `humanSignoff` permanece `null`; este informe no es firma humana ni autorización de publicación.
- El intento de sesión Codex con el modelo por defecto falló por configuración del proveedor (`gpt-6.3-astra` no soportado); se repitió con `gpt-6-luna`, que es el modelo registrado. No se sustituyó el auditor ni se reutilizó contexto de redacción.
