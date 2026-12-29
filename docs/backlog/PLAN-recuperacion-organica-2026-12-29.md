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
