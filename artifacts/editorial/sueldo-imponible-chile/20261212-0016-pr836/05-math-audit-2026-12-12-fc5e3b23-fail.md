# MathAuditAgent — reauditoría delta final

**Status: FAIL** · **Candidato:** `fc5e3b23949ca6d9ba3c1866f776b466ea4dd1f5` · **Base:** `main@76d160f49ca0cda16597e74c625e5eb4f94545da` (ancestro del candidato) · **Fecha:** 2026-12-12 · **Modelo/sesión:** GPT-6 (Codex), sesión efímera; variante e ID no expuestos · **Alcance:** cinco defectos, cifras, fuentes, correcciones, índice, hero y HTML disponible. Solo lectura.

| Defecto | Estado | Evidencia |
|---|---|---|
| 1. Bono de asistencia | **PENDIENTE** | El párrafo todavía atribuye al Ord. 373/2017 un bono mensual de asistencia **y puntualidad**; la tabla también cita solo ese Ord. para las ramas positiva y negativa. La prosa sí cita el art. 41 para reembolsos, pero no elimina la atribución que se debía retirar. El dictamen trata un bono de conductor con condiciones específicas y su cálculo de horas extraordinarias; no establece una regla general para todo bono variable. [Artículo, líneas 98–100](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:98>), [Ord. DT 373/2017](https://www.dt.gob.cl/legislacion/1624/w3-article-111004.html), [Código del Trabajo, art. 41](https://www.bcn.cl/leychile/navegar?idNorma=207436). La afirmación positiva acotada a una contraprestación por asistencia sigue teniendo fundamento. |
| 2. Art. 47 LIR | **RESUELTO** | El párrafo enlaza el art. 47 BCN junto a la condición de mayor impuesto; la Circular queda citada para los regímenes especiales. La Circular presenta el procedimiento de diciembre, pero el texto de la condición está en el art. 47. [Artículo, línea 153](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:153>), [LIR, versión vigente en noviembre de 2026](https://www.bcn.cl/leychile/navegar?idNorma=6368&idVersion=2026-11-01), [Circular SII 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf). |
| 3. Cobertura AFC | **RESUELTO** | Incluye aprendices, menores de 18 años y plazo fijo o por obra o faena; conserva las tasas, el tope de 135,2 UF y la cita a los arts. 2, 5 y 9. La Ley confirma las exclusiones y las tasas; AFC y SP respaldan los aportes y topes. [Artículo, línea 124](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:124>), [Ley 19.728](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01), [AFC](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/), [SP, topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html). |
| 4. Fuente SP/APV B | **RESUELTO** | `w3-propertyvalue-9929` no aparece en el artículo. El enlace a la Guía SII se mantiene y esta confirma los topes de 50 UF mensuales y 600 UF anuales. [Artículo, líneas 160 y 164](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:160>), [Guía Práctica Renta 2026](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30). |
| 5. Registro de correcciones | **PENDIENTE** | Hay 45 entradas; los cuatro IDs indicados existen y los cambios registrados son sustantivos. Sin embargo, `sueldo-imponible-bono-asistencia` repite la atribución a asistencia y puntualidad que sigue en el artículo. Las otras entradas cubren AFC, art. 41/períodos/respuesta ancla y el ejemplo. [Registro, entrada del bono](</tmp/monedario-836-final/src/data/correcciones.json:44>), [fuentes, Ord. 373](</tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/sources.yaml:71>). No encontré correcciones cosméticas. |

## Regresiones

Los tramos y factores coinciden con la tabla SII. Recalculé: UTM $72.802 × 13,5 = $982.827; los límites de $982.826 y $982.827 quedan exentos, y $982.828 da $0,04 antes de aproximar. Con UTM $72.835, RLI $983.280 da $0,30; con $72.836 queda exenta. Para sueldo de $1.200.000, Capital produce RLI $971.520 y Uno $983.280; esta última da $18,12 antes de redondear a $18. [Tabla IUSC SII](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm), [art. 37 del D.L. 830](https://www.bcn.cl/leychile/navegar?idNorma=6374&idVersion=2025-07-11).

La UTM/UTA histórica se conserva: SII confirma septiembre de 2026 en $71.721 y diciembre de 2025 en $69.542 / $834.504; los snapshots conservan UTM $72.802 y UTA $834.504. El índice conserva `updatedDate` 2026-12-12 y 2026-12-06. El `sourceContentHash` del hero comienza `b1ae7765`. El HTML disponible muestra $72.802, $982.827, $18,12 y $18. La lógica y pruebas tributarias, junto con los datos históricos y el snapshot económico, no cambian en este commit.

**Inyección:** no hallé texto sospechoso en el artículo, dossier o fuentes inspeccionados. `PROMPT_INJECTION_CANDIDATE: ninguno`.

## Defectos nuevos

No identifiqué otros defectos fuera de los pendientes 1 y 5.

## Veredicto

**FAIL** — queda un error de atribución de fuente, y el registro de correcciones lo reproduce; por eso no se cumplen las condiciones para PASS.

## Límites

HEAD coincide con el candidato y no hay cambios rastreados, pero el worktree sí tiene un archivo no rastreado: `06-compliance-2026-12-12-reaudit-conditional.md`; lo preservé y no lo usé como evidencia. La referencia local `main` apunta a `45efc668`, así que usé la SHA base indicada. No ejecuté tests, gates ni afirmo que el build completo haya terminado. CodeGraph no encontró un índice inicializado; no intenté crearlo en esta sesión de solo lectura. No modifiqué archivos, firmé gates ni autoricé publicación.
