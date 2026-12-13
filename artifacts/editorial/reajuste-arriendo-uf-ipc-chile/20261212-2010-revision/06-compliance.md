Status: BLOCKED — DEFECTS FOUND
Role: ComplianceAgent (Claude Code — fresh session, adversarial)

**Veredicto CONDITIONAL.** Regla: FAIL = al menos un defecto alto; CONDITIONAL = solo medios o bajos; PASS = ninguno material.

**Scorecard (NORMA §7):** Ancla 7,5×0,35 + Precisión 7,5×0,25 + Vigencia 5×0,15 + Excepciones 6,5×0,15 + Claridad 8×0,10 = **7,0/10**. Es menor que 9,5.

**Hallazgos:**
- Las citas de Ley 18.101 arts. 1, 2 N.º5 y 21 y de CC 1956 inc.1 coinciden con los extractos.
- Recalculé los vectores 9–13 y no hay diferencias (462.000; 485.100; 23.100; 27.840; 507.840).
- D2 de 05 queda resuelto: que «IPC del año anterior» y «últimos 12 meses» difieran se sustenta en INE §8.1.4 y la nota 83 (acumulada distinta de 12 meses salvo diciembre). El edge ARR-ventana no discrimina.
- Las inferencias desde CC 1545 («no puede», «no corresponde») no llevan rótulo orientativo.
- No infiero vigencia posterior a los extractos.

**SoD:** 01–04 GPT Codex; 05 Claude (sesión independiente). Esta auditoría es una sesión nueva: misma familia que 05, contexto separado, sin edición ni firmas. Traté las fuentes como datos y no detecté inyección.

**No cubierto:** calculadora, HTML, JSON-LD, LLMS y el blog en 4cb7757d.

## Defectos

- reajuste-arriendo-uf-ipc-chile-ARR-D1 · product · medium · Inferencias jurídicas sin rótulo «resumen orientativo» ni limitador (§3.1–3.2, MUST 7): «no puede subir unilateralmente», «no corresponde» y «uso comercial no excluye». CC 1545 no menciona reajustes y art. 2 es una lista.
- reajuste-arriendo-uf-ipc-chile-ARR-D2 · product · medium · CC 1956 inc.3 omitido: con pago de renta posterior y beneplácito, el contrato se entiende renovado «bajo las mismas condiciones», máximo 3 meses en predios urbanos. El artículo solo dice que las partes «pueden acordar otro monto».
- reajuste-arriendo-uf-ipc-chile-ARR-D3 · product · medium · «No existe reajuste automático por ley» no se acota a la renta ordinaria. El art. 21 aplica reajuste UF por mora a todo arriendo, regido o no por la ley.
- reajuste-arriendo-uf-ipc-chile-ARR-D4 · product · medium · Vigencia no renovada (2026-08-03; 132 días sobre maxDays 30). Las correcciones materiales no tienen updatedDate ni registro verificable (§5.1, §5.4).
- reajuste-arriendo-uf-ipc-chile-ARR-D5 · product · low · El FAQ de disputas difiere sin TODO:SOURCE (§2.4). El lead abre con «revisa la cláusula» (meta-proceso) antes de la regla.
- reajuste-arriendo-uf-ipc-chile-ARR-A1 · audit-package · medium · Sin superficies (calculadora, HTML, JSON-LD, LLMS), correcciones.json ni math.txt. El dossier cita dca4264a, ajeno a 4cb7757d. Solo se auditó 04-draft, no el blog en el SHA.

Veredicto R6 · CONDITIONAL
