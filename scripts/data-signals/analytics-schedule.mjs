import { isoWeekToDateRange } from "./gsc-utils.mjs";

const hour = 5;
const minute = 30;
export const exportCron = `${minute} ${hour} * * MON`;

export function exportRunAtForWeek(week) {
  const { to } = isoWeekToDateRange(week);
  const monday = new Date(`${to}T00:00:00Z`);
  monday.setUTCHours(24 + hour, minute);
  return monday;
}

// Manual exports share the weekly key. A partial snapshot must not become final.
export function assertWeeklyExport(week, lastModified) {
  const scheduled = exportRunAtForWeek(week);
  const written = Date.parse(lastModified);
  if (!Number.isFinite(written) || written < scheduled.getTime()) {
    throw new Error(
      `Unverified weekly export for ${week}: Last-Modified=${lastModified}, expected at or after ${scheduled.toISOString()}`
    );
  }
}
