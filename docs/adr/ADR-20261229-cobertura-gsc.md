# ADR-20261229-cobertura-gsc

Date: 2026-12-29
Status: Proposed

## Context

El informe semanal sumaba filas de páginas sin conocer la cobertura diaria de la propiedad. El lunes puede faltar el domingo.

## Decision

Conservar el contrato de filas y añadir al JSON de páginas el campo opcional `propertyDaily` con fecha, clics e impresiones de la consulta GSC por fecha en estado final. El resumen conserva `totals` para páginas y expone la cobertura y los totales independientes en `comparison.property`. Si existe evidencia diaria en alguna semana, exigir siete fechas distintas válidas en ambas para comparar. Las capturas de páginas y consultas deben coincidir. Conforme a Constitución §4, un lector histórico puede ignorar los campos adicionales.

### Reconciliación tras persistir los datos

Data Signals entrega al job de lectura la semana y el SHA tras el push. La
revisión se identifica por semana, ejecución e intento. El job no recibe secretos
de proveedores ni modifica incidencias. Si falla LCP tras el push, el informe
puede generarse sin alterar el resultado del gate. Un dry-run o un fallo al
guardar las señales no proporciona SHA y no genera informe.

## Consequences

Una consulta adicional por semana. Un día sin actividad puede no aparecer y dejar la comparación pendiente. El CSV y los pares históricos sin evidencia conservan su comportamiento con aviso. Para revertir, retirar la lectura y captura adicional sin borrar históricos.

## Alternatives considered

La fecha de extracción no acredita qué días devolvió Google. La suma de páginas no representa necesariamente la propiedad.

## Verification

Ejecutar `pnpm exec vitest run tests/scripts/build-weekly-search-report.test.ts tests/scripts/gsc-fetch.test.ts` y comparar dos semanas contra la consulta por fecha.
