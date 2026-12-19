import { it, expect } from "vitest";
import {
  currentDepositSummary,
  parseDepositScenario,
} from "@/utils/depositScenario";
const valid = {
  "monto-dap": "638750",
  "plazo-dias": "180",
  "tasa-tir": "1,13",
};
it("recalcula el empate sin resumen persistido", () =>
  expect(currentDepositSummary(valid)?.map(r => r.value)).toEqual([
    "$642.310",
    "$3.560",
  ]));
it("rechaza controles, claves inesperadas y tipos incompatibles antes del DOM", () => {
  for (const key of Object.keys(valid))
    for (const value of [
      null,
      undefined,
      1,
      false,
      [],
      {},
      "1\n0",
      "1\r0",
      "1\t0",
      "1\u00000",
      "1e1",
      "1.00000000000000001",
    ])
      expect(parseDepositScenario({ ...valid, [key]: value })).toBeNull();
  for (const raw of [null, [], {}, { ...valid, extra: "1" }])
    expect(currentDepositSummary(raw)).toBeNull();
});
