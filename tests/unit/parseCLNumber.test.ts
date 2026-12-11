import { describe, expect, it } from "vitest";
import {
  parseCLNumber,
  parseCalculatorDecimal,
  parseCalculatorPesos,
} from "../../src/utils/parseCLNumber";

describe("parseCLNumber", () => {
  it("strips Chilean thousands separators", () => {
    expect(parseCLNumber("1.500.000")).toBe(1500000);
    expect(parseCLNumber("18.000.000")).toBe(18000000);
  });

  it("treats the comma as the decimal separator", () => {
    expect(parseCLNumber("1.500,25")).toBe(1500.25);
    expect(parseCLNumber("2,5")).toBe(2.5);
  });

  it("passes plain numbers through", () => {
    expect(parseCLNumber("1500000")).toBe(1500000);
    expect(parseCLNumber("0")).toBe(0);
  });

  it("trims surrounding whitespace", () => {
    expect(parseCLNumber("  1.500  ")).toBe(1500);
  });

  it("returns undefined for empty or blank input", () => {
    expect(parseCLNumber("")).toBeUndefined();
    expect(parseCLNumber("   ")).toBeUndefined();
  });

  it("returns undefined for garbage instead of NaN", () => {
    expect(parseCLNumber("abc")).toBeUndefined();
    expect(parseCLNumber("1,5,25")).toBeUndefined();
  });
});

describe("calculator conversion inputs", () => {
  it.each([
    ["2,5", 2.5],
    ["2.5", 2.5],
    ["1.2345", 1.2345],
    [",5", 0.5],
    ["1e3", 1_000],
  ])("parses a unit amount %s as %s", (input, expected) => {
    expect(parseCalculatorDecimal(input)).toBe(expected);
  });

  it.each(["", "2,5.5", "1..2", "0x25", "Infinity", "1e309"])(
    "rejects an incomplete or invalid unit amount %s",
    input => {
      expect(parseCalculatorDecimal(input)).toBeUndefined();
    }
  );

  it.each([
    ["100000", 100_000],
    ["100.000", 100_000],
    ["100.000,50", 100_000.5],
    ["$ 1.000.000", 1_000_000],
    ["1,000,000", 1_000_000],
    ["1,234.50", 1_234.5],
    ["100,500", 100.5],
    ["100.5", 100.5],
  ])("parses a peso amount %s as %s", (input, expected) => {
    expect(parseCalculatorPesos(input)).toBe(expected);
  });

  it("rejects malformed groups instead of producing a new amount", () => {
    expect(parseCalculatorPesos("1.00.000")).toBeUndefined();
  });
});
