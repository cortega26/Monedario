# ADR-20261213-dap-precision

Date: 2026-12-13
Status: Proposed

## Context

MathAudit #889, D1/D2/D4. Constitución §2. La interfaz admite pesos enteros seguros y centésimas porcentuales. El saldo puede exceder Number.MAX_SAFE_INTEGER. La anualización lineal repetía la entrada bajo un nombre de tasa efectiva.

## Decision

Conservar los campos numéricos y las entradas positivas del caso de uso. Para pesos y centésimas representar los importes exactos en unidades de 1/3650000 de peso y redondear al peso al presentar, incluidos escenarios y diferencias absolutas. Los campos Number son aproximaciones. El contrato de effectiveAnnualRatePercent cambia explícitamente a la tasa compuesta anual equivalente al factor del período. Para recuperar la cifra lineal anterior usar annualRatePercent.

## Consequences

Solo CalculateTermDeposit.test.ts consumía directamente el campo en código activo. La página usa la tasa simple, la metodología selecciona interés y saldo. Los scripts históricos de auditoría quedan inalterados. El cambio semántico requiere migrar eventuales consumidores externos. No se presupone renovación bancaria.

## Alternatives considered

Un ajuste fijo de coma flotante depende de la escala. Limitar el capital reduciría el dominio. Una dependencia decimal es innecesaria para una escala fija.

## Verification

Vitest de CalculateTermDeposit y TermDepositSurfaces, Chromium y contraste racional del expediente DAP 889.
