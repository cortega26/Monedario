# Recuperación orgánica y utilidad

## 1. Integridad de Search Console

Objetivo: evitar atribuir a una caída de tráfico los días ausentes o las diferencias entre propiedad y páginas. Medir por semana ISO y conservar la serie de la propiedad por fecha en el export de páginas. El campo nuevo es opcional para históricos. No imputar ceros. Comparar dos series nuevas solo si ambas tienen los siete días finales. Mantener las comparaciones antiguas rotuladas sin verificar. Sin cambios públicos.

| Entrega | Verificación | Aceptación |
| --- | --- | --- |
| 1A. Cobertura diaria y totales | pnpm exec vitest run tests/scripts/build-weekly-search-report.test.ts tests/scripts/gsc-fetch.test.ts | Distingue semanas completas, parciales e históricas, detecta duplicados y separa agregaciones |
| 1B. Reconciliación automática | Reproducir lunes y jueves con fixtures | Actualizar el mismo informe tras consolidación sin duplicar ni reabrir issues. Guardar ambas revisiones y su procedencia |

Riesgo: una propiedad con días sin tráfico puede quedar provisional. Preferir esta incertidumbre a inventar días. Reversión de 1A: retirar el lector y la consulta adicional, conservando artefactos.

## Secuencia posterior

Avanzar una entrega por vez con pruebas locales, revisión de cambios y verificación operativa separada.

2. Rastreo: detectar cortes de telemetría, 429 y 5xx mediante respuestas simuladas.
3. Indexación: registrar las 14 URL individualmente y contrastar Bing y Google con fecha de rastreo.
4. Atribución: validar eventos y origen agregado sin retener consultas ni identificadores.
5. UTM y UF: comparar CTR por consulta, dispositivo y posición en semanas completas. Una intervención por experimento.
6. Cesantía: separar pérdida de exposición y errores durante el cálculo.
7. Renta 2027: verificar vigencia y revisión editorial independiente antes de publicar.
8. GEO: repetir consultas fijas y registrar cita, URL, fecha y coste.
9. Calculadoras: comprobar los 22 recorridos en móvil, teclado y validación.
10. Distribución: evaluar referencias por utilidad y coste. Sin contacto externo automático.

## Registro de control 2026-12-29

1A implementada y comprobada localmente. El colector y el informe cambian solo en scripts de operaciones. ADR-20261229-cobertura-gsc describe la compatibilidad. Se conserva la separación de capas y el inventario público. CI local en clon limpio con 2736 pruebas aprobadas y una omitida. Las 78 pruebas dirigidas pasaron. En W52, la propiedad registró 271 clics y 121991 impresiones frente a 122455 impresiones sumadas por página. W51 y W52 tuvieron siete días finales. Evidencia local en `output/validation/gsc-1a/2026-W52/`. Pendientes integración, CI remota y 1B.

## 1B. Decisión de implementación

Generar una revisión aislada tras cada captura persistida de Data Signals, con el SHA posterior al rebase. Usar el generador existente en un job sin secretos de proveedores ni escritura de issues. La semana identifica el informe y la ejecución e intento distinguen revisiones. No ejecutar sobre dry-run ni push fallido. Validar con `pnpm exec vitest run tests/static-analysis/search-reconciliation.test.ts` y capturas históricas. Revertir retirando el job y sus outputs, sin tocar las señales.

**Estado 1B — verificado localmente.** El job de lectura de Data Signals genera revisiones por intento, con retención de 14 días y enlace desde Weekly Search Ops. La simulación de lunes, jueves y reintento conservó las tres salidas. El paso real de generación con las capturas GSC de 1A reprodujo 271 clics y 121991 impresiones en W52. Evidencia en `output/validation/gsc-1b/`. CI local en clon limpio con 2738 pruebas aprobadas y una omitida. Pendientes integración, CI remota y verificar SHA, resumen y artefactos de dos capturas de una misma semana en Actions. Tras la integración, la primera semana puede carecer de una ventana anterior con cobertura diaria.

## 2. Resiliencia de rastreo

2A. Detectar cualquier 403, 429 o 5xx de buscadores verificados. Distinguir inactividad, fallos del proveedor y ventanas sin observación tras reanudarse el servicio. Mantener códigos 0 normal, 1 alerta y 2 telemetría inválida. Conservar solo la hora de la última muestra válida. Sin identificar visitantes.

2B. Verificar acceso de Googlebot y Bingbot en robots, sitemap, canonical y directivas de indexación con la portada y el conversor UTM como muestra. Verificar con `uv run pytest --no-cov tests/test_crawler_health.py`, Ruff y una ejecución del servicio. Revertir reinstalando el script y la unidad anteriores. No asumir disponibilidad continua del equipo local.

### Control de cambios 2A y 2B

El 29 de diciembre de 2026 a las 16:42 de Chile, la unidad instalada completó una ejecución manual con 80 solicitudes verificadas en dos horas sin 403, 429 ni 5xx y las cinco sondas públicas sin incidencias. Timer activo. Pruebas Python locales con 102 aprobadas y una omitida. No se simuló una notificación en el escritorio en producción.

La inactividad es agregada, sin distinguir un buscador ausente cuando otros siguen activos. El estado de systemd guarda el último muestreo válido y avisa al volver si pasaron más de dos horas. No detecta una parada mientras el equipo permanece apagado. Para cubrir ese riesgo se necesita un observador independiente del equipo. Evaluar un segundo destino con credenciales de solo lectura y supervisión externa antes de migrar. Un nuevo archivo de sitemap requiere revisar la estructura esperada.

Para revertir, reinstalar las copias de la unidad y el script, ejecutar `systemctl --user daemon-reload` y comprobar `systemctl --user start monedario-crawler-health.service`. Consultar `journalctl --user -u monedario-crawler-health.service` para distinguir avisos y fallos del proveedor. No se modifica el sitio ni la configuración de Cloudflare.

### 2C. Ausencia por buscador y observador independiente

Medir Googlebot y Bingbot por separado, siempre dentro de la categoría verificada. Umbrales iniciales de 12 y 6 horas respectivamente. Mantener la alerta global de dos horas. Reutilizar el mismo programa en Actions con permisos de lectura y sin avisos de escritorio. Validar con pytest, Ruff, pruebas de portabilidad, llamadas reales de lectura y ejecución del servicio. La activación remota requiere integración y evidencia de una ejecución programada.

**Evidencia 2C local.** Consulta de lectura con 44 solicitudes de Googlebot en 12 h y 165 de Bingbot en 6 h. Servicio actualizado con respaldo. A las 17:04 del 29 de diciembre, 86 solicitudes en dos horas sin 403, 429 ni 5xx. Python 107 aprobadas y una omitida. Portabilidad de Actions 3 aprobadas. El ADR-20261229-vigilancia-rastreo describe riesgos y reversión. Pendientes integración y comprobación del horario en GitHub.

## 3. Indexación y rastreo al 29 de diciembre de 2026

Muestra fija de las 14 URL sin PASS en la inspección W52. Inspección nueva de Google, Bing Webmaster GetUrlInfo y GET público por URL. Fechas UTC. Las 14 respondieron 200 sin redirección, con canonical propia, sin noindex detectado en meta ni cabecera y presentes en sitemap-0.xml. Bing informó una fecha de rastreo en todas. No se atribuye indexación a partir de IsPage ni se interpreta HttpStatus 0 como HTTP 200.

| URL | Google | Rastreo Google | Rastreo Bing |
| --- | --- | --- | --- |
| [/archives/](https://monedario.cl/archives/) | Rastreada sin indexar | 2026-07-18 | 2026-12-11 |
| [/glosario/multifondo/](https://monedario.cl/glosario/multifondo/) | Rastreada sin indexar | 2026-07-31 | 2026-12-29 |
| [/glosario/volatilidad/](https://monedario.cl/glosario/volatilidad/) | Rastreada sin indexar | 2026-11-06 | 2026-12-26 |
| [/guias/uf-costo-de-vida/indicadores-economicos/](https://monedario.cl/guias/uf-costo-de-vida/indicadores-economicos/) | 403 histórico | 2026-12-17 | 2026-12-29 |
| [/leyes/dl-824-impuesto-renta/](https://monedario.cl/leyes/dl-824-impuesto-renta/) | Descubierta | — | 2026-12-29 |
| [/leyes/ley-18933-isapres/](https://monedario.cl/leyes/ley-18933-isapres/) | 403 histórico | 2026-12-18 | 2026-12-29 |
| [/leyes/ley-20575-datos-comerciales/](https://monedario.cl/leyes/ley-20575-datos-comerciales/) | Rastreada sin indexar | 2026-08-20 | 2026-12-29 |
| [/leyes/ley-21719-proteccion-datos-modernizacion/](https://monedario.cl/leyes/ley-21719-proteccion-datos-modernizacion/) | 403 histórico | 2026-12-15 | 2026-12-29 |
| [/posts/devolucion-impuestos-fechas-compensaciones/](https://monedario.cl/posts/devolucion-impuestos-fechas-compensaciones/) | Rastreada sin indexar | 2026-09-27 | 2026-12-29 |
| [/posts/finiquito-e-indemnizaciones-en-chile/](https://monedario.cl/posts/finiquito-e-indemnizaciones-en-chile/) | Rastreada sin indexar | 2026-08-25 | 2026-12-29 |
| [/posts/que-es-el-apv/](https://monedario.cl/posts/que-es-el-apv/) | Rastreada sin indexar | 2026-07-19 | 2026-12-29 |
| [/posts/reforma-previsional-2025-que-cambia-y-como-te-afecta/](https://monedario.cl/posts/reforma-previsional-2025-que-cambia-y-como-te-afecta/) | Rastreada sin indexar | 2026-10-16 | 2026-12-29 |
| [/posts/seguro-cesantia-cuenta-individual-vs-fondo-solidario/](https://monedario.cl/posts/seguro-cesantia-cuenta-individual-vs-fondo-solidario/) | Lecturas variables | — | 2026-12-29 |
| [/posts/seguro-de-cesantia/](https://monedario.cl/posts/seguro-de-cesantia/) | Rastreada sin indexar | 2026-09-20 | 2026-12-29 |

### Decisiones de seguimiento

1. Revisar en la próxima inspección las tres URL con 403 anteriores a la mitigación del 19 de diciembre. Exigir un rastreo posterior y registrar por separado fetch satisfactorio y PASS. Si aparece un 403 nuevo, contrastar con Cloudflare.
2. Google alternó entre desconocida y descubierta para la comparativa de cesantía, sin fecha de rastreo en ambas consultas. La calculadora y el artículo de cesantía ya la enlazan. El índice de leyes enlaza DL 824 y Ley 20575. Medir primer rastreo antes de añadir enlaces redundantes.
3. Para las nueve rastreadas sin indexar, priorizar revisión de intención y solapamiento de APV, devolución de impuestos y seguro de cesantía. Evaluar la utilidad de archives por separado. No cambiar slugs ni declarar duplicados sin evidencia adicional.
4. Cloudflare registró un 404 en `/tags/previsi%25C3%25B3n/` en la ventana de casi 24 h. El GET lo reprodujo. La variante con codificación simple y la variante sin tilde responden 200 con canónicas distintas. Sin origen interno acreditado. Vigilar recurrencia antes de redirigir. Se confirmaron de nuevo los dos 301 de #995 hacia destinos 200.

### Bing Webmaster

GetFeeds indicó Success para 186 URL. GetCrawlStats informó Code4xx de 454 el 15 de diciembre y 24 el 28, con 16 CrawlErrors y cero Code5xx el 28. GetCrawlIssues devolvió una lista vacía. No se puede atribuir la serie agregada a estas 14 URL. InIndex de 462 no tiene el mismo denominador que el sitemap.

GetPageStats hasta el 25 de diciembre devolvió impresiones en diciembre para APV (17) y devolución de impuestos (1), sin clics en esas filas. No se infiere ausencia del índice para las demás. La consulta de la guía de cesantía devolvió inicialmente un error de API 400, seguido de una lectura válida.

Evidencia local en `output/validation/indexacion-20261229/`. No se solicitaron reindexaciones ni se modificó contenido público. Repetir con la misma cohorte para separar recuperación de altas y bajas de otras páginas.

## 3B. Seguimiento semanal por URL

Comparar en el Markdown las inspecciones de semanas ISO consecutivas por URL exacta. Mostrar cambios de cobertura y avance del rastreo de pendientes, sin inferir bajas por errores o ausencias. Verificar con fixtures y reproducciones históricas. Mantener intactos JSON, CI y sitio. Riesgo de interpretar una captura como historial continuo. Revertir retirando la comparación del informe.

### Resultados locales del 29 de diciembre

- El build de a0559b58 produjo 334 HTML. Ninguna ruta de enlace interno contenía `%25`. Las 14 páginas se alcanzan desde portada en uno o dos saltos. Ley 20575 recibe enlaces desde una sola página. APV, devolución y seguro de cesantía reciben enlaces desde 20, 17 y 21 páginas. Las dos variantes válidas de la etiqueta previsión son noindex,follow. Mantener en observación el 404 doblemente codificado.
- Filas consulta-página de W49–W50 del repositorio y W51–W52 finales locales, agrupadas por ruta. Ninguna de las nueve rastreadas sin indexar apareció en filas visibles. Entre las 14, solo indicadores compartió consulta con otra ruta con al menos cinco impresiones por fila en una misma semana (W49). Esto no descarta canibalización. Los títulos separan explicación y simulación en APV, fechas de pago en devolución y consulta de saldo frente a comparación CIC/Fondo y cálculo en cesantía. No consolidar por similitud temática.
- IndexNow respondió HTTP 200 en la ejecución 52184280768 del 27 de diciembre. No acredita indexación. Sin reenvíos. Crawler health pasó manualmente en 52605149597. Falta constatar la ejecución programada.
- Reproducción con el informe semanal de W51 y W52 en `output/validation/indexacion-20261229/`. En ambas comparaciones hubo 186 URL comparables. De W50 a W51, 50 pasaron de 403 a indexadas. De W51 a W52 no cambiaron estados ni avanzó el último rastreo de pendientes. Son capturas, no fechas exactas de recuperación.

## 3C. Intención y utilidad, 30 de diciembre de 2026

Diagnóstico sobre HTML de a0559b58, consultas visibles de las cuatro semanas de 3B y eventos propios W49–W52. Agrupar las filas de consulta y página por ruta sin fragmento, aplicar los filtros en minúsculas y sumar impresiones y clics. Las muestras son de cada calculadora, sin extrapolar al dominio. No vincular eventos con consultas individuales.

| Calculadora y filtro | Impresiones | Clics | Subconjunto exploratorio |
| --- | ---: | ---: | --- |
| APV, palabra apv | 139 | 3 | jubil, tendré/tendre o proyecci, 40 impresiones y 0 clics |
| Operación Renta, devolución con o sin tilde | 154 | 31 | fecha, cuándo/cuando, estado, compens, retenid o demora, sin filas |
| Seguro de cesantía, cesantía con o sin tilde o palabra afc | 4178 | 75 | saldo, cobrar, solicit, requisito o tramitar, 17 impresiones y 0 clics |

- APV. La guía desarrolla elección y retiro. El simulador compara regímenes y ya deriva al de jubilación. Para calculator_id apv y destino calculadoras-simulador-jubilacion hubo 8 eventos next_step_shown y 2 next_step_click. Muestra insuficiente para decidir una reubicación. Repetir en cuatro semanas completas y separar por dispositivo solo si hay datos. No interpretar eventos como usuarios.
- Devolución. La guía distingue el ciclo AT2026 cerrado, incidencias y pagos. El simulador estima el resultado y enlaza al checklist F22, sin enlace directo a la guía en el HTML examinado. Revisar la demanda de seguimiento de pagos en temporada antes de añadir otra llamada a la acción. No proyectar fechas de otro ciclo.
- Cesantía. La guía explica el trámite, la comparativa distingue CIC y FCS y la herramienta estima cobertura. Las tres se enlazan entre sí. Conservar sus funciones y medir consultas de trámite por separado de simulación tras el próximo rastreo.

Sin evidencia suficiente para fusionar páginas o intervenir títulos. Mantener la cohorte de 3B y comprobar primero el cambio de cobertura. Sin modificaciones públicas ni validación editorial de afirmaciones financieras. Reversión de 3C limitada a esta sección.

### Monitor

GitHub Actions registró dos ejecuciones schedule exitosas el 30 de diciembre en main, 52654234235 (01:24 UTC) y 52722590057 (09:36 UTC). El cron horario no garantizó continuidad. Con la ventana de dos horas de scripts/crawler_health.py quedaron unas seis horas sin observar códigos HTTP de rastreadores verificados entre ambas ejecuciones. Esto no demuestra incidentes. Priorizar una prueba de interrupción de ocho horas que detecte el hueco y recupere la ventana omitida sin duplicar alertas. Mantener separados los controles de actividad de Googlebot y Bingbot.

## 3D. Continuidad del monitor

Autorización de seguimiento técnico según AGENTS.md y docs/AI_ENGINEERING_CONSTITUTION.md. Conservar privacidad y alertas de ADR-20261229-vigilancia-rastreo. Guardar solo el fin UTC de la última consulta válida, incluso con incidente. Consultar intervalos HTTP disjuntos hasta 24 h, declarar pérdidas y mantener muestras móviles de actividad. Sin cambios públicos.

| Verificación | Resultado esperado |
| --- | --- |
| uv run pytest tests/test_crawler_health.py | Recuperar 8 h sin repetir el intervalo y conservar el cursor al fallar |
| uv run ruff check scripts/crawler_health.py tests/test_crawler_health.py | Sin infracciones |
| node scripts/check-docs-structure.mjs | Registro válido |

Verificación local del 30 de diciembre. Pasaron Ruff, 109 pruebas Python con una omitida, tres pruebas de portabilidad y el control documental. Consulta real de ocho horas con 369 solicitudes verificadas sin 403, 429 ni 5xx. Sondas públicas sin incidencias. Pendiente comprobar caché entre dos ejecuciones remotas tras integrar. Riesgos y reversión en ADR-20261230-continuidad-rastreo.

## 3F. Acceso de buscadores y asistentes, 30 de diciembre

Decisión según Constitución §4.3 y ADR-20261228-recuperacion-rastreo. Recuperar solo la ruta antigua de archivo constatada con Bingbot. Conservar contenido, canónicas, RSS y política de entrenamiento. La categoría verificada de Cloudflare se combina con el nombre del agente. Las solicitudes sin categoría se cuentan aparte.

| Verificación | Resultado esperado |
| --- | --- |
| pnpm exec vitest run tests/static-analysis/legacy-crawler-redirects.test.ts | Reglas exactas, sin cadenas |
| pnpm run check:no-postid-urls y pnpm run check:routes | Sin cambios de inventario |
| pnpm run build y pnpm run check:rss | Archivo generado y RSS estable |

Entre el 23 y el 30 de diciembre, con corte 19:17:09 UTC, los agregados adaptativos de Cloudflare no mostraron 403, 429 ni 5xx en las categorías verificadas de los diez agentes consultados. OAI-SearchBot tuvo 486 respuestas 200 y 21 respuestas 301. Claude-SearchBot tuvo 74 y 2 respectivamente. PerplexityBot tuvo 261 solicitudes sin categoría verificada. GPTBot y Perplexity-User no devolvieron filas. El robots.txt público coincide con el código y excluye deliberadamente a GPTBot y ClaudeBot. La consulta separada por rutas solo mostró robots.txt para ClaudeBot. Las consultas adaptativas con distintas dimensiones y cortes no se reconcilian como un registro exacto. La API de configuración de bots devolvió 403. No inferir permisos internos ni citas.

Los cinco destinos con más 308 de Claude-User alcanzaron 200 en un salto. Nueve páginas actuales no referenciaron directamente los nueve recursos estáticos que devolvieron 404 en la consulta por ruta. Se reprodujo el 404 de /tuplatainforma/archives/ y se comprobó 200 en /archives/. Evidencia agregada local en output/validation/geo-20261230/. Pendiente validar el salto en Preview y producción.

## 3I. Acceso a tablas y comparación generativa semanal

Por solicitud de mejoras verificables, facilitar la consulta de equivalencias y fuentes en UTM e impuesto de segunda categoría. Sin cambios de cálculo, contenido editorial, URL pública o seguimiento individual. Aplican Constitución §4.3, NORMA_YMYL §5.4 y ADR-20261230-medicion-generativa.

Registrar en pages.json la serie diaria de Chile para WEB general y generativa y el desglose generativo por página. Preservar históricos. Mostrar las pérdidas por página solo con dos semanas completas y rutas presentes en ambas. Evitar convertir ausencias en ceros.

| Comando | Evidencia esperada |
| --- | --- |
| pnpm exec vitest run tests/scripts/build-weekly-search-report.test.ts tests/scripts/gsc-fetch.test.ts | Semanas completas, parciales, históricas y datos inválidos |
| pnpm run build y pnpm run check:ci | Navegación directa a tablas, sin enlaces rotos y controles locales aprobados |
| node scripts/data-signals/gsc-fetch.mjs --week=2026-W52 | En directorio aislado, comparar con W51 y verificar totales diarios independientes |

Medir a los 14 y 28 días del despliegue con semanas completas. Comparar clics, impresiones y CTR generativos en Chile y finalizaciones por inicio de calculadora sin asociarlas a un canal. Controlar fechas de rastreo, estacionalidad y cambios de mes. La línea base del 30 de noviembre al 27 de diciembre incluye la interrupción de diciembre. No atribuir causalidad a un rebote después de los 403.

### Verificación local de 3I, 30 de diciembre

Reproducción en output/validation/geo-20261230/3i/. Los 14 días generativos de Chile coinciden con la extracción independiente de 3H. El informe destaca hasta cinco páginas con impresiones sin clics, además de pérdidas entre filas comparables. Las cifras preceden a los cambios.

| Métrica | W51 | W52 |
| --- | ---: | ---: |
| Impresiones generativas de la propiedad en Chile | 1164 | 4191 |
| Clics generativos de la propiedad en Chile | 15 | 54 |
| UTM, impresiones / clics generativos | 78 / 0 | 697 / 0 |
| Segunda categoría, impresiones / clics generativos | 57 / 1 | 532 / 5 |
| UTM, eventos de finalización / inicio, todos los canales | 17 / 17 | 54 / 55 |
| Segunda categoría, eventos de finalización / inicio, todos los canales | 3 / 3 | 19 / 22 |

En W49–W52 se registraron 309 finalizaciones sobre 316 inicios de UTM y 104 sobre 119 de segunda categoría. Son eventos agregados, sin atribución a Google IA. Comprobar tras el despliegue si aumenta el CTR con impresiones comparables y si se mantiene la relación entre finalizaciones e inicios. No atribuir causalidad con muestras pequeñas.

Pasaron 86 pruebas específicas y check:ci local (2747 aprobadas, una omitida, dos advertencias anteriores), build con 9955 enlaces internos sin roturas y controles de rutas y RSS. Ambas fuentes SII devolvieron 200. Playwright pasó sobre dist a 375 y 1280 px con Chromium local 1260 y servidor estático aislado. Para revertir la interfaz retirar los accesos nuevos y devolver los enlaces anteriores. El informe es independiente. Falta verificación de producción y de la primera captura semanal integrada.

## 3J. Montos decimales del conversor UTM

Alcance local según AGENTS.md y NORMA_YMYL §5.4. Presentar tres montos frecuentes en el conversor existente. Reutilizar la entrada manual y el cálculo actual sin cambios de fórmula, recomendaciones, enlaces, metadatos ni telemetría.

El 29 de diciembre, las 11 capturas de escritorio de Google Chile sobre UTM mostraron el valor del mes en el resumen. Ninguna citó a Monedario. Contable apareció en 10, sii.cl en 9 y valor-utm.cl en 6. Este último ofrece montos seleccionables. La respuesta inmediata puede reducir la necesidad de visitar una página. Los datos no atribuyen causalidad ni vinculan consultas con clics generativos.

En filas visibles de consulta y página de Search Console web W49–W52, todos los países, para la ruta del conversor, las búsquedas que empiezan con 0,5, 1,5 o 6,2 seguidas de UTM (punto o coma, espacios opcionales) sumaron 845, 1473 y 1201 impresiones respectivamente. Excluir fechas y separadores ambiguos. No se cuentan personas únicas. La selección facilita el ingreso de fracciones sin agregar precios estáticos.

| Comando | Aceptación |
| --- | --- |
| pnpm run build | Compila el conversor y sus enlaces |
| pnpm exec playwright test utm-utility-led.test.ts | Mismo resultado manual y rápido, edición posterior, teclado y móvil |
| pnpm run check:ci | Controles locales aprobados |

No mezclar con la ventana de evaluación de 3I. Si se publica después, comparar facilidad de uso y eventos de inicio y finalización por vista, sin atribuir a estos controles un cambio de CTR. Revertir retirando el grupo de botones y su controlador.

Comprobación local del 30 de diciembre. La primera prueba reutilizó un servidor que devolvía 404. Con el build aislado y un puerto exclusivo pasaron nueve pruebas Playwright de navegación y conversión, con Chromium local 1260. El build verificó 9955 enlaces sin roturas. check:ci completó 2747 pruebas con una omitida y dos avisos previos. Datos y procedimiento local en output/validation/geo-20261230/3j/.

## 3K. Impuesto único de segunda categoría, 30 de diciembre

Por solicitud de mejoras verificables, corregir la presentación del período y precisión de la tabla mensual conforme a NORMA_YMYL §5.4. Mantener motor, snapshot y fechas de verificación independientes del período. La interfaz, el título, las preguntas y los enlaces del SII siguen la fecha efectiva de la UTM. La tabla conserva centavos sin modificar el redondeo del resultado final. Sin despliegue ni aprobación editorial. Reversión conjunta de presentación y registro.

En las filas visibles consulta-página web de la calculadora, W45–W48 frente a W49–W52, los clics pasaron de 75 a 40 y las impresiones de 5584 a 5098. «calculo impuesto unico» pasó de 25 a 10 clics. W51 coincide con el incidente 403 y W52 recuperó impresiones. Sin atribución causal ni desglose de consultas generativas.

| Prueba | Resultado esperado |
| --- | --- |
| pnpm exec vitest run tests/utils/secondCategoryPresentation.test.ts | Diciembre y enero según las tablas del SII, incluso con medio peso |
| pnpm run check:correcciones y pnpm run check:ci | Registro y controles válidos |
| pnpm run build y pnpm exec playwright test calculator-iusc | Página actual de diciembre, tabla, fuentes y cálculo funcionales |

Fuentes consultadas el 30 de diciembre, tablas mensuales del SII de diciembre de 2026 y enero de 2027 y UTM de enero de 2027. La simulación de enero es una prueba de presentación. No valida otros parámetros previsionales de enero ni sustituye revisión independiente.

Resultados locales. Las tres pruebas cubren el límite y la primera rebaja de ambos meses y las siete rebajas de enero. El build aislado de 3K conserva diciembre de 2026 y pasó los controles de rutas, RSS y 9955 enlaces. Cinco pruebas de navegador aprobadas sobre dist con Chromium 1260, incluidas navegación y selección de tramo. check:ci con 3J y 3K pasó con 2750 pruebas y una omitida, con dos advertencias previas. El análisis de demanda se conserva en output/validation/geo-20261230/3k/demanda.md. Antes de publicar, revisar de manera independiente la presentación del umbral y el cambio anual. Tras la actualización real de la UTM, verificar período, fuentes y parámetros previsionales por separado.

## 4A. Medición de la primera interacción, 30 de diciembre de 2026

Objetivo. Registrar vista e inicio aunque el usuario interactúe antes del tiempo ocioso del navegador. Conservar una vista y un inicio por montaje, limpiar al navegar y mantener el contrato y la privacidad. Sin inferir origen a partir de sesiones ni modificar el colector.

Prueba de aceptación. `pnpm exec vitest run tests/integration/analytics-script.test.ts` debe registrar vista, inicio y finalización en orden antes de ejecutar las tareas diferidas y sin duplicación posterior. Contrastar las cuatro semanas completas W49–W52 con los artefactos de eventos.

Resultado local. Se reprodujeron dos fallos. Antes de la inicialización diferida solo se enviaba la finalización y, con un botón de cálculo inmediato, la finalización precedía al inicio. Inicializar el seguimiento de página al detectar calculadora y escuchar en captura resolvió ambos. Mantener la eliminación de listeners en la misma fase. Si hay regresión, revertir el cambio de analytics.ts y su prueba.

En Chromium local, con tiempo ocioso suspendido y POST interceptados, las 22 calculadoras emitieron una vista y un inicio con el identificador correcto a 375 px. El botón UTM y el recálculo a 375 y 1280 px emitieron vista, inicio y finalización una vez, en orden, sin consulta ni monto en el cuerpo. Se simuló origen Google. No hubo escritura en producción. En copia aislada pasaron check:ci (2751 pruebas, una omitida) y build (9955 enlaces internos, 28 controles posteriores).

W49–W52 de 2026, artefactos propios v2 de 22 calculadoras. 2651 vistas, 1456 inicios y 1141 finalizaciones. Solo un evento de error. El foco cuenta como inicio. El contrato carece de dimensión de adquisición, por lo que el 78,4 % es una relación de eventos de todos los canales. No reconstruir sesiones ni inferir conversiones orgánicas de los clics de Search Console. Priorizar el recorrido de Operación Renta (113 finalizaciones y 192 inicios), cesantía (115 y 159) y prepago (39 y 82). Evidencia local en output/validation/atribucion-20261230/. Una futura dimensión agregada de origen requiere ADR, revisión de privacidad y compatibilidad del colector y el informe.

## 4B. Procedencia agregada en calculadoras, 30 de diciembre de 2026

Objetivo. Separar referencias de buscadores y asistentes del resto en vista, inicio, finalización y error. Diferenciar filas históricas sin dimensión del origen desconocido. No unir eventos ni prometer atribución orgánica. Contrato y despliegue en ADR-20261230-procedencia-calculadoras. Mantener los totales del informe.

Verificación. `pnpm run check:ci` debe cubrir clasificador, rechazo de valores libres, agregación mixta y totales previos. `PUBLIC_CALCULATOR_ACQUISITION=true pnpm run build` y `pnpm run test:privacy` deben pasar sin exponer consultas, identificadores ni montos. Verificar también el build por defecto sin la dimensión.

## 4C. Errores visibles de tres calculadoras

En W49–W52, el foco inició 175 de 192 interacciones en Operación Renta, 156 de 159 en cesantía y 69 de 82 en prepago. Las 115 finalizaciones de cesantía incluyen 14 resultados de mínimo no alcanzado. Ninguna de las tres emitió errores en la muestra. Chromium reprodujo en las tres el envío vacío con alerta visible y sin evento de error. No es posible reconstruir abandonos históricos.

Objetivo y prueba. Medir cada alerta de cálculo visible mediante calculator_error, sin mensajes ni campos y sin contar recálculos silenciosos. Distinguir validación previa de fallo durante el cálculo. Ejecutar la suite de privacidad con y sin procedencia y probar la recuperación tras entrada inválida. Los recuentos de errores anteriores a esta entrega no son comparables.

Verificación local 4B y 4C. Ambos builds comprobaron 9955 enlaces y 28 controles posteriores. Las 15 pruebas de privacidad pasaron en cada modo sobre dist servido en puerto exclusivo con Chromium 1260, en lugar de la revisión 1259 ausente. En las tres páginas, una entrada vacía seguida de datos válidos emitió vista, inicio, error de validación y finalización, con search al activar la opción y sin el campo al apagarla. Ningún evento real enviado. Se comprobó ingestión y exportación con dobles de Worker y R2. Las semanas 51 y 52 conservaron los totales globales y por slug y todas sus filas de cálculo quedaron sin medir. Evidencia en output/validation/atribucion-20261230/.

Riesgo de discontinuidad al activar el nuevo registro de errores y la captura temprana. Anotar el despliegue antes de comparar. Para revertir 4C retirar la emisión en los tres avisos y sus pruebas. Para 4B seguir el orden del ADR. Pendientes despliegue y primera exportación real.

## 5A. Visibilidad de los conversores y fecha de la tabla, 31 de diciembre de 2026

El 31 de diciembre SerpApi (Google Chile en español, escritorio) mostró el conversor UF en posición 10 para «uf a peso chileno» y «uf a pesos chilenos». En ambos resultados la descripción reproducía «al30 de diciembre» desde el caption. El HTML público del 31 contenía «al31» en UF y «al1» en UTM. Separar la preposición y la fecha sin tocar el título en evaluación, los cálculos, los valores ni las rutas. Errata exenta según NORMA_YMYL §5.4. Revertir solo las dos etiquetas y la prueba si hay regresión.

Verificación. `pnpm run build` debe generar ambas tablas con espacio. `pnpm exec playwright test calculator-states.test.ts -g "conversion table caption"` debe validar ambas fechas renderizadas. Volver a observar las dos consultas después de un nuevo rastreo. El cambio de HTML no garantiza cambios de CTR ni del fragmento elegido por Google.

Resultado local. Las dos pruebas fallaron en las copias del HTML público y pasaron las siete del grupo Chilean converter inputs sobre dist con Chromium 1260. Build aislado con 9955 enlaces internos sin roturas y 28 controles posteriores. Capturas y contraste local en output/validation/ctr-20261231-1220Z/serp-1230/. El conversor de Google ya aparecía el 19 y seguía presente el 31 para «uf hoy». Mantener la lectura de cuatro semanas, registrar la fecha de despliegue de esta corrección y evitar inferencias causales.

## 5B. Conversión con fecha elegida, 31 de diciembre de 2026

Reutilizar el histórico y convertUf sin alterar el motor, los datos, el título ni la URL. Mostrar por separado fecha consultada y aplicada, pedir aplicación explícita de la fecha resuelta, conservar el último campo escrito y permitir volver al dato vigente. No arrastrar referencias legales actuales a la tabla de otra fecha. Ningún importe en solicitudes. Una consulta fallida o sustituida conserva el valor aplicado. Vaciar la fecha restaura el valor inicial.

Verificación. `pnpm run build`, `pnpm run check:ci` y `pnpm exec playwright test calculator-states.test.ts -g "Chilean converter inputs"` deben comprobar conversión bidireccional, tabla y leyenda, vuelta al valor vigente, errores y concurrencia. Revisar móvil y teclado. Para revertir, retirar solo la conexión entre consulta y conversor y restaurar el bloque de consulta anterior. Pendiente de publicación.

Resultado local del 31 de diciembre. Build aislado con 28 controles sobre 334 páginas y 9955 enlaces internos sin roturas. Pasó check:ci con dos advertencias de small-details ajenas a UF. Chromium 1260 pasó las nueve pruebas de conversores y las quince de privacidad sobre el sitio estático. Con 375 px de ancho, al ingresar 91736251 pesos, aplicar el 01/01/2020 y volver a hoy, se observó una sola solicitud tras la carga, con la fecha como único parámetro. La prueba de fecha anterior utiliza un histórico simulado con un día ausente. Tras publicar, registrar la fecha y comparar clics, impresiones y CTR de la URL en Search Console durante cuatro semanas frente a las cuatro anteriores, separando consultas históricas de «uf hoy».

## 6A. Respaldo de la frecuencia del monitor, 31 de diciembre de 2026

Objetivo. Detectar desde el escritorio un retraso superior a 75 minutos en la creación de cachés del monitor de main. Comprobar cada 15 minutos, evitar duplicados y avisar si la recuperación falla. Conservar el observador local horario independiente y el cron remoto. Sin cambios de permisos, workflow o sitio público. Decisión y reversión en ADR-20261231-respaldo-rastreo.

| Verificación | Resultado esperado |
| --- | --- |
| uv run pytest tests/test_crawler_health.py tests/test_crawler_watchdog.py | Sin disparos prematuros, repetidos ni con estado ilegible |
| uv run ruff check scripts/crawler_watchdog.py tests/test_crawler_watchdog.py | Sin infracciones |
| systemctl --user start monedario-crawler-watchdog.service | Comprobar el último cursor sin duplicar el muestreo |

Verificación local. El servicio horario instalado aún consultaba una ventana fija de dos horas. Se respaldó y actualizó su copia a la versión de main con cursor. Consultó de 15:00:02 a 15:35:26 UTC con diez solicitudes verificadas sin 403, 429 ni 5xx. El respaldo quedó habilitado y se activó automáticamente a las 15:50 UTC. Reconoció la caché de la ejecución 52990909095 creada a las 15:30:02 UTC sin duplicar el trabajo. La recuperación por retraso se probó con dobles de GitHub. Falta observar un retraso real que la active. Pasaron 29 pruebas específicas, 122 de Python con una omitida, Ruff, verificación de systemd y estructura de documentación. Este respaldo depende del equipo local y de la sesión de gh. No se ha determinado la causa del retraso del programador remoto.

## 6B. Validación del formulario APV, 31 de diciembre de 2026

Aplicar el intervalo declarado de la cotización adicional solo en Isapre, omitir el porcentaje inactivo en Fonasa y solicitar el bruto antes de comparar sueldos. Mantener motor, telemetría y rutas. Registrar el cambio por NORMA_YMYL §5.4. Los dos eventos agregados de validación no permiten conocer su causa individual.

| Verificación | Resultado esperado |
| --- | --- |
| pnpm exec playwright test calculator-states.test.ts -g "APV" | Rechazo, foco, límites, recuperación y equivalencia en Fonasa |
| pnpm run check:correcciones | Registro válido |
| pnpm run check:ci y pnpm run build | Sin regresiones |

Resultado local. Las tres pruebas nuevas fallaron en el build anterior y pasaron en el candidato junto a dos pruebas de APV existentes, en escritorio y móvil de 375 px. Se usó Chromium 1260 y servidor aislado. Pasaron 15 pruebas de privacidad y una comprobación de error y recuperación con el transporte interceptado. El registro contiene 105 entradas válidas. check:ci pasó con 2760 pruebas y una omitida. Build con 28 controles y 9955 enlaces internos sin roturas. [Revisión independiente y paquete](../../artifacts/editorial/apv/20261231-1510-1e1e1f2e/07-publish-packet.md). Aprobación escrita registrada para la [PR #1011](https://github.com/cortega26/Monedario/pull/1011). Consultar esa PR para el estado de integración.

## 6C. Cierre de analítica, 31 de diciembre de 2026

La exportación manual parcial de W53 ya existe en R2. Impedir que se incorpore al informe semanal si el cierre falla. Compartir el horario real del Worker entre verificación y descarga, conservar la espera ante ausencia y rechazar una respuesta sin fecha válida. No cambiar el cron ni reescribir R2.

| Verificación | Resultado esperado |
| --- | --- |
| pnpm exec vitest run tests/scripts/verify-analytics-worker-deployment.test.ts | Lunes 05:30 UTC, incluido el cruce de año |
| node scripts/data-signals/fetch-analytics-export.mjs --week=2026-W52 --dry-run | Exportación previa válida |
| node scripts/data-signals/fetch-analytics-export.mjs --week=2026-W53 --dry-run | Rechazar el corte parcial del 31 de diciembre |

Resultado. El caso de cambio de año reprodujo el desfase de 147 minutos. Pasaron 40 pruebas específicas. La lectura real en modo dry-run aceptó W52 (838 filas y 2107 eventos) y rechazó la copia parcial de W53 escrita el 31 de diciembre a las 15:09:30 UTC. El primer instante aceptable de W53 es el 4 de enero de 2027 a las 05:30 UTC. La fecha de escritura evita reutilizar un corte anterior, pero no demuestra integridad de la ingesta. Si falta Last-Modified o falla la exportación, investigar el Worker antes de consumir el archivo. Para revertir, restaurar juntos ambos scripts y retirar el módulo de horario y sus pruebas nuevas.

Base previa de Google Search Console. Cuatro semanas ISO completas del 30 de noviembre al 27 de diciembre de 2026, agrupando por URL canónica exacta y dividiendo la suma de clics por la suma de impresiones. Excluir la semana de despliegue. Comparar con el 4 al 31 de enero de 2027 cuando se disponga de los cuatro cierres. Separar estacionalidad de fin de año y cambios de posición antes de interpretar el CTR.

| Calculadora | Clics | Impresiones | CTR |
| --- | ---: | ---: | ---: |
| UTM | 361 | 251020 | 0,144 % |
| UF | 27 | 154657 | 0,017 % |
| APV | 12 | 1345 | 0,892 % |
| Impuesto de segunda categoría | 118 | 9010 | 1,310 % |

Solo W52 incluye el desglose generativo de Chile en esta serie, con 54 clics y 4191 impresiones. No sumar al total WEB ni tratar semanas sin desglose como ceros. Los campos económicos contrastados en ocho rutas públicas coincidieron con el despliegue 812e214f. La portada y UTM mostraron Age de 1720 segundos. El detalle de las reglas de zona sigue inaccesible (HTTP 403).
