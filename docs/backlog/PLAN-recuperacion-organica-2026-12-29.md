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
