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

Criterio general (UTM, UF y dólar observado — los tres que expone la API): **solo
se publica un valor de un proveedor con redistribución acreditada (BCCh)**.
mindicador.cl y el SII dejan de ser vías de publicación.

1. **Proveedor:** el BCCh (series `F073.UTR.PRE.Z.M`, `F073.UFF.PRE.Z.D`,
   `F073.TCO.PRE.Z.D`) vía el cliente SiETE existente. La UTM usa
   `fetchBcchLatest` con ventana `BCCH_UTM_LOOKBACK_DAYS = 35`.
2. **Carry-forward acreditado:** si el BCCh no responde, se conserva el valor ya
   publicado **solo si su procedencia registrada es BCCh** (`provenance.<indicador>`),
   con su fecha de observación original y su traza. Nunca se sustituye por el
   agregador ni por el SII.
3. **Fail-closed:** si no hay un valor previo con procedencia acreditada, el
   Worker **rechaza la publicación** (`UnaccreditedPublicationError`: no hay
   commit y el snapshot publicado queda intacto). Casos explícitos:
   - *transición desde el snapshot actual:* la UTM está registrada como `SII` y UF/dólar no
     tienen `provenance`; con el BCCh caído el run se rechaza; con el BCCh
     disponible el primer run escribe la procedencia `BCCh` (los datos ya
     publicados no se eliminan);
   - *ausencia de credenciales* (`BCCH_USER`/`BCCH_PASSWORD`): igual que BCCh
     caído (carry-forward acreditado o rechazo);
   - *inexistencia de valores previos:* rechazo. El dólar nunca publicado se
     omite (es opcional, contrato actual).
4. **Mes de la observación (UTM):** `provenance.utm.status` es `primary` solo si
   la observación del BCCh es del **mes en curso (hora de Chile)**; una
   respuesta de un mes anterior se registra como `primary-stale` con su fecha
   real, nunca como vigente.
5. **Trazabilidad por proveedor y por indicador:** `provenance.utm`,
   `provenance.uf`, `provenance.dolar` (aditivo) con `primarySource`,
   `sourceUrl` de la serie **sin credenciales** y `status`
   (`primary`|`primary-stale`|`carry-forward`).
6. **UTA:** UTM de diciembre del BCCh; si falta, el UTA ya publicado para ese año
   de referencia; si tampoco, aproximación UTM × 12 (`fallback`). Sin cadena
   SII/mindicador.
7. **API y atribución por procedencia efectiva:** campos y tipos intactos; el
   **texto** de `title` de la UTM se deriva de `provenance.utm.primarySource` del
   snapshot: «Banco Central de Chile — …» si el valor es del BCCh, «SII — …» si el
   snapshot aún conserva un valor obtenido del SII (transición, estado actual) y
   «Fuente oficial — …» si no hay procedencia registrada. Así un valor del SII
   nunca se atribuye al BCCh. UF y dólar siguen atribuidos al BCCh.
8. Licencias de terceros documentadas por separado en
   `docs/governance/DATA_SOURCE_LICENSES.md`; la licencia general de Monedario
   no cambia.

## Consequences

- Se elimina la lectura del SII y la republicación de mindicador.cl para UTM, UF
  y dólar. IPC y TMC siguen con mindicador.cl como respaldo (no se exponen en la
  API; decisión aparte).
- Riesgo operativo: si el BCCh o sus credenciales fallan durante la transición,
  el Worker no publica (se reintenta 3 veces al día) y los datos publicados
  envejecen; `check:economic-snapshot-freshness` lo detecta. El snapshot pasará a
  procedencia BCCh en la primera ejecución tras desplegar el Worker
  (`deploy-economic-snapshot.yml`).
- Mientras un run se rechace, el snapshot ya publicado (con UTM de SII, estado
  actual) sigue servido: no se elimina ni se rompe el contrato, pero no se
  refresca.

## Alternatives considered

- **SII primario con atribución:** no resuelve la prohibición de retransmitir.
- **BCCh primario con respaldo SII/mindicador:** retransmitiría datos sin
  autorización acreditada al fallar el BCCh; descartado por el owner.
- **Carry-forward de cualquier valor previo (incluido el del SII):** no preserva
  procedencia acreditada; descartado (fail-closed).
- **Quitar `utm` de la API:** rompe el contrato; descartado.

## Verification

- `tests/workers/economic-snapshot-refresh/utmBcch.test.ts` (serie, ventana, mes
  de la observación, transición SII, sin credenciales, sin valores previos,
  carry-forward acreditado, UF/dólar, UTA) y la suite del Worker adaptada.
- Comparación BCCh↔SII de 15 meses (0 diferencias) y consulta de ventana.
- `pnpm run check:workers`, `check:ci`.

## Rollback

Revertir el commit y redesplegar el Worker; el snapshot vuelve a leer el SII.
