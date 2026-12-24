/**
 * Generador cliente-only de recordatorios de calendario (.ics, RFC 5545).
 *
 * Permite al usuario agendar fechas financieras clave (Operación Renta,
 * reajuste anual de arriendo, revisión de comisiones AFP o cambio de UTM)
 * directamente en su calendario local sin entregar correo ni PII.
 */

export interface CalendarDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export interface ReminderEvent {
  uid: string;
  title: string;
  description: string;
  url: string;
  date: CalendarDate;
  now?: Date;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatDateValue(date: CalendarDate): string {
  return `${date.year}${pad2(date.month)}${pad2(date.day)}`;
}

function addOneDay(date: CalendarDate): CalendarDate {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + 1));
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

function formatUtcStamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Resuelve la próxima fecha anual futura para `(month, day)` respecto a `now`.
 * Si la fecha de este año ya pasó (o es hoy), devuelve el año siguiente.
 */
export function resolveNextAnnualDate(
  month: number,
  day: number,
  now: Date = new Date()
): CalendarDate {
  const year = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();
  const passed =
    currentMonth > month || (currentMonth === month && currentDay >= day);
  return { year: passed ? year + 1 : year, month, day };
}

/**
 * Resuelve la fecha `monthsAhead` meses desde `now` (usando el día `fixedDay`
 * si se especifica, o el mismo día del mes acotado al largo del mes destino).
 */
export function resolveMonthsAheadDate(
  monthsAhead: number,
  fixedDay?: number,
  now: Date = new Date()
): CalendarDate {
  const targetMonthIndex = now.getMonth() + monthsAhead;
  const base = new Date(Date.UTC(now.getFullYear(), targetMonthIndex, 1));
  const year = base.getUTCFullYear();
  const month = base.getUTCMonth() + 1;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const desiredDay = fixedDay ?? now.getDate();
  return { year, month, day: Math.min(Math.max(1, desiredDay), lastDay) };
}

export function buildIcsContent(event: ReminderEvent): string {
  const start = formatDateValue(event.date);
  const end = formatDateValue(addOneDay(event.date));
  const stamp = formatUtcStamp(event.now ?? new Date());

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Monedario//Recordatorio Financiero//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.uid}@monedario.cl`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(`${event.description}\n${event.url}`)}`,
    `URL:${event.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];

  return lines.join("\r\n");
}

export function downloadIcsFile(filename: string, content: string): boolean {
  if (typeof document === "undefined" || typeof URL === "undefined") {
    return false;
  }
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = filename.endsWith(".ics") ? filename : `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
  return true;
}
