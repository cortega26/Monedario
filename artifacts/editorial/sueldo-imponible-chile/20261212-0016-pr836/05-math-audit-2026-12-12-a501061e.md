# MathAuditAgent — informe independiente final

## Expediente de ejecución

- Rol: MathAuditAgent.
- Modelo: OpenAI GPT-6 Luna (`gpt-6-luna`), Codex CLI 0.173.0.
- Sesión: nueva, efímera (`--ephemeral`), sin persistencia y sin contexto de redacción.
- Candidato auditado: `a501061ea43e892bc642a4c516489c451287e33f`, árbol limpio (`git status --porcelain` vacío al iniciar).
- Base: `main@76d160f4` (`76d160f49ca0cda16597e74c625e5eb4f94545da`).
- Fecha: 2026-12-12.
- Comando: `codex exec --sandbox read-only --ephemeral --skip-git-repo-check -C /tmp/monedario-836-final ...`.
- Alcance: artículo, fuentes, correcciones, snapshots, índice, artículo de control UTM, HTML renderizado y huellas de hero.
- Historial: `05-math-audit-2026-12-12-initial.md` (CONDITIONAL + delta APV PASS); `05-math-audit-2026-12-12-full-fail.md` (FAIL sobre `f330b0c4`; dos defectos cerrados en `a501061e`). Este último informe se incorporó al expediente después de la auditoría final, que por eso usó `05-math-audit.md` como antecedente.
- Nota de lectura: la referencia del preámbulo a `45efc668` alude a la rama local `main` del worktree, que está detrás de `origin/main`; la base auditada es `76d160f4`.
- Fuentes primarias: SII UTM/UTA 2026 y 2025; SII IUSC 2026; Circular SII 42/2026; SII AT2026; Superintendencia de Pensiones (topes y comisiones); Superintendencia de Salud; BCN Ley 19.728, D.L. 3.500 y LIR art. 42 bis; Guía Práctica Renta 2026; D.L. 830 art. 37.
- Veredicto: **PASS**.

---

# MathAuditAgent — PASS

**Estado:** auditoría independiente terminada, solo lectura. No es una decisión de publicación ni una firma de HumanEditor.
**Candidato:** `a501061ea43e892bc642a4c516489c451287e33f` — árbol limpio.
**Base:** `main@76d160f4` resuelve a `76d160f49ca0cda16597e74c625e5eb4f94545da`, y es el *merge-base* del candidato. El `main` local ya avanzó a `45efc668`; eso no cambia la base auditada.
**Fecha y sesión:** 2026-12-12; GPT-6, sesión nueva y efímera.
**Alcance:** artículo, fuentes, correcciones, snapshots, índice, control UTM, HTML renderizado y huellas de hero. El informe `05-math-audit-2026-12-12-full-fail.md` no existía en el worktree al iniciar esta sesión; `05-math-audit.md` se trató solo como antecedente, no como prueba.

## Tabla de auditoría

| Afirmación / número | Fuente primaria | Recálculo / trazabilidad | Resultado | Nota |
|---|---|---|---|---|
| Ocho tramos IUSC y rebajas | [Tabla IUSC SII 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | Exento hasta 13,5 UTM; luego `>13,5–30` al 4%/0,54; `>30–50` al 8%/1,74; `>50–70` al 13,5%/4,49; `>70–90` al 23%/11,14; `>90–120` al 30,4%/17,80; `>120–310` al 35%/23,32; sobre 310 al 40%/38,82. Multiplicados por UTM $72.802, los topes y rebajas coinciden con la tabla del SII. | **VERIFICADO** | Los extremos quedan definidos por la nota bajo la tabla en [el artículo](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:139). |
| Bordes oficiales de diciembre | [SII, diciembre 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | Exento hasta $982.827,00; primer afecto $982.827,01; siguiente tramo hasta $2.184.060,00. La nota hace inclusivo el tope exento y excluye el límite inferior de cada tramo afecto. | **VERIFICADO** | Coherente con la tabla oficial y con la lectura de extremos del artículo. |
| Ejemplo de diciembre: $18,12 | [SII, tabla IUSC](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) y [UTM SII 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) | `13,5 × 72.802 = 982.827`; `983.280 × 0,04 − 72.802 × 0,54 = 39.331,20 − 39.313,08 = 18,12`. | **VERIFICADO** | La ubicación y el mes están expresos; el artículo dice correctamente “antes del redondeo”. |
| Redondeo legal | [DL 830, art. 37](https://www.bcn.cl/leychile/navegar?idNorma=6374) | La aproximación a pesos desprecia fracciones menores a $0,50 y sube las de $0,50 o más. Bajo esa aproximación, $18,12 → $18. | **VERIFICADO** | La frase “antes del redondeo” describe correctamente el cálculo de $18,12. |
| AFC, cobertura y topes | [Ley 19.728](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01), [AFC Chile](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/) y [SP, topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) | Indefinido cubierto: trabajador 0,6%, empleador 2,4%; plazo fijo/obra: trabajador 0%, empleador 3%; casa particular: trabajador 0% AFC, empleador 3% AFC; tope AFC 135,2 UF. Ejemplo: `$1.200.000 × 0,006 = $7.200`. | **VERIFICADO** | AFC lista además CAI de AFP de 1,11% para casa particular, aparte del 3% AFC. El artículo no detalla esa cuenta, pero identifica expresamente el 3% como AFC y no lo presenta como costo patronal total. |
| APV A y B | [DL 3.500, arts. 20 L y 20 O](https://www.bcn.cl/leychile/navegar?idNorma=7147&idVersion=2026-09-01), [Guía SII Renta 2026, pp. 30–31](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30), [LIR, art. 42 bis](https://www.bcn.cl/leychile/navegar?idNorma=6368) | A: bonificación 15%, destino a adelantar o incrementar pensión, tope de 6 UTM valorizado al 31-12 y aportes elegibles hasta 10× cotizaciones obligatorias; retiro antes de edad de pensión: capital no tributa, rentabilidad sí, y se devuelve a TGR 15% del retiro o el saldo disponible. B: 50 UF mensuales por planilla o 600 UF anuales; se puede alternar A/B y el límite conjunto es 600 UF por año calendario. | **VERIFICADO** | Coincide con [el artículo](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:149). |
| Ejemplos históricos UTM/UTA | [SII UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm), [SII UTM 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm), [SII Personas Naturales AT2026](https://www.sii.cl/valores_y_fechas/renta/2026/personas_naturales.html) | Septiembre: UTM $71.721; `13,5 × 71.721 = $968.233,50`; los cortes en pesos de la tabla del artículo UTM son los múltiplos correctos. `6 × 69.542 = 417.252`; `13,5 × 834.504 = 11.265.804`. | **VERIFICADO** | La UTA $834.504 corresponde a diciembre de 2025/AT2026; la UTA mensual de diciembre 2026 ($873.624) no la sustituye. |
| Snapshots, token e HTML | Snapshots locales y [tabla SII UTM 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) | `expectedValue=72802`; UTM es 72.802 en ambos snapshots; el HTML muestra `$72.802` y los importes del ejemplo, sin tokens `[[utm…]]` sin resolver. | **VERIFICADO** | El snapshot económico registra UF $41.525,97 al 12-12; el snapshot editorial conserva UF $41.517,96 al 11-12. El artículo no convierte UF a pesos, por lo que esa diferencia no invalida sus afirmaciones. |

## Cierre de los defectos previos

- **AFC: RESUELTO.** [El artículo](/tmp/monedario-836-final/src/data/blog/sueldo-imponible-chile.md:116) limita la tasa del 0,6% a trabajadores cubiertos, explicita que cobertura y excepciones dependen del vínculo y condiciona el ejemplo. La entrada `sueldo-imponible-afc-cobertura` está en [correcciones.json](/tmp/monedario-836-final/src/data/correcciones.json:24), con fecha 2026-12-12, página correcta y campos `wrong`, `fixed`, `affected`, `sources` y `prevention` presentes.
- **Extremos IUSC: RESUELTO.** La nota bajo la tabla aclara que el tope exento es inclusivo y que el límite inferior de cada tramo afecto se excluye. La entrada `sueldo-imponible-ejemplo-isc-diciembre-2026` registra esa precisión y el ejemplo fechado en diciembre ([correcciones.json](/tmp/monedario-836-final/src/data/correcciones.json:44)).

## Sensibilidad y bordes

- Con UTM $72.802, `13,5 UTM = $982.827`: esa igualdad queda exenta; RLI $982.826 también. La tabla SII muestra $982.827,01 como primer monto afecto; para RLI entera, $982.828 entra al tramo del 4% y genera $0,04 antes de redondear, que queda en $0.
- Con UTM $72.835, el umbral es $983.272,50. RLI $983.280 queda $7,50 sobre el límite: $0,30 antes de redondeo. Con UTM $72.836, el umbral sube a $983.286 y la misma RLI queda exenta; la fórmula aplicada fuera del tramo daría −$0,24, por lo que la advertencia de comparar primero con la tabla es correcta.
- En el ejemplo de diciembre, el exceso de $453 y el impuesto de $18,12 son correctos.

## Regresiones derivadas, defectos y límites

- `correcciones.json` contiene 41 entradas; validación estructural de campos, tipos, fechas e IDs: sin hallazgos. Las tres entradas del 12-12 documentan cambios materiales; no encontré una corrección cosmética nueva.
- El índice coincide con los `updatedDate`: sueldo imponible 2026-12-12 y UTM 2026-12-06. Los resúmenes reflejan el contenido. El prefijo de comentario `<! markdownlint disable MD013` del resumen de sueldo ya estaba en la base.
- La huella activa `04593e…2caaa1` coincide en manifest, brief, prompt y ficha activa de revisión de assets. El hash distinto `0f3242…8ba537` está en el historial, no en la ficha activa.
- En el material revisado no encontré texto sospechoso que amerite etiquetar `PROMPT_INJECTION_CANDIDATE`.

**Defectos:** no encontré errores aritméticos ni afirmaciones materiales no respaldadas dentro del alcance. No se modificaron archivos ni se marcaron gates humanos. **Veredicto MathAudit: PASS**; no implica autorización de publicación ni firma de HumanEditor.

---

## Registro del orquestador

- El informe completo anterior (`05-math-audit-2026-12-12-full-fail.md`) detectó dos defectos en `f330b0c4`: falta de registro de la corrección material de AFC y ambigüedad de los bordes de la tabla IUSC.
- Ambos se corrigieron en `a501061e` con cambios mínimos: entrada `sueldo-imponible-afc-cobertura` en `correcciones.json`; nota «Lectura de los tramos» y precisión en la entrada `sueldo-imponible-ejemplo-isc-diciembre-2026`.
- Este informe final se emitió sobre `a501061e`, árbol limpio. El contenido auditado no cambió después.
- `humanSignoff` permanece `null`; este informe no es firma humana ni autorización de publicación.
