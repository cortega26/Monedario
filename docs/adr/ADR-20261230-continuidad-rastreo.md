# ADR-20261230-continuidad-rastreo

Date: 2026-12-30
Status: Proposed

## Context

Dos ejecuciones programadas quedaron separadas por más de ocho horas. La consulta móvil de dos horas omitía errores entre ellas. Aplica la sección 6 de docs/AI_ENGINEERING_CONSTITUTION.md.

## Decision

Cada observador conserva solo el segundo UTC final de su última consulta válida. En Actions el job serializado restaura la caché más reciente de su prefijo en main y crea una entrada por intento. El escritorio mantiene su archivo local. Consultar estados HTTP desde ese segundo incluido hasta el nuevo corte excluido. Avanzar también ante incidentes, conservar el registro anterior ante fallos de telemetría. Mantener ventanas móviles independientes de actividad general, Googlebot y Bingbot de 2, 12 y 6 horas.

## Consequences

Sin caché se declara un inicio de dos horas. Tras más de 24 horas se alerta por cobertura parcial y se consulta el último día. La expulsión de caché, una escritura fallida y la llegada tardía de eventos pueden causar omisiones o repeticiones. Los controles públicos y de silencio pueden repetir avisos mientras dure el problema. No se garantiza entrega única entre observadores.

## Alternatives considered

Una ventana móvil fija de 24 horas volvería a alertar por incidentes históricos. El registro en Git requeriría permisos adicionales.

## Verification

Ejecutar uv run pytest tests/test_crawler_health.py y verificar en dos ejecuciones consecutivas de Actions la restauración y coincidencia de cortes. Revertir el workflow y el monitor juntos para recuperar la ventana fija.
