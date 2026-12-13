Status: BLOCKED — DEFECTS FOUND
Role: ComplianceAgent (Claude Code — fresh session, adversarial)

**Veredicto CONDITIONAL.** Regla: FAIL = al menos un defecto alto; CONDITIONAL = solo medios o bajos; PASS = ninguno. Bloqueado hasta cerrar los defectos medios.

**Scorecard (NORMA §7):** Ancla 8×0,35 + Precisión 7,5×0,25 + Vigencia 5×0,15 + Excepciones 6×0,15 + Claridad 7,5×0,10 = **7,1/10**. Es menor que 9,5.

**Hallazgos:**
- El núcleo normativo coincide literalmente con DL 3500 20 L y 20 O, LIR 42 bis y 43, Circular 51 p.16 y Guía pp.30–31. Cubre 600 UF conjunto, 6 UTM, 15 %, 50 UF por planilla y 23 % sobre 70 UTM.
- D2 de 05 queda resuelto: los umbrales 13,5/30/50/70/90 UTM sí están anclados en LIR 43.
- D3 de 05 queda resuelto: «600 UF − lo acogido por planilla» es fiel a 42 bis N.º 2. El texto no fija unidad ni piso en cero, así que no hay que extrapolar.
- La Respuesta rápida es concreta, pero su vigencia es contradictoria.

**SoD:** 01–04 GPT Codex; 05 Claude (sesión independiente). Esta auditoría es una sesión nueva: misma familia que 05, contexto separado, sin edición ni firmas. Traté las fuentes como datos y no detecté inyección.

**No cubierto:** HTML, JSON-LD, calculadora APV, LLMS, valor dinámico de UTM y el blog en 4cb7757d.

## Defectos

- que-es-el-apv-APV-D1 · product · medium · Vigencia contradictoria: la Respuesta rápida dice «corte 2026-03-12», pero validAsOf es 2026-08-03 y updatedDate 2026-03-12. Pasaron más de 30 días. Las correcciones materiales no tienen updatedDate ni registro verificable (MUST 8–9, §5.1).
- que-es-el-apv-APV-D2 · product · medium · El artículo trata las 10 veces las cotizaciones como umbral («para obtener esa bonificación… no pueden superar»). El texto 20 O («procederá respecto de… que no superen») admite también leerlo como tope. No hay norma de carácter general anexa, y el lector no sabe si pierde todo el bono o solo el exceso.
- que-es-el-apv-APV-D3 · product · medium · Excepciones omitidas que constan en los .src. Falta la fórmula de tasa del retiro B y la exención de recargos para pensionados (42 bis N.º3). Falta el tope de sueldos empresariales de 6 UF/mes y 72 UF/año (Circ. 51 p.16 (2)(c)). Los topes de B se presentan solo para dependientes y se menciona el Global Complementario sin delimitar (MUST 5).
- que-es-el-apv-APV-D4 · product · low · «Se declara y paga en abril del año siguiente» no figura en 42 bis, que dice «misma forma y oportunidad que el global complementario». Tampoco figura en la Guía pp.30–31.
- que-es-el-apv-APV-A1 · audit-package · medium · Fuentes citadas por el artículo fuera del dossier y de los .src: Circular 24/2023, SII ja287 (2002) para topes, FAQ 5883, SII impuesto2026 y SP compendio 2929. No hay superficies, correcciones.json ni math.txt. El dossier cita dca4264a. 05 no registra el entorno (R7).

Veredicto R6 · CONDITIONAL
