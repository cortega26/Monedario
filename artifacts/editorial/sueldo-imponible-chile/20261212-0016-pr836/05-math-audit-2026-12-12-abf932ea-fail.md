# Reauditoría adversarial — MathAuditAgent

- **Status:** `FAIL`
- **Candidato:** `abf932ea011ad8a5adf08ce28e551333e5567b9d`; árbol limpio.
- **Base:** `main@76d160f4`, verificada como merge-base. La referencia local `main` apunta a `45efc668`.
- **Fecha / modelo / sesión:** 2026-12-12; GPT-6; sesión nueva y efímera.
- **Alcance:** artículo, auditorías previas, dossier y fuentes, correcciones, snapshots, índice, artículo UTM, HTML construido y cuatro registros de hero. Fuentes oficiales consultadas durante esta auditoría. Solo lectura; no ejecuté pruebas ni modifiqué archivos.

## Tabla de auditoría

| Afirmación / número | Fuente primaria | Recálculo / trazabilidad | Resultado | Nota |
|---|---|---|---|---|
| Art. 41 CT define remuneración y exclusiones; cada régimen fija su base | [Código del Trabajo, art. 41](https://www.bcn.cl/leychile/navegar?idNorma=207436); [D.L. 3.500](https://www.bcn.cl/leychile/navegar?idNorma=7147&idVersion=2026-09-01); [Ley 19.728](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01); [LIR](https://www.bcn.cl/leychile/navegar?idNorma=6368) | La reformulación de la definición legal distingue el concepto de remuneración de las bases de AFP/salud, AFC e ISC. | **VERIFICADO** | D1 correcto en [el artículo, § definición](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:82>). |
| Fuentes específicas para topes, comisiones, salud y AFC | [SP, topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html); [SP, comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html); [Superintendencia de Salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/); [AFC](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/) | Los cuatro enlaces del artículo llegan a páginas temáticas con tasas y reglas pertinentes; no encontré raíces genéricas en esas reglas críticas. | **VERIFICADO** | D2 correcto. |
| AFC: cobertura, excepciones, 11 años/cotización 133, 0,8% FCS, CAI 1,11%, tope 135,2 UF | [Ley 19.728, art. 2](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01); [AFC, cotizaciones](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/); [SP, topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) | AFC confirma el tope 135,2 UF, el 0,8% posterior a 11 años/133 cotizaciones y la CAI separada de 1,11%. La ley excluye pensionados **salvo** pensión por invalidez parcial **o** trabajador/a de casa particular. | **ERROR** | El artículo excluye a todo pensionado que no sea TCP; omite invalidez parcial. La página de AFC también omite esa excepción legal. Véase [artículo, AFC](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:124>) y [registro AFC](</tmp/monedario-836-final/src/data/correcciones.json:84>). |
| Bono de asistencia y puntualidad | [Ord. DT N° 373](https://www.dt.gob.cl/legislacion/1624/w3-article-111004.html); [Código del Trabajo, art. 41](https://www.bcn.cl/leychile/navegar?idNorma=207436) | El Ord. trata un bono pactado, fijo en dinero, condicionado a asistencia/puntualidad, y lo incluye en la base de horas extraordinarias. El art. 41 excluye devoluciones de gastos y beneficios familiares legales. | **VERIFICADO** | D4 resuelto con ese alcance; el Ord. trata un caso concreto, no cualquier diseño de bono. El artículo conserva la distinción en [línea 100](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:100>). |
| Topes y tasas 2026; efecto del tope 90 UF en ISC | [SP, topes](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html); [SP, comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html); [Superintendencia de Salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/) | 90 UF limita AFP/salud y 135,2 UF AFC; rigen para remuneraciones desde febrero y durante 2026. Capital 1,44%, Uno 0,46%; la cotización legal de salud es 7%. | **VERIFICADO** | El artículo distingue el tope de cotizaciones de la renta afecta al ISC. D5 resuelto. |
| Regímenes agrícolas, taxis y reliquidación por varios empleadores | [Circular SII 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf); [LIR, art. 47](https://www.bcn.cl/leychile/navegar?idNorma=6368) | La Circular fija tasa agrícola de 3,5% sobre el excedente de 10 UTM ($728.020 en diciembre); el impuesto taxi equivale a 3,5% de 2 UTM ($5.096). El art. 47 exige simultaneidad y no obliga a reliquidar si no resulta mayor impuesto. | **ERROR** | El artículo llama ambos conceptos “rebaja” y generaliza la reliquidación a quienes reciben rentas de más de un empleador. Véase [línea 153](</tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:153>). |
| APV B: retiro anticipado del 15% | [Guía Práctica Renta 2026, p. 31](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=31) | La guía confirma la retención del 15% del retiro que no se destina a anticipar o mejorar la pensión. | **VERIFICADO** | El texto y su registro de corrección coinciden. |
| Ejemplo IUSC y redondeo legal | [SII, tabla IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm); [D.L. 830, art. 37](https://www.bcn.cl/leychile/navegar?idNorma=6374) | `$983.280 × 0,04 − $72.802 × 0,54 = $18,12`; el art. 37 permite aproximar a pesos, por lo que resulta $18. | **VERIFICADO** | D7 resuelto; la CAI figura separada de AFC en el desglose. |
| `articleLead.answer` y RLI | [LIR, arts. 42–43](https://www.bcn.cl/leychile/navegar?idNorma=6368); [SII, tabla IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | La respuesta usa correctamente la RLI y el umbral inclusivo de 13,5 UTM; no introduce una cifra errónea. | **VERIFICADO** | D10 resuelto. |
| Tasas, tramos y valores históricos | [SII, IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm); [UTM 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm); [UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm); [AT2026](https://www.sii.cl/valores_y_fechas/renta/2026/personas_naturales.html) | Factores y rebajas coinciden; los valores UTM/UTA históricos también. | **VERIFICADO** | Detalle abajo. |

## Cierre del delta D1–D8/D10

| Hallazgo | Estado | Evidencia |
|---|---|---|
| D1 | **RESUELTO** | El art. 41 ya no recibe la atribución de fijar todas las bases. |
| D2 | **RESUELTO** | Enlaces específicos y correctos para topes, comisiones, salud y AFC. |
| D3 | **NUEVO DEFECTO** | Falta la excepción legal de pensión por invalidez parcial. 11 años/133, 0,8%, CAI 1,11% y tope 135,2 UF sí coinciden. |
| D4 | **RESUELTO** | Criterio de contraprestación y exclusión de reembolso/beneficio legal. |
| D5 | **RESUELTO** | Períodos y topes 2026 correctos; 90 UF no limita el ISC. |
| D6 | **NUEVO DEFECTO** | “Rebaja” distorsiona los regímenes; falta limitar la reliquidación a rentas simultáneas y considerar la excepción de no mayor impuesto. |
| D7 | **RESUELTO** | $18,12 → $18; CAI separada. |
| D8 | **RESUELTO** | El borrador y el artículo coinciden en contenido; la diferencia observada es formato de la tabla. |
| D10 | **RESUELTO** | Respuesta rápida correcta en RLI y exención. |

## Núcleo aritmético y sensibilidad

- UTM diciembre: $72.802; `13,5 × 72.802 = $982.827`, exento inclusive. El SII publica el primer monto afecto en $982.827,01. Para RLI entera: $982.826 exenta; $982.828 entra al 4% y produce $0,04 antes del redondeo.
- Tramos y rebajas: 4%/0,54; 8%/1,74; 13,5%/4,49; 23%/11,14; 30,4%/17,80; 35%/23,32; 40%/38,82. Los límites, tasas y factores coinciden con la tabla SII.
- Con UTM $72.835, umbral $983.272,50; RLI $983.280 produce $0,30 antes del redondeo. Con UTM $72.836, umbral $983.286; la misma RLI queda exenta; aplicar la fórmula fuera del tramo daría −$0,24.
- Ejemplo: AFP Capital `$137.280` + salud `$84.000` + AFC `$7.200` = `$228.480`; RLI `$971.520`. AFP Uno reduce cotizaciones a `$216.720` y eleva la RLI a `$983.280`; exceso sobre umbral `$453`; impuesto `$18,12`.
- Histórico UTM/UTA: septiembre 2026 `$71.721`; AT2026 `13,5 × $834.504 = $11.265.804`; UTA mensual diciembre 2026 `$873.624`.
- Ambos snapshots conservan UTM `$72.802`; UF económica `$41.525,97` y UF editorial `$41.517,96`. El artículo no convierte UF a pesos.

## Regresiones derivadas

- El HTML local muestra UTM `$72.802`, umbral `$982.827`, nota de bordes y el cálculo `$18,12` → `$18`; no encontré tokens `[[…]]` sin resolver. [HTML construido](</tmp/monedario-836-final/dist/posts/sueldo-imponible-chile/index.html:225>)
- Índice: fechas `2026-12-12` y `2026-12-06` coinciden con ambos artículos. El prefijo `<! markdownlint…` del resumen de sueldo es **D9 preexistente**; el índice no cambió desde `a501061e`. [Índice](</tmp/monedario-836-final/context/published-articles-index.json:850>)
- `correcciones.json` contiene 44 registros; art. 41, bono, APV B, AFC y ejemplo IUSC tienen registros materiales. No observé entradas cosméticas entre los registros de este artículo.
- La huella de contenido `e9d4d2…50770a3` coincide en manifest, brief, prompt y revisión activa del hero.
- El artículo UTM no cambió respecto de `a501061e`; las cifras históricas verificadas no muestran regresión.
- No encontré `PROMPT_INJECTION_CANDIDATE` en los textos locales revisados ni en las fuentes oficiales consultadas.

## Defectos y límites

1. **Alta — AFC, artículo línea 124 y corrección línea 84.** La exclusión general para pensionados omite invalidez parcial. Corrección mínima: enumerar ambas excepciones legales —pensión por invalidez parcial y TCP— y limitar “el empleador no cotiza” a pensionados efectivamente excluidos.
2. **Alta — regímenes especiales, artículo línea 153.** Sustituir “rebaja especial/fija” por las tasas y montos de impuesto de la Circular. Añadir que art. 47 exige simultaneidad y que no hay obligación de reliquidar si no resulta mayor impuesto.
3. **Menor — trazabilidad.** El dossier dice que extractos y URLs están en `sources.yaml`, pero ese archivo no registra Ord. DT 373, Circular 42 ni D.L. 830 art. 37, pese a que el artículo los cita. Añadir esos enlaces, fecha de consulta y extractos usados. [Dossier](</tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/02-dossier.md:39>) · [sources.yaml](</tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/sources.yaml:1>)

**Veredicto MathAudit: `FAIL`**, por los defectos materiales D3 y D6. El archivo solicitado `06-compliance.md` no existe en este commit; solo está el informe bloqueado, que declara que no se completó ComplianceAgent. [Informe disponible](</tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/06-compliance-2026-12-12-blocked.md:1>). No es decisión de publicación ni firma de HumanEditor.
