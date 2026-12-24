import { describe, expect, it } from "vitest";
import { toCompensableCalendarDays } from "@/domain/labor/vacationCompensation";

describe("toCompensableCalendarDays", () => {
  it("reproduce el ejemplo de la Dirección del Trabajo (consulta 60200)", () => {
    // Término el 17-11-2021 con 8 meses y 2 días: 10,08 hábiles + 4 inhábiles.
    const result = toCompensableCalendarDays(
      (8 * 30 + 2) / 24,
      "2021-11-17",
      new Set(),
      () => true
    );
    expect(result.nonWorkingDays).toBe(4);
    expect(result.calendarDays).toBeCloseTo(14.08, 2);
  });

  it("suma los festivos y cruza el cambio de año", () => {
    // 25-12 al 11-01: 10 hábiles, 6 de fin de semana y 2 festivos.
    expect(toCompensableCalendarDays(10, "2026-12-24")).toEqual({
      workingDays: 10,
      nonWorkingDays: 8,
      calendarDays: 18,
    });
  });

  it("no suma el fin de semana posterior al último día hábil", () => {
    expect(toCompensableCalendarDays(5, "2026-11-01").calendarDays).toBe(5);
  });

  it("suma el fin de semana que sigue a un término en viernes", () => {
    expect(toCompensableCalendarDays(1, "2026-11-06").calendarDays).toBe(3);
  });

  it("una fracción ocupa un día hábil del calendario", () => {
    expect(toCompensableCalendarDays(5.5, "2026-11-01").calendarDays).toBe(7.5);
  });

  it("sin días hábiles no compensa nada", () => {
    expect(toCompensableCalendarDays(0, "2026-11-06").calendarDays).toBe(0);
  });

  it("falla si el conteo sale de los años con feriados cargados", () => {
    expect(() => toCompensableCalendarDays(10, "2028-12-28")).toThrow(
      RangeError
    );
    expect(() => toCompensableCalendarDays(1, "2024-06-03")).toThrow(
      RangeError
    );
  });

  it("rechaza fechas y días inválidos", () => {
    expect(() => toCompensableCalendarDays(1, "2026-02-30")).toThrow();
    expect(() => toCompensableCalendarDays(1, "")).toThrow();
    expect(() => toCompensableCalendarDays(-1, "2026-11-06")).toThrow();
  });
});
