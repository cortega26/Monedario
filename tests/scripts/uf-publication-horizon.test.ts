import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  evaluateUfSeriesEnd,
  ufPublicationHorizon,
} from "../../scripts/lib/uf-publication-horizon.mjs";

describe("ufPublicationHorizon", () => {
  it.each([
    ["2026-12-01", "2026-12-09"],
    ["2026-12-08", "2026-12-09"],
    ["2026-12-09", "2026-12-09"],
    ["2026-12-10", "2026-12-10"],
    ["2026-12-11", "2026-12-11"],
    ["2026-12-12", "2026-12-12"],
    ["2026-12-13", "2027-01-09"],
    ["2026-12-31", "2027-01-09"],
    ["2027-01-03", "2027-01-09"],
    ["2026-11-16", "2026-12-09"],
    ["2026-02-28", "2026-03-09"],
  ])("hoy %s exige que la serie llegue a %s", (today, expected) => {
    expect(ufPublicationHorizon(today)).toBe(expected);
  });

  it("rechaza fechas inválidas", () => {
    expect(() => ufPublicationHorizon("12/09/2026")).toThrow();
    expect(() => ufPublicationHorizon("2026-13-40")).toThrow();
  });
});

describe("evaluateUfSeriesEnd — incidentes reales y bordes", () => {
  it("2026-12-01 con la serie en su máximo publicable (12-09): verde (falso rojo anterior)", () => {
    expect(
      evaluateUfSeriesEnd({ before: "2026-12-09", after: "2026-12-09", today: "2026-12-01" })
    ).toEqual([]);
  });

  it("2026-12-08 antes del IPC del INE, serie en 12-09: verde (falso rojo anterior)", () => {
    expect(
      evaluateUfSeriesEnd({ before: "2026-12-09", after: "2026-12-09", today: "2026-12-08" })
    ).toEqual([]);
  });

  it.each(["2026-12-10", "2026-12-11", "2026-12-12"])(
    "%s con la serie terminando el 12-09 (sin la UF de hoy): rojo, el margen del día 9 no la valida",
    today => {
      const errors = evaluateUfSeriesEnd({
        before: "2026-12-09",
        after: "2026-12-09",
        today,
      });
      expect(errors).toHaveLength(1);
      expect(errors[0]).toContain(today);
    }
  );

  it.each(["2026-12-10", "2026-12-11", "2026-12-12"])(
    "%s con la serie que ya incluye el valor de hoy (extendida tras el IPC): verde",
    today => {
      expect(
        evaluateUfSeriesEnd({ before: "2026-12-09", after: "2027-01-09", today })
      ).toEqual([]);
      expect(
        evaluateUfSeriesEnd({ before: "2026-12-09", after: today, today })
      ).toEqual([]);
    }
  );

  it("2026-11-16 con la serie en 12-09: verde (caso del ADR-20261026)", () => {
    expect(
      evaluateUfSeriesEnd({ before: "2026-12-09", after: "2026-12-09", today: "2026-11-16" })
    ).toEqual([]);
  });

  it("2026-12-15 con la serie aún en 12-09: rojo (el BCCh/ingesta no publicó tras el IPC)", () => {
    const errors = evaluateUfSeriesEnd({
      before: "2026-12-09",
      after: "2026-12-09",
      today: "2026-12-15",
    });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain("2027-01-09");
  });

  it("2026-12-15 con la serie extendida a 2027-01-09: verde", () => {
    expect(
      evaluateUfSeriesEnd({ before: "2026-12-09", after: "2027-01-09", today: "2026-12-15" })
    ).toEqual([]);
  });

  it("una serie congelada mucho tiempo atrás es roja", () => {
    expect(
      evaluateUfSeriesEnd({ before: "2026-10-09", after: "2026-10-09", today: "2026-12-01" })
    ).not.toEqual([]);
  });

  it("retroceso respecto de HEAD es rojo aunque cubra el horizonte", () => {
    const errors = evaluateUfSeriesEnd({
      before: "2027-01-09",
      after: "2026-12-20",
      today: "2026-12-15",
    });
    expect(errors.join("\n")).toContain("retrocedió");
  });

  it("serie sin última fecha es roja; sin baseline no exige retroceso", () => {
    expect(evaluateUfSeriesEnd({ before: "", after: "", today: "2026-12-01" })).toEqual([
      "La serie ingerida no tiene última fecha.",
    ]);
    expect(
      evaluateUfSeriesEnd({ before: "", after: "2026-12-09", today: "2026-12-01" })
    ).toEqual([]);
  });
});

describe("scripts/check-uf-series-horizon.mjs", () => {
  const roots: string[] = [];
  afterEach(() => {
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
  });

  function run(serieEnd: string, now: string, before = "") {
    const root = mkdtempSync(path.join(tmpdir(), "uf-horizon-"));
    roots.push(root);
    const file = path.join(root, "uf.json");
    writeFileSync(file, JSON.stringify({ serie: [{ fecha: serieEnd, valor: 1 }] }));
    return spawnSync(
      process.execPath,
      ["scripts/check-uf-series-horizon.mjs", ...(before ? ["--before", before] : [])],
      {
        encoding: "utf8",
        env: { ...process.env, UF_SERIES_PATH: file, UF_HORIZON_NOW: `${now}T10:00:00Z` },
      }
    );
  }

  it("sale 0 cuando la serie cubre el horizonte", () => {
    const result = run("2026-12-09", "2026-12-08", "2026-12-09");
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("OK");
  });

  it("sale 1 con anotación ::error:: cuando la serie queda corta", () => {
    const result = run("2026-12-09", "2026-12-15", "2026-12-09");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("::error::");
  });
});

