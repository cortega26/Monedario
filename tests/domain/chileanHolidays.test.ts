import { describe, expect, it } from "vitest";
import {
  CHILEAN_HOLIDAYS,
  FIRST_HOLIDAY_YEAR,
  LAST_HOLIDAY_YEAR,
} from "@/domain/labor/chileanHolidays";

const date = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month - 1, day));
const iso = (value: Date) => value.toISOString().slice(0, 10);
const shift = (value: Date, days: number) =>
  new Date(value.getTime() + days * 86_400_000);

/** Domingo de Pascua (algoritmo gregoriano de Meeus/Jones/Butcher). */
function easter(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return date(year, Math.floor(n / 31), (n % 31) + 1);
}

/** Ley 19.668: martes a jueves, lunes de esa semana; viernes, lunes siguiente. */
function moveToMonday(value: Date): Date {
  const weekday = value.getUTCDay();
  if (weekday >= 2 && weekday <= 4) return shift(value, 1 - weekday);
  return weekday === 5 ? shift(value, 3) : value;
}

/** Ley 20.299: martes, viernes anterior; miércoles, viernes de esa semana. */
function moveReformationDay(value: Date): Date {
  const weekday = value.getUTCDay();
  if (weekday === 2) return shift(value, -4);
  return weekday === 3 ? shift(value, 2) : value;
}

function holidaysByRule(year: number): string[] {
  const fixed = [
    [1, 1],
    [5, 1],
    [5, 21],
    [7, 16],
    [8, 15],
    [9, 18],
    [9, 19],
    [11, 1],
    [12, 8],
    [12, 25],
  ].map(([month, day]) => date(year, month, day));
  const days = [
    ...fixed,
    shift(easter(year), -2),
    shift(easter(year), -1),
    moveToMonday(date(year, 6, 29)),
    moveToMonday(date(year, 10, 12)),
    moveReformationDay(date(year, 10, 31)),
  ];
  // Ley 20.983: lunes 2 de enero y viernes 17 de septiembre.
  if (date(year, 1, 2).getUTCDay() === 1) days.push(date(year, 1, 2));
  const independenceDay = date(year, 9, 18).getUTCDay();
  // Art. 35 ter del Código del Trabajo: lunes 17 o viernes 20.
  if (independenceDay === 6 || independenceDay === 2)
    days.push(date(year, 9, 17));
  if (independenceDay === 3) days.push(date(year, 9, 20));
  return days.map(iso).sort();
}

describe("feriados nacionales de Chile", () => {
  const years = Array.from(
    { length: LAST_HOLIDAY_YEAR - FIRST_HOLIDAY_YEAR + 1 },
    (_, index) => FIRST_HOLIDAY_YEAR + index
  );

  it.each(years)("%i coincide con las reglas legales de traslado", year => {
    const table = [...CHILEAN_HOLIDAYS].filter(day =>
      day.startsWith(`${year}-`)
    );
    // El solsticio (Ley 21.357) es la única fecha sin regla de calendario.
    const solstice = table.filter(day => /-06-2[01]$/.test(day));
    expect(solstice).toHaveLength(1);
    expect(table.filter(day => day !== solstice[0]).sort()).toEqual(
      holidaysByRule(year)
    );
  });
});
