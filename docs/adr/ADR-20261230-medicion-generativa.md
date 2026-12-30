# ADR-20261230-medicion-generativa

Date: 2026-12-30
Status: Proposed

## Context

Las capturas de resúmenes de Google no atribuyen clics. Las filas de página pueden superar los totales de propiedad.

## Decision

Añadir el campo opcional generativeChile al archivo semanal de páginas GSC. Usar WEB final con filtro de país chl, series por fecha daily y webDaily para GENERATIVE_AI y OVERALL respectivamente, y pages para clics e impresiones generativos por ruta. No inferir consultas ni posiciones. Conservar el JSON del scorecard y mostrar el detalle en Markdown. Las capturas antiguas siguen siendo válidas. Una consulta adicional fallida deja un aviso y omite el campo sin interrumpir la exportación principal.

## Consequences

Tres consultas adicionales por semana más paginación. El informe omite comparaciones incompletas. La ausencia de una página puede deberse a límites de datos. Revertir lector y recolector juntos. No se requieren migraciones.

## Alternatives considered

Sumar páginas mezcla agregaciones diferentes. Dividir por el tráfico mundial distorsiona la cuota chilena.

## Verification

Ver pruebas y reproducción de 3I en el plan de recuperación orgánica. Aplican los controles de Constitución §6.
