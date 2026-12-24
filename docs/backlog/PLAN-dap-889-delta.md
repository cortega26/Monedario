# DAP 889 — corrección focalizada

Estado en revisión. Constitución §2, protocolo de ejecución §2.14. Conservar el artículo y el expediente original. Representar dinero de interfaz con numerador entero y denominador común hasta presentación, mantener la tasa simple de entrada y calcular la efectiva equivalente. Sin alterar la política de fechas.

| Comando | Criterio |
|---|---|
| pnpm exec vitest run tests/application/CalculateTermDeposit.test.ts tests/application/TermDepositSurfaces.test.ts | Empates, máximo seguro, TEA y fecha |
| pnpm run check:ci | Controles locales |
| pnpm run build | Sitio reconstruido |
| bash artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap/capture.sh /tmp/dap-captura | Seis superficies y regresión de navegador |

Riesgo de reinterpretar el campo efectivo. Documentar migración. Revertir juntos cambios de producto y datos ante regresión, conservar evidencia y bloqueo.

## Evidencia de ejecución

Producto 99f6b6a1. Etapa técnica local completada. Suite con 2371 pruebas aprobadas y una omitida, check:ci, build, controles posteriores y control editorial estricto sin bloqueo. Chromium reprodujo el fallo previo y los 31 vectores corregidos. Matriz y reversión en [expediente diferencial](../editorial/audits/dap-889-delta/README.md). El control remoto corresponde al HEAD de entrega. Pendiente revisión 05 independiente, sin autorización de publicación.

## Seguimiento DOUT y DWIZ sobre f225242b

Pruebas de catálogo, seis resultados del asistente, guía y pasajes tributarios.
Verificar con Vitest, mutaciones en copias y comparación de derivados. Mantener
G1, CAT1, GOV1 y el árbol de producción. Etapa 05 bloqueada.

Candidato fdc06925 sobre f225242b. Reproducción previa con 62 pruebas verdes
y texto mutado visible en Astro y Chromium. Ahora 65 pruebas dirigidas verdes.
La suite completa registró 2396 aprobadas y una omitida. El contenido y
el lockfile siguen intactos. Las referencias de los seis destinos y los
fragmentos revisados exigen revisar el cambio de texto o formato antes de
actualizarlas. El alcance finito no certifica la semántica del resto del sitio.

Control de cambio de pruebas. Riesgo de falsos positivos de formato en
fragmentos Astro y Markdown. Para revertir, deshacer el commit de pruebas
y mantener el bloqueo. El expediente interno output/audit/889-dout contiene
mutaciones, validaciones por SHA y el prompt. Frescura del snapshot de la rama
pendiente de integración separada. Se conservan FAIL e IND, precisión Proposed,
PR Draft y humanSignoff null. Requiere nueva instancia independiente de ChatGPT.
