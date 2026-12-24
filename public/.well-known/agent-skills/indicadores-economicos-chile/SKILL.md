---
name: indicadores-economicos-chile
description: Consultar UF, UTM y dólar observado de Chile desde el endpoint estático público de Monedario, parsear sus valores en formato es-CL y respetar los límites de vigencia y atribución.
---

# Indicadores Económicos de Chile (Monedario)

Usa esta habilidad cuando necesites obtener los valores referenciales de UF, UTM y dólar observado de Chile publicados por Monedario (`https://monedario.cl`), o cuando necesites enlazar guías y calculadoras financieras verificables para Chile.

## Descubrimiento y endpoints públicos

- **Endpoint de indicadores (solo lectura, sin autenticación):** `GET https://monedario.cl/api/indicadores-hoy.json`
- **Contrato OpenAPI 3.1:** `GET https://monedario.cl/api/indicadores-hoy.openapi.json`
- **Catálogo RFC 9727:** `GET https://monedario.cl/.well-known/api-catalog`
- **Catálogo ARD:** `GET https://monedario.cl/.well-known/ai-catalog.json`
- **Documentación para personas:** `https://monedario.cl/como-usamos-los-datos/#api-indicadores-hoy`
- **Índice editorial para LLMs:** `https://monedario.cl/llms.txt`

No consultes ni dependas de endpoints operativos internos (`/api/deploy-health.json`, `/api/uf-historico-lookup.json`).

## Contrato de respuesta de `/api/indicadores-hoy.json`

La respuesta es un archivo JSON estático generado al construir el sitio (no se recalcula en cada solicitud):

```json
{
  "generatedAt": "2026-01-15T12:00:00.000Z",
  "source": "snapshot",
  "indicators": {
    "uf": {
      "label": "UF · 15 ENE",
      "value": "$39.841,72",
      "title": "Banco Central de Chile — UF al 15/01/2026",
      "delta": { "text": "▲ 0,02% vs. 14 ENE", "direction": "up" }
    },
    "utm": {
      "label": "UTM · ENE",
      "value": "$69.751",
      "title": "Banco Central de Chile — UTM ENE",
      "delta": null
    },
    "dolar": {
      "label": "DÓLAR OBS. · 15 ENE",
      "value": "$985,40",
      "title": "Banco Central de Chile — Dólar al 15/01/2026",
      "delta": { "text": "▼ 0,15% vs. 14 ENE", "direction": "down" }
    }
  }
}
```

### Reglas críticas de interpretación

1. **Parseo de moneda `es-CL`:** `value` es una cadena de presentación con separador de miles `.` y decimal `,` (p. ej. `"$39.841,72"`). Antes de operar numéricamente, elimina `$` y `.`, y reemplaza `,` por `.`.
2. **Propiedad `dolar` opcional:** `indicators.dolar` puede omitirse si el snapshot no incluye dólar observado. `delta` puede ser `null`.
3. **Vigencia:** `generatedAt` indica la hora UTC del build del sitio, **no** la fecha de observación del organismo oficial. Lee siempre `title` y `label` para citar la fecha real y la fuente oficial.
4. **Modo `fallback`:** si `source === "fallback"`, los valores son aproximados de referencia (`title: "Valor de referencia aproximado"`). Nunca los presentes como cifra oficial del día.

## Límites y licencia

- **Carácter informativo (YMYL):** la información y las calculadoras de Monedario son educativas y referenciales; no constituyen asesoría financiera, tributaria ni legal personalizada.
- **Atribución y licencia:** el contenido editorial está bajo CC BY-NC 4.0 (`https://monedario.cl/terminos/`). Los datos económicos provienen de organismos oficiales (Banco Central de Chile, SII) y Monedario no otorga licencias sobre esos datos de origen.
