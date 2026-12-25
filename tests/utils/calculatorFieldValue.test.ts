import { describe, expect, it } from "vitest";
import { parseFieldValue } from "@/utils/calculatorFieldValue";

describe("parseFieldValue (pesos)", () => {
  it.each([
    ["1500000", 1500000],
    ["500.000", 500000],
    ["1.500.000", 1500000],
    ["$ 1.500.000", 1500000],
    ["1.500.000,50", 1500000.5],
    ["39841.72", 39841.72],
    ["15,5", 15.5],
    ["1,500,000", 1500000],
  ])("lee %s como %d", (raw, expected) => {
    expect(parseFieldValue(raw, "pesos")).toBe(expected);
  });

  it.each(["", "abc", "-5", "1.50.000", "1.500000", "500,000", "0.500"])(
    "rechaza %j",
    raw => {
      expect(parseFieldValue(raw, "pesos")).toBeUndefined();
    }
  );
});

describe("parseFieldValue (decimal)", () => {
  it.each([
    ["2,5", 2.5],
    ["2.5", 2.5],
    ["0.025", 0.025],
    ["-0,3", -0.3],
  ])("lee %s como %d", (raw, expected) => {
    expect(parseFieldValue(raw, "decimal")).toBe(expected);
  });

  it.each(["", "1.500.000", "2,5%", "abc"])("rechaza %j", raw => {
    expect(parseFieldValue(raw, "decimal")).toBeUndefined();
  });
});

describe("parseFieldValue (uf)", () => {
  it.each([
    ["1.500", 1500],
    ["1.500,25", 1500.25],
    ["12,3456", 12.3456],
    ["15.4407", 15.4407],
    ["2850.125", 2850.125],
    ["0.500", 0.5],
  ])("lee %s como %d", (raw, expected) => {
    expect(parseFieldValue(raw, "uf")).toBe(expected);
  });

  it.each(["1.50.000", "-5", "abc"])("rechaza %j", raw => {
    expect(parseFieldValue(raw, "uf")).toBeUndefined();
  });
});

describe("parseFieldValue con números enteros", () => {
  it.each([
    ["24", 24],
    [" 0 ", 0],
    ["1.000", 1000],
  ])("lee %s como %d", (raw, expected) => {
    expect(parseFieldValue(raw, "integer")).toBe(expected);
  });

  it.each(["24.5", "24,5", "24,0", "-5", "1e2", "1,000", "abc", ""])(
    "rechaza %j",
    raw => {
      expect(parseFieldValue(raw, "integer")).toBeUndefined();
    }
  );
});
