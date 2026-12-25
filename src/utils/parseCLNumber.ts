/**
 * Parses a Chilean-formatted number: `.` thousands separators are stripped,
 * `,` becomes the decimal point. Trims whitespace; empty or non-finite
 * input yields `undefined` instead of `NaN`.
 *
 * Used by `src/scripts/calculator-prefill.ts` for stored profile values.
 * Calculator text fields are read with `src/utils/calculatorFieldValue.ts`,
 * which is stricter.
 */
export function parseCLNumber(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (trimmed === "") return undefined;
  const parsed = Number(trimmed.replace(/\./g, "").replace(/,/g, "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}
