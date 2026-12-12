# MathAuditAgent — informe independiente

**Alcance y corte.** Solo lectura sobre `src/data/blog/sueldo-imponible-chile.md`, `02-dossier.md` y `sources.yaml` de `/tmp/monedario-836-refresh`. Audité el *working tree diff* sobre la base `f04c9aa6eba3a0883306115d3c61bcb06c871ffc`; el `HEAD` entonces era `58e03b899e31210de3ad7010017e5cac99199813`, pero el árbol estaba sucio, por lo que no atribuyo estos resultados a un único commit. Fuentes primarias consultadas el **2026-12-12**.

## Resultados

- **PASS — UTM, UTA e ISC.** El SII publica para diciembre de 2026 UTM **$72.802** y UTA **$873.624** (= UTM × 12). Para diciembre de 2025 publica UTM **$69.542** y UTA **$834.504**; esta última corresponde al año comercial 2025 y al **AT2026**. La tabla del SII para AT2026 confirma el umbral anual de 13,5 UTA: **$11.265.804**. Por tanto, $873.624 no sustituye la UTA congelada de AT2026. [SII UTM/UTA 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm), [SII UTM/UTA 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm), [SII Renta AT2026](https://www.sii.cl/valores_y_fechas/renta/2026/personas_naturales.html)

  CodeGraph identifica `conversor-utm.astro` como consumidor del parámetro económico vigente que presenta la UTA; `operacion-renta.astro` consulta `TaxYearParameters` por año tributario, incluido AT2026 con UTA 834.504. El código de esos consumidores no cambia en el diff auditado. No corresponde sustituir esos valores de forma indiscriminada.

- **PASS — tramos y factores mensuales.** La tabla IUSC del SII para diciembre de 2026 confirma umbral exento **$982.827**, primer tramo afecto desde **$982.827,01** y tasa/factor **4%** con rebaja **$39.313,08**. También coinciden los siguientes tramos del artículo: cortes 13,5/30/50/70/90/120/310 UTM; tasas 4/8/13,5/23/30,4/35/40%; rebajas 0,54/1,74/4,49/11,14/17,80/23,32/38,82 UTM. [SII tabla IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm)

- **PASS — cotizaciones, comisiones y topes de 2026, con período explícito.** La Superintendencia de Pensiones confirma ahorro obligatorio AFP de **10%**, comisiones vigentes entre **0,46% y 1,45%**, Capital **1,44%** y Uno **0,46%**. Los topes del año son **90 UF** para AFP/salud y **135,2 UF** para AFC, vigentes para remuneraciones de febrero de 2026 en adelante y durante 2026. Salud corresponde a **7%** legal; el precio pactado de Isapre puede superarlo. [SP AFP y comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html), [SP topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html), [Superintendencia de Salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/)

- **CONDITIONAL — AFC por contrato.** Las tasas indicadas son correctas para trabajadores cubiertos por el Seguro: indefinido, 0,6% trabajador y 2,4% empleador; plazo fijo/obra, 3% empleador (2,8% CIC + 0,2% FCS); casa particular, 3% empleador (2,2% CIC + 0,8% FCS). La casa particular tiene además **1,11% CAI** de cargo del empleador, que no forma parte de ese 3% AFC. La elegibilidad y excepciones individuales no se pueden establecer solo por tipo de contrato. [AFC cotizaciones 2026](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/), [BCN Ley 19.728 arts. 5 y 9](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01)

- **CONDITIONAL — APV A.** Coinciden la ausencia de rebaja inmediata de base, bonificación de **15%** y tope anual de **6 UTM**. La ley limita la bonificación a los aportes destinados a adelantar o incrementar la pensión y, para cada año, a los aportes que en conjunto no superen diez veces las cotizaciones obligatorias del trabajador. La guía SII 2026 aclara que un retiro anticipado no tributa sobre el ahorro mismo, pero se devuelve a TGR el 15% del retiro desde la cuenta de bonificación. [BCN DL 3.500 arts. 20 L y 20 O](https://www.bcn.cl/leychile/navegar?idNorma=7147&idVersion=2026-09-01), [SII Guía Práctica Renta 2026 APV](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30)

- **PASS — APV B y combinación de regímenes.** La rebaja de base para IUSC/IGC y los límites de **50 UF mensuales** por descuento de planilla y **600 UF anuales** coinciden con LIR art. 42 bis. DL 3.500 art. 20 L permite elegir el otro régimen para aportes sucesivos y fija el máximo conjunto de aportes acogidos a uno u otro en 600 UF por año calendario. [BCN LIR art. 42 bis](https://www.bcn.cl/leychile/navegar?idNorma=6368), [BCN DL 3.500 art. 20 L](https://www.bcn.cl/leychile/navegar?idNorma=7147&idVersion=2026-09-01)

## Recalculo y sensibilidad del ejemplo

- **PASS — RLI $971.520:** `13,5 × 72.802 = 982.827`; queda exenta en diciembre. Con Capital, AFP totaliza $137.280, salud $84.000 y AFC $7.200: cotizaciones $228.480 y RLI $971.520.
- **PASS — RLI $983.280:** con Uno, AFP totaliza $125.520; cotizaciones $216.720 y RLI $983.280. Supera el umbral de diciembre en $453. Impuesto antes de redondeo: `$983.280 × 0,04 − $72.802 × 0,54 = $39.331,20 − $39.313,08 = $18,12`.
- **CONDITIONAL — límite dinámico:** en igualdad exacta con 13,5 UTM el impuesto es $0; el SII mantiene exento el límite inclusive. Para la RLI fija de $983.280 no existe UTM entera que produzca igualdad exacta (`983.280 / 13,5 = 72.835,555…`). Con UTM $72.835, el umbral sería $983.272,50 y el impuesto $0,30 antes de redondeo; con UTM $72.836, el umbral sería $983.286 y la RLI quedaría exenta. La fórmula aplicada fuera del tramo daría −$0,24, por lo que la advertencia nueva del artículo —comparar primero el umbral— es correcta. La RLI de $971.520 también cruza de exenta a afecta: UTM $71.965 deja el umbral en $971.527,50; UTM $71.964 lo baja a $971.514 y produce $0,24 antes de redondeo.

El líquido orientativo de $971.520 es correcto bajo las premisas del ejemplo: salud al 7%, contrato AFC cubierto e indefinido, sin otros descuentos y sin superar topes. No permite verificar el líquido real de una persona con un plan Isapre superior al 7%, otros descuentos o condiciones distintas.

## Hallazgo temporal y límites

**FAIL — etiqueta de vigencia para el contenido de diciembre.** `articleLead.validAsOf` y el aviso visible aún decían **2026-11-20**, mientras el ejemplo y tabla citan diciembre de 2026. La aritmética es correcta con fuentes consultadas el 2026-12-12, pero esas etiquetas no fechaban adecuadamente las cifras de diciembre; cambiar solo `validAsOf` dejaría el aviso visible desalineado.

**No verificable sin hechos individuales:** la imponibilidad concreta de un bono de asistencia según su diseño, la cotización real pactada de Isapre y la aplicación de AFC al vínculo de una persona. El beneficio efectivo de APV depende del régimen, aportes y destino de los fondos.

## Veredicto

**CONDITIONAL** para recertificar el artículo completo: los cálculos, tasas, topes y límites revisados pasan, con las condiciones descritas; la etiqueta temporal requiere consistencia antes de certificar vigencia. No evalué firma editorial humana ni publicación. No modifiqué archivos ni ejecuté pruebas.

## Cierre focalizado de la observación temporal — 2026-12-12

La primera lectura marcó como **FAIL** que el aviso “Información vigente al
2026-11-20” parecía abarcar también el ejemplo calculado con UTM de diciembre.
El texto visible ahora dice “Última revisión normativa general: 2026-11-20” y
fecha por separado el ejemplo IUSC como diciembre de 2026. Esto corrige esa
ambigüedad del encabezado. `articleLead.validAsOf` permanece en 2026-11-20; no
se certifica la vigencia de todo el artículo. El informe completo no recibió
una reauditoría de extremo a extremo sobre el diff final y conserva su veredicto
**CONDITIONAL**. `check:editorial-timeliness` sigue fallando hasta la decisión
humana sobre esa fecha.

## Reauditoría de delta APV A — 2026-12-12

**Veredicto de este delta: PASS; no quedan residuales en las dos frases
revisadas.** La lectura independiente del texto actualizado confirma que el
límite de 6 UTM se valoriza con la UTM vigente al 31 de diciembre del año del
ahorro, conforme al art. 20 O del D.L. 3.500. La frase de retiro se limita a
retiros antes de cumplir la edad de pensión; la Guía Práctica Renta 2026 del
SII, pp. 30–31, respalda que el capital no tributa, la rentabilidad sí tributa
y se informa en el Formulario 22, y que la administradora devuelve a TGR el
15% del retiro desde la cuenta de bonificaciones, hasta el saldo disponible.

Fuentes reabiertas el 2026-12-12:

- [BCN, D.L. 3.500, art. 20 O, versión 2026-09-01](https://www.bcn.cl/leychile/navegar?idNorma=7147&idVersion=2026-09-01).
- [SII, Guía Práctica Renta 2026, pp. 30–31](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30).

La reauditoría solo cubre estas precisiones APV. No cambia el veredicto
**CONDITIONAL** del informe completo ni constituye firma de HumanEditor o
autorización de publicación.
