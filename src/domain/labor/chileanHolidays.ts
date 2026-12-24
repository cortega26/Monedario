/**
 * Feriados nacionales de Chile, por año.
 *
 * Tabla explícita: el solsticio de invierno (Ley 21.357) no sigue una regla de
 * calendario simple. `tests/domain/chileanHolidays.test.ts` la contrasta con
 * las reglas legales de traslado. Para agregar un año, suma su fila; el test
 * detecta una fecha mal trasladada.
 *
 * No incluye domingos ni feriados regionales (Arica, 7 de junio; Chillán, 20
 * de agosto). Las elecciones caen en domingo.
 */
const HOLIDAYS_BY_YEAR: Readonly<Record<number, readonly string[]>> = {
  2025: [
    ..."01-01 04-18 04-19 05-01 05-21 06-20 06-29 07-16 08-15".split(" "),
    ..."09-18 09-19 10-12 10-31 11-01 12-08 12-25".split(" "),
  ],
  2026: [
    ..."01-01 04-03 04-04 05-01 05-21 06-21 06-29 07-16 08-15".split(" "),
    ..."09-18 09-19 10-12 10-31 11-01 12-08 12-25".split(" "),
  ],
  2027: [
    ..."01-01 03-26 03-27 05-01 05-21 06-21 06-28 07-16 08-15".split(" "),
    ..."09-17 09-18 09-19 10-11 10-31 11-01 12-08 12-25".split(" "),
  ],
  2028: [
    ..."01-01 04-14 04-15 05-01 05-21 06-20 06-26 07-16 08-15".split(" "),
    ..."09-18 09-19 10-09 10-27 11-01 12-08 12-25".split(" "),
  ],
};

const COVERED_YEARS = Object.keys(HOLIDAYS_BY_YEAR).map(Number);
export const FIRST_HOLIDAY_YEAR = Math.min(...COVERED_YEARS);
export const LAST_HOLIDAY_YEAR = Math.max(...COVERED_YEARS);

/** Feriados nacionales en formato YYYY-MM-DD. */
export const CHILEAN_HOLIDAYS: ReadonlySet<string> = new Set(
  Object.entries(HOLIDAYS_BY_YEAR).flatMap(([year, days]) =>
    days.map(day => `${year}-${day}`)
  )
);

/** Indica si hay feriados cargados para el año de una fecha YYYY-MM-DD. */
export function hasHolidayData(isoDate: string): boolean {
  return Number(isoDate.slice(0, 4)) in HOLIDAYS_BY_YEAR;
}
