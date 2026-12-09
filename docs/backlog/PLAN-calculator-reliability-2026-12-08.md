# Confiabilidad de las calculadoras · 2026-12-08

Estado · Correcciones verificadas localmente el 2026-12-09 y listas para
revisión en [PR #850](https://github.com/cortega26/Monedario/pull/850).
El owner confirmó la revisión del IMM el 2026-12-09. La rama queda sujeta
a los checks del PR.

## Decisión y alcance

- Base de entrega: `abd035654f2333bab20306f4ffadbeb0d83f93bf` en
  `fix/calculator-reliability-20261208`. El checkout principal limpio inició en
  `45efc6683d9da7f333a75816938967461eb60cc0`.
- Incluir `src/pages/calculadoras/seguro-cesantia.astro`,
  `src/application/use-cases/EstimateUnemploymentCoverage.ts`,
  `src/pages/calculadoras/prepago-credito.astro`,
  `src/application/use-cases/SimulateCreditPrepayment.ts`,
  `src/pages/calculadoras/conversor-{uf,utm}.astro`,
  `src/application/use-cases/{Fetch,Lookup}HistoricalUf.ts`,
  `tests/application/FetchHistoricalUf.test.ts`,
  `src/utils/parseCLNumber.ts`, `tests/unit/parseCLNumber.test.ts`,
  `tests/application/EstimateUnemploymentCoverage.test.ts`,
  `tests/application/SimulateCreditPrepayment.test.ts`,
  `tests/accessibility/calculator-states.test.ts`, este plan, el registro de
  deuda de baseline, las entradas de `src/data/correcciones.json` exigidas por
  la Norma YMYL §5.4 y el seguimiento temporal de esta tarea en `todo.md`.
- Excluir rutas, metadatos, artículos, snapshots económicos, tasas, reglas de
  elegibilidad, publicación, despliegue, persistencia y taxonomía de analytics.
- Autoridad: Constitución §§1–2, 4–6 > AGENTS > context > código.
  Invariantes `INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS`, `URL.PUBLIC.NO_POST_ID`
  y `ROUTES.NO_SILENT_CHANGES`. Se conserva el contrato de resultados, fuente
  económica, enlaces y eventos; el valor explícito cero se interpreta como
  entrada real. La intervención es funcional en una herramienta existente.

## Prioridad y aceptación

Seguro de Cesantía registró 268 clics y 248 inicios en W46–49. Los 171 eventos
de finalización son señal de uso agregado. El defecto se reproduce al ingresar
$0 como saldo real, valor que AFC reconoce para cuentas sin fondos. La página
lo rechaza y el motor, invocado directamente, estima un saldo positivo a
partir de cotizaciones aunque el usuario haya declarado $0.

- Con sueldo mensual de $1.000.000, contrato indefinido y 24 meses, $0
  explícito produce saldo informado $0, cobertura CIC $0 y cero meses. El
  filtro existente del FCS sigue visible e independiente.
- Con los mismos parámetros, omitir saldo en modo estimado produce $528.000
  ($1.000.000 × 2,2% × 24). Con saldo informado de $900.000, se conservan
  giros de $700.000 y $200.000 bajo el modelo existente.
- Un saldo real vacío, negativo o inválido muestra el error local accesible
  y retira el resultado previo. En modo estimado se ignora el saldo real.
- Preservar forma de resultados, ejemplo, privacidad, contrato de analytics
  y validaciones de elegibilidad.

Fuente de la distinción entre saldo sin fondos y saldo desconocido:
[Preguntas de afiliados AFC](https://www.afc.cl/que-es-el-seguro-de-cesantia/preguntas-frecuentes/afiliados/).
Financiamiento y requisitos vigentes:
[AFC, requisitos y documentos](https://www.afc.cl/mi-seguro-de-cesantia/requisitos-y-documentos/),
[Ley 19.728, arts. 12 y 15, versión 2026-06-01](https://www.bcn.cl/leychile/navegar?idNorma=184979&idVersion=2026-06-01).

Prepago Crédito registró 97 clics y 46 finalizaciones de 116 inicios en
W46–49. El control actual permite registrar un abono al capital igual al saldo
si la comisión es mayor que cero, y compara el saldo liquidado como si fuera
prepago parcial. El campo de comisión se ingresa aparte.

- Un abono igual o mayor que el saldo activa la validación de liquidación
  total, con o sin comisión y en ambas monedas.
- Para saldo de $100.000 y comisión de $2.000, un abono de $99.999 mantiene
  $1 de capital y conserva el tratamiento actual de comisión y ahorro.
- La UI explica dónde se ingresa la comisión y limpia el resultado anterior
  mediante el estado de error existente.

[CMF, pagos anticipados](https://www.cmfchile.cl/educa/621/w3-article-27324.html)
y [Ley 18.010, art. 10](https://www.bcn.cl/leychile/navegar?idNorma=29438)
distinguen saldo y comisión. Se comprueba la coherencia de los dos campos
según el alcance de la simulación parcial.

Los conversores UTM y UF registraron 966 clics y 1.117 inicios en W46–49.
En Chromium con contexto `es-CL` y `en-US`, la entrada nativa elimina la
coma de `2,5`, con un resultado 10 veces mayor. Asimismo, `100.000` en
el campo de pesos del conversor UF acaba convertido como 100 pesos.

- Los campos de unidades ofrecen teclado decimal y aceptan `2,5` o
  `2.5` como 2,5, con la misma precisión de entrada y un único separador
  decimal. El conversor retira el resultado al borrar la entrada o dejar
  una sintaxis inválida.
- En UF, `100.000`, `$100.000` y `100000` dan la misma conversión
  inversa. Se aceptan agrupaciones completas y se conserva el uso de
  decimales sin agrupación.
- El redondeo, los valores oficiales, las consultas históricas, el flujo de
  invertir y el campo de pesos UTM conservan su contrato.

El [conversor del Banco Central](https://www.bcentral.cl/convertidor-calculadora)
aceptó `2,5` UTM y entregó $182.005 el 8 de diciembre. La
[tabla del SII](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm)
confirma $72.802 para diciembre. El Banco Central registró UF $41.495,04
para el 8 de diciembre. El cambio local admite las dos direcciones sin
depender de la configuración del navegador.

El historial UF mostró «No hay dato disponible» para una fecha existente en
el build estático. El endpoint en producción responde HTTP 200 con
`{lookup, first, last}` aunque el cliente solicite `?date=2020-01-01`.
El archivo contiene 28.310,86 y el SII confirma ese valor para esa fecha.

- Seleccionar el 1 de enero de 2020 muestra la UF de $28.310,86. Se consulta
  el endpoint existente solo al elegir la fecha, con un request en modo
  estático. Se mantiene la compatibilidad con la respuesta de fila única.
- Para un hueco se aplica la misma búsqueda acotada a siete días, dentro
  del rango del dataset. Se muestra la fecha del valor entregado y un
  estado explícito cuando falta el dato o falla la consulta.
- La respuesta de una consulta anterior cede ante una selección distinta
  o un campo vacío.

[Respuesta del endpoint público](https://monedario.cl/api/uf-historico-lookup.json?date=2020-01-01)
· [SII, UF enero 2020](https://www.sii.cl/valores_y_fechas/uf/uf2020.htm).

## Adaptación competitiva

- `benchmarkSet`: AFC, CMF, INE, Banco Central, Cuenta Sencilla, Arrenda y Superir.
- `patternHypothesis`: distinguir el dato observado de un estimado evita
  disfrazar una cuenta agotada como saldo disponible.
- `localDelta`: se puede modelar un saldo real de $0 y revisar el filtro
  del Fondo Solidario en el mismo flujo, sin iniciar sesión.
- `nonCopyBoundaries`: la implementación usa el formulario y componentes
  propios de Monedario. La normativa se toma de las fuentes oficiales.
- `ownerTarget`: Seguro de Cesantía, Prepago Crédito, Conversor UF y
  Conversor UTM. Se conserva el ownership de las cuatro rutas dentro del
  registro de calculadoras.
- `successSignal`: en desktop y móvil se obtiene un resultado válido y
  comprensible con saldo informado cero, al mismo tiempo que un campo vacío
  conserva la validación.

## Verificación prevista

| Comando | Resultado esperado |
| --- | --- |
| `pnpm exec vitest run tests/application/EstimateUnemploymentCoverage.test.ts` | Regresiones de saldo real, estimado y valores inválidos |
| `pnpm exec vitest run tests/application/SimulateCreditPrepayment.test.ts` | Límite del prepago parcial con comisión y resultado en el peso inferior |
| `pnpm exec vitest run tests/unit/parseCLNumber.test.ts tests/application/ConvertUtm.test.ts` | Formatos de entrada y compatibilidad del conversor |
| `pnpm exec vitest run tests/application/FetchHistoricalUf.test.ts tests/application/LookupHistoricalUf.test.ts tests/pages/uf-historico-lookup.test.ts` | Respuesta estática, fila única, ventana de búsqueda y datos inválidos |
| `pnpm exec playwright test tests/accessibility/calculator-states.test.ts tests/accessibility/calculator-result-a11y.test.ts` | Flujo de teclado, recuperación de error y estado de resultado |
| `pnpm run test:privacy` y `pnpm run test:resilience` | Contratos de navegador y egress |
| `pnpm run check:ci` y `pnpm run build:ci` | Gates actuales y build estático |
| `EDITORIAL_ENFORCE=1 pnpm run check:editorial` | Gate editorial estricto |
| `pnpm run check:urls:ci`, `pnpm run check:routes`, `pnpm run check:rss`, `pnpm run check:economic-snapshot-freshness` | Integridad de URLs, RSS y serie económica |
| `pnpm run audit:calculator-interlinks`, `pnpm run check:calculator-interlinks` | Cobertura de enlaces de las 22 calculadoras |

## Registro de cambio

1. Alcance y contrato según la decisión anterior.
2. Motor de cobertura, formulario existente, pruebas y documentación de entrega.
3. Invariantes protegidas por tests y compilación.
4. Compatibilidad con saldos positivos y omitidos. Sin cambio de API pública.
5. `pnpm run check:boundaries` pasó. Se conservan las direcciones de capas.
6. 135 pruebas enfocadas aprobaron. El build y las pruebas de navegador
   ejercieron los cuatro flujos intervenidos.
7. Revertir juntos el motor, la página, sus tests y los registros aún locales
   de cada intervención. Si se publica, toda rectificación del historial
   de correcciones se agrega como una entrada nueva. No hay migración.
8. Riesgo bajo. Probar explícitamente el paso de cero a entrada inválida,
   la estimación y el redondeo del saldo mostrado.

## Inventario y demanda de la línea base

Cada slug de la tabla resuelve en `https://monedario.cl/calculadoras/<slug>/`.
La ruta índice mostró 22 enlaces de herramientas en ambas vistas. Se revisaron
las 22 páginas Astro, sus motores y sus suites, y se realizó un viaje
sintético por calculadora en Chromium de escritorio (1440 × 900) y móvil
(iPhone 13, 390 × 844). Las 44 navegaciones obtuvieron HTTP 200, formulario y
resultado. En esas pruebas no se observó desborde horizontal del documento
ni excepciones de página. Los viajes básicos y los ejemplos de prueba
cubren esos escenarios; varios motores requieren auditorías adicionales
para concluir sobre casos normativos o poco frecuentes.

Los clics provienen de los exports GSC W46–W49 y los inicios y finalizaciones
de los exports propios agregados de las mismas semanas (9 de noviembre a
6 de diciembre). Son eventos y clics, no personas únicas ni prueba de
abandono. GSC Wizard devolvió `INVALID_ARGUMENT` en la consulta en vivo.
La corroboración del detector semanal está en el
[informe W49](https://github.com/cortega26/Monedario/issues/644).
La auditoría estricta de interlinks encontró 22 herramientas activas y
ninguna bajo el piso de 3 enlaces editoriales.

En la tabla, snapshot significa el proveedor económico canónico; las suites
homónimas están en `tests/application/` salvo `TaxEngine` en
`tests/domain/`. Los números en señales son clics e inicios/finalizaciones.

| Slug | Entradas y tarea | Motor y dependencias | Salida, alcance y oportunidad | Señales |
| --- | --- | --- | --- | ---: |
| `actualizador-inflacion` | Monto y mes/año de origen | `CalculateInflationAdjustment`, serie mensual IPC; snapshot para aviso de desfase | Monto, factor, variación y meses hasta último dato. Inicio inclusivo y variaciones redondeadas; INE usa índices encadenados y permite elegir el mes final. Noviembre ya en PR #848. Alerta de error sin anuncio observado. | 61 · 82/63 |
| `apv` | Bruto, imponible, AFP, salud, contrato, aportes por planilla y directos | `CalculateApvComparison`, base de remuneración, tabla tributaria, AFP y snapshot | Ahorro fiscal y bono A/B, aporte mixto y topes. Perfil tributario estimado. 22 eventos de error concentrados en W46–47; ninguna continuidad observada en W48–49. | 4 · 20/13 |
| `boleta-honorarios-liquido` | Bruto o líquido, meses, bruto anual y retención | `CalculateHonorariosNet`, tasas de honorarios por año | Líquido, retención y proyección anual; SII corroboró inversión de cálculo para 2026. La retención/PPM es distinta del resultado anual del F22. | 1 · 6/6 |
| `comisiones-afp` | Imponible opcional | `CompareAfpCommissions`, config de comisiones AFP | Ranking y diferencia mensual/anual de comisión. La SP ofrece además comparación de costos para pensionados; revisar por tarea si aparece demanda. | 5 · 1/1 |
| `conversor-uf` | UF o CLP, fecha histórica opcional | `ConvertUf`, `FetchHistoricalUf`, snapshot y lookup público de UF | Conversión bidireccional y consulta histórica. Reproducidos errores de coma, miles y consulta histórica del hosting estático. El horizonte del dataset tiene seguimiento propio en #841. | 86 · 245/239 |
| `conversor-utm` | UTM o CLP | `ConvertUtm`, snapshot con fuente SII | Conversión bidireccional, tabla y acciones de resultado. Reproducido error de coma. Invertir una conversión puede mover un peso por truncamiento visual a cuatro decimales; comportamiento de base. | 880 · 872/852 |
| `credito-consumo` | Principal, plazo, tasa anual/mensual, seguro y gastos | `CalculateConsumerCredit`, amortización compartida | Cuotas, costo total, tasa equivalente y CAE estimada. RUM W49 p75 INP 272 ms, 20 muestras. Una cotización real necesita cargos y flujos de la entidad. | 101 · 109/84 |
| `deposito-a-plazo` | Monto, días y tasa anual | `CalculateTermDeposit`, interés simple de base 365 | Capital final, interés, rendimiento y escenarios. No hay entrada directa para la tasa base mensual de BancoEstado; alta señal relativa y oportunidad acotada. | 92 · 98/60 |
| `dividendo-hipotecario` | Precio/pie, plazo, tasa y seguros opcionales | `CalculateMortgage`, amortización y UF de snapshot | Dividendo en UF/CLP, seguro y proyección. CMF usa cotizaciones para mostrar CAE y gastos de entidades; equivale a una tarea distinta de una simulación propia. | 4 · 12/11 |
| `finiquito-indemnizacion` | Remuneración, antigüedad, causal, sentencia, días y ciclo de vacaciones | `EstimateFiniquito`, UF de snapshot y reglas laborales | Indemnización estimada, feriado y días trabajados. Verificar feriados y datos de término con la DT para escenarios reales. | 3 · 21/15 |
| `gratificacion-legal` | Imponible o utilidades y remuneraciones anuales | `CalculateGratificacion`, IMM gobernado | Métodos legales y proyecciones. DT confirma modalidades de los arts. 47/50. Error sin anuncio observado; revisión de IMM pendiente del owner. | 7 · 8/7 |
| `impuesto-segunda-categoria` | Imponible mensual | `TaxEngine`, UTM y tabla/registro tributario | Impuesto mensual, tramo, tasa marginal y equivalente anual. SII publica tabla mensual; es una estimación sobre la base ingresada. | 201 · 221/182 |
| `interes-compuesto` | Capital, aportes, plazo, tasa, frecuencia y supuestos | `CalculateCompoundInterest`, parámetros del escenario | Capital, aportes, interés y evolución. Investor.gov documenta sensibilidad por rango de tasa; uso propio bajo y sin evidencia de bloqueo. | 13 · 15/11 |
| `iva` | Monto y dirección neto/bruto | `CalculateIva`, tasa general | Neto, IVA y bruto en vivo. SII confirma 19% general; usos exentos o especiales fuera del cálculo. | 0 · 0/0 |
| `operacion-renta` | Sueldos, honorarios, arriendos, retenciones y deducciones | `SimulateOperacionRenta`, `TaxYearRegistry` y estimador de sueldo | Diferencia estimada y desglose de base/impuestos. F22 del SII es la referencia para declaración. Señal de fricción W49 de 35/64; requiere observar tareas y causas. | 234 · 211/138 |
| `prepago-credito` | Saldo, cuota, tasa, plazo, abono, comisión, estrategia y retorno alternativo | `SimulateCreditPrepayment`, amortización y snapshot UF | Ahorro y comparación de escenarios. Reproducido fallo al abonar el saldo exacto con comisión. Plazo modelo puede diferir del ingresado (39 vs 36); se difiere reconciliación y texto de metodología. | 97 · 116/46 |
| `reajuste-arriendo` | Monto y método UF, IPC manual o pesos fijos | `CalculateRentAdjustment`, snapshot UF | Nuevo arriendo y diferencia. El IPC del contrato se ingresa manualmente. Arrenda muestra ventana y frecuencia; antes de ampliar, confirmar metodología y relación con IPC propio. | 32 · 29/20 |
| `seguro-cesantia` | Sueldo, cotizaciones, contrato, saldo real/estimado, causal y continuidad | `EstimateUnemploymentCoverage`, snapshot y reglas AFC | Saldo, pagos y filtro FCS independiente del beneficio oficial. Rechazo reproducido de saldo real cero. Pendiente revisar pagos posteriores al sexto y tratamiento del giro final. | 268 · 248/171 |
| `simulador-jubilacion` | Edad, sueldo, saldo AFP, retiro, rentabilidad, lagunas y longevidad | `SimulateRetirementProjection`, AFP, cotización empleador, snapshot | Saldo, pensión y escenarios. La SP incorpora densidad, fondo y beneficiarios en otro modelo; resultados de ambos no son comparables sin equiparar supuestos. | 22 · 30/24 |
| `simulador-renegociacion` | Deudas, mora, acreedor, alertas legales, documentos, ingreso, plazo y tasa | `SimulateDebtRenegotiation`, UF snapshot y amortización | Filtro y cuota orientativa. Superir prueba criterios anónimos y conduce al trámite oficial; la capacidad de pago se modela aparte. | 19 · 21/16 |
| `sueldo-liquido` | Bruto/líquido, AFP, salud, tipo de contrato, jornada y ajustes | `CalculateNetSalary`, base de nómina, AFP, tabla tributaria, IMM y snapshot | Bruto/líquido, AFP, salud, AFC e impuesto; Cuenta Sencilla probó descuentos extra, mes y exportación. No existe señal de necesidad de duplicar el comparador propio. | 13 · 75/62 |
| `tarjeta-credito` | Deuda, tasa, porcentaje o pago fijo | `SimulateCreditCardCost`, amortización | Costo, plazo y comparación de estrategia. El porcentaje simulado no reproduce por sí solo la fórmula del mínimo de cada estado de cuenta. Contrastar sus rótulos con NCG 537 y 583. | 12 · 10/6 |

### Priorización de lo pendiente

1. **Alta prioridad, evidencia directa.** UF/UTM, Cesantía y Prepago.
   Cambios acotados por su error reproducible, tamaño y verificabilidad.
2. **Alta confianza, responsabilidad ya activa.** IPC de noviembre
   [PR #848](https://github.com/cortega26/Monedario/pull/848) y horizonte UF
   [issue #841](https://github.com/cortega26/Monedario/issues/841). El INE
   publicó 0,6% el 7 de diciembre. Con $1.000.000, INE arrojó $1.006.000
   de octubre a noviembre. Monedario usa inicio inclusivo; equiparar períodos
   y método antes de comparar los resultados.
   [INE Calculadora IPC](https://calculadoraipc.ine.gob.cl/)
   · [Boletín INE](https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/boletines/espa%C3%B1ol/2026/boletin-%C3%ADndice-de-precios-al-consumidor-noviembre-2026.pdf).
3. **Siguiente frente de exactitud.** Revisar el calendario de los giros CIC,
   el total y la regla del giro final bajo el art. 15. Requiere muestras
   independientes con saldo alto, saldo parcial y base salarial variable.
   Hay una diferencia de alcance entre la tabla de seis filas del producto
   y la descripción de AFC de 1 a 13 giros según saldo.
   [AFC, beneficios](https://www.afc.cl/mi-seguro-de-cesantia/beneficios/).
4. **Valor probable, evidencia de oferta.** Entrada de tasa base mensual en
   DAP y reconciliación de plazo contractual/modelado de Prepago. Se observó
   una oferta de 0,37% base mensual para 60 días. Antes de implementar, fijar
   la base exacta y comprobar el interés con la cotización.
   [BancoEstado, depósitos a plazo](https://investor.bancoestado.cl/content/bancoestado-public/cl/es/home/home/productos-/ahorro-e-inversiones-/deposito-a-plazo--bancoestado-persona.html).
5. **Revisión normativa y editorial separada.** El supuesto del mínimo de
   tarjeta debe leerse con NCG 537 y 583 (prórroga de fase 2 anunciada el
   27 de noviembre de 2026); el texto explicativo de Prepago necesita
   revisión de comisión conforme al art. 10. El simulador público antiguo
   de CMF describe un umbral de 20% que no coincide con la ley vigente.
   [CMF NCG 537](https://www.cmfchile.cl/normativa/ncg_537_2025.pdf)
   · [Prórroga NCG 583](https://www.cmfchile.cl/portal/prensa/625/w4-article-115230.html).
6. **Baja confianza sobre causalidad.** Investigar observación de tareas en
   Operación Renta y RUM de Crédito Consumo y Prepago (20 muestras por señal).
   La prueba A2 de IPC registró 61/25.633 clics/impresiones en la página y
   1/1.021 en la consulta exacta. Requiere SERP actual y aprobación del owner.
   [Propuesta A2](https://github.com/cortega26/Monedario/issues/652).

### Referencias competitivas observadas

- Banco Central convirtió 2,5 UTM y 10 UF sin registro. La herramienta
  observada solo ofreció conversión de unidad a CLP para el día.
  [Convertidor oficial](https://www.bcentral.cl/convertidor-calculadora).
- Cuenta Sencilla calculó $819.400 con $1.000.000 imponibles, Fonasa, AFP Uno
  y contrato indefinido en su simulación de noviembre. Incluyó mes,
  antigüedad AFC, descuentos y descarga.
  [Cuenta Sencilla](https://cuentasencilla.cl/sueldo-liquido).
- El simulador SII obtuvo $589.971 brutos con $500.000 líquidos para
  honorarios 2026. El portal de AFP proyectó $401.654 en un escenario base
  anónimo y presentó variantes pesimista y optimista.
  [SII](https://www.sii.cl/destacados/boletas_honorarios/)
  · [Superintendencia de Pensiones](https://www.spensiones.cl/apps/simuladorPensiones/index.php).
- Arrenda obtuvo $510.500 sobre $500.000 para seis meses, con período
  junio–noviembre visible. Superir evaluó cinco respuestas anónimas y
  mostró el camino a renegociación. Las pantallas públicas CMF prepago e
  Investor.gov fueron legibles en fuentes y devolvieron, respectivamente,
  HTTP 500 y 403 en el navegador de prueba.
  [Arrenda](https://arrenda.cl/calculadora-reajuste-arriendo/)
  · [Superir](https://www.superir.gob.cl/perfil-deudor-requisito-ley/)
  · [CMF](https://servicios.cmfchile.cl/calculadoraprepago/aplicacion?indice=101.10.1)
  · [Investor.gov](https://www.investor.gov/financial-tools-calculators/calculators/calculadora-de-interes-compuesto).

## Evidencia final · 2026-12-09

Node 22.23.5, pnpm 11.7.0 y lockfile congelado. Chromium de Playwright 1.65.0.

| Verificación | Resultado |
| --- | --- |
| `pnpm run test` y `pnpm run check:ci` en la base | 2.196 aprobadas, 1 omitida y 1 falla por el plazo de revisión humana del IMM (2026-12-01). |
| `pnpm exec vitest run --coverage` sobre las pruebas de parseCLNumber, los cuatro motores de cálculo, ambos de historial, amortización, regresiones y endpoint | 135 aprobadas en 10 archivos. Las regresiones de cálculo y navegador se reprodujeron antes del cambio. Cobertura dirigida de líneas 93,75%. |
| `pnpm run check:ci` final | Lint y formato pasan. Vitest 2.226 aprobadas, 1 omitida y la misma falla del IMM. El wrapper se detiene antes de los gates restantes. |
| `pnpm run build:ci` | Pasó. 334 HTML y 25 verificaciones post-build, freeze 185 base + 1 excepción previa. Incluye TOC y guard editorial. Se usó el build canónico de CI. |
| `pnpm run astro check`, `check:boundaries`, `check:legal-constants`, `check:payroll-consistency`, `check:economic-source-consistency`, `check:docs`, `check:correcciones` | Pasaron por separado. Astro 0 errores y 0 advertencias. Registro de correcciones con 34 entradas. |
| `EDITORIAL_ENFORCE=1 EDITORIAL_SCOPE=all pnpm run check:editorial`, `pnpm run check:editorial-timeliness`, `pnpm run check:small-details:enforce` | Pasaron. 48/48 artefactos conformes al gate estricto y 54 artículos dentro de cadencia. |
| `pnpm run check:routes`, `pnpm run check:rss`, `pnpm run check:urls:ci`, `pnpm run check:urls:external:ci` | Pasaron. Las rutas HTML coinciden con la base. RSS y sitemap principal coinciden byte a byte. El gate RSS conserva la entrada permitida que ya estaba en la base. Sin roturas internas ni externas bloqueantes. |
| `pnpm run audit:calculator-interlinks`, `pnpm run check:calculator-interlinks` | Pasaron. 22 herramientas, ninguna bajo el piso editorial. |
| `pnpm exec playwright test --config=/tmp/monedario-calculator-playwright.config.ts --workers=4` | 213 aprobadas. Incluye a11y y siete regresiones de la intervención. La configuración temporal usa Chromium y la suite del repositorio con el preview aislado en el puerto 4388. |
| `PRIVACY_BASE_URL=http://127.0.0.1:4388 pnpm run test:privacy --workers=3` y `RESILIENCE_BASE_URL=http://127.0.0.1:4388 pnpm run test:resilience --workers=3` | 12 y 21 aprobadas, respectivamente. |
| `crapper --use-existing-coverage` y `dryer --threshold 0.8` en TypeScript modificado | Los métodos incorporados de historial y parsing quedaron bajo 10. Los motores grandes preexistentes conservan puntuaciones mayores. Cero candidatos de duplicación. |
| Mutación dirigida del límite de Prepago de `>=` a `>` | El overlay de `mutator --no-coverage --lines 85` reportó supervivencia. En una copia aislada de fuentes y tests, 10/10 pasaron con el código final y el test del abono exacto falló al aplicar esa mutación. |

Comando dirigido de cobertura y archivos ejecutados.

```bash
pnpm exec vitest run --coverage --coverage.reporter=lcov --coverage.reporter=text \
  --coverage.include=src/application/use-cases/FetchHistoricalUf.ts \
  --coverage.include=src/application/use-cases/LookupHistoricalUf.ts \
  --coverage.include=src/application/use-cases/EstimateUnemploymentCoverage.ts \
  --coverage.include=src/application/use-cases/SimulateCreditPrepayment.ts \
  --coverage.include=src/utils/parseCLNumber.ts tests/unit/parseCLNumber.test.ts \
  tests/application/EstimateUnemploymentCoverage.test.ts \
  tests/application/SimulateCreditPrepayment.test.ts tests/application/ConvertUf.test.ts \
  tests/application/ConvertUtm.test.ts tests/application/CreditAmortization.test.ts \
  tests/application/FinancialUseCases.regression.test.ts \
  tests/application/FetchHistoricalUf.test.ts tests/application/LookupHistoricalUf.test.ts \
  tests/pages/uf-historico-lookup.test.ts
```

Los logs de esta ejecución se guardaron en
`/tmp/monedario-calculator-final-{build,check-ci,targeted,a11y,privacy,resilience,external-urls,astro-check}.log`.
La evidencia desktop/móvil del historial está en
`/tmp/monedario-final-uf-history-browser.jsonl`. Se verificó usando el
servidor `pnpm exec astro preview --host 127.0.0.1 --port 4388 --ignore-lock`.

### Reproducciones comparables

- 2,5 UTM pasó de $1.820.050 a $182.005. 2,5 UF pasó de $1.037.376 a
  $103.738. 100.000 pesos en UF pasó de 0,0024 a 2,4099 UF. Capturado en
  escritorio es-CL/en-US y móvil es-CL.
- UF histórica para el 01/01/2020 pasó de aviso de falta de datos a
  $28.310,86, con una solicitud al elegir la fecha y ninguna en la carga
  inicial. El mapa estático pesa 215.364 bytes crudos o 58.348 comprimidos
  con gzip. Fechas distintas pueden transferirlo de nuevo según caché.
  La prueba de una respuesta vieja fallida verifica que el resultado se
  conserva al limpiar y volver a elegir la misma fecha.
- Cesantía con saldo cero pasó de error a cobertura CIC $0 y 0 meses,
  con 14 comparaciones desktop/móvil que incluyeron $528.000 estimados y
  $900.000 informados. Prepago pasó de admitir $100.000 y $100.001 como
  abonos para saldo $100.000 con comisión a rechazar ambos. Dieciséis
  casos CLP y UF verificaron la recuperación y el límite inferior válido.
- Lighthouse 13.6.0, laboratorio local. Cesantía, mediana de tres
  muestras por dispositivo y etapa: LCP 363 → 363 ms en desktop y
  1.503 → 1.502 ms en móvil. Una muestra por combinación de dispositivo y
  etapa para las otras rutas. LCP móvil UF 1.504 → 1.502 ms, UTM
  1.504 → 1.503 ms y Prepago 1.503 → 1.502 ms. Puntaje 100, CLS 0 y
  TBT 0. Transferencia inicial +2.183 B en UF, +871 B en UTM, +144 B en
  Prepago y +141 B en Cesantía. Se usó
  `lighthouse <url> --only-categories=performance --output=json` con
  `--preset=desktop` para escritorio. Los comandos Lighthouse programados
  por el repo no cubren estas cuatro rutas.

### Gates pendientes y entrega

- El protocolo de prevención de regresiones, regla 5.5, permite revisar un PR
  con fallas de base registradas. En la protección de `main`, GitHub exige
  `Docs standards` y `Secret scan (Gitleaks, PR diff)`. El flujo de
  `Code standards & tests` ejecuta la suite que detectó el plazo
  vencido del IMM.
  La frescura histórica se ejecuta en el CI programado y los otros hallazgos
  se reprodujeron en los checks locales. La revisión local puede avanzar.
- Pasaron localmente los cuatro comandos de `Docs standards` y el escaneo
  de archivos modificados con Gitleaks 8.30.1, la versión del workflow.
- Seguimiento TD-0115. El 2026-12-09 el owner confirmó haber revisado la
  fuente oficial y verificado el IMM de $553.553, vigente desde el 1 de mayo
  de 2026. El próximo control coincide con el reajuste efectivo el 1 de
  enero de 2027. Este seguimiento abarca solo el plazo del test en
  `tests/infrastructure/EconomicParameterProvider.test.ts`, TD-0115 y
  este plan. Se conserva el monto, su fecha de vigencia y el guard.
  [Ley 21.830, art. 1](https://www.bcn.cl/leychile/navegar?idLey=21830)
  · [Dictamen DT 307/28](https://dt.gob.cl/legislacion/1624/w3-article-129410.html).
  `pnpm exec vitest run tests/infrastructure/EconomicParameterProvider.test.ts`
  aprobó 13 casos. `pnpm run test:coverage` aprobó 2.227, omitió uno
  y midió 91,43% de cobertura de líneas.
- `check:risk-tiers`. Waiver de `licencia-medica-desde-que-dia-pagan`
  vencido el 1 de diciembre, con `articleLead.officialSources` y
  `articleLead.validAsOf` requeridos.
- `check:official-host-registry`. Falta clasificar
  `miportal.spensiones.gob.cl`, citado en un artículo de AFP. El mismo
  error se reprodujo en el checkout principal.
- `check:economic-snapshot-freshness`. Heartbeat UF del 24 de noviembre
  y serie IPC con octubre frente a un snapshot con noviembre. El
  mapa histórico UF llega al 9 de diciembre. El arreglo de consulta
  conserva ese horizonte. IPC de noviembre sigue en PR #848.
- Un segundo agente revisó el diff de las calculadoras. El PR está abierto
  y debe completar sus checks antes del merge.
