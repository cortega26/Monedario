# ADR-20261209-utm-bcch-primary

Date: 2026-12-09
Status: Accepted (autorizado por el owner el 2026-12-09)

## Context

El Worker `economic-snapshot-refresh` leía la UTM de la tabla web del SII
(`sii.cl/valores_y_fechas/utm/`), con mindicador.cl como respaldo. Las
condiciones de uso del SII (https://www.sii.cl/sobre_el_sii/terminos_sitio_web.html,
revisadas el 2026-12-09) autorizan reproducir citando la fuente, pero limitan el
uso a fines personales y no comerciales y prohíben ceder, circular, retransmitir
o distribuir la información. `/api/indicadores-hoy.json` publica la UTM, de modo
que retransmitía un dato cuya redistribución no está acreditada. mindicador.cl no
publica términos (el sitio estaba caído al revisarlo).

El BCCh publica la UTM en la BDE como serie mensual `F073.UTR.PRE.Z.M` y sus
[términos de la API](https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/terminos_condiciones.html)
permiten consultar, reproducir, difundir, publicar o adaptar la información
mencionando que es propiedad del Banco.

Verificado el 2026-12-09 con las credenciales SiETE existentes:

- la serie existe («Unidad tributaria mensual») y coincide con la tabla del SII
  en los 15 meses comparados (2025-10 → 2026-12), 0 diferencias; el valor de
  2026-12 ($72.802) ya estaba publicado;
- observación mensual fechada el día 1; una ventana de consulta dentro del mes
  devuelve igualmente la observación de ese mes; se usa 35 días.

## Decision

1. La UTM publicada proviene del **BCCh** (`F073.UTR.PRE.Z.M`) vía el cliente
   SiETE existente (`fetchBcchLatest`, ventana `BCCH_UTM_LOOKBACK_DAYS = 35`).
2. **Sin republicación de proveedores no acreditados.** Si el BCCh no responde o
   no hay credenciales, el Worker **arrastra el último valor publicado** con su
   fecha de observación original (`provenance.utm.status = "carry-forward"`), en
   vez de usar el SII o mindicador.cl. Solo si no existe valor previo (primera
   ejecución) se conserva el respaldo heredado, marcado `fallback`.
3. **Trazabilidad por proveedor:** `provenance.utm` registra `primarySource`
   (`BCCh`|`SII`, este último solo en snapshots antiguos), `sourceUrl` (URL de
   la serie **sin credenciales**) y `status` (`primary`|`carry-forward`|`fallback`).
4. **UTA:** la UTM de diciembre se lee primero del BCCh; luego el UTA ya
   publicado para ese año de referencia; la cadena heredada (mindicador/SII) es
   el último recurso (la UTA no se expone en la API).
5. El **contrato público** de `/api/indicadores-hoy.json` no cambia (mismos
   campos, `title` «SII — …» incluido hasta que se decida otra cosa; ver
   Consequences).
6. Licencias documentadas por separado en
   `docs/governance/DATA_SOURCE_LICENSES.md`; la licencia general de Monedario
   no se modifica.

## Consequences

- Se elimina la lectura del SII en el camino principal (también el riesgo de
  scraping). El snapshot pasará a `primarySource: "BCCh"` en la primera
  ejecución tras desplegar el Worker (`deploy-economic-snapshot.yml`); hasta
  entonces el snapshot sigue indicando SII.
- Si el BCCh se retrasa, la UTM puede quedar un mes atrás: `check:economic-snapshot-freshness`
  conserva su gracia de 7 días y marcará el rezago real porque la fecha se
  arrastra sin renovarse.
- Pendiente: el `title` de la API para la UTM dice «SII — UTM …» (contrato
  existente); alinearlo con «Banco Central de Chile» es un cambio de texto del
  payload que se decide aparte. UF y dólar mantienen mindicador.cl como respaldo:
  su autorización de redistribución tampoco está acreditada; carry-forward
  análogo queda como decisión futura (no se hizo aquí).

## Alternatives considered

- **SII primario con atribución:** no resuelve la prohibición de retransmitir.
- **BCCh primario con respaldo SII/mindicador:** retransmitiría datos sin
  autorización acreditada al fallar el BCCh; descartado por el owner.
- **Quitar `utm` de la API:** rompe el contrato; descartado.

## Verification

- `tests/workers/economic-snapshot-refresh/utmBcch.test.ts` (serie, ventana,
  diciembre, procedencia sin credenciales, carry-forward ante fallo, respaldo
  solo sin valor previo) y la suite existente del Worker (sin cambios).
- Comparación BCCh↔SII de 15 meses (0 diferencias) y consulta de ventana.
- `pnpm run check:workers`, `check:ci`.

## Rollback

Revertir el commit y redesplegar el Worker; el snapshot vuelve a leer el SII.
