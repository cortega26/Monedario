# Revisión única del PR #888 (`fix/cierre-individual-13`)

- **SHA revisado:** `c22c341f` (merge de `origin/main` en la rama)
- **Base:** `origin/main` en `a7aadd42`
- **Fecha:** 2026-12-23
- **Norma aplicada:** `ADR-20261223-revision-unica-correcciones.md` (puntos 3 y 4) y `NORMA_YMYL.md`
- **Veredicto: FAIL** (6 bloqueos)

## Resumen

No encontré errores aritméticos en los textos que el PR cambia. Las ocho correcciones nuevas describen cambios que sí están en los artículos.

El FAIL viene de las calculadoras. La de APV calcula mal en dos casos, muestra dos respuestas distintas a una misma pregunta y conserva una regla de retiro que el PR corrige en el artículo. La de reajuste de arriendo repite dos afirmaciones que el PR corrige, y la guía de sueldo imponible presenta la retención del 15 % como si fuera el impuesto del retiro. Los problemas de cálculo ya existían en `main`, pero el ADR bloquea funciones rotas presentes en una página que el PR corrige.

Depósito a plazo no se revisó. No hice una comparación específica entre ese artículo y los textos del PR.

## Método

Soy un subagente lanzado por una sesión de integración, que actualizó la rama con `main` y redactó mis instrucciones. No escribí los cambios revisados. No tuve la conversación del autor.

- Copia limpia en `/tmp/claude-1000/revision-888/wt` (worktree en `c22c341f`). No modifiqué código ni contenido, no hice commit ni push y no comenté en GitHub. No marqué compuertas.
- Cálculos con código propio: `/tmp/claude-1000/revision-888/scripts/calc.py`.
- Navegador: Chromium de Playwright sobre `astro preview` local, a 1280 y 390 px, con comprobaciones automáticas del DOM, texto y eventos. Abrí cinco capturas a 390 px (la parte superior de la calculadora APV y las tablas de APV, IPC, UF y arriendo); las demás capturas no las abrí. Scripts `b.cjs` a `i.cjs` y `motor.py`. Detuve los servidores que inicié.
- Expedientes `docs/editorial/audits/cierre-*` y `vigencia-cinco-*`: usados solo para buscar hallazgos abiertos.

### Comandos

```
git fetch origin
git diff origin/main...c22c341f
pnpm install --frozen-lockfile --prefer-offline
pnpm build                          # OK; 334 HTML, 0 enlaces internos rotos
pnpm run check:correcciones         # OK, 68 entradas
pnpm exec vitest run                # 238 archivos; 2490 pasan, 1 omitido
curl / pdftotext sobre fuentes BCCh, SII e INE
```

### Fuentes contrastadas

| Fuente | Resultado |
| --- | --- |
| BCCh, ficha UF | Índice de reajustabilidad, período 10 al 9, media geométrica, días 8 y 9, capítulo II.B.3, cajas y aseguradoras, libre convención: coincide |
| SII, Circular 51, p. 16 | 50 UF por planilla y 600 UF anuales menos planilla para dependientes: coincide |
| SII, Guía Renta 2026, pp. 30–31 | 15 % del retiro o saldo si es menor; rentabilidad tributa; retención del 15 %: coincide |
| SII, UF 2026 | 3 de agosto: $40.844,79: coincide |
| SII, Impuesto de Segunda Categoría 2026 | Tramo del 23 % sobre 70 UTM: coincide |
| INE, metodología 2023 | Tabla 4 (página impresa 28), 22,15348 % y §8.1.4: coincide |
| DL 3.500, arts. 20 L y 20 O | 600 UF conjuntas, cambio de régimen, 6 UTM al 31 de diciembre, 10 veces las cotizaciones del mismo año, depósito anual: coincide |
| LIR, art. 42 bis N° 1 a 3 | Topes, UF de cada fecha, factor 1,1 más 3 puntos, excepciones, retención: coincide |
| Código Civil, arts. 1545 y 1956 | Fuerza del contrato y renovación hasta tres meses: coincide |
| Ley 18.101 | No pude leer el texto (ver límites) |

Los textos de BCN salen de la caché local `output/validation/bcn-cache/` del repositorio principal, con fechas de septiembre (17 y 19).

## Bloqueos

### B1. La calculadora APV calcula con $1,5 cuando se escribe el ejemplo «1.500.000»

- **Dónde:** `src/pages/calculadoras/apv.astro`, campos `sueldo`, `sueldo-imponible`, `ahorro` y `aporte-directo-anual` (líneas 136–165), leídos con `parseFloat` (líneas 709–760). Los campos son `type="number"`.
- **Evidencia:** al teclear `1.500.000` y `100.000` (formato del propio *placeholder*), el campo queda en `1.500000`. El resultado muestra sin error «Imponible usado: $2», «Impuesto sin APV: $0/mes» y «Aporte anual bonificable considerado: $1.200». Reproducido con locale de contexto `es-CL` y `en-US`, a 1280 y 390 px. También con Chromium iniciado con `--lang=es-CL` y variables de entorno en español: el campo queda igualmente en `1.500000`.
- **Origen:** preexistente en `main`.
- **Criterio:** función rota en una página que el PR corrige; resultado erróneo sin aviso.
- **Cierre:** aceptar montos con separador de miles (por ejemplo, `type="text"`, `inputmode="numeric"` y `parseCLNumber`, que ya existe en `src/utils/`). Probar con `1.500.000`.

### B2. La estrategia mixta recomienda superar el límite conjunto de 600 UF

- **Dónde:** `src/application/use-cases/CalculateApvComparison.ts`, reparto de la estrategia mixta (hacia la línea 209). El aporte a B se topa en 600 UF y a él se suman hasta 40 UTM en A, sin control conjunto.
- **Evidencia:** sueldo 8.000.000, ahorro 2.000.000 al mes y depósito directo 20.000.000. La pantalla sugiere A $2.912.080 más B $24.968.526, en total $27.880.606, unas **670 UF** con la UF usada ($41.614,21). La misma pantalla dice que hay un tope conjunto de 600 UF, y suma ambos beneficios ($568.970 al mes).
- **Origen:** preexistente. El PR no toca el motor. El aviso nuevo («Verifica por separado […] el máximo conjunto de 600 UF») no corrige la cifra mostrada.
- **Criterio:** cálculo erróneo en una página que el PR corrige.
- **Cierre sin tocar el motor:** que `apv.astro` no muestre ni recomiende la estrategia mixta cuando A más B supere 600 UF. **Con cambio de motor** (limitar A más B a 600 UF) corresponde el procedimiento normal, porque el ADR no aplica a motores. El propietario también puede aceptarlo por escrito.

### B3. La página APV responde de dos formas distintas a la misma pregunta

- **Dónde:** `apv.astro`, líneas 591–599 (sección de preguntas en prosa), frente a la línea 64.
- **Evidencia:** ambas responden «¿Cuánto es el monto máximo…?» y ambas están visibles.
  - Nueva (PR): «El límite conjunto A y B es 600 UF anuales. En A se bonifica el 15% […] hasta 10 veces las cotizaciones obligatorias…».
  - Antigua, sin cambiar: «El tope del APV con beneficio tributario es **600 UF anuales en Régimen B**. Para el Régimen A, el bono estatal se topa en […] 6 UTM anuales (15% sobre lo aportado hasta ese tope)».
- La antigua sugiere que las 600 UF no incluyen A y omite el límite de 10 veces las cotizaciones (art. 20 L y 20 O). El PR cambió esta respuesta en una sola de sus dos copias.
- **Criterio:** dato falso repetido: presenta las 600 UF como tope solo del Régimen B, y el art. 20 L las fija para ambos regímenes. Además, contradice la respuesta nueva (NORMA, MUST 8).
- **Cierre:** reemplazar el párrafo antiguo por el texto de la línea 64, o eliminar la sección duplicada.

### B4. La calculadora APV dice que se devuelve el bono

- **Dónde:** `apv.astro`, líneas 59, 398, 432–433 y 579–580.
- **Evidencia:** «Debes devolver el bono recibido», «devolver la bonificación estatal». El artículo del PR y la Guía Renta 2026 (pp. 30–31) dicen que se descuenta de la cuenta de bonificaciones el **15 % del monto retirado, o el saldo si es menor**. En un retiro parcial, la frase de la calculadora exagera lo que se pierde.
- **Criterio:** dato falso, repetido respecto de un hecho que el PR corrige.
- **Cierre:** en los cuatro lugares: «se devuelve a Tesorería el 15 % del monto retirado, o el saldo de bonificaciones si es menor».

### B5. La calculadora de arriendo repite afirmaciones que el PR corrige

- **Dónde:** `src/pages/calculadoras/reajuste-arriendo.astro`, líneas 285–288 y 627.
- **Evidencia:**
  - «al valor de la UF del día de pago […] su equivalencia en pesos sube con la inflación automáticamente cada mes». La UF se reajusta a diario y puede bajar o mantenerse; la fecha de conversión es la pactada.
  - Resultado por IPC (visto en navegador): «Solo puede hacerse en la fecha de renovación anual indicada en el contrato». El reajuste se aplica con la periodicidad pactada, que no tiene que ser anual ni coincidir con la renovación.
- La corrección registrada en el PR declara erróneo justamente «que la UF siempre sube, que el IPC se aplica cada año». El artículo enlaza esta calculadora.
- **Criterio:** dato falso repetido en otra página.
- **Cierre:** «al valor de la UF de la fecha pactada; el equivalente en pesos puede subir, bajar o mantenerse» y «Se aplica en la fecha y con la periodicidad que indique el contrato».

### B6. La guía de sueldo imponible dice que el impuesto por retiro es del 15 %

- **Dónde:** `src/data/blog/sueldo-imponible-chile.md`, línea 162.
- **Evidencia:** «quedan afectos al **Impuesto Único por Retiro de APV** del 15%, que la administradora retiene al momento del retiro». El 15 % es la retención a cuenta, no la tasa. El art. 42 bis N° 3 fija una tasa calculada (razón del retiro × 1,1 más 3 puntos, con excepciones). El artículo del PR dice: «La retención puede diferir del impuesto final».
- **Origen:** preexistente; el PR no toca el archivo.
- **Criterio:** dato falso repetido respecto de la tributación de retiros que el PR corrige.
- **Cierre:** «quedan afectos al Impuesto Único por Retiro de APV; la administradora retiene un 15 % a cuenta, y el impuesto final puede ser distinto».

## Observaciones (no bloquean)

1. **Ancla errada:** en el artículo de IPC, el enlace a la «tabla 4, página 28» usa `#page=28`. La página impresa 28 es la página 35 del PDF. Usar `#page=35`.
2. **`/correcciones/` a 390 px** tiene desborde horizontal (584 px de ancho) por URL largas. Ya ocurre con entradas anteriores; algunas nuevas también sobresalen (hasta 505 px).
3. `apv.astro`: la tabla dice «Sin tope de beneficio» para B, aunque el aporte acogido tiene tope. La guía rápida usa «imponible» y el artículo «renta líquida imponible». La metodología cita solo el Global Complementario.
4. `conversor-uf.astro` conserva generalizaciones (multas, finiquitos) retiradas del artículo. No las comprobé.
5. `reajuste-arriendo.astro` nombra el Juzgado de Letras sin fuente, y el artículo dice que no determina el tribunal.
6. APV: la condición para la estrategia mixta del artículo es necesaria pero no suficiente.
7. IPC: «hogares urbanos» simplifica; el INE cubre las zonas urbanas de las 16 capitales regionales.
8. UF: el `articleLead` dice «unidad de cuenta» y el cuerpo «índice de reajustabilidad».
9. Vigencia: los cuatro artículos declaran 2026-08-03 con revisión mensual (`maxDays: 30`). Sigue abierto desde los expedientes anteriores. En APV, el PR cambió la fecha visible del cuerpo de 2026-03-12 al 3 de agosto y enlaza la versión 2026-09-01 del DL 3.500.
10. Probablemente B1 afecte a otras calculadoras que usan `CalculatorField` numérico. No lo comprobé.
11. Topes resumidos sin precisar la vía de aporte: `sueldo-imponible-chile.md:162` e `impuesto-global-complementario-chile.md:135` («50 UF mensuales o 600 UF anuales») y `laws/dl-3500-sistema-afp.md` («tope de 600 UF anuales» en B; bono del A sin el límite de 10 veces). Son incompletos o ambiguos.
12. La nota del resultado APV (`apv.astro:1005`) dice que el bono «se acredita en tu cuenta APV al año siguiente» sin aclarar que el derecho se determina al pensionarse (art. 20 O). El depósito es anual, en una cuenta especial.

## Comprobaciones sin hallazgos

- Aritmética propia de IPC (0,3666 %; 5 %; 2,94 %; 0,6008 %), UF ($490.137,48; $41.049,01395; $492.588,17; $2.450,69; 24,48 UF; $612.671,85), arriendo ($23.100; $27.840; $507.840) y APV (6 UTM; 4,5 UTM; 120 UF).
- Motor APV contra código propio (`motor.py`), tres escenarios: impuesto sin y con APV, ahorro B, reparto y beneficio de la mixta coinciden al peso. Usé AFP 11,27 %, Fonasa 7 %, cesantía 0,6 % y un tope previsional de 90 UF. El tope es un supuesto mío que no contrasté con una fuente; incide en los escenarios de $6.000.000 y $8.000.000.
- Actualizador de inflación: $100.000 de 2025-01 a 2026-11 da $108.834; recalculado con la serie local, coincide. Desde febrero daría $107.650, por lo que incluye el mes inicial, como dice el artículo.
- Cuatro artículos, guía UF y calculadora APV: HTTP 200, un solo H1, sin desborde horizontal ni errores de página a 1280 y 390 px.
- Conversor UF: elegir una fecha histórica no cambia la conversión principal, como dice el artículo.
- No encontré el título antiguo de la UF en `dist`.

## Límites

- **Ley 18.101:** BCN respondió 401 a la descarga del XML y la página web no entregó el texto. No imité un navegador ni ejecuté `bcn-cite.mjs` (envía un *User-Agent* de navegador). Falta comprobar en <https://www.bcn.cl/leychile/navegar?idNorma=29526>:
  - arts. 1 y 2: «El uso comercial por sí solo no excluye a un local urbano»;
  - art. 21: «En mora, los pagos o devoluciones entre las partes se reajustan según la variación de la UF desde la fecha en que debieron hacerse hasta la fecha efectiva, incluso en arriendos no regidos por esa ley».
  - art. 2: la exclusión de los «estacionamientos de vehículos»;
  - art. 21, inciso segundo: «su base es la suma original más el reajuste por mora».
  - Coincide con los extractos del expediente del autor, que no son una verificación independiente.
- Los textos de DL 3.500, LIR y Código Civil vienen de una caché anterior a mi sesión, no de una consulta de hoy. La generó `bcn-cite.mjs`, herramienta del repositorio que envía un *User-Agent* de navegador; yo solo leí los archivos. La versión `2026-09-01` del DL 3.500 es idéntica a la `latest` guardada.
- Las páginas de la Superintendencia de Pensiones, el SII `ja287`, la FAQ 5883 y la Circular 24 no se volvieron a consultar; el PR no cambia esas etiquetas.
- No hice revisión de accesibilidad.
- No revisé los JSON de `scripts/hero-images`.
- B1 se probó solo en Chromium.
- El ADR (punto 6) pide registrar un `05-math-audit.md` en la carpeta de cada ejecución. No lo creé porque no debía modificar contenido.

---

## Comprobación posterior

- **SHA comprobado:** `a60c0de1d222cc37fe0201a5676da1bc795778aa`
- **Alcance:** `git diff c22c341f..a60c0de1` (ADR, punto 5) y prueba de las calculadoras APV y de arriendo a 1280 y 390 px.
- **Sesión:** el mismo subagente revisor; no es la sesión autora de las correcciones.
- **Resultado: FAIL** (B1 a B6 cerrados; 1 bloqueo en las líneas corregidas)

### Método

Worktree limpio `/tmp/claude-1000/revision-888/wt2`, sin cambios, commit ni push. `pnpm build` correcto, `check:correcciones` correcto (71 entradas), `vitest run` con 239 archivos (2492 pasan, 1 omitido). Scripts `j.cjs`, `k.cjs`, `l.py` y `m.cjs` en `/tmp/claude-1000/revision-888/scripts/`. Detuve los servidores que inicié.

### Estado de los bloqueos anteriores

| Bloqueo | Estado | Comprobación |
| --- | --- | --- |
| B1, montos con separador | Cerrado | `1.500.000`, `1500000` y `$1.500.000` se leen bien; `abc`, `1.50.000` y `-5` muestran error |
| B2, mixta sobre 600 UF | Cerrado | Con el caso de 670 UF ya no aparece la tarjeta mixta; con 6.000.000 y 200.000 sigue apareciendo. El motor no cambió |
| B3, respuesta duplicada | Cerrado | La respuesta en prosa presenta las 600 UF como límite conjunto |
| B4, «devolver el bono» | Cerrado | Tabla, preguntas y prosa dicen 15 % del retiro o saldo si es menor |
| B5, calculadora de arriendo | Cerrado | Textos corregidos; modos UF ($485.100, +$23.100), IPC ($507.840) y pesos funcionan |
| B6, retención del 15 % | Cerrado | `sueldo-imponible-chile.md` distingue retención de impuesto final |

El ancla del INE (observación 1) ahora usa `#page=35`. Las tres entradas nuevas de correcciones describen cambios presentes en el código.

### B7. Al ocultar la mixta, la calculadora afirma que concentrar en B rinde más, y no siempre es así

- **Dónde:** `src/utils/apvView.ts`, líneas 13–18, y el texto «Tu beneficio estimado es mayor si concentras este aporte en Régimen B» en `apv.astro`. Lo introduce la corrección de B2.
- **Evidencia:** sueldo 5.000.000, ahorro mensual 0 y depósito directo 30.000.000. La pantalla recomienda B, con ahorro anual de **$2.423.603**. Un reparto dentro de las 600 UF (40 UTM en A y el resto en B) da **$2.627.448** con la misma fórmula del motor: $203.845 más. Con sueldo 3.000.000, ahorro 2.000.000 y depósito 20.000.000, la diferencia mensual es $104.438 frente a $68.037.
- **Alcance:** solo cuando el reparto supera 600 UF (aportes anuales de más de unos $25 millones) y parte de la rebaja de B cae en tramos donde A rinde más. En el caso de 8.000.000 usado para B2, B sí es la mejor opción.
- **Criterio:** resultado erróneo introducido por una línea corregida (ADR, punto 3).
- **Cierre:** basta cambiar el texto cuando `mixedExceedsJointCap` sea verdadero, sin tocar el motor. Por ejemplo: «No calculamos una combinación A y B dentro del límite conjunto de 600 UF; podría rendir más que un solo régimen». En ese caso, no presentar A ni B como la mejor opción, tampoco en la etiqueta de la tarjeta ni en el texto para compartir.

Según el punto 5 del ADR, no se abre otra ronda: el propietario decide si corrige B7, lo acepta por escrito en el paquete de publicación o retira el cambio.

### Límites

- La Ley 18.101 la comprueba aparte la sesión de integración.
- No revisé los JSON modificados de `scripts/hero-images`; no verifiqué que la revisión de imagen que declaran haya ocurrido.
- El prellenado del sueldo imponible funcionó en las repeticiones a ambos anchos; en una primera corrida a 1280 px quedó vacío una vez y no se reprodujo.

## Cierre posterior (sesión de integración, no es del revisor)

- **B7:** corregido después de la comprobación. Si el reparto sugerido supera las
  600 UF, la calculadora no recomienda ninguna opción. Verificado con pruebas,
  `check:ci`, `build:ci` y en navegador; no hubo otra revisión independiente.
- **Ley 18.101:** comprobada el 2026-12-23 en el Chrome del propietario. Los
  artículos 1, 2 y 21 respaldan las cuatro frases que quedaban pendientes.

Este informe cubre los cinco temas del PR #888.
