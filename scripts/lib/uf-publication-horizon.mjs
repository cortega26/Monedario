// Horizonte de publicación de la UF (ADR-20261209-uf-publication-horizon).
//
// El BCCh no publica la UF "N días por anticipación": la fija el calendario del
// IPC. Cuando el INE publica el IPC del mes M-1 (hacia el día 8 de M), el BCCh
// publica la UF desde el día 10 de M hasta el día 9 de M+1. Por eso la
// anticipación varía entre ~31 días (justo tras el IPC) y ~1 día (justo antes
// del siguiente) y NO existe un umbral fijo "hoy + N días" válido todo el mes:
// el de 10 días daba falsos rojos del ~30 al 8 de cada mes (2026-12-01 y
// 2026-12-08, con la serie terminando el 2026-12-09, el máximo publicable).
//
// Regla: a partir del día IPC_RELEASE_GRACE_DAY el IPC del mes ya debió
// publicarse, así que la serie debe llegar al día 9 del mes siguiente; antes de
// ese día solo puede exigirse el día 9 del mes en curso. Una ingesta rota o un
// BCCh sin publicar siguen detectándose, solo que a partir del día 13.

export const UF_PUBLICATION_DAY = 9;
// Mismo margen que `refresh-ipc-history.yml` (cron días 8-12): el IPC se
// publica el día 8 salvo desvíos de hasta cuatro días.
export const IPC_RELEASE_GRACE_DAY = 12;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function assertIsoDate(value, label) {
  if (!ISO_DATE.test(value) || Number.isNaN(Date.parse(`${value}T00:00:00Z`))) {
    throw new Error(`${label} must be an ISO date (YYYY-MM-DD): ${value}`);
  }
}

/** Fecha ISO mínima a la que debe llegar la serie UF en `todayIso` (UTC). */
export function ufPublicationHorizon(todayIso) {
  assertIsoDate(todayIso, "today");
  const [year, month, day] = todayIso.split("-").map(Number);
  const target = new Date(
    Date.UTC(year, month - 1 + (day > IPC_RELEASE_GRACE_DAY ? 1 : 0), UF_PUBLICATION_DAY)
  );
  return target.toISOString().slice(0, 10);
}

/**
 * Evalúa el extremo de la serie recién ingerida. Devuelve lista de errores
 * (vacía = verde): serie sin fecha, retroceso respecto de HEAD, o final por
 * detrás del horizonte de publicación.
 */
export function evaluateUfSeriesEnd({ before, after, today }) {
  const errors = [];
  if (!after) {
    return ["La serie ingerida no tiene última fecha."];
  }
  if (before && after < before) {
    errors.push(
      `La serie retrocedió (antes ${before}, ahora ${after}). Revisar la ingesta antes de mergear.`
    );
  }
  const horizon = ufPublicationHorizon(today);
  if (after < horizon) {
    errors.push(
      `La serie UF termina en ${after}, por detrás del horizonte de publicación ${horizon} ` +
        `(el BCCh publica hasta el día ${UF_PUBLICATION_DAY} del mes siguiente tras el IPC; ` +
        `exigible desde el día ${IPC_RELEASE_GRACE_DAY + 1}). El emisor no publicó o la ingesta está rota.`
    );
  }
  return errors;
}
