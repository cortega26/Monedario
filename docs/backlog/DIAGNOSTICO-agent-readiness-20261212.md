# Anexo de evidencia · Acceso de agentes · 2026-12-12

Base 355d332bc1269d2b5691eb9f668b13b15e293262. Observaciones públicas desde un punto de red. La hoja de decisiones es [el diagnóstico de mantenimiento](DIAGNOSTICO-mantenimiento-2026-12-12.md). Sin cambios de acceso.

## Reproducción

Muestreo de producción desde 21:50:28 UTC, sin parámetros para evitar caché. Repetir en directorio temporal. Para la comprobación de caché fría esperar expiración natural confirmada por MISS o usar una zona de pruebas autorizada. No forzar una purga.

~~~bash
base=https://monedario.cl
for ruta in / /robots.txt /.well-known/api-catalog /api/indicadores-hoy.openapi.json /api/indicadores-hoy.json /como-usamos-los-datos/ /llms.txt /llms-full.txt /rss.xml /posts/licencia-medica-desde-que-dia-pagan/; do
  curl -sSI "$base$ruta"
  curl --compressed -sS -D - -o cuerpo "$base$ruta"
  wc -c cuerpo
  sha256sum cuerpo
done
for ruta in / /posts/sueldo-imponible-chile/ /guias/empleo-ingresos/ /calculadoras/conversor-uf/ /api/indicadores-hoy.json /404-no-existe-monedario/ /privado/; do
  for tipo in text/html text/markdown text/markdown text/html text/markdown text/html 'text/markdown;q=0, text/html;q=1'; do
    curl --compressed -sS -D h -H "Accept: $tipo" -o cuerpo "$base$ruta"
    cat h
    sha256sum cuerpo
    tag=$(awk 'tolower($1)=="etag:" {print $2}' h | tr -d '\r')
    if test -n "$tag"; then
      curl --compressed -sS -D - -o /dev/null -H "Accept: $tipo" -H "If-None-Match: $tag" "$base$ruta"
    fi
  done
done
curl -sS -H 'Content-Type: application/json' --data '{"url":"https://monedario.cl/"}' https://isitagentready.com/api/scan
~~~

La ejecución usó Python requests con las mismas rutas y Accept. Para privado solo se pidió la página pública sin sesión, en la segunda secuencia. No se enviaron datos privados. Validar equivalencia del catálogo y LLMS con cmp contra dist de la base. Para la API aplicar jsonschema.Draft202012Validator sobre el [esquema de OAS 3.1](https://spec.openapis.org/oas/3.1/schema/2022-10-07) y validar la instancia con components.schemas.IndicadoresHoy, conservando components en la raíz para las referencias y FormatChecker.

## HTTP y consistencia

- Portada GET y HEAD 200, una relación api-catalog con tipo application/linkset+json. Catálogo GET y HEAD 200 con ese MIME y perfil https://www.rfc-editor.org/info/rfc9727, Link propio, noindex y max-age=300. 431 bytes. Linkset UTF-8 idéntico al del build, una entrada absoluta, service-desc y service-doc como arrays. [RFC 9727](https://www.rfc-editor.org/rfc/rfc9727.html) y [RFC 9264](https://www.rfc-editor.org/rfc/rfc9264.html). Conservar tests/pages/api-catalog.test.ts y la allowlist.
- Única API /api/indicadores-hoy.json, 200 application/json. OpenAPI 3.1.0, 200 JSON idéntico al build. Validaciones de esquema e instancia satisfactorias. Documentación HTML 200 con id api-indicadores-hoy. Sin deploy-health, lookup, colectores ni feeds internos. No se auditó la vigencia normativa de cada texto.
- LLMS corto y completo GET y HEAD 200 text/plain UTF-8, max-age=0 y must-revalidate, 11.501 y 641.401 bytes descomprimidos. Ambos idénticos a dist. El corto es directorio temático. Las 53 URL originales del completo coinciden como conjunto con RSS, sin extras respecto del conjunto publicado por ese build. La diferencia de 54 registros del checker frente a 53 URL se explica exactamente por interes-compuesto-nota-metodologica (unlisted true, draft false). El completo conserva el aviso de revisión de licencia médica, aunque su advertencia genérica de cifras volátiles resulta ambigua junto al aviso. Se mantiene la fecha normativa 2026-12-12 de sueldo y el ejemplo de diciembre. No se ha demostrado ausencia universal de obsolescencia. Los cinco vencimientos de #872 siguen pendientes. A 3–4 bytes/token el completo cuesta aproximadamente 160–214 mil tokens por lectura, sin tarifa asumida. Una representación por artículo reduciría contexto, pero el HTML canónico ya permite recuperar una sola página.

| Superficie | GET con Markdown y HTML | Caché observada |
|---|---|---|
| Portada y artículo de sueldo | 200 HTML | REVALIDATED y HIT |
| Guía empleo e ingresos | 200 HTML | REVALIDATED y HIT |
| Conversor UF | 200 HTML | MISS inicial HTML y HIT |
| Indicadores | 200 JSON, 304 al revalidar ETag | DYNAMIC |
| Ruta inexistente | 404 HTML | DYNAMIC |
| Privado público | 200 HTML | DYNAMIC |

Sin Content-Signal HTTP ni Vary por Accept en las muestras. La portada HTML de 66.128 bytes cambia a 65.761 con Accept Markdown, aún HTML. La primera diferencia corresponde al beacon de Cloudflare ausente en la segunda. Un hash distinto no prueba negociación. El muestreo no acredita un MISS Markdown inicial ni revela claves internas, reglas del edge o causa de la ausencia de conversión.

## Señales y rastreo

El robots servido de 4.604 bytes termina exactamente con la salida de src/pages/robots.txt.ts. El prefijo administrado contiene una sola directiva para * con `search=yes,ai-train=no,use=reference`. Ausente ai-input. El origen y public/_headers no declaran señales. Según [Cloudflare](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) es coherente con Bot Preference Sync activo y al menos una restricción. La configuración autenticada y los bloqueos de red no se deducen de robots. El bloqueo de entrenamiento sincronizado puede excluir bots mixtos.

- Ambos grupos prohíben Amazonbot, Applebot-Extended, Bytespider, CCBot, ClaudeBot, Diffbot, Google-Extended, GPTBot, omgili, anthropic-ai, cohere-ai y meta-externalagent.
- Solo origen añade cohere-training-data-crawler y omgilibot. El grupo común permite / con excepción de /pagefind/ en origen.
- Solo administrado añade Claude-Web, MistralAI-Training, GoogleOther, Baiduspider, PetalBot, AwarioSmartBot, AwarioRssBot, Google-CloudVertexBot, QualifiedBot, Cotoyogi, ICC-Crawler, atlassian-bot, FishBot, BorderxBot, NavuBot, SemrushBot-SWA, WARDBot, magpie-crawler, KimiBot y CitibotSiteCrawler. Revisar impacto de Baiduspider, PetalBot y usos mixtos antes de cambiar acceso. Una preferencia general de búsqueda no autoriza saltarse una exclusión específica.
- Sin exclusión nominal en ninguno para OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User, Perplexity-User, Claude-User, Amzn-SearchBot, Amzn-User o MistralAI-User. Esto no demuestra acceso efectivo de bots verificados.

search permite índice, enlaces y extractos, excluye resúmenes generativos. ai-input cubre contexto en tiempo real y RAG, su ausencia no expresa permiso ni negativa. ai-train cubre entrenamiento y ajuste. En la [implementación de Cloudflare](https://github.com/cloudflare/cloudflare-docs/blob/production/src/content/docs/browser-run/quick-actions/crawl-endpoint.mdx), immediate es efímero, reference permite retener, indexar o citar y full alcanza entrenamiento. El escáner reconoce search y aiTrain, no informa use. No equiparar reference con autorización universal de ai-input. [Content Signals](https://contentsignals.org/) no ofreció texto estático al cliente consultado. Los [borradores IETF AIPREF](https://datatracker.ietf.org/group/aipref/documents/) no acreditan interoperabilidad de estas extensiones. LICENSE-CONTENT.md y [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es) conservan atribución, enlace, condiciones no comerciales y derechos ya otorgados. No conceder permisos nuevos por configuración genérica.

Mantener el reparto actual de responsabilidades, con señales administradas y exclusiones adicionales versionadas. Solo origen daría control de versiones, pero retirar Sync puede suprimir protección técnica. Un híbrido con cabecera solo sería justificable para impedir defaults incompatibles y tras aprobación de una política única. No añadir ai-input=yes ni duplicar señales para el escáner.

## Diagnóstico y opciones

La ruta pública /monedario.cl de IsItAgentReady devolvió 404. Su API pública a las 21:51:41 UTC informó nivel 2 Bot-Aware, sin campo score. Nivel siguiente Agent-Readable exige negociación. La cifra histórica 50/100 no es una medición nueva.

- PASS en robots, sitemap, reglas IA, Link Headers, Content Signals y API Catalog. El escáner detectó un Link útil y una API con tipo correcto.
- FAIL en negociación Markdown por MIME HTML y Search for Agents por ausencia de endpoint. Sin DNS-AID, OAuth discovery, recurso protegido OAuth, Auth.md, MCP Server Card, A2A, Agent Skills, WebMCP, ARD ni Personal Agent Protocol. Web Bot Auth y comercio neutrales. Ausencia de mecanismos de cuenta o compra apropiada para el servicio público actual.
- Quick Wins 3/5 es evidencia anterior de Diagnostics. No se accedió a la sesión autenticada, Technical Groundwork o Advanced Integration. No adjudicar puntos por analogía. Contrastar fecha, host, método, agente, respuesta retenida y criterio exacto. Un diagnóstico que solo mire cabeceras no vería las señales de robots. Resultado antiguo, caché y diferencia de parser son hipótesis, no falsos negativos demostrados.

| Opción | Coste y compatibilidad | Decisión |
|---|---|---|
| HTML + LLMS actuales | Sin operación añadida, contexto completo caro | Mantener |
| [Conversión nativa](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/) | Sin coste adicional documentado en Pro, Business, Enterprise y clientes SSL for SaaS. Plan real desconocido. Riesgo de omisiones y señal permisiva | Primera opción de laboratorio solo si incluida |
| Astro en build | Determinista, reutilizar interpolación, contenido LLMS y renderer. Requiere selector de Accept en Function o Worker y evitar indexación del archivo auxiliar | Aplazar hasta medir demanda |
| Worker dinámico | CPU, latencia, límites, saneamiento y coste por petición. Aumenta superficie de ataque | Descartar por ahora |

**Bloqueo previo a Markdown.** Cloudflare documenta que sin cabecera en origen puede añadir ai-train=yes, search=yes, ai-input=yes. No activar con este origen. El owner debe comprobar plan y facturación, Search/Agent/Training y Enable Bot Preference Sync en Bots, reglas AI Crawl Control/WAF, Cache Rules y Markdown for Agents. Guardar exportación previa sin secretos. Antes de migrar a solo origen replicar y verificar en entorno aislado los bloqueos técnicos y la lista combinada. Sin cambio coordinado seguro conservar Sync. Si se autoriza conversión, aprobar primero una cabecera compatible con la política existente y verificar su propagación. Si el proveedor no permite evitar contradicción detener.

Ensayar fuera de producción ambos órdenes desde MISS, repetir HIT y revalidar ETag propio y cruzado, Accept ausente, q=0, comodines y compresión. Exigir MIME correcto, Vary Accept y prueba de claves separadas en edge ([Vary no basta por defecto](https://developers.cloudflare.com/cache/concepts/cache-control/)). Verificar CSP, privacidad, sin beacon o datos privados en Markdown, navegación offline y public/sw.js con y sin control del navegador. Preservar excepciones volátiles, excluir privado, errores y JSON. Comparar título, autor, licencia, canonical, fechas, fuentes, tablas, fórmulas, supuestos, alertas, contenido estructurado pertinente y contención. Sin lógica duplicada ni promesa de ejecutar calculadoras. Ante cualquier divergencia desactivar primero conversión, restituir configuración y señales anteriores, comprobar variantes y repetir matriz. Purga por URL y clave solo con autorización independiente.

## P2 · Evaluación

[Skills](https://agentskills.io/home) tiene clientes y formato abierto. Una guía de consumo de la API aporta poco frente a OpenAPI sin demanda demostrada. [WebMCP](https://developer.chrome.com/docs/ai/webmcp/updates) sigue en experimentación con cambios de API, sin asumir soporte general. Candidato futuro local de bajo riesgo, conversión UF sin enviar perfil financiero. [MCP](https://modelcontextprotocol.io/specification/latest) tiene clientes y protocolo abierto pero un servidor añade operación, abuso y disponibilidad. No desplegar ninguno.

Comparar éxito y errores de tareas reales frente a la API y HTML antes de construir. Para UF, sueldo, cesantía, APV, crédito y finiquito exigir lógica de dominio ya auditada, entradas acotadas, salidas deterministas con unidades, versión, fecha, fuente, límites y supuestos. Sin identificadores ni logging de datos financieros. Si se expone red evaluar cuotas, límites de tasa, validación, inyección, aislamiento, costes y apagado. Sin asesoría personalizada. El piloto editorial depende de #872 y de las revisiones reales. Registrar por ciclo tiempos humanos, PR, incidencias y diferencias de salida. #836 es un caso documentado, no una media de horas. Comparar dos ciclos en sombra con la línea base antes de recomendar automatización.

## Decisión posterior a la revisión de integraciones

Mantener HTML, LLMS y Bot Preference Sync. [Markdown nativo](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/) está incluido en Pro, Business, Enterprise y SSL for SaaS. Falta acreditar plan y selector de zona. Un HIT HTML no permite inferir el plan. Sin cabecera de origen puede aparecer ai-train=yes. No activar hasta resolver la política de respuesta, cotejar CC BY-NC y probar el aislamiento real de variantes descrito arriba.

Si queda fuera del plan, comparar un artículo generado desde el mismo árbol interpolado de Astro con HTML y LLMS. Conservar fuentes, fechas independientes, tablas, advertencias, autor, canonical y contenciones. Seleccionar por Accept mediante una función de Pages limitada a artículos públicos con objeto interno distinto por representación, ETag propio y Vary. Sin selector, preferir el estado actual. Impedir indexación paralela, fuga de rutas privadas y caché cruzada en edge y service worker. Mantener JSON y calculadoras intactos.

[Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/) está en beta en todos los planes. Cloudflare anuncia /.well-known/search y entrega fragmentos Markdown desde AI Search. No asumir estándar universal. [Tarifas](https://developers.cloudflare.com/ai-search/platform/limits-pricing/) de referencia por mil consultas facturables en USD, 0,10 para texto completo y 0,75 para híbridas o semánticas, más ingestión y almacenamiento según cuotas. No activar. La búsqueda local Pagefind evita enviar consultas financieras a un servidor. Su índice podría alimentar un adaptador de lectura con límites y lista de rutas públicas, pero requeriría servicio, control de abuso y política de retención. Antes de invertir medir precisión de citas frente a Pagefind y LLMS, latencia, coste y retirada inmediata de fragmentos obsoletos. Desvincular el dominio no elimina el índice.

El contrato de Cloudflare acepta GET con parámetro q o QUERY con texto UTF-8. Evitar registrar términos financieros en URLs, analítica o trazas. QUERY tampoco garantiza confidencialidad. Verificar soporte de intermediarios y clientes antes de elegir transporte.
