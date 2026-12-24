/**
 * Parses a Chilean-formatted number: `.` thousands separators are stripped,
 * `,` becomes the decimal point. Trims whitespace; empty or non-finite
 * input yields `undefined` instead of `NaN`.
 *
 * Used by `src/scripts/calculator-prefill.ts` for stored profile values.
 * Calculator text fields are read with `src/utils/calculatorFieldValue.ts`,
 * which is stricter; the digit-only UTM/IVA sites (`/\D/g`) keep their own.
 */
export function parseCLNumber(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (trimmed === "") return undefined;
  const parsed = Number(trimmed.replace(/\./g, "").replace(/,/g, "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** Reads an ungrouped amount from a decimal calculator field. */
export function parseCalculatorDecimal(raw: string): number | undefined {
  const value = raw.trim();
  if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(value)) {
    return undefined;
  }
  return parseCLNumber(value.replace(".", ","));
}

/** Gives complete thousands groups precedence over an ungrouped decimal. */
export function parseCalculatorPesos(raw: string): number | undefined {
  const value = raw.trim().replace(/^\$\s*/, "");
  if (/^[+-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(value)) {
    return parseCLNumber(value);
  }
  if (/^[+-]?\d{1,3}(?:(?:,\d{3}){2,}|(?:,\d{3})+\.\d+)$/.test(value)) {
    return parseCalculatorDecimal(value.replace(/,/g, ""));
  }
  return parseCalculatorDecimal(value);
}
