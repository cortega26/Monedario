import { readFileSync, rmSync } from "node:fs";
import { afterAll, describe, expect, it } from "vitest";
import path from "node:path";
import { resolveLastObservedAt } from "../../scripts/lib/resolve-last-observed-at.mjs";

const snapshotPath = path.resolve(
  "src/infrastructure/editorial/editorial-volatile-data.snapshot.json"
);
const backupPath = `${snapshotPath}.bak-test`;

afterAll(() => {
  rmSync(backupPath, { force: true });
});

describe("editorial volatile snapshot contract", () => {
  it("contains the expected datasets and review trigger dates", () => {
    const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8")) as {
      lastUpdated: string;
      datasets: Record<string, { value: number; reviewTriggerDate: string }>;
    };

    expect(snapshot.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(snapshot.datasets["economic.uf.value"].value).toBeTypeOf("number");
    expect(snapshot.datasets["pensions.afp.uno_commission"].value).toBe(0.46);
    expect(
      snapshot.datasets["pensions.afp.uno_commission"].reviewTriggerDate
    ).toBe("2025-10-01");
    expect(
      snapshot.datasets["pensions.afp.worker_mandatory_contribution"].value
    ).toBe(10);
    expect(snapshot.datasets["economic.imm.value"].value).toBeTypeOf("number");
    expect(snapshot.datasets["economic.imm.value"].reviewTriggerDate).toMatch(
      /^\d{4}-\d{2}-\d{2}$/
    );
  });
});

describe("editorial snapshot observation dates", () => {
  it("uses the observation date supplied by the economic source", () => {
    expect(
      resolveLastObservedAt({
        datasetId: "economic.utm.value",
        value: 72802,
        sourceObservedAt: "2026-12-01",
        previous: { value: 72802, lastObservedAt: "2026-12-06" },
      })
    ).toBe("2026-12-01");
  });

  it("preserves the last observation when an unchanged value has no source date", () => {
    expect(
      resolveLastObservedAt({
        datasetId: "economic.imm.value",
        value: 553553,
        sourceObservedAt: null,
        previous: { value: 553553, lastObservedAt: "2026-11-22" },
      })
    ).toBe("2026-11-22");
  });

  it("fails closed when a new or changed value has no source date", () => {
    expect(() =>
      resolveLastObservedAt({
        datasetId: "economic.afc.monthly_taxable_cap_uf",
        value: 136,
        sourceObservedAt: null,
        previous: { value: 135.2, lastObservedAt: "2026-03-22" },
      })
    ).toThrow("Cannot refresh economic.afc.monthly_taxable_cap_uf");
  });
});
