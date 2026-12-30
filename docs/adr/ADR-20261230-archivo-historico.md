# ADR-20261230-archivo-historico

Date: 2026-12-30
Status: Proposed

## Context

Bingbot encontró un 404 en /tuplatainforma/archives/. Un GET reprodujo el fallo y confirmó 200 en /archives/.

## Decision

Ampliar ADR-20261228-recuperacion-rastreo con un 301 exacto entre esas dos rutas. Se conservan slugs y RSS conforme a la Constitución §4.3.

## Consequences

No se añade una página indexable. El 301 puede quedar en caché. Para revertir, retirar la regla y su caso de prueba y volver a desplegar.

## Alternatives considered

Descartar un comodín para el prefijo histórico porque no se han comprobado todos los destinos.

## Verification

Ejecutar los controles de 3F en el plan de recuperación orgánica. En Preview y producción exigir un solo 301 seguido de 200.
