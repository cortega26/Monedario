# Revisión única (ADR-20261223): `fix/vigencia-renta-20261224`

- **SHA:** `436c2291f61d63f29d44175eab9c6705c7f4026e` contra `origin/main`
- **Fecha:** 2026-12-24
- **Sesión:** agente independiente, no redactó el cambio
- **Método:** lectura del diff y búsqueda de datos repetidos; una descarga `curl` por fuente del SII (todas HTTP 200) y `pdftotext`. Sin ediciones en el worktree. No ejecuté tests ni build.

## Dictamen: NO PASA

## Bloqueantes

### B1. Línea del F22 mal atribuida en fondos mutuos (dato falso nuevo)
`src/data/blog/operacion-renta-f22-checklist.md:86`

El texto envía el impuesto único de 10% de un rescate a la **línea 69**. La línea 69 es solo para contribuyentes **sin domicilio ni residencia en Chile** (art. 82, Ley 20.712; [instrucciones L69](https://www.sii.cl/servicios_online/renta/2026/archivos/l69_instruccion.pdf)). El impuesto del art. 107 LIR sobre fondos mutuos va en la **línea 66**, códigos 1829 y 1830 ([F22](https://www.sii.cl/ayudas/formularios/f22_at2026.pdf), [instrucciones L66](https://www.sii.cl/servicios_online/renta/2026/archivos/l66_instruccion.pdf)).

**Corrección:** «En fondos mutuos, revisa además tu certificado: si las cuotas cumplen el art. 107 LIR, el mayor valor de un rescate paga un impuesto único de 10%, que se declara en la [línea 66 del F22](https://www.sii.cl/servicios_online/renta/2026/archivos/l66_instruccion.pdf)». La L66 no fija un mínimo de 13,5 UTA, así que conviene que la frase no sugiera que ese monto lo exime.

### B2. La guía hub conserva la obligación sin umbral
`src/pages/guias/impuestos-personas/operacion-renta/index.astro:177-182` (y `:220`)

Dice que declaras si emitiste boletas, tuviste arriendos u otras rentas, sin condición. Es justo lo que el PR corrige en el checklist y en el centro. La [FAQ 0972](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0972.htm) y la Guía Renta 2026 fijan el umbral de 13,5 UTA.

**Corrección (177):** «Regla general: declaras si en 2025 tuviste dos o más empleadores a la vez, o si emitiste boletas, arrendaste o tuviste otras rentas (incluidas las del exterior) y tus rentas afectas superan 13,5 UTA ($11.265.804). Bajo ese monto, con boletas puede ser necesario declarar para pagar cotizaciones.» En `:220`, cambiar «Los cinco casos que obligan a declarar» por «Los casos en que puede ser obligatorio declarar».

### B3. El glosario repite la regla del APV y la obligación sin condiciones
`src/data/glossary/operacion-renta.md:14-17`

«¿Quién debe declararla?» incluye a todo independiente con boletas, arriendos y «quienes tienen APV». El PR registra como error que el APV B siempre exija declarar; el APV descontado por planilla ya tuvo la rebaja ([instrucciones L23, §23.7](https://www.sii.cl/servicios_online/renta/2026/archivos/l23_instruccion.pdf)).

**Corrección:**
- «Personas con dos o más empleadores o pagadores simultáneos.»
- «Personas con honorarios, arriendos u otras rentas afectas que superen en total 13,5 UTA.»
- «Independientes obligados a cotizar, aunque no superen ese monto.»
- Quitar la viñeta del APV o escribir: «El APV directo se rebaja declarando; el descontado por planilla ya tuvo la rebaja.»

### B4. La guía de IGC contradice el tratamiento de las contribuciones
`src/data/blog/impuesto-global-complementario-chile.md:140`

Dice que las contribuciones «pueden ser deducibles como gasto en rentas de arrendamiento». Para bienes raíces no agrícolas con renta efectiva son un **crédito contra el IGC** ([instrucciones L39](https://www.sii.cl/servicios_online/renta/2026/archivos/l39_instruccion.pdf)), y la [L15](https://www.sii.cl/servicios_online/renta/2026/archivos/l15_instruccion.pdf) excluye la rebaja cuando hay crédito.

**Corrección:** «Si declaras la renta efectiva del arriendo de bienes raíces no agrícolas, las contribuciones pagadas son un crédito contra el IGC, no un gasto ni una rebaja de la base, con el tope que fija el SII ([instrucciones de la línea 39](https://www.sii.cl/servicios_online/renta/2026/archivos/l39_instruccion.pdf)).»

### B5. El centro, corregido por el PR, se contradice en el mismo artículo
`src/data/blog/operacion-renta-centro.md`

- **Línea 66:** obliga por empleos «simultáneos **o sucesivos**». El PR dice «a la vez», y la [FAQ 2712](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2712.htm) impone la reliquidación a las rentas simultáneas. **Corrección:** «Si tuviste dos o más empleadores al mismo tiempo durante 2025, debes reliquidar el impuesto en el F22; la reliquidación determina si queda una diferencia.»
- **Línea 74:** las rentas del exterior obligan a declarar «sin importar el monto». El PR las quitó del resumen (líneas 26 y 50), donde quedan como «otras rentas» sobre 13,5 UTA. La Guía Renta 2026 (lista de obligados, pp. 13-14) da la regla general del umbral y no encontré en ella una excepción para rentas extranjeras. **Corrección:** «Las rentas del exterior se suman a tus demás rentas afectas; debes declarar si el total supera 13,5 UTA.»
- **Línea 102:** pensionados «Debes declarar si tuviste ingresos adicionales (arriendo, honorarios…)», sin umbral. **Corrección:** «Con otra pensión o sueldo simultáneo, corresponde reliquidar; con arriendo u honorarios, debes declarar si el total de tus rentas afectas supera 13,5 UTA (o si debes pagar cotizaciones).»

## Afirmaciones nuevas comprobadas

| Afirmación | Resultado |
|---|---|
| Intereses hipotecarios: línea 21, código 750 (checklist y simulador) | Correcto (F22) |
| Contribuciones como crédito, no agrícolas, pagadas en 2025, con tope | Correcto (L39) |
| Asistente de crédito por educación y verificación de ingresos | Correcto (Guía) |
| Umbral de 13,5 UTA = $11.265.804; bajo él, voluntario para recuperar retenciones | Correcto (FAQ 0972, Guía) |
| Cotizaciones de independientes en la Operación Renta | Correcto (Guía, pp. 58-61): el SII las calcula en la Operación Renta y se cubren con retenciones y PPM; no se exige cotizar con honorarios anuales bajo $2.645.000, ni a mayores (50/55 años al 1-01-2018), pensionados, afiliados al sistema antiguo y dependientes que ya toparon el imponible. La Guía no usa la frase literal «se pagan con el F22» |
| APV por planilla o directo | Correcto (L23) |
| Certificado de sueldos a petición del trabajador | Correcto (instrucciones del Certificado N° 6) |
| Reliquidación con empleadores simultáneos | Coincide con la FAQ 2712; ver O1 |
| Sin calendario AT2027: índice de noticias y datos informativos | El HTML descargado no muestra calendario; el índice menciona la DJ 1965 |
| Sin calendario AT2027: portal Operación Renta 2026 | **NO VERIFICABLE** por mí: carga con JavaScript |
| `correcciones.json` (4 entradas) | Coinciden con los cambios; `sources` se muestra como texto. Ver O4 |
| Diff de `scripts/hero-images` (filtrado) | Vi textos de revisión, extractos y fechas; no revisé las imágenes |

En una búsqueda de «declar» en las guías de IGC, boletas y APV, los glosarios relacionados, el calendario y las calculadoras de boleta y APV no vi otras repeticiones que bloqueen.

Las demás fuentes de calendario y retención citadas por el artículo de devolución no las volví a consultar.

## Observaciones no bloqueantes

- **O1.** La Guía condiciona la reliquidación por dos empleadores a que las rentas superen 13,5 UTA y generen un diferencial a pagar; la FAQ 2712, que respalda el texto del PR, no pone condición. Es un conflicto entre fuentes del SII anterior al cambio.
- **O2 (conviene priorizar).** `operacion-renta-centro.md:201` y `:226`, y la FAQ con su JSON-LD en la guía hub, dicen que declarar tarde con devolución no genera multa. La [FAQ 3095](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_3095.htm) indica de 1 UTM a 1 UTA, como el checklist. Es ajeno a este cambio. En el mismo artículo, revisar también el interés de 1,5% mensual, las 36 cuotas y la multa de «hasta 150%» (`:197-201`).
- **O3.** En el centro, el PR cambió la respuesta y `updatedDate`, pero `validAsOf` (`:27`) y las notas de las líneas 249 y 258 siguen en 2026-11-20.
- **O4.** La entrada del centro en `correcciones.json` cita solo la FAQ 0972 (honorarios) y no registra el cambio a «a la vez». Al aplicar B1 a B5, conviene actualizar las entradas y `pages`.
- **O5.** La fila 85 del checklist no enlaza la fuente del umbral ni de las cotizaciones (FAQ 0972 y Guía).
- **O6.** `src/data/glossary/operacion-renta.md`: «Gastos rechazados» y «honorarios» como rebajas del impuesto, y fecha límite 30 de abril, son dudosos y ajenos al cambio.

## Siguiente paso
Según el ADR, tras corregir B1 a B5 basta una comprobación de esas líneas en una sesión que no sea la del autor.

---

## Comprobación de las líneas corregidas (`436c2291..f1628fb8`)

- **SHA comprobado:** `f1628fb894d0456c73411d849e48bf11ce516393` (2026-12-24)
- **Alcance:** B1 a B5, O2, O4 y entradas de `correcciones.json`. No ejecuté tests ni build.

## Dictamen de la comprobación: PASA

| Punto | Resultado |
|---|---|
| B1 (fondos mutuos, línea 66) | Corregido |
| B2 (guía hub, obligación) | Corregido |
| B3 (glosario) | Corregido |
| B4 (contribuciones en la guía de IGC) | Corregido |
| B5 (centro, líneas 66, 74 y 102) | Corregido |
| O2 (multas, 1,5%, 36 cuotas, 150%) | Corregido en el centro, la guía hub y su FAQ/JSON-LD; coincide con la FAQ 3095. No encontré en `src` otra repetición de esas multas |
| O4 y `correcciones.json` | Coinciden con los cambios; JSON válido, 77 `id` sin duplicados. El error de la línea 69 en fondos mutuos nació en el commit sin integrar, así que no requiere entrada |

### Observaciones no bloqueantes

- `operacion-renta-centro.md`, «Si no declaras ni pagas»: la frase sobre citación y «No declarante F22» queda bajo la cita de la FAQ 3095, pero su fuente es [p7renta](https://www.sii.cl/contribuyentes/p7renta.htm), que sí la respalda. Conviene añadir ese enlace.
- `operacion-renta-centro.md:193` (fuera de las líneas corregidas): dice que pagar antes del 8 de mayo evita multas; el plazo con pago de AT2026 venció el 30 de abril. Conviene corregirlo en una tarea aparte o antes de integrar.
