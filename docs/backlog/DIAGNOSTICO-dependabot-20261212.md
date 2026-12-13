# Dependabot · 12 de diciembre de 2026

Base dca4264aabee5fdcde50e8786e6f910053efe0d4. GET autenticado de repos/cortega26/Monedario/dependabot/alerts?state=open&per_page=100. Las 24 entradas corresponden a pnpm-lock.yaml. Versiones resueltas de la base, sin afirmar instalación remota. Todas las copias afectadas son transitivas. El primer parche corresponde al rango del aviso. La resolución candidata puede ser superior.

## Cadenas, entorno, mitigación y regresión

- **cross-spawn** · 7.0.6 · ESLint · lint Linux, riesgo bajo en CI y condicionado en Windows · probar quoting de procesos · spawn
- **css-what** · 7.0.0 · Astro → SVGO directo y vía css-select · build de SVG versionados, exposición baja · salto mayor, comprobar selectores y SVG · css
- **glob** · 13.0.6 · Linkinator, también 7.2.3 vía LHCI → chrome-launcher → rimraf para 277 · CI local con patrones controlados, bajo · cambio mayor, comprobar expansión y exclusiones · glob
- **minimatch** · 10.2.6 · Linkinator → glob 13 para 252/273, 11.0.9 vía ESLint, typescript-estree y LHCI → Lighthouse → Sentry → glob 14 para 281 · QA con patrones del repo, bajo · comprobar selección de archivos · glob y match
- **fast-xml-parser** · 5.10.1 · @astrojs/rss · build con contenido versionado, bajo · comprobar serialización y feed · rss
- **zod** · 4.6.5 · @astrojs/rss · validación de opciones en build, bajo, raíz directa ya en 4.6.7 · comprobar esquema RSS · rss
- **undici** · 8.11.2 · Linkinator y Astro → unifont · CI y fuentes de build, salida HTTP externa posible, Miniflare queda en 7.30.1 · comprobar TLS, redirecciones y HTTP/2 · und
- **@vitest/mocker** · 4.1.11 · Vitest · tests en modo run sin servidor expuesto acreditado, bajo · comprobar mocks y cobertura · vitest

## Inventario

| Alerta | CVE | GHSA | Paquete | Severidad publicada | Rango | Primer parche | Condición, impacto y exposición inferida |
|---|---|---|---|---|---|---|---|
| 281 | CVE-2026-141514 | [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w) | minimatch | low | >= 11.0.6, <= 11.0.9 | 11.0.10 | Claves especiales en caché compartida, presión de memoria. Sin entrada pública identificada |
| 280 | CVE-2026-141401 | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | css-what | medium | >= 3.0.0, < 8.1.0 | 8.1.0 | Delimitadores CSS no confiables reemitidos, posible inyección. Sin selector público identificado |
| 279 | CVE-2026-141400 | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | css-what | medium | >= 2.0.0, < 8.1.0 | 8.1.0 | Selector anidado, caída del parser durante optimización SVG |
| 278 | CVE-2026-141399 | [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | css-what | medium | >= 3.0.0, < 8.1.0 | 8.1.0 | AST profundo, caída al serializar. Serialización vulnerable sin acreditar |
| 277 | CVE-2026-144291 | [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) | glob | medium | <= 14.0.5 | 14.0.6 | Ruta base con llaves y exclusión absoluta, omisión de exclusión. Linkinator llama glob sin ignore. Persiste glob 7 en LHCI |
| 276 | CVE-2026-137197 | [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) | cross-spawn | high | >= 7.0.0, < 7.1.1 | 7.1.1 | Comando compuesto controlable en Windows, ejecución arbitraria |
| 275 | CVE-2026-137198 | [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) | cross-spawn | high | >= 7.0.4, < 7.1.0 | 7.1.0 | Argumentos externos con comillas en Windows, alteración de argumentos |
| 273 | CVE-2026-140006 | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | minimatch | medium | >= 7.4.0, <= 11.0.7 | 11.0.8 | Escape de literal con coincidencia incorrecta. Uso de escape no acreditado |
| 272 | CVE-2026-137199 | [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) | cross-spawn | critical | >= 7.0.0, < 7.1.0 | 7.1.0 | Batch que reenvía argumentos en Windows con entrada no confiable, ejecución arbitraria. Sin runner Windows identificado |
| 271 | CVE-2026-141469 | [GHSA-7cfw-w2rf-f3jc](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc) | fast-xml-parser | medium | <= 5.12.0 | 5.12.1 | Atributos XML patológicos, CPU cuadrática. RSS usa parser y builder sin invocar XMLValidator directamente |
| 270 | CVE-2026-137196 | [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) | glob | medium | >= 13.0.5, <= 14.0.5 | 14.0.6 | Expansión de exclusiones complejas, DoS. Sin ignore en llamada de Linkinator |
| 253 | CVE-2026-126066 | [GHSA-474x-hrwr-fgx4](https://github.com/advisories/GHSA-474x-hrwr-fgx4) | fast-xml-parser | low | <= 5.11.2 | 5.12.0 | Etiquetas stop sin cierre, CPU cuadrática. RSS usa parse en customData, sin configuración vulnerable acreditada |
| 252 | CVE-2026-118764 | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | minimatch | medium | >= 7.0.0, < 11.0.1 | 11.0.1 | Patrón expansivo, consumo de CPU y memoria al resolver rutas |
| 249 | CVE-2026-109829 | [GHSA-4w7w-5xrc-9h26](https://github.com/advisories/GHSA-4w7w-5xrc-9h26) | undici | high | >= 8.0.0, < 8.12.2 | 8.12.2 | Redirección entre orígenes con caché reutilizada, filtración. Sin caché compartida acreditada, bajo |
| 247 | CVE-2026-109383 | [GHSA-2m5v-pch6-74hx](https://github.com/advisories/GHSA-2m5v-pch6-74hx) | undici | high | >= 8.0.0, < 8.12.2 | 8.12.2 | Opciones TLS personalizadas en Agent, pérdida de verificación. Sin política TLS personalizada acreditada, bajo |
| 245 | CVE-2026-87018 | [GHSA-qrxm-fqhp-jwvm](https://github.com/advisories/GHSA-qrxm-fqhp-jwvm) | undici | high | >= 8.0.0, < 8.12.2 | 8.12.2 | Servidor externo TLS 1.2 con renegociación, caída del proceso HTTP. Posible en control externo, medio |
| 243 | CVE-2026-109932 | [GHSA-9fm3-97px-rjf6](https://github.com/advisories/GHSA-9fm3-97px-rjf6) | undici | medium | >= 8.0.0, < 8.12.2 | 8.12.2 | Pings WebSocket, memoria agotada. Sin cliente WS identificado en esta cadena, bajo |
| 241 | CVE-2026-87029 | [GHSA-55wc-3pg8-jfw6](https://github.com/advisories/GHSA-55wc-3pg8-jfw6) | undici | medium | >= 8.0.0, < 8.12.2 | 8.12.2 | Respuesta malformada con interceptor decompress, caída. Interceptor sin acreditar, bajo |
| 236 | CVE-2026-109869 | [GHSA-xjj6-f33q-929c](https://github.com/advisories/GHSA-xjj6-f33q-929c) | undici | high | >= 8.0.0, < 8.12.2 | 8.12.2 | Respuesta externa con demasiadas codificaciones, caída de fetch. Linkinator usa undiciFetch, medio |
| 234 | CVE-2026-109924 | [GHSA-4qv8-2p9j-2685](https://github.com/advisories/GHSA-4qv8-2p9j-2685) | undici | medium | >= 8.0.0, < 8.12.2 | 8.12.2 | Flujo SSE ilimitado, agotamiento de memoria. Sin EventSource acreditado, bajo |
| 232 | CVE-2026-109841 | [GHSA-f72v-6w45-q472](https://github.com/advisories/GHSA-f72v-6w45-q472) | undici | medium | >= 8.0.0, < 8.12.2 | 8.12.2 | Token SRI de capitalización mixta, integridad omitida. Sin uso de integrity acreditado, bajo |
| 224 | CVE-2023-54404 | [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | zod | high | < 4.6.6 | 4.6.6 | Arreglo excesivo con errores acumulados durante la validación, agotamiento de memoria. Opciones RSS controladas |
| 220 | CVE-2026-112949 | [GHSA-qxg6-89mg-rqv8](https://github.com/advisories/GHSA-qxg6-89mg-rqv8) | @vitest/mocker | medium | >= 2.1.0-beta.7, < 4.1.12 | 4.1.12 | WebSocket de Vite alcanzable sin autenticación, inyección en módulos servidos al cliente |
| 219 | CVE-2026-112950 | [GHSA-xp26-3454-mjgp](https://github.com/advisories/GHSA-xp26-3454-mjgp) | @vitest/mocker | medium | >= 4.1.11, < 4.1.12 | 4.1.12 | Servidor de mocks accesible en Windows, evasión de lista de rutas |

## Límites y controles

Análisis estático de snapshots de pnpm, scripts/check-urls.mjs, Linkinator build/src/{options,request}.js y @astrojs/rss/dist/index.js. No se demostró explotación ni entrada directa de visitantes hacia estas copias en Pages estático o Workers. Falta observación dinámica de los entornos externos y Windows. Un PR que controla archivos de build sigue siendo una frontera de confianza.

security-scans.yml ejecuta gitleaks-pr bloqueante sobre el diff. Los escaneos completos semanales y manuales de Gitleaks, Opengrep y pip-audit toleran fallos. Trivy usa HIGH y CRITICAL con ignore-unfixed y tolera errores del paso de escaneo. CI ejecuta controles URL y permite fallar vigencia en PR. No hay garantía de bloqueo por estas alertas. No se alteraron controles. Confirmar resolución después de integración mediante una nueva consulta, sin descartar alertas. Para revertir, revertir el commit de cada rama junto con su lock y repetir instalación congelada y pruebas.


## Registro de remediación · 13 de diciembre

Base común dca4264aabee5fdcde50e8786e6f910053efe0d4. Confirmadas de nuevo las 24 abiertas en ee247c0d62adbb04dfaf6fe74e938f2b4060effb, que solo actualizó el snapshot económico. Ninguna excepción ni cierre. Los números de comprobaciones remotas son éxitos por HEAD con seis omitidas en cada PR.

| Draft | HEAD | Cambio y alcance | Éxitos |
|---|---|---|---|
| [#878](https://github.com/cortega26/Monedario/pull/878) | 2f382a452dd0f22c96cb25e31815a48f1ed80b57 | cross-spawn 7.1.1 · 272, 275, 276 | 14 |
| [#879](https://github.com/cortega26/Monedario/pull/879) | 870a3ecee3123467eeebefc334f1c4e7074d7c8a | undici 8.12.2 · ocho avisos de la línea 8, conserva 7.30.1 | 15 |
| [#880](https://github.com/cortega26/Monedario/pull/880) | f020adff7d9dfa060a4dba0c5e1c5d39f38e7589 | fast-xml-parser 5.12.1 y Zod 4.6.7 solo en RSS · 253, 271, 224 | 14 |
| [#881](https://github.com/cortega26/Monedario/pull/881) | 4b051bd5c70221d43ecc9eb1e0b58eb2fea0b0d7 | Vitest y cobertura 4.1.12 · 219, 220 | 14 |
| [#882](https://github.com/cortega26/Monedario/pull/882) | 010f2dfa848f9036813b2cb94149813170087dd1 | minimatch 11.0.10 · 281 | 14 |
| [#883](https://github.com/cortega26/Monedario/pull/883) | 766d9ffb204330e35f143457ff3a2518f5b29dc2 | Linkinator con glob 14.0.6 elimina minimatch 10 · 270, 252, 273 y parte de 277 | 14 |
| [#884](https://github.com/cortega26/Monedario/pull/884) | dc16b66ca8ac30846abdcc534dadf0cd05d15c10 | css-what 8.1.0 · 278–280 | 14 |

En Node 22.24.0 y pnpm 11.7.0 cada rama pasó 2355 pruebas con una omisión. En #883 y #884 se usaron tres workers en la ejecución inicial. #880 y #884 pasaron build y check:rss sin bajas. Ensayo combinado aislado en ee247c0d con los siete cambios de configuración, package.json y la expectativa de versión de #879. Se regeneró un único lock con pnpm install --offline --ignore-scripts --no-frozen-lockfile, seguido de pnpm install --offline --frozen-lockfile --ignore-scripts y pnpm run test --maxWorkers=4. 232 archivos verdes, 2355 pruebas aprobadas y una omitida. Simulación local sin integración. Al combinar ramas resolver cambios concurrentes de pnpm-workspace.yaml y regenerar el lock sin perder parches. Revisar ambos saltos mayores en #883 y #884 antes de integrar.

23 de 24 rangos sin coincidencias al combinar. Para 277 permanece glob 7.2.3. chrome-launcher 0.13.4 llama rimraf sobre userDataDir con callback. rimraf 3.0.2 usa glob como función con callback y sin exclusión absoluta personalizada en esta ruta. No se acreditó la condición del aviso en esa cadena. Forzar glob 14 rompería la API. Vigilar una actualización compatible de @lhci/cli y probar arranque y limpieza de perfil en Lighthouse antes de retirar la copia. No descartar la alerta.
