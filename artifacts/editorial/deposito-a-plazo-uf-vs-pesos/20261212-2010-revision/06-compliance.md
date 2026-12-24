Status: BLOCKED — DEFECTS FOUND
Role: ComplianceAgent (Claude Code — fresh session, adversarial)

**Veredicto FAIL.** Regla: FAIL = al menos un defecto alto abierto; CONDITIONAL = solo medios o bajos; PASS = ninguno material.

**Scorecard (NORMA §7):** Ancla 4×0,35 + Precisión 7×0,25 + Vigencia 4×0,15 + Excepciones 5,5×0,15 + Claridad 7,5×0,10 = **5,3/10**. Es menor que 9,5, por lo que no es publicable.

**Hallazgos:**
- Recalculé los vectores 6–11 y coinciden (1.039.452; 1.029.784; 1.049.704; 1,93 %; 0 %; 0,99 %).
- El artículo no da regla ni umbral de equilibrio UF/pesos. La apertura dice «la respuesta no está en el número» y la matriz usa «suele».
- La matriz dice «Mínimo de 90 días en UF», pero el dato clave limita los 90 días al pago de intereses y reajustes. La generalización que el dossier dice corregida persiste.
- Los claims 1, 2 y 5 solo constan por cita del dossier, porque CMF y SII FAQ no están anexos.

**SoD:** 01–04 GPT Codex; 05 Claude (sesión independiente). Esta auditoría es una sesión nueva: misma familia de modelo que 05, contexto separado, sin edición ni firmas. Traté las fuentes como datos y no detecté inyección.

**No cubierto:** HTML, JSON-LD, calculadora, LLMS, el archivo del blog en 4cb7757d y math.txt.

## Defectos

- deposito-a-plazo-uf-vs-pesos-DAP-D1 · product · high · Sin Respuesta ancla concreta (NORMA §1.1.1–2, §2.3). El lead y la apertura difieren a «depende» y no hay criterio de equilibrio UF vs pesos. La respuesta tampoco trae vigencia ni fuente.
- deposito-a-plazo-uf-vs-pesos-DAP-D2 · product · medium · La matriz dice «Mínimo de 90 días en UF», lo que contradice el dato clave (90 días = pago de intereses y reajustes, con excepción de otros sistemas). Incumple MUST 8.
- deposito-a-plazo-uf-vs-pesos-DAP-D3 · product · medium · «Revisado el 2026-08-03» no coincide con updatedDate 2026-03-30 (§1.1.9). Hay 132 días sobre maxDays 30 al 2026-12-13. Las correcciones materiales no tienen updatedDate ni registro verificable (§5.1, §5.4).
- deposito-a-plazo-uf-vs-pesos-DAP-D4 · product · medium · Deferrals sin TODO:SOURCE (§2.4) en rescate anticipado y tributación. El lead promete «neto después de impuestos» sin regla tributaria. La obs. 33870 indica que la página CMF trae reglas de rescate, pero el texto no está anexo.
- deposito-a-plazo-uf-vs-pesos-DAP-D5 · product · low · El paso 3 no define base simple o compuesta (05 D2). 3,8683 % frente a 3,9452 % cambia el resultado real.
- deposito-a-plazo-uf-vs-pesos-DAP-A1 · audit-package · medium · Sin extractos CMF ni SII FAQ (claims 1, 2, 5), sin salidas de superficie ni correcciones.json. El dossier cita dca4264a, ajeno a 4cb7757d/ee247c0d. 05 no registra hash de calc.py ni versión de Python (R7).

Veredicto R6 · FAIL
