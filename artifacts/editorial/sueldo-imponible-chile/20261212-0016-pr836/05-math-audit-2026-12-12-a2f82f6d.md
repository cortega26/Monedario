# MathAuditAgent — informe independiente final

## Expediente de ejecución

- Rol: MathAuditAgent.
- Modelo: OpenAI GPT-6 (`gpt-6-luna`), Codex CLI 0.173.0.
- Sesión: nueva, efímera (`--ephemeral`), sin persistencia y sin contexto de redacción; ID no expuesto.
- Candidato auditado: `a2f82f6d13e49b39e874d56f5fac0184cba6915d`, árbol limpio (`git status --porcelain` vacío al iniciar).
- Base: `main@76d160f4` (`76d160f49ca0cda16597e74c625e5eb4f94545da`).
- Fecha: 2026-12-12.
- Alcance de esta pasada: reauditoría delta de cierre de los dos defectos pendientes (art. 47 LIR y cita del art. 2 de la Ley 19.728) y control de regresiones.
- Historial completo: `05-math-audit-2026-12-12-initial.md` (CONDITIONAL + delta APV PASS); `05-math-audit-2026-12-12-full-fail.md` (FAIL sobre `f330b0c4`); `05-math-audit-2026-12-12-a501061e.md` (PASS sobre `a501061e`); `05-math-audit-2026-12-12-abf932ea-fail.md` (FAIL sobre `abf932ea`); `05-math-audit-2026-12-12-f90e7d50-fail.md` (FAIL sobre `f90e7d50`). Cada pasada se emitió sobre un árbol limpio.
- Veredicto de esta pasada: **PASS** — cero errores y cero condiciones abiertas en el alcance delta. La cobertura completa del contenido proviene de la auditoría integral sobre `a501061e` más las reauditorías delta posteriores.

---

# Reauditoría delta — MathAuditAgent

**Estado:** Final para este alcance; árbol limpio. No firmé gates humanos ni autoricé publicación.
**Candidato:** `a2f82f6d13e49b39e874d56f5fac0184cba6915d`
**Base declarada:** `main@76d160f4` — es ancestro del candidato. La referencia local `main` apunta a `45efc668`; usé la SHA de base indicada.
**Fecha:** 2026-12-12
**Modelo/sesión:** GPT-6 (Codex), sesión efímera; ID no expuesto.
**Alcance:** los dos defectos, los controles aritméticos enumerados y los artefactos solicitados.

| Defecto | Estado | Evidencia |
|---|---|---|
| Art. 47 LIR | **RESUELTO** | El texto vigente exime de reliquidar cuando no resulta un mayor impuesto. El artículo ahora distingue revisar si corresponde de la obligación de reliquidar, y la corrección `sueldo-imponible-regimenes-especiales-iusc` expresa el mismo límite. ([BCN, LIR, art. 47](https://www.bcn.cl/leychile/navegar?idNorma=6368&idParte=9510136&idVersion=)) |
| AFC, art. 2 | **RESUELTO** | La ley excluye a pensionados salvo invalidez parcial o trabajo en casa particular. El artículo los menciona junto a la cita visible “Ley 19.728, arts. 2, 5 y 9”; `sueldo-imponible-afc-cobertura` también incluye el art. 2 en sus fuentes. ([BCN, Ley 19.728, art. 2](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01)) |

## Regresiones

- Los ocho tramos y sus factores coinciden con la Circular 42/2026 del SII. La UTM de diciembre es $72.802 y el límite exento es $982.827; el SII lo incluye y fija el primer monto afecto en $982.827,01. ([Circular 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf#page=3), [tabla IUSC de diciembre](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm))
- Recalculé la sensibilidad: con UTM $72.835, RLI $983.280 da $0,30 antes de redondear; con UTM $72.836 queda bajo el límite y exenta. En diciembre, RLI $982.826 y $982.827 quedan exentas; $982.828 arroja $0,04 antes de redondeo. El código usa comparación inclusiva (`<=`) y límite inferior cero. ([TaxEngine.ts](/tmp/monedario-836-final/src/domain/taxation/TaxEngine.ts:61), [pruebas existentes](/tmp/monedario-836-final/tests/domain/TaxEngine.test.ts:22))
- El ejemplo mantiene las cotizaciones y la RLI: Capital deja $971.520; Uno, $983.280. El impuesto de este último es $18,12 antes de redondear y $18 al aproximar a pesos. ([SII, UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm), [SP, comisiones AFP y topes](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html), [D.L. 830, art. 37](https://www.bcn.cl/leychile/navegar?idNorma=6374&idVersion=2025-07-11))
- Los valores históricos también cuadran: UTM septiembre 2026 $71.721; UTA del año tributario 2026 $834.504, derivada de diciembre de 2025. ([SII, UTM-UTA 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm), [SII, UTM-UTA 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm))
- `TaxEngine`, sus pruebas y los snapshots económicos no cambian en el commit de remediación. Los dos snapshots contienen UTM $72.802 y UTA $834.504. El HTML disponible muestra $72.802, $982.827, $18,12, $18 y las dos correcciones. El índice conserva `updatedDate` 2026-12-12 y 2026-12-06; hay 45 correcciones. El hash activo del hero coincide en los metadatos: `ffb301c9a6d1e47b7a4717a5c600d71ae61e9d01f7158783ff0f15a5aee3ec41`.
- No encontré texto sospechoso en los extractos revisados: **PROMPT_INJECTION_CANDIDATE: ninguno**.

**Defectos nuevos:** Ninguno identificado dentro del alcance.

**Veredicto: PASS** — cero errores y cero condiciones abiertas en esta reauditoría delta.

**Límites:** No ejecuté la suite ni afirmo que terminó el build completo; inspeccioné el HTML objetivo ya disponible mientras `dist/` se reconstruía. El árbol siguió limpio y no se modificaron archivos. Los informes previos no se usaron como prueba; contrasté contra la ley, fuentes oficiales y el candidato.

---

## Registro del orquestador

- La auditoría integral sobre `a501061e` verificó el núcleo aritmético, los tramos IUSC, la exención inclusiva, la igualdad, ±$1, la sensibilidad UTM $72.835/$72.836, el redondeo, AFC/APV, los ejemplos históricos, los snapshots, el HTML y el contenido derivado. Emitió **PASS**.
- La reauditoría sobre `abf932ea` detectó dos defectos nuevos: la excepción de invalidez parcial en AFC y la descripción de los regímenes especiales del IUSC. La reauditoría sobre `f90e7d50` detectó la condición del art. 47 LIR y la cita del art. 2 de la Ley 19.728.
- El candidato `a2f82f6d` corrige esos cuatro puntos con cambios mínimos. Esta pasada delta confirma el cierre y no encontró regresiones.
- `humanSignoff` permanece `null`; este informe no es firma humana ni autorización de publicación.
