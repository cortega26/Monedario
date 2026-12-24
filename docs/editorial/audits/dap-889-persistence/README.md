# #889 · Verificación de ingeniería de persistencia

Draft. Sin dictamen independiente. Producto y hashes en 00-scope.json. Constitución §§2 y 4. Contrato, límites de concurrencia y reversión en ADR-20261213-dap-precision, Proposed. Revertir el commit de producto en rama aislada reabre los defectos. Mantener bloqueo. No se cambió el motor, artículo ni fechas.

|Caso|Reproducción en eb48826|Control en 08f8196|
|---|---|---|
|A1|TAB antes de 180 genera fila incompatible|La terna validada se serializa en decimal, al recargar reproduce el saldo y el interés|
|A2|Eliminar Caso2 borra también Caso1|La colisión bloquea la operación y quedan ambas filas|
|A3|QuotaExceededError confirma guardado|Se informa falta de confirmación y queda una fila|

Evidencia externa del ZIP de ingeniería en evidence. Comparar red.jsonl y green.jsonl por ID, generados con delta.cjs del MathAudit anterior. browser.cjs y engine.cjs también proceden de esa auditoría. Se adaptó oracle.py para comprobar la reversibilidad y el bloqueo de eliminación. No usar esos scripts como único oráculo independiente. Nueve pruebas fallaron antes del cambio. La batería ampliada de integración incluye lectura fallida, cambio antes de escribir, cuota, permisos, identificadores y escritura ignorada. Pruebas de UI en dap-restore, dap-contract y los ocho recorridos 089. Se ejecutó check:ci, build, seis controles posbuild y Playwright. Ver evidencia adjunta y limitaciones antes de reutilizar.

No se purgan filas sin identidad. Cuentan para el cupo y se desplazan en orden de inserción con el límite normal. Una fila dañada con ID único y metadatos reconocibles se puede eliminar. Un almacén corrupto queda sin sobrescribir. La recuperación permite reintentar tras resolver el acceso o restaurar externamente una copia válida. No existe reparación automática. Fuera de DAP se mantienen los adaptadores de cálculo previos.
