# ADR-20261209-uf-publication-horizon

Date: 2026-12-09
Status: Proposed

## Context

`ADR-20261026-weekly-uf-ingestion` definió un heartbeat que exige que la serie
UF recién ingerida llegue a `hoy + UF_MIN_HORIZON_DAYS` (10 días por defecto),
bajo la premisa de que «la UF se publica ~14 días por anticipación» (lead
observado de 23 días el 2026-11-16).

Esa premisa es falsa en general. El BCCh publica la UF según el calendario del
IPC: cuando el INE publica el IPC del mes M-1 (hacia el día 8 de M), la UF queda
publicada desde el día 10 de M hasta el día 9 de M+1. La anticipación real oscila
entre ~31 días (justo tras el IPC) y ~1 día (justo antes del siguiente), de modo
que **ningún umbral fijo `hoy + N` con N > 1 es válido todo el mes**.

Evidencia (runs de `refresh-uf-history.yml`, log del job 147165242328):

- 2026-12-01: serie hasta 2026-12-09 (8 días de anticipación < 10) → rojo.
- 2026-12-08 02:46 UTC (antes del IPC de noviembre): el BCCh devolvía 9.840
  observaciones hasta 2026-12-09 con la procedencia correcta (BCCh,
  `F073.UFF.PRE.Z.D`); horizonte exigido 2026-12-18 → rojo.
- Consecuencia: el step de aserción corta el job antes de abrir el PR, así que
  `actualizadoEl` de `uf-historico.json` quedó en 2026-11-24 (15,7 días) y
  `check:economic-snapshot-freshness` falla en `main`
  («la ingesta semanal parece caída»), aunque el emisor funcionaba.

## Decision

1. Reemplazar el umbral fijo por una regla de calendario, en una función pura
   (`scripts/lib/uf-publication-horizon.mjs`): a partir del día 13 el IPC del
   mes ya debió publicarse (mismo margen que `refresh-ipc-history.yml`, días
   8-12), por lo que la serie debe llegar al **día 9 del mes siguiente**; hasta
   el día 12 se exige el **día 9 del mes en curso**. **Piso:** en todo caso la
   serie debe contener al menos el valor de la fecha corriente (horizonte =
   `max(regla de calendario, hoy)`). Sin el piso, entre los días 10 y 12 el
   «día 9 del mes en curso» ya pasó y una serie que termina el 9, sin la UF de
   hoy, se daría por válida. Con el piso, el rojo llega desde el día 10.
2. Mantener intactas las demás exigencias del heartbeat: serie sin última fecha
   → rojo; **retroceso** respecto de `HEAD` → rojo; final por detrás del horizonte
   → rojo. Una ingesta rota o un BCCh que no publica tras el IPC sigue poniendo el
   run en rojo, ahora desde el día 10 (valor de hoy ausente) o el 13 (sin extender tras el IPC), en vez de falsear rojo del ~30 al 8.
3. El workflow invoca `scripts/check-uf-series-horizon.mjs` (mismo contrato de
   salida que el bash anterior, con anotaciones `::error::`). Se elimina la
   variable `UF_MIN_HORIZON_DAYS` (no estaba definida en el repositorio; regía
   el valor por defecto).
4. No se toca `check:economic-snapshot-freshness`: sus umbrales (`actualizadoEl`
   ≤ 10 días + 1) siguen siendo correctos; fallaba por la causa anterior.

## Consequences

- La ingesta semanal vuelve a abrir su PR cada lunes (cada corrida exitosa
  reescribe `actualizadoEl`), con lo que el heartbeat de frescura se mantiene
  verde mientras el PR se revise.
- Ventana de detección de una ingesta rota: en el peor caso ~13 días tras el IPC
  (el rojo llega desde el día 10 si falta el valor de hoy y desde el 13 si no se extendió tras el IPC), comparable a la anterior.
- Riesgo: si el INE publicara el IPC después del día 12, el run rojo del día 13
  sería un verdadero aviso (retraso de una fuente oficial), no un falso positivo.

## Alternatives considered

- **Bajar `UF_MIN_HORIZON_DAYS` a 1-2:** reduce la detección a casi nada.
- **Desactivar la aserción o ponerla en `continue-on-error`:** descartado; es
  debilitar el control sin fundamento.
- **Persistir `ultimoAvanceEl` en el JSON** (follow-up del ADR-20261026): cambia el
  esquema del archivo; innecesario ahora que el horizonte se deriva del
  calendario oficial.

## Verification

- `tests/scripts/uf-publication-horizon.test.ts`: tabla con reloj fijo, incluidos
  los incidentes del 2026-12-01, 2026-12-08, el caso del 2026-11-16, el cruce de
  año y el retroceso.
- Contra los datos reales de ese día: la regla da verde el 2026-12-01 y el
  2026-12-08 (serie hasta 2026-12-09) y rojo el 2026-12-15 si la serie no avanza.
- `pnpm run check:policy-registry`, `check:docs`, `lint`, `format:check`.

## Rollback

Revertir el commit restaura el step bash anterior y su umbral de 10 días.
