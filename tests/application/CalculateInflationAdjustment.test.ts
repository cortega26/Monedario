import { describe, expect, it } from "vitest";
import {
  calculateInflationAdjustment,
} from "@/application/use-cases/CalculateInflationAdjustment";
import ipcHistorico from "@/data/economic-history/ipc-historico.json";
import { inflacionWorkedExample } from "@/application/use-cases/CalculateInflationAdjustment.methodology";

const SERIE_3: Parameters<typeof calculateInflationAdjustment>[0]["serie"] = [
  { fecha: "2022-01-01", valor: 1.3 },
  { fecha: "2022-02-01", valor: 1.0 },
  { fecha: "2022-03-01", valor: 1.9 },
];

describe("calculateInflationAdjustment — cálculo básico", () => {
  it("encadena desde el mes siguiente al de origen", () => {
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: 2022,
      fromMonth: 1,
      serie: SERIE_3,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const expectedFactor = 1.01 * 1.019;
    expect(result.factorAcumulado).toBeCloseTo(expectedFactor, 6);
    expect(result.montoActualizado).toBeCloseTo(100_000 * expectedFactor, 0);
    expect(result.mesesEncadenados).toBe(2);
    expect(result.fromKey).toBe("2022-01");
    expect(result.toKey).toBe("2022-03");
  });

  it("distingue el último mes publicado de uno futuro", () => {
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: 2022,
      fromMonth: 3,
      serie: SERIE_3,
    });
    expect(result).toMatchObject({ ok: false, reason: "latest_month" });
    expect(
      calculateInflationAdjustment({
        monto: 100_000,
        fromYear: 2022,
        fromMonth: 4,
        serie: SERIE_3,
      })
    ).toMatchObject({ ok: false, reason: "after_range" });
  });

  it("monto antes del inicio retorna before_range", () => {
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: 2021,
      fromMonth: 12,
      serie: SERIE_3,
    });
    expect(result).toMatchObject({ ok: false, reason: "before_range" });
  });

  it("monto no positivo retorna invalid_input", () => {
    const result = calculateInflationAdjustment({
      monto: 0,
      fromYear: 2022,
      fromMonth: 1,
      serie: SERIE_3,
    });
    expect(result).toMatchObject({ ok: false, reason: "invalid_input" });
  });

  it("mes fuera de rango retorna invalid_input", () => {
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: 2022,
      fromMonth: 13,
      serie: SERIE_3,
    });
    expect(result).toMatchObject({ ok: false, reason: "invalid_input" });
  });
});

describe("calculateInflationAdjustment — índices oficiales (INF-01)", () => {
  // IPC de las tablas UTM del SII: 106,74 en enero de 2025; 114,13 en octubre y
  // 114,77 en noviembre de 2026. El margen cubre las variaciones a un decimal.
  const serie = ipcHistorico.serie.filter(e => e.fecha <= "2026-11-30");
  it.each([
    [2026, 10, 114.77 / 114.13],
    [2025, 1, 114.77 / 106.74],
  ])("%s-%s coincide con el cociente de índices", (year, month, ratio) => {
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: year,
      fromMonth: month,
      serie,
    });
    if (!result.ok) throw new Error(result.reason);
    expect(Math.abs(result.factorAcumulado / ratio - 1)).toBeLessThan(0.0015);
  });
});

describe("calculateInflationAdjustment — variación negativa (deflación)", () => {
  it("maneja variaciones negativas en la serie", () => {
    const serieConDeflacion = [
      { fecha: "2020-01-01", valor: 0.2 },
      { fecha: "2020-02-01", valor: -0.5 },
      { fecha: "2020-03-01", valor: 0.3 },
    ];
    const result = calculateInflationAdjustment({
      monto: 100_000,
      fromYear: 2020,
      fromMonth: 1,
      serie: serieConDeflacion,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const expectedFactor = 0.995 * 1.003;
    expect(result.factorAcumulado).toBeCloseTo(expectedFactor, 6);
  });
});

describe("calculateInflationAdjustment — anti-drift (ejemplo de metodología)", () => {
  it("los campos base coinciden con el ejemplo publicado", () => {
    const result = calculateInflationAdjustment(inflacionWorkedExample.input);
    expect(result).toMatchObject(inflacionWorkedExample.expected);
  });
});
