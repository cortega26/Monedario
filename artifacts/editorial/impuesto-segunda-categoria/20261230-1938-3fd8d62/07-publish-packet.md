# Corrección de la tabla mensual de IUSC · PR #1004

Status: APPROVED — written human sign-off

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

El 30 de diciembre de 2026, por conversación directa con Codex, el editor
humano respondió «Aprobado» a la solicitud de firma y autorización para
publicar la corrección del PR #1004 identificada arriba, tras el PASS
independiente. Confirmó el registro con «La firma manual es modificar un
archivo, autorizo el cambio» y solicitó expresamente el cambio de regla.

Codex transcribe la decisión conforme a EDITORIAL_AI_PIPELINE §9.5 (#1005).
La aprobación se limita al producto auditado. No consta una declaración
separada de revisión personal de cada punto de la lista de NORMA_YMYL §6.
