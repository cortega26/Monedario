# Reauditoría delta de cierre — MathAuditAgent

**Status: FAIL**
**Candidato:** `f90e7d50549aafd8f0e84dcc47deb741aac5b289` — worktree limpio.
**Base:** `main@76d160f4` (merge base verificado).
**Fecha:** 2026-12-12. **Modelo/sesión:** GPT-6 Codex; sesión nueva, efímera y de solo lectura. El modelo de redacción no consta en los artefactos.
**Alcance:** artículo, informe FAIL disponible, dossier, fuentes, correcciones, HTML local y archivos de portada. No firmo gates humanos ni autorizo publicación.

## Cierre delta

| Defecto anterior | Estado | Evidencia |
|---|---|---|
| AFC excluía a todos los pensionados salvo TCP | **RESUELTO** | El artículo ahora incluye invalidez parcial y TCP. Coincide con el art. 2 vigente: “los pensionados, salvo que… la pensión se hubiere otorgado por invalidez parcial o se trate de trabajadores de casa particular”. [Ley 19.728, BCN](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01); [artículo, línea 124](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:124). |
| IUSC: “rebajas” incorrectas y extensión del art. 47 a rentas no simultáneas | **RESUELTO** en esos dos puntos | Se quitaron las etiquetas “rebaja especial/fija” y la nota limita la regla a rentas simultáneas. La condición legal restante se detalla en **Defectos nuevos**. |
| Faltaban fuentes de trazabilidad | **RESUELTO** | `sources.yaml` registra DT Ord. 373/2017, Circular 42/2026, D.L. 830 art. 37 y Ley 19.728 art. 2 con URL y evidencia; el dossier los menciona. `correcciones.json` tiene 45 entradas e incluye la corrección de regímenes especiales. [Fuentes](/tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/sources.yaml:71), [dossier](/tmp/monedario-836-final/artifacts/editorial/sueldo-imponible-chile/20261212-0016-pr836/02-dossier.md:52), [correcciones](/tmp/monedario-836-final/src/data/correcciones.json:127). El Ord. DT sí trata un bono condicionado a asistencia y puntualidad como remuneración imponible. [DT Ord. 373/2017](https://www.dt.gob.cl/legislacion/1624/w3-article-111004.html). |

## Auditoría breve

| Afirmación / número | Fuente | Recálculo | Resultado |
|---|---|---|---|
| Tramos IUSC de diciembre; 13,5 UTM inclusivo | [Tabla SII 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | Con UTM $72.802: 13,5 = $982.827; 30 = $2.184.060; 50 = $3.640.100; 70 = $5.096.140; 90 = $6.552.180; 120 = $8.736.240; 310 = $22.568.620. Tasas y factores del artículo coinciden con la tabla. | **VERIFICADO** |
| Igualdad, ±$1 y sensibilidad UTM | SII tabla; [D.L. 830 art. 37](https://www.bcn.cl/leychile/navegar?idNorma=6374) | $982.827 da $0; $982.826 queda exento; $982.828 da $0,04 antes de redondear y $0 final. Con UTM $72.835, RLI $983.280 da $0,30; con UTM $72.836, el umbral es $983.286 y esa RLI queda $6 debajo. | **VERIFICADO** |
| Cotizaciones y RLI del ejemplo | [SP: AFP](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html); [SuperSalud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/); [AFC](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/) | Capital: $137.280 + $84.000 + $7.200 = $228.480; RLI $971.520. Uno: $125.520 + $84.000 + $7.200 = $216.720; RLI $983.280. Impuesto: $18,12 → $18, conforme al redondeo bajo 50 centavos del art. 37. | **VERIFICADO** |
| AFC: 11 años/133, FCS 0,8%, CAI 1,11%, tope 135,2 UF | [AFC Chile](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/); [SP topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) | Las tasas, la cotización N.º 133, el 0,8% posterior, CAI y tope coinciden con las fuentes oficiales. | **VERIFICADO** |
| Regímenes agrícolas y taxis | [Circular SII 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf) | 10 × $72.802 = $728.020; 3,5% de 2 × $72.802 = $5.096,14, que redondea a $5.096. | **VERIFICADO** |

## Regresiones

- **HTML local:** contiene $72.802, $982.827, $18,12, $18, la nota de bordes y los pasajes corregidos de AFC/IUSC. También muestra `dateModified` 2026-12-12. [HTML](/tmp/monedario-836-final/dist/posts/sueldo-imponible-chile/index.html). Los fragmentos auditados reflejan el delta, pero `dist/` no contiene evidencia que lo ate exactamente al SHA candidato.
- **Fechas e históricos:** el artículo auditado conserva `updatedDate` 2026-12-12 y el artículo UTM conserva 2026-12-06. Los snapshots mantienen UTM $72.802 y UTA $834.504; la UTA mensual de diciembre de 2026 es $873.624. Coinciden con las tablas SII de [2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) y [2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm).
- **Correcciones y portada:** registro de 45 entradas y nueva corrección IUSC presente. El hash del AVIF coincide con el manifest (`c247110f…`); el hash de contenido activo `79c1c4af…` está sincronizado en los manifiestos/revisión de portada y la revisión actual figura aceptada.
- **Inyección:** no detecté texto sospechoso que amerite `PROMPT_INJECTION_CANDIDATE`.

## Defectos nuevos

1. **Material — art. 47 LIR:** el artículo dice que quienes reciben rentas simultáneas “deben reliquidar anualmente” y condiciona solo el pago. El art. 47 dispone que, si no resulta mayor impuesto, el contribuyente “no estará obligado a realizarla”. La frase actual, también presente en el HTML, conserva una obligación general falsa; la corrección de `correcciones.json` describe mejor la condición que el artículo. [Artículo, línea 153](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:153); [LIR, art. 47](https://www.sii.cl/normativa_legislacion/leyimpuestoalarenta.pdf).
2. **Menor — atribución AFC incompleta:** el texto de la excepción está bien, pero la cita visible dice solo “arts. 5 y 9”; la entrada AFC de `correcciones.json` también omite el art. 2. Además, la página AFC enlazada señala solo TCP como excepción para pensionados y omite invalidez parcial. La fuente legal primaria confirma ambas excepciones; falta atribuirlas visiblemente al art. 2. [Artículo, línea 124](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:124); [corrección AFC](/tmp/monedario-836-final/src/data/correcciones.json:84).

## Veredicto

**FAIL.** El artículo mantiene una obligación de reliquidar que el art. 47 no impone cuando no resulta mayor impuesto. Esto es un veredicto de auditoría, no una decisión de publicación.

## Límites de verificabilidad

No ejecuté build ni pruebas, para respetar el alcance de solo lectura. El `dist/` es una observación local sin prueba de correspondencia exacta con `f90e7d50` ni de runtime público. La independencia del modelo de redacción no puede confirmarse con los artefactos disponibles. No firmé ni marqué gates humanos.
