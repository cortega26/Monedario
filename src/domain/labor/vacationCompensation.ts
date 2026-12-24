import { toIsoDate } from "@/utils/dates";
import { CHILEAN_HOLIDAYS, hasHolidayData } from "./chileanHolidays";

const MS_PER_DAY = 86_400_000;
const SUNDAY = 0;
const SATURDAY = 6;

export interface VacationCompensationDays {
  workingDays: number;
  /** Sábados, domingos y festivos incluidos en el período. */
  nonWorkingDays: number;
  calendarDays: number;
}

/** Lee YYYY-MM-DD como fecha UTC; `undefined` si no es una fecha real. */
export function parseIsoDay(isoDate: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return undefined;
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && toIsoDate(date) === isoDate
    ? date
    : undefined;
}

/**
 * Días corridos que se compensan por feriado al terminar el contrato.
 *
 * Los días hábiles se cuentan en el calendario desde el día siguiente al
 * término y se suman los sábados, domingos y festivos de ese período
 * (Dirección del Trabajo, consulta 60200; arts. 69 y 73 del Código del
 * Trabajo). Una fracción de día también ocupa un día hábil del calendario.
 */
export function toCompensableCalendarDays(
  workingDays: number,
  terminationDate: string,
  holidays: ReadonlySet<string> = CHILEAN_HOLIDAYS,
  isCovered: (isoDate: string) => boolean = hasHolidayData
): VacationCompensationDays {
  if (!Number.isFinite(workingDays) || workingDays < 0) {
    throw new Error("workingDays must be a finite number >= 0.");
  }
  const start = parseIsoDay(terminationDate);
  if (!start) {
    throw new Error("terminationDate must be a valid YYYY-MM-DD date.");
  }

  let pending = Math.ceil(workingDays);
  let nonWorkingDays = 0;
  for (let time = start.getTime(); pending > 0;) {
    time += MS_PER_DAY;
    const day = new Date(time);
    const iso = toIsoDate(day);
    if (!isCovered(iso)) {
      throw new RangeError(`No holiday data for ${iso}.`);
    }
    const weekday = day.getUTCDay();
    if (weekday === SATURDAY || weekday === SUNDAY || holidays.has(iso)) {
      nonWorkingDays += 1;
    } else {
      pending -= 1;
    }
  }

  return {
    workingDays,
    nonWorkingDays,
    calendarDays: workingDays + nonWorkingDays,
  };
}
