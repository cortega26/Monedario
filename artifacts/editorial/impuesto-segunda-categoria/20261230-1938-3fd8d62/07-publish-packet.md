# Corrección de la tabla mensual de IUSC · PR #1004

Status: BLOCKED — pending human sign-off

Candidato `3fd8d62fc2dfe88b5d6fdc72367185b804a88ca8`. La corrección conserva
los centavos de los límites y rebajas y enlaza al año del período de la UTM.
Se mantiene la ruta y el motor de cálculo. Se incluye el registro de corrección.

[Revisión independiente 05 y 06](05-math-audit.md) con resultado PASS según
ADR-20261223. El auditor cotejó 16 filas mensuales y probó 32 fronteras.
La observación sobre la explicación previa de la rebaja queda para revisión
editorial separada. Los controles ejecutados sobre el candidato pasaron en
el [PR #1004](https://github.com/cortega26/Monedario/pull/1004).

El período depende del dato cargado. Si falla la presentación, revertir
el cambio de producto y su registro juntos.

## Decisión del editor humano

- [ ] Revisé el candidato, la evidencia y la lista de NORMA_YMYL §6.
- [ ] Apruebo la corrección y autorizo su publicación.

Nombre y fecha pendientes.
