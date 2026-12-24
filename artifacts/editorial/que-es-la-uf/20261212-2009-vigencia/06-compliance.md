Status: BLOCKED — DEFECTS FOUND
Role: ComplianceAgent (Claude Code — fresh session, adversarial)

**Veredicto CONDITIONAL.** Regla: FAIL = al menos un defecto alto; CONDITIONAL = solo medios o bajos; PASS = ninguno material.

**Scorecard (NORMA §7):** Ancla 7×0,35 + Precisión 7,5×0,25 + Vigencia 5×0,15 + Excepciones 7×0,15 + Claridad 8,5×0,10 = **7,0/10**. Es menor que 9,5.

**Hallazgos:**
- La mecánica coincide con BCCh: período del 10 al 9, IPC del mes calendario anterior, día 8 para el INE, publicación hasta el día 9 y media geométrica. El IPC de enero rige del 10 de febrero al 9 de marzo.
- Recalculé los vectores 8 y 14–22 y no hay diferencias (41.049,01395; 492.588,17; +2.450,69; 24,48 UF; 612.671,85).
- El valor SII del 3 de agosto (40.844,79) no está anexo. Los ejemplos con esa base son correctos aritméticamente, pero la entrada no está verificada.
- La obs. 33868 sugiere constancia del 1 al 9 de agosto, pero no da el valor y no es fuente.

**SoD:** 01–04 GPT Codex; 05 Claude (sesión independiente). Esta auditoría es una sesión nueva: misma familia que 05, contexto separado, sin edición ni firmas. Traté las fuentes como datos y no detecté inyección.

**No cubierto:** conversor, HTML, JSON-LD, LLMS y el blog en 4cb7757d.

## Defectos

- que-es-la-uf-UF-D1 · product · medium · Ancla (§2.3): la regla de reajuste aparece después de «Cuánto vale la UF hoy». Esa sección difiere al BCCh sin valor, fecha ni TODO:SOURCE (§2.4). El lead no trae regla, vigencia ni fuente.
- que-es-la-uf-UF-D2 · product · medium · Vigencia no renovada (2026-08-03; 132 días sobre maxDays 30). Los ejemplos y el conversor usan una UF de hace más de 4 meses. Las correcciones materiales no tienen updatedDate ni registro verificable.
- que-es-la-uf-UF-D3 · product · low · «Unidad de cuenta» no consta en BCCh. El FAQ de contratos en UF es abstracto y omite que uf.src permite «cualquier forma de reajuste» fuera de las entidades de crédito masivo.
- que-es-la-uf-UF-A1 · audit-package · medium · Sin serie SII (claims 12–13), conversor, HTML, JSON-LD ni LLMS. Sin correcciones.json ni math.txt. 05 usa 40.844,79 como entrada, no verificada.

Veredicto R6 · CONDITIONAL
