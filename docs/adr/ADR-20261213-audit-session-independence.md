# ADR-20261213-audit-session-independence

Date: 2026-12-13
Status: Accepted
Modificado por: [ADR-20261223-revision-unica-correcciones](ADR-20261223-revision-unica-correcciones.md) para correcciones de contenido publicado.

Aceptación expresa del owner el 2026-12-13 en la conversación de coordinación de [#890](https://github.com/cortega26/Monedario/pull/890) sobre `8e188ef3968fce0051d6ab390c91ef3d7ee3f390`.

## Context

El [ADR aceptado de auditoría independiente](ADR-20260929-ai-independent-audit-protocol.md)
prefiere otra familia de modelos. El protocolo operativo §1 prohibía usar la misma familia
que el redactor. Esa prohibición contradice el pipeline
§2 y `INVARIANT.EDITORIAL.SEPARATION_OF_DUTIES`. A su vez, cambiar de rol
dentro de una conversación no garantiza independencia.

## Decision

Se aclara el ADR aceptado y se conserva su vigencia. Conforme a
[la jerarquía de autoridad](../governance/AUTHORITY_MODEL.md), el
[pipeline §§2 y 4](../../context/EDITORIAL_AI_PIPELINE.md) establece los
requisitos de aislamiento y prueba. El [protocolo §§1–3](../editorial/AI_AUDIT_PROTOCOL.md)
los aplica sin alterar el esquema v1.

La preferencia por otra familia se aplica dentro de las asignaciones de
MathAuditAgent a ChatGPT y ComplianceAgent a Claude Code. En ambos casos
se exige una instancia distinta por rol y una sesión auditora nueva y aislada.
Si la familia coincide con la del redactor, se documentan expresamente el
aislamiento, la reimplementación de cálculos aplicables y la verificación
adversarial de fuentes primarias. Una sesión nueva por sí sola es insuficiente.

Aplicación prospectiva desde la integración.
No cambia la validez de auditorías anteriores ni exige reescribir expedientes.

## Consequences

El mapa de roles de `CONTRACT.EDITORIAL.PUBLISH_PACKET` remite a las pruebas
de cada sesión. La revisión manual debe comprobarlas. El coste adicional es
documentar cómo se aisló la sesión y cómo se verificó el producto en el SHA
indicado. Se mantienen los informes 05 y 06, R1–R8, las seis superficies,
la prohibición de modificar el producto durante la auditoría y la firma humana.

## Alternatives considered

Prohibir toda coincidencia de familia impediría la combinación prevista de
Claude para redacción y Claude Code para cumplimiento. Admitir únicamente una
declaración de sesión nueva dejaría sin probar el trabajo independiente.

## Verification

- Comprobar tres instancias distintas y evidencia de aislamiento. Rechazar
  una conversación reutilizada incluso si cambia el modelo.
- Para la misma familia, comprobar comandos, resultados y pasajes primarios.
  Una errata sin efecto material sigue el §3. La falta de cálculo exigible
  o fuente esencial impide acreditar la afirmación.
- Ejecutar `pnpm run check:context`, `pnpm run check:docs`,
  `pnpm run check:audit-artifacts` y
  `pnpm exec vitest run tests/scripts/check-audit-artifacts.test.ts`.
  El validador revisa el esquema y la relación entre defectos y veredicto.
  No demuestra el aislamiento de una sesión.
