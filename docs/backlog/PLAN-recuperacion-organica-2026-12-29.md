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
