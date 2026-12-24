# DAP #889 · Escenarios · 2026-12-14

Entrega técnica en Draft. La instancia Codex que auditó 6c41e172 implementó este cambio y no es elegible para auditarlo. Nueva sesión independiente obligatoria. Usar 00-scope.json, prompt de etapa 05, protocolo R1–R8, seis superficies y claims-impact.json como inventario mínimo. Sin renovar estados ni fechas. Sin aceptación del ADR Proposed, Compliance, firma ni autorización de publicación.

## Contrato y control de cambios

Constitución §§2 y 4. Ver ADR-20261213-dap-precision. La página conserva la entrada y el diferencial previos al rechazar, invalida el resultado y el guardado, y emite éxito solo al completar el cálculo. Los resúmenes históricos se conservan. La comparación se proyecta en memoria desde las tres entradas. Se rechazan controles incluso exteriores en escenarios almacenados. Registros sin identidad válida no se pueden listar. No cambia el límite de seis guardados ni el de tres columnas. Los registros dañados conservados pueden ocupar cupo. La reversión conjunta del commit de producto en rama aislada reabriría los problemas. Mantener bloqueo.

|Caso|8296bd8|eb48826|Guarda|
|---|---|---|---|
|P1|CR o LF interno termina en 10 días, $100 o 49%|Sin evento ni escritura parcial en filas 45–47|depositScenario, dap-restore|
|P2|Confirma aun con plazo ausente y exponente|Rechazo explícito, resultado inválido, imposible guardar, siguiente cálculo sin cambio de referencia|dap-restore y filas 44 y 50|
|P3|Intereses $3.560 y $3.559 para E1|Dos $3.560 sin mutar el almacenamiento ni el panel|calculatorScenarios, dap-restore y comparación en ambos txt|

Las primeras 43 observaciones son iguales, incluidas dos restauraciones tras recargar. Filas 48 y 49 mantienen 1.000 como uno. El script adapta el capturador histórico de la auditoría. No es un oráculo independiente.

## Consumidores y riesgo fuera de alcance

evidence/direct y all-consumers delimitan imports y referencias. Plan 089 recorre crédito de consumo, DAP, dividendo hipotecario, interés compuesto, jubilación, tarjeta y ambos sentidos de sueldo líquido. Solo DAP activa tryRestore y currentSummary. Los otros seis conservan la confirmación tras aplicar campos y la comparación guardada. Posible pérdida de caracteres o discrepancia histórica en esos flujos, sin demostrar cada caso ni corregirlos aquí. Se conserva la interfaz anterior. En almacenamiento compartido se filtra al leer y se conservan filas incompatibles al guardar. Revisar el riesgo de capacidad en almacenes alterados.

## Reproducir

Node 22.24.0, pnpm 11.7.0, Python 3.13 y Chromium 159.0.8154.6. Desde cada checkout usar pnpm install --frozen-lockfile y URLCHECK_PORT=48769 pnpm run build. Ejecutar node con la ruta absoluta a evidence/replay.cjs desde cada raíz y capturar stdout en el jsonl y stderr en el txt correspondiente en una copia. Ejecutar python3 evidence/check.py desde este directorio. Para la prueba roja copiar dap-restore.test.ts al checkout anterior. Copiar evidence/pw889.config.txt a pw889.config.ts en raíz temporal y ejecutar pnpm exec playwright test -c pw889.config.ts calculator-scenario-consistency dap-contract dap-restore --workers=3. La primera corrida roja precede a dos aserciones adicionales de guardado y exclusión.

Ejecución local con dependencias instaladas de la entrega anterior. check:ci pasó tras retirar la restricción de subprocesos EPERM del sandbox. 236 archivos, 2376 pruebas aprobadas y una omitida. Dos avisos de small-details ajenos al cambio. Build con 26 controles, 334 páginas HTML. Diez pruebas de navegador aprobadas. evidence/status contiene códigos de salida de controles posbuild. RSS conserva un alta ajena al cambio. Ninguna inferencia de producción.

## Preservación

git diff 6c41e172 eb48826 sobre los dos archivos siguientes queda vacío. SHA-256 iguales en 6c41e172, 8296bd8 y eb48826.

- src/application/use-cases/CalculateTermDeposit.ts · ce74651c118d44d97c21ca85a22f05916b0db48dd44095e36949d01be29851ca
- src/data/blog/deposito-a-plazo-uf-vs-pesos.md · c15354f01ea017e8f218346f2ba62934ac08631faba843f1bfa6fc2660dbd2e8
