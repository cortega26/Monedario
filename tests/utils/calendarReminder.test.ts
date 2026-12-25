import { describe, expect, it } from "vitest";

import {
  buildIcsContent,
  resolveMonthsAheadDate,
  resolveNextAnnualDate,
} from "../../src/utils/calendarReminder";

describe("calendarReminder", () => {
  it("resolves next annual occurrence when date is upcoming or already passed", () => {
    expect(
      resolveNextAnnualDate(4, 1, new Date(2026, 11, 24))
    ).toEqual({ year: 2027, month: 4, day: 1 });

    expect(
      resolveNextAnnualDate(4, 1, new Date(2027, 1, 15))
    ).toEqual({ year: 2027, month: 4, day: 1 });

    expect(
      resolveNextAnnualDate(4, 1, new Date(2027, 3, 1))
    ).toEqual({ year: 2028, month: 4, day: 1 });
  });

  it("resolves N months ahead and clamps days to month length", () => {
    expect(
      resolveMonthsAheadDate(1, 1, new Date(2026, 11, 24))
    ).toEqual({ year: 2027, month: 1, day: 1 });

    expect(
      resolveMonthsAheadDate(1, 31, new Date(2027, 0, 15))
    ).toEqual({ year: 2027, month: 2, day: 28 });

    expect(
      resolveMonthsAheadDate(12, undefined, new Date(2026, 11, 24))
    ).toEqual({ year: 2027, month: 12, day: 24 });
  });

  it("builds valid CRLF RFC 5545 .ics content with escaped text", () => {
    const ics = buildIcsContent({
      uid: "operacion-renta-2027",
      title: "Operación Renta AT2027, Monedario; revisar F22",
      description: "Revisa tu propuesta SII y simula antes de enviar.",
      url: "https://monedario.cl/calculadoras/operacion-renta/",
      date: { year: 2027, month: 4, day: 1 },
      now: new Date(Date.UTC(2026, 11, 24, 12, 0, 0)),
    });

    expect(ics).toContain("BEGIN:VCALENDAR\r\n");
    expect(ics).toContain("DTSTART;VALUE=DATE:20270401\r\n");
    expect(ics).toContain("DTEND;VALUE=DATE:20270402\r\n");
    expect(ics).toContain("UID:operacion-renta-2027@monedario.cl\r\n");
    expect(ics).toContain(
      "SUMMARY:Operación Renta AT2027\\, Monedario\\; revisar F22\r\n"
    );
    expect(ics).toContain(
      "URL:https://monedario.cl/calculadoras/operacion-renta/\r\n"
    );
    expect(ics).toContain("END:VCALENDAR\r\n");
  });
});
