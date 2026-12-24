# Decisiones operativas para Monedario · 2026-12-12

Diseño para 355d332bc1269d2b5691eb9f668b13b15e293262. Estimaciones de ingeniería para una persona, sin tiempos de cola, aprobación ni revisión humana. Cada fila se puede autorizar por separado. El [ADR editorial](https://github.com/cortega26/Monedario/blob/509eeb5fd1123cd1d4c3d1cbce78c4a243f91e78/docs/adr/ADR-20261212-vigencia-editorial-y-datos.md) desarrolla el caso #836 sin reabrirlo.

| Orden | Entrega | Esfuerzo | Impacto y riesgo |
|---|---|---|---|
| P0 | C. Recuperar el build en los consumidores actuales | 1–2 días | Desbloquea PR legítimos. Riesgo medio de consumir otro build |
| P0 | ADR, medir y separar vigencia | 2–4 días + revisión | Evita cinco prórrogas observadas. Alto riesgo si se cambian fechas sin evidencia |
| P1 | A. Ingesta IPC idempotente | 0,5–1 día | Elimina PR de fecha sola. Bajo si se limita a IPC |
| P1 | B. Resúmenes del índice | 0,5 día | Ocho resúmenes afectados. Bajo, verificar consumidores |
| P1 | D. Inventario y simulación de purga | 1–2 días | Tres incidencias reportadas. Riesgo medio de omitir derivados |
| P2 | ADR, piloto de actualización dinámica | 3–5 días | Reduce intervenciones recurrentes. Alto si se confunde dato y regla |
| Condicionado | D. Activación tras autorización propia | 1–2 días | Depende de claves de caché y señal fiable de despliegue |

## C · El build existió, pero la transferencia falló

En [CI #1906](https://github.com/cortega26/Monedario/actions/runs/49001169136), intento 1, el [productor](https://github.com/cortega26/Monedario/actions/runs/49001169136/job/150718009959) terminó verde. A las 17:03:02 UTC el servicio rechazó reservar site-build-handoff-49001169136-1 con “cache write denied: token has no writable scopes”. También rechazó la caché de Astro. [Accessibility](https://github.com/cortega26/Monedario/actions/runs/49001169136/job/150718447946) y [External URL check – PR](https://github.com/cortega26/Monedario/actions/runs/49001169136/job/150718563132) fallaron a las 17:03:55 y 17:04:00 al restaurar exactamente esa clave. No llegaron a comprobar las páginas en esos jobs.

.github/workflows/ci.yml:3 declara contents read e issues write. El paso cache/save v6.1.0 de la línea 227 solo advierte. Las dos restauraciones exigen acierto y aíslan run_id y run_attempt. El log prueba una denegación del servicio de caché. No demuestra que falte actions:write en GITHUB_TOKEN ni identifica si la causa administrativa es repositorio, evento o runner. Comparar tipo de evento, origen del PR, intento, runner y advertencias de un run sano antes de tocar permisos. No usar pull_request_target.

**Propuesta.** Mantener jobs, nombres, dependencias y alcance de cada intento. Hacer opcional exclusivamente el transporte. El productor, tras los controles actuales, publica como output un digest reproducible de dist/ por ruta y contenido, incluidos archivos ocultos. Medir primero dos builds del mismo checkout y fijar los insumos de tiempo y snapshot si difieren. En cada consumidor restaurar en destino limpio solo con clave exacta, sin prefijos. Si hay miss o indisponibilidad documentada, limpiar restos parciales y ejecutar una vez pnpm run build:ci en el checkout del mismo SHA con bootstrap, lockfile, variables y pasos previos equivalentes. Reutilizar la secuencia del productor. Validar estructura, ausencia de enlaces fuera de dist/ y digest antes de ejecutar las verificaciones. Un hit corrupto, SHA distinto, digest ausente o reconstrucción divergente debe fallar explícitamente.

Si la igualdad no es reproducible, preferir ejecutar los controles directamente sobre dist/ en el productor tras evaluar los nombres de checks requeridos y sus dependencias. No aceptar un segundo sitio distinto ni eliminar un check requerido. Alternativa de transferencia mediante artifact único de un día, con archivos ocultos de dist/ acotados, descargado por ID del mismo intento y digest verificado. Evitar como primera opción por los antecedentes de cuota de ADR-20261118-ci-artifact-degradation-policy y las restricciones de las pruebas estáticas. Una nueva ejecución parcial no debe heredar otro intento.

**Aceptación.** Adaptar tests/static-analysis/ci-build-artifact-reuse.e2e.test.ts y contrastar upload-workflow-artifact-action.e2e.test.ts. Simular acierto sin reconstrucción, escritura denegada, miss, restauración parcial, intento distinto, .well-known ausente, hash distinto, build fallido y enlace oficial roto. Probar PR y workflow_dispatch según sus condiciones actuales. Exigir evidencia de ejecución de check:urls:external:ci y Playwright, incluidas pruebas de privacidad. URL sigue bloqueante y accesibilidad conserva su política actual. Medir tiempo frente a los 15 minutos de cada job y coste de dos reconstrucciones. No tolerar errores del validador. Revertir el cambio de transporte si el sitio no coincide. Registrar cache hit, reconstrucciones y fallos por separado.

## A · IPC

[#869](https://github.com/cortega26/Monedario/pull/869) abierto en 0b76c3c0 cambia solo actualizadoEl de 2026-12-08 a 2026-12-12. [#861](https://github.com/cortega26/Monedario/pull/861) cerrado sin merge en b1435437 hizo lo mismo al día 11. En #869 siguen 323 entradas, enero de 2000 a noviembre de 2026 y la misma fuente. Una ejecución puede haber consultado al proveedor, pero la fecha UTC de ejecución no prueba una nueva observación mensual ni una revisión de la serie.

scripts/fetch-economic-history.mjs:311,419 genera fechas de ejecución y 484–510 escribe tras comprobar pérdidas y revisiones. refresh-ipc-history.yml invoca --solo=ipc y reutiliza una rama. El ADR-20261010 quiere que sin diff no haya PR. check-economic-snapshot-freshness.mjs:212 compara el último período IPC real contra el snapshot. UF sí comprueba el latido actualizadoEl en la línea 183. La calculadora de inflación importa la serie.

**Propuesta.** Solo para ipc-historico.json, después de validar la serie final combinada y ejecutar ambos guards, comparar objetos parseados excluyendo exclusivamente actualizadoEl de primer nivel. Conservar orden de serie, tipos, proveedor, unidad, límites, conteo y campos nuevos. Si son iguales, no escribir. Registrar consulta, período y resultado en el log existente. Ante archivo inválido abortar, ante primera ingesta válida escribir. Preservar el gate de frescura aun sin escritura, los controles de revisión y la acción de PR sobre la rama estable. Verificar cómo trata esa acción una rama antigua sin diff antes de automatizar cierres. Cerrar #869 como redundante únicamente tras revalidar su HEAD y recibir autorización.

**Aceptación.** Dos ejecuciones idénticas en días UTC diferentes dejan los mismos bytes y cero PR. Mes nuevo, cambio de origen o metadato semántico producen diff revisable. Fecha perdida o revisión no autorizada abortan antes de comparar. Probar último período rezagado, primera ingesta y modo completo con UF intacto. Rollback del comparador sin reescribir históricos.

## B · D9 / [#870](https://github.com/cortega26/Monedario/issues/870)

scripts/hero-images/scan-articles.mjs:99 usa summarizeBody(body, 280) de lib.mjs. El helper quita guiones y el signo de cierre antes de normalizar, dejando el inicio de comentarios visible. Ocho campos summary contienen markdownlint en context/published-articles-index.json.

**Propuesta.** En summarizeBody retirar comentarios HTML cerrados, incluidos multilínea, con un espacio tras retirar bloques de código y antes de limpiar Markdown o truncar. Proteger ejemplos literales de código. No consumir hasta fin de archivo si falta cierre. Regenerar con node scripts/hero-images/scan-articles.mjs y revisar el diff completo. No tocar las fuentes ni cambiar la semántica del recuento de palabras.

**Aceptación.** Casos de comentario inicial, entre palabras, consecutivo, multilínea, mal cerrado, código literal, enlaces y corte de 280 caracteres. Cero directivas filtradas, primer texto visible conservado y dos regeneraciones idénticas. Revisar cualquier cambio fuera de los ocho casos, slugs, orden, rutas, prompts y hashes. Ejecutar pruebas de hero-prompts-draft-articles y export-reddit-catalog, y verificar build-page-lastmod. Rollback del helper junto al índice generado.

## D · Caché del dominio personalizado

Tres incidentes comunicados. El antecedente de #866 muestra que una respuesta 200 puede conservar cabeceras antiguas. Un HIT por sí solo no demuestra obsolescencia. No se inspeccionaron reglas privadas de la zona ni se atribuyen las tres incidencias a una causa única. No encontré purga de zona por URL en scripts o workflows. Pages despliega fuera de CI.

**Primera entrega sin credenciales.** Comparar el último despliegue de producción exitoso con el nuevo por SHA y salida final, incluyendo eliminaciones y redirecciones. Construir una lista deduplicada de URL públicas desde el mapa de rutas generado. Usar el host canónico exacto, HTTPS, barra final para páginas y ruta exacta para archivos. No construir URLs desde post.id. Comparar contenido y política de respuesta por ruta, no solo HTML.

- Artículo modificado o retirado, ruta anterior si corresponde, herramientas y páginas relacionadas que cambien, portada, hubs, RSS, sitemaps, llms.txt, llms-full.txt y archivos de búsqueda efectivamente modificados.
- Registro de correcciones y páginas que muestran el aviso o corrección. Incluir los recursos técnicos que cambien, como catálogo y OpenAPI.
- Para _headers comparar reglas efectivas antes y después sobre la unión de rutas, incluidos comodines y exclusiones. Una modificación exclusiva de Link, canonical HTTP, seguridad, caché o indexación entra aunque los bytes coincidan. Si una regla global excede el límite acordado, detener y entregar el listado. No escalar a purga total.

**Activación futura.** Solo desde un entorno confiable al confirmar producción, dominio y SHA activos de Pages. Nunca desde código de un PR. Volver a comprobar el despliegue antes de cada lote, descartar eventos viejos y registrar SHA, lote y resultado sin secretos. Comenzar con intervención manual sobre la lista revisada. Si se automatiza, usar exclusivamente Cache Purge en la zona concreta y una lista de URLs permitidas en el cliente. El permiso de zona por sí solo no limita rutas. Validar claves personalizadas, variantes y reglas de reescritura antes de seleccionar el formato de files. Respetar cuota efectiva, Retry-After y reintentos limitados. Detener en errores de autorización o variantes desconocidas.

**Aceptación.** Ensayar en seco cambio solo de cabecera, corrección con varias superficies, eliminación, URL ajena, vista previa, despliegue posterior concurrente y 429. Verificar GET y HEAD canónicos sin parámetros antes y después, estado esperado, Link único, Cache-Control, cabeceras de seguridad, robots, canonical y marcador de contenido. Registrar Age, CF-Cache-Status, ETag y CF-Ray por punto observado. Repetir tras calentamiento. Si persiste el desfase, contrastar salida desplegada, reglas de dominio y variantes antes de repetir la purga. Una purga no retira copias del navegador. Rollback desactivando el disparador y verificando las mismas rutas al volver a un despliegue anterior.

Referencias oficiales de Cloudflare sobre [purga individual y claves personalizadas](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/) y [API de purga y permisos](https://developers.cloudflare.com/api/resources/cache/methods/purge/).

## Registro canónico del mandato del 12 de diciembre

Base 355d332bc1269d2b5691eb9f668b13b15e293262. Dirección técnica autorizada, sin merge, despliegue, cierre, permisos ni firma. Este registro continúa el PLAN-close-link-headers-and-pr-backlog anterior. Preservar #836 y la contención de #862.

| Trabajo | Evidencia de aceptación | Estado inicial |
|---|---|---|
| CI | pnpm exec vitest run tests/static-analysis/ci-build-artifact-reuse.e2e.test.ts y consumo del mismo dist por intento | #1906 reproducido |
| Vigencia | pnpm run check:editorial-timeliness detecta los cinco casos, pnpm run build sin cambios públicos | Sin firmas nuevas |
| IPC, índice y FAQ #860 | pnpm run test, regeneración y comparación de salidas, primera FAQ y exclusiones | Independientes |
| Agentes y caché | GET y HEAD canónicos, matriz de Accept y ensayo sin credenciales | Solo lectura |
| Piloto, Skills, WebMCP, MCP | Evidencia de utilidad y control de procedencia | Sin activación |

### Evidencia de implementación y próximos pasos

Corte inicial del 12 de diciembre. La tabla conserva los HEAD y pruebas de los borradores originales. Para el estado vigente y los SHA de integración consultar la sección final.

| PR | Rama | HEAD | CI | Tests locales PASS |
|---|---|---|---|---:|
| [#871](https://github.com/cortega26/Monedario/pull/871) | `fix/verified-dist-handoff` | `2afcf8e1b0c18fe33f8051598d58873a8abf3df2` | [49031112336](https://github.com/cortega26/Monedario/actions/runs/49031112336) | 2341 |
| [#872](https://github.com/cortega26/Monedario/pull/872) | `fix/normative-sla` | `509eeb5fd1123cd1d4c3d1cbce78c4a243f91e78` | [49031118429](https://github.com/cortega26/Monedario/actions/runs/49031118429) | 2344 |
| [#873](https://github.com/cortega26/Monedario/pull/873) | `fix/faq-first-question` | `fcf00e62f81de18b514daa0eac81490c1bd12b6e` | [49031125061](https://github.com/cortega26/Monedario/actions/runs/49031125061) | 2346 |
| [#874](https://github.com/cortega26/Monedario/pull/874) | `fix/ipc-semantic-refresh` | `e4a59af48fefe2399457c0b9f07bc8253ad92da3` | [49031132278](https://github.com/cortega26/Monedario/actions/runs/49031132278) | 2342 |
| [#875](https://github.com/cortega26/Monedario/pull/875) | `fix/index-html-comments` | `5e0014d7d8fd449ef4332266b9ccd152b846677d` | [49031138589](https://github.com/cortega26/Monedario/actions/runs/49031138589) | 2342 |
| [#876](https://github.com/cortega26/Monedario/pull/876) | `chore/cache-dry-run` | `c0f1093dcec8f543c4f07dd12001bd1a525984b7` | [49031393747](https://github.com/cortega26/Monedario/actions/runs/49031393747) | 2343 |

Node 22.24.0 y pnpm 11.7.0. Una prueba omitida por suite. Se ejecutó pnpm run check:ci por intervención de código, con repetición de pnpm run test tras los ajustes del revisor. El checker de fechas falla deliberadamente en #872. Para #871, #872 y #873 se comprobó build:ci, check:rss, check:urls:ci, check:economic-snapshot-freshness, check:indexable-url-freeze, check:toc-i18n y check:editorial-guard. Cada build dio 334 páginas, 26 postchecks y 9.818 enlaces sin roturas. En la primera pasada de FAQ el puerto aleatorio 4398 devolvió referencias Vite ajenas a dist. Con URLCHECK_PORT=18436 pasaron las tres ramas sin alterar baselines ni silenciar errores.

- #871. Dos builds de control y recuperación local real con CACHE_HIT=false y prueba del productor. Simulación de hit, intento incorrecto y corrupción, denegación histórica #1906 y comprobación estática de tolerancia solo en transporte. Los consumidores reales restauraron site-build-handoff-49031112336-1 y pasaron. La siguiente validación natural es observar el primer miss real. No provocar denegaciones de permisos.
- #872. Para vigencia consultar el run de #872, que registra 54 publicados, 5 stale, drift 0 y 0 sin fecha. CI permite el fallo en pull_request. Mantener bloqueado hasta acreditar las cinco revisiones de TD-0116. No simular firma. La simulación de enero del ADR en la nueva rama mantiene vencimiento 02-09, siete vencimientos totales en enero y deriva solo en los dos casos de cambio de UTM. Sin publicación de fixtures.
- #873. #860 reproducido en el parser previo. Validar el diff de datos estructurados. Catorce pruebas focalizadas y 45 pares publicados por el build coincidentes con el texto visible al normalizar puntuación y espacios. Se excluye HTML opaco y se usa la respuesta del cuerpo. No restaurar FAQ de contenido retirado.
- #874. Cuarenta pruebas focalizadas con guards y fixtures, sin nueva adquisición. #869 seguía en 0b76c3c0128796773e2ab25f317059f86a9ffc96, solo cambia la fecha. Solicitar cierre por redundancia tras nueva comprobación y autorización independiente.
- #875. #870 reproducido. El generador cambió exactamente ocho summary en cada uno de context/published-articles-index.json y scripts/hero-images/manifest.json. Segunda ejecución idéntica. No cambios de hash de imágenes, rutas o artículos. Revisar e integrar solo tras autorización.
- #876. Tres casos sintéticos del comparador sin credenciales. Pendiente entregar dos inventarios reales completos y acreditados, incluidos headers efectivos y variantes. No autoriza activación.
- Agentes. [Anexo HTTP, diagnóstico, políticas y procedimientos](DIAGNOSTICO-agent-readiness-20261212.md). Mantener HTML y señales administradas actuales. Plan y reglas autenticadas pendientes. Pilotaje condicionado al cierre de TD-0116. Sin cambios en #857, #867, la contención de #862 ni el expediente de #836.

La aprobación de integración, la confirmación de Pages y la verificación canónica posterior son hitos separados. No usar el resultado de un workflow para marcar un despliegue exitoso. Ante fallo, detener solo la rama afectada y aplicar el rollback indicado en su PR y ADR.

## Ciclo individual del 13 de diciembre · #888

Base #886 f8cb602c44f4514552494db8cbb8d6ce6c44a004. Mantener #872, #886 y este Draft bloqueados. No hay autorización editorial de integración. La rama de producción incorpora la continuidad operativa por #887, fcbcf6d18268ab1f3bddad63a6c6833c2baaf676, Docs CI 49131328148, Push on main 49131501477, Pages 4a56ecee-c229-4fb2-8b3a-4271df2b4a72 y muestra HTTP satisfactoria en Pages y dominio principal. Sigue abierta #277.

Registro de modificaciones materiales del 13 de diciembre. El campo updatedDate identifica la edición del candidato. La revisión anterior del 3 de agosto, las observaciones fechadas del snapshot y la aprobación humana pendiente son independientes.

- Depósitos. Separar interés simple y efectivo para evitar una comparación de factores incompatibles y acotar plazo y tributación según CMF, SII y LIR 57.
- APV. Distinguir la fracción bonificable de la pérdida total y detallar retiros según DL 3500 arts. 20 L y O y LIR 42 bis y 43.
- Arriendo. Separar reajuste ordinario, mora y renovación para evitar generalizaciones según Ley 18101 art. 21 y Código Civil arts. 1545 y 1956.
- IPC. Distinguir ventanas con comparaciones discriminantes y pesos ficticios según INE base 2023 tabla 4 y apartado 8.1.4.
- UF. Evitar que se tome una consulta histórica por el importe de hoy según BCCh y serie diaria SII.

| Artículo | Producto | MathAudit | Observaciones abiertas | Matriz y resultado |
| --- | --- | --- | --- | --- |
| DAP | 525abc8694d3b298bcd83c1616a6800214d1879c | CONDITIONAL | C-DAP-D3, C-DAP-D4, N-D1, N-D2, N-D3, N-D4, N-D5, M-D1, C-DAP-A1 | [Matriz](../../artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-0917-cierre/02-dossier.md) · [Dictamen](../../docs/editorial/audits/cierre-dap-20261213/03-report.md) |
| APV | 1c2e5f0178f866e535f7c7e9d92f78ae25fdcb83 | FAIL | M-D1, M-D3, C-APV-D1, C-APV-D2, MA-D1, MA-D2, MA-D3, MA-D4, MA-D5, MA-D6, MA-D7, MA-D8 | [Matriz](../../artifacts/editorial/que-es-el-apv/20261213-0917-cierre/02-dossier.md) · [Dictamen](../../docs/editorial/audits/cierre-apv-20261213/03-report.md) |
| ARR | f2ba3361af5fa6a64214c3ef34a056f467eeab6c | FAIL | MA-D1, C-ARR-D4, C-ARR-D5, C-ARR-D1, MA-D2, MA-D5, M-D1, MA-D3, MA-D4 | [Matriz](../../artifacts/editorial/reajuste-arriendo-uf-ipc-chile/20261213-0917-cierre/02-dossier.md) · [Dictamen](../../docs/editorial/audits/cierre-arr-20261213/03-report.md) |
| IPC | c10c6445fb2e0cec9a415211d530904778556a7a | FAIL | C-IPC-D1, C-IPC-D2, C-IPC-D3, M-D1, C-IPC-A1, M-D3, M-D4, M-D5, M-D6, M-D7, M-D8, M-D9 | [Matriz](../../artifacts/editorial/que-es-el-ipc-chile-como-se-calcula/20261213-0917-cierre/02-dossier.md) · [Dictamen](../../docs/editorial/audits/cierre-ipc-20261213/03-report.md) |
| UF | a6f37c1f20c7293a5bbd7b3ec1581c2fb4108e89 | FAIL | C-UF-D1, C-UF-D2, C-UF-D3, C-UF-A1, M-D2, M-D3, M-D4, M-D5, M-D6, M-A1 | [Matriz](../../artifacts/editorial/que-es-la-uf/20261213-0917-cierre/02-dossier.md) · [Dictamen](../../docs/editorial/audits/cierre-uf-20261213/03-report.md) |

Los informes 05 se conservan con su veredicto original. Una divergencia de presentación, fecha o metodología del auditor requiere comprobación específica. En APV, la función mr del cálculo independiente toma el extremo inferior inclusivo. El art. 43 usa el extremo superior inclusivo («no sobrepase las 70 unidades tributarias mensuales, 13,5%»). La tasa a la derecha del umbral y el ahorro al descontar el último peso son preguntas diferentes. Conservar la discrepancia para revisión independiente.

Pruebas por producto con Node 22 y pnpm, Vitest 2355 correctas y una omitida, build, RSS, 54 rutas, guard editorial y Chromium a 375 y 1366 px. Un intento de arriendo chocó con un servidor de desarrollo en el puerto 4398. La repetición con URLCHECK_PORT=48458 pasó. Los hashes de dist identifican builds locales. Para los cuatro primeros quedaron extractos, sin archivo completo de dist. Las copias de APV conservan ocho espacios finales dobles de Markdown entre borrador y LLMS para no alterar los hashes. No equivalen a comprobaciones de producción.

Ante fuentes o superficies pendientes no remitir a Compliance ni pedir firma. Preservar dictámenes de #886. Antes del siguiente ciclo, completar evidencias por defecto, congelar las superficies en el SHA que se vaya a integrar y contrastar los extremos del motor. Si persisten bloqueos tras el segundo ciclo adicional, efectuar análisis de causa raíz antes de otra sesión. Reversión por retirada del candidato dependiente.

## Integraciones verificadas desde 355d332b

- #871 bd8cea7a8c0adda1d114b4e06c294548a7e9028f. Push 49035665114 y Pages 1c9f44f4 correctos. Portada 200 con Link y catálogo disponible. CI 49031112336 consumió caché. Accesibilidad 197 s y URLs 127 s frente a 900 s cada uno. Incluso añadiendo los 67 s del productor queda margen estimado. Reejecutar todo si cambia el intento. El digest rechaza pruebas corruptas o de otra ejecución. Deuda pendiente de evaluar builds deterministas para eliminar la restitución de CACHE en sw.js, generatedAt del JSON e ID del gradiente UF y sus referencias. Exigir dos builds idénticos antes de retirarla.
- #874 0c698981ddaaadfe0991d4a4a814a3628808dbb9. 40 pruebas, Push 49035883603 y Pages 8af7cc92 correctos. Portada y API disponibles. #869 redundante por cambio exclusivo de actualizadoEl.
- #875 4c17f9f2d0b210916c02b1176cf7274c8096a309. Push 49036180596 y Pages 849bc761 correctos. Portada y LLMS disponibles. Ocho resúmenes corregidos en ambos artefactos, ocho pruebas y regeneración estable. #870 cerrado.
- #873 3438f508fc30bd7031358dc08b3169f3c5f647aa. CodeQL detectó concatenación al quitar comentarios. HEAD corregido 8813bb27aec68b6f891cdf785217790230562d0f, CI 49035763241, 15 pruebas. Push 49036395897 y Pages 8bdc7b80 correctos. 60 rutas comparadas, 45 pares FAQ iguales y cero diferencias. #860 cerrado.
- #872 permanece en borrador, sin autorización de integración. Reproducción en 509eeb5f con cinco vencimientos al 2 de septiembre. Contraste preliminar del 12 de diciembre en output/validation/872-revision-12dic/evidencia.md (local, SHA256 854a3efe3fa30682cbf7aac91261f5bbf44ba57e4a4c1368ca0b5875b2afe386). Revisar por separado la excepción CMF y rentabilidad real de depósitos, límites por vía de aporte APV, IPC interanual frente a acumulado, supuestos históricos UF y alcance de la Ley 18.101 en arriendos. Requieren validación independiente y firma humana. Ningún cambio de fecha o cadencia.
- Validación real de invalidación bloqueada. Se distinguieron 849bc761 y 8bdc7b80 por el JSON de indicadores servido en pages.dev (22:47:01 y 22:50:42 UTC). El inventario de 185 rutas indexables del 2 de agosto no certifica respuestas, redirecciones, assets, variantes ni cabeceras del dominio productivo. Obtener dos inventarios completos acreditados antes de ejecutar el simulador con datos reales. Sin purga.
- #876 844f8f87d36472dc17e41196368b40825a8c356d. Tres pruebas sintéticas, Push 49036782929 y Pages c724802d correctos. Portada 200 con descubrimiento del catálogo.
- [#877, registro y comprobantes de cierre](https://github.com/cortega26/Monedario/pull/877). Consultar el evento de integración y los checks del commit resultante para obtener el SHA final y el despliegue de este mismo documento.

## Continuidad · 13 de diciembre de 2026

- Base acreditada dca4264aabee5fdcde50e8786e6f910053efe0d4 y seis ejecuciones satisfactorias de main. #869, #860 y #870 cerrados. El único avance observado a ee247c0d62adbb04dfaf6fe74e938f2b4060effb fue el snapshot económico. [Matriz y cambios de seguridad #878–884](DIAGNOSTICO-dependabot-20261212.md).
- [#872](https://github.com/cortega26/Monedario/pull/872) Draft bloqueado en 87dab995dad1e86c4a3a3687bb542947ab15de0d. Conserva el HEAD histórico 509eeb5f y ambos avances de main sin reescritura. Coincidió el SHA-256 local registrado arriba. Node 22.24.0 y pnpm 11.7.0, 2359 aprobadas y una omitida. check:editorial-timeliness sigue fallando con 54 publicados, cinco vencidos el 2 de septiembre, cero drift y cero fechas faltantes. TD-0116 sigue abierto.
- [#886](https://github.com/cortega26/Monedario/pull/886) Draft bloqueado en a08880d0008824179fe4e38b5156e2cb5aba3921 sobre ee247c0d. Candidatos previos 44f67d43 y 198de364 reunidos conservando las cinco correcciones, 50 en total. Producto 4cb7757d y alcance docs/editorial/audits/vigencia-cinco-20261213 en la rama. IPC 17 filas, APV 19, arriendo 13, depósitos 11 y UF 22. Matrices preliminares y fuentes en artifacts/editorial por slug del 12 de diciembre. Quedan sin acreditar exhaustividad, MathAudit y Compliance en sesiones independientes, equivalencia de motores y accesibilidad completa. Sin veredicto ni solicitud de firma. No renovar fechas.
- #886 local. Build, rutas 54 sin cambios, RSS sin bajas, guard editorial y suite con 2355 aprobadas y una omitida. check:ci sobre producto con avisos de detalles pequeños, resumen externo ausente y selector de sueldo líquido. Tras agregar el alcance se comprobó docs y editorial estricto 48/48. En los cinco HTML locales coinciden H1, headline de BlogPosting y título de llms-full con URL canónica, sin noindex, imágenes del artículo con atributo alt y destinos de calculadora construidos. Revisar en especial el resumen de 50 UF mensuales de la calculadora APV frente a la vía directa. La herramienta de depósitos muestra base 365. Estos controles no certifican los cálculos.
- [#885](https://github.com/cortega26/Monedario/pull/885) Draft a7a8f3406a4b60bbe4a980fb0d547dcda502e41f sobre dca4264a. Siete pruebas dirigidas, suite 2359 aprobadas y una omitida. Ensayo en dist local de #884 con identificador ficticio, 1228 artefactos, 69 líneas de reglas de cabeceras y 6 redirecciones. Manifiesto parcial. Ningún inventario efectivo completo. Sigue pendiente el par de despliegues acreditados de #876. TD-0117 permanece abierto con criterios de equivalencia en el runbook del candidato. Sin cambios en Cloudflare ni Agent Readiness.

### Propuesta condicionada a resolver TD-0116 e integrar #872 con autorización

Medir dos ciclos de 30 días con la política actual y los expedientes existentes. En las 82 filas preliminares hay 12 estructurales, 31 normativas, 4 dinámicas, 33 derivadas y 2 históricas. Conservar los identificadores de fila y vincular las fuentes repetidas una vez por versión y fecha en sources.yaml. Comparar el hash del pasaje y la versión de la fuente en cada revisión. La ausencia de diferencias solo facilita el cotejo. Verificar las normas y su vigencia expresamente, usar snapshots para observaciones, repetir cálculos cuando cambien entradas o motor y preservar la fecha de cada ejemplo histórico. No propagar aprobaciones.

Registrar por ciclo minutos de revisión, cotejos duplicados, filas modificadas por clase y defectos omitidos detectados en segunda lectura. Objetivo exploratorio de reducir 20 % los cotejos repetidos sin aumentar omisiones. Suspender la reutilización si oculta un cambio material. Todavía no hay serie suficiente para proponer otra periodicidad. Sin cambios de riesgos, puertas o cadencias.

### Actualización tras auditoría independiente · 13 de diciembre

Esta entrada sustituye el estado de espera del apartado anterior. [#886, expediente matemático](https://github.com/cortega26/Monedario/tree/f8cb602c44f4514552494db8cbb8d6ce6c44a004/docs/editorial/audits/vigencia-cinco-20261213) y [dictamen de Compliance](https://github.com/cortega26/Monedario/tree/f8cb602c44f4514552494db8cbb8d6ce6c44a004/docs/editorial/audits/vigencia-cinco-20261213-compliance) sobre el mismo producto 4cb7757d. No solicitar firma. Los 05 y 06 están en los expedientes por slug. Claude revisó en sesiones separadas de la redacción GPT. 34 comparaciones aritméticas reproducidas sin divergencia, 31 filas OK y 51 sin verificar en el alcance matemático. Cinco CONDITIONAL en MathAudit. Compliance registró 20 observaciones de producto y cinco de paquete. No sumar como defectos independientes los dos informes.

| Orden sugerido | Compliance | Siguiente ciclo |
|---|---|---|
| Depósitos | FAIL | Regla de decisión, alcance de los 90 días, retorno bruto y tributación |
| APV | CONDITIONAL | Límites y excepciones en retiros, fechas contradictorias, vía de aporte |
| Arriendo | CONDITIONAL | Inferencias contractuales, renovación y mora |
| IPC | CONDITIONAL | Canasta y metodología INE, ejemplo de diciembre |
| UF | CONDITIONAL | Regla de reajuste, alcance contractual y serie histórica |

Las pruebas de cinco herramientas, HTML, JSON-LD y LLMS son parciales y no modifican los dictámenes. Axe en 375 y 1366 px sin infracciones detectadas. Contraste de color requiere revisión manual. Faltan remediación separada, nuevas auditorías y resolución humana de los puntos reservados. Mantener #872 y #886 bloqueados. #872 y #885 tuvieron 15 éxitos remotos cada uno, y #886 tuvo 15 antes de añadir los informes. Consultar de nuevo los checks por SHA.

## Actualización del 13 de diciembre de 2026

Prevalece sobre los estados históricos. #878 a #885 integrados secuencialmente. Véanse SHA, ejecuciones, despliegues y comprobación de 23 fixed y #277 open en [el corte de Dependabot](DIAGNOSTICO-dependabot-20261212.md). Reversión mediante PR inverso en orden inverso con revisión de rangos y pruebas. No revertir aisladamente el lock acumulado.

#885 conserva el simulador offline, complete=false y la evidencia HTTP separada. Para futuros despliegues de Pages, capturar al terminar el build real el directorio exacto de salida y su manifiesto fuera de dist. Registrar CF_PAGES_COMMIT_SHA, CF_PAGES_BRANCH y CF_PAGES_URL según [Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/). Vincular luego URL única, SHA y UUID del despliegue exitoso. El alias de producción puede cambiar. Conservar archivo comprimido y suma SHA-256 en almacenamiento privado aprobado con retención y verificación de extracción. Sin exportador aprobado solo se puede registrar la huella en el log del build, insuficiente para recuperar los bytes. Un artefacto de CI paralelo no demuestra identidad. Contrastar cabeceras, variantes y redirecciones con observaciones HTTP fechadas. Sin reconstrucción retrospectiva, nuevas rutas, purgas ni cambios de infraestructura.

#872 y #886 continúan bloqueados en Draft. Se conserva #886 como base histórica. Candidato aislado de depósitos 525abc8694d3b298bcd83c1616a6800214d1879c con correcciones de equilibrio y presentación de tasas, pruebas y expediente separado. Ninguno de los cinco artículos habilitado para firma. Mantener TD-0116, TD-0117 y automatización condicionada sin alterar cadencias ni políticas de Agent Readiness.

## Depósitos · candidato aislado del 13 de diciembre

Producto 12e53545c7cc4fe299d40db904ff5334f5328279. Se corrigen la promesa de neto y la comparación de tasas y se separan contratación, pago, rescate y exención según CMF RAN 2-1, BCCh III.B.1 y LIR art. 57. [Expediente y causa raíz](../../artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap/02-dossier.md). Sin auditoría ni firma. Mantener en Draft.
