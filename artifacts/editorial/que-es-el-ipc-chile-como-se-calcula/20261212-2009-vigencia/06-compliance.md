Status: BLOCKED — DEFECTS FOUND
Role: ComplianceAgent (Claude Code — fresh session, adversarial)

**Veredicto CONDITIONAL.** Regla: FAIL = al menos un defecto alto; CONDITIONAL = solo medios o bajos; PASS = ninguno material.

**Scorecard (NORMA §7):** Ancla 8,5×0,35 + Precisión 8,5×0,25 + Vigencia 5×0,15 + Excepciones 7,5×0,15 + Claridad 8,5×0,10 = **7,8/10**. Es menor que 9,5.

**Hallazgos:**
- Las tres variaciones y su coincidencia en diciembre coinciden con INE §8.1.4 y la nota 83. El día 8 y la regla UF 10→9 coinciden con BCCh.
- Recalculé los vectores 8–13 y no hay diferencias (100; 0,1584; 0,3666 → 0,4; 5 %; 2,94 %; 0,6008 %).
- D2 de 05 queda resuelto: el claim 7 se sustenta en la nota 83, no en el edge tautológico.
- Las ponderaciones están rotuladas como ficticias.
- Los claims 1–2 (INE §5, nota 43) no tienen extracto y quedan sin verificar.
- No infiero vigencia posterior a los extractos del 12–13 de diciembre.

**SoD:** 01–04 GPT Codex; 05 Claude (sesión independiente). Esta auditoría es una sesión nueva: misma familia que 05, contexto separado, sin edición ni firmas. Traté las fuentes como datos y no detecté inyección.

**No cubierto:** actualizador por inflación, HTML, JSON-LD, LLMS y el blog en 4cb7757d.

## Defectos

- que-es-el-ipc-chile-como-se-calcula-IPC-D1 · product · medium · Vigencia no renovada: el banner, validAsOf y updatedDate dicen 2026-08-03. Hay 132 días sobre maxDays 30 al 2026-12-13. Las correcciones materiales (acumulado vs 12 meses, suma de tasas, ponderaciones, reajustes) dejan updatedDate sin cambio y sin registro verificable (§5.1, §5.4).
- que-es-el-ipc-chile-como-se-calcula-IPC-D2 · product · low · La apertura no usa la plantilla «Respuesta rápida» con vigencia y fuente (§2.3). El lead habla de «variación mensual» aunque el artículo distingue tres variaciones.
- que-es-el-ipc-chile-como-se-calcula-IPC-D3 · product · low · La lista de divisiones de la canasta y el contenido del informe INE se afirman sin extracto en el paquete.
- que-es-el-ipc-chile-como-se-calcula-IPC-A1 · audit-package · medium · Sin INE §5, correcciones.json, salidas de actualizador, HTML, JSON-LD ni LLMS. Sin math.txt ni hash o versión (R7). El edge 05 IPC-diciembre es tautológico.

Veredicto R6 · CONDITIONAL
