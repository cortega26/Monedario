# ADR-20261211-homepage-api-catalog-link-header

Fecha: 2026-12-11
Estado: Propuesto
Alcance que reemplaza: la exclusión de «Link headers de otros recursos» en
`ADR-20261209-api-catalog-rfc9727.md`, solo para la página de inicio.

## Contexto

El catálogo RFC 9727 ya está disponible en `/.well-known/api-catalog` e incluye
el endpoint público de indicadores, su descripción OpenAPI y su documentación
para personas. El chequeo Link Headers de Agent Readiness de Cloudflare
solicita la página de inicio y actualmente informa que no encuentra una
cabecera Link.

RFC 8288 define la cabecera HTTP `Link`. RFC 9727 registra `api-catalog` para
enlazar el catálogo de APIs de un publicador; la relación también figura en el
registro IANA de Link Relations. La página de inicio ya tiene una regla
estática exacta en `public/_headers`.

## Decisión

Agregar un solo campo de respuesta a la regla existente `/`:

```http
Link: <https://monedario.cl/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"
```

El destino es el Linkset público existente. El catálogo ya enlaza el OpenAPI
mediante `service-desc` y la sección documental existente mediante
`service-doc`; la página de inicio no repite esos enlaces ni anuncia recursos
ajenos. No cambian endpoints, rutas, URLs indexables, Workers ni la adquisición
de datos.

Se conservan la caché de la página de inicio y las cabeceras de seguridad
globales. También permanecen intactas las reglas de tipo, Link, caché e
indexación del catálogo y del OpenAPI.

## Consecuencias y verificación

- Los agentes pueden descubrir el catálogo público desde la respuesta de la
  página de inicio usando una relación registrada.
- La prueba estática rechaza campos Link duplicados, destinos malformados o no
  canónicos y la eliminación de la relación de descubrimiento.
- Antes de integrar, ejecutar `pnpm exec vitest run
  tests/pages/api-catalog.test.ts`, `pnpm run lint`, `pnpm run format:check`,
  `pnpm run test`, `pnpm run check` y `pnpm run build`.
- Tras la integración autorizada, verificar GET y HEAD canónicos de `/` y de
  los recursos enlazados, y volver a ejecutar Agent Readiness para confirmar
  que Link Headers pasa.

## Alternativas consideradas

- Anunciar OpenAPI y documentación por separado: descartado porque el catálogo
  ya contiene esos enlaces con relaciones tipadas.
- Usar una relación genérica o no registrada: descartado en favor de
  `api-catalog` de RFC 9727.
- Añadir un endpoint, Worker o transformación de respuestas: descartado porque
  basta la regla estática existente de Pages.
