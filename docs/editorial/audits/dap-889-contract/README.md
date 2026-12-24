# DAP 889 · Cambio de contrato y entrega técnica

Draft bloqueado. La instancia que hizo la segunda auditoría implementó este cambio posterior a su dictamen y no puede auditarlo. Nueva instancia aislada obligatoria. No hay aceptación del ADR, revisión normativa, firma ni autorización de publicación. Conservar las 73 hipótesis de claims-impact.json. Los estados son históricos.

## Control de cambios

Ver ADR-20261213-dap-precision, Proposed. Constitución §§2 y 4. El motor y el formulario comparten límites. No hay consumidor interno de un rango mayor. Se mantienen campos numéricos aproximados y unidades exactas. La vista usa texto para evitar la conversión del navegador, conserva el teclado numérico y vuelve a validar al cargar escenarios. Una escritura como 1.000 significa uno, nunca mil. No usar agrupación. Los escenarios preexistentes pueden conservar resúmenes de versiones anteriores hasta recalcular. Las llamadas externas con Number no pueden recuperar precisión perdida en origen.

|Caso|Rojo|Verde técnico|
|---|---|---|
|N1|9007199254740990.6 convertido en entero|Rechazo antes del evento, fila 35|
|N2|49.999999999999999 convertido en 50|Rechazo antes del evento, fila 36|
|N3|Cambio de saldo con signo y cero|Filas 33–34, +1 y −1. Igualdad visible sin signo|
|N4|Interés y saldo infinitos con Number.MAX_VALUE|RangeError para ambas rutas monetarias|
|E1, E2, E4 y coordinador|Historial en expediente delta|Filas 20, 21, 23 y 29 de green|
|M y TEA|Fecha anterior y anualización lineal|TermDepositSurfaces y CalculateTermDeposit, inversión del factor|

## Reproducción

pnpm install --frozen-lockfile, pnpm run check:ci y pnpm run build. Ejecutar pnpm exec playwright test dap-contract calculator-scenario-consistency calculator-states calculator-result-a11y -g 'DAP|deposito-a-plazo' sobre dist. En el ZIP usar la distribución descrita en LEEME. El comparador histórico de diferencias no es válido para esta versión. Ejecutar python3 docs/editorial/audits/dap-889-contract/replay.py con la captura green.

Vitest generó 5000 casos con semilla 889, LCG de 32 bits, todas las tasas en centésimas, plazos de 1 a 1095 y capitales en bandas baja y alta. Comprueba residuos ocultos, finitud, identidad exacta, redondeo por resto e inversión de TEA a 13 decimales. Playwright prueba cinco rechazos y 28 simulaciones con contraste independiente del saldo y de cada transición. El replay racional comprueba 41 entradas y dos restauraciones. Cero discrepancias en estas pruebas. Sin exhaustividad del producto cartesiano.

Seis superficies mediante surfaces.py, Vitest y navegador. Cuerpo del artículo intacto, formulario actualizado, metadatos y JSON-LD contrastados, catálogo y LLM, relacionados y guía sin intervención, motor y pruebas ampliados. Sin cambio de rutas o de vigencia. Riesgo residual de clientes externos, entradas históricas y formatos ambiguos. Reversión por commit de producto aislado manteniendo bloqueo.
