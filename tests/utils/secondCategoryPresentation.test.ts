import { expect, it } from "vitest";
import { buildSecondCategoryTaxBrackets } from "@/domain/taxation/TaxEngine";
import {
  formatTaxTableAmount,
  secondCategoryPeriod,
} from "@/utils/secondCategoryPresentation";

it.each([
  ["2026-12-01", 72802, "diciembre de 2026", "$982.827,00", "$39.313,08"],
  ["2027-01-01", 73239, "enero de 2027", "$988.726,50", "$39.549,06"],
] as const)("presenta los importes mensuales del SII para %s", (date, utm, label, limit, deduction) => {
  const period = secondCategoryPeriod(date);
  const year = date.slice(0, 4);
  expect(period.month).toBe(label);
  expect(period.year).toBe(Number(year));
  expect(period.taxUrl).toBe(
    `https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto${year}.htm`
  );
  expect(period.utmUrl).toBe(
    `https://www.sii.cl/valores_y_fechas/utm/utm${year}.htm`
  );
  const brackets = buildSecondCategoryTaxBrackets(utm);
  expect(formatTaxTableAmount(brackets[0].upperLimit)).toBe(limit);
  expect(formatTaxTableAmount(brackets[1].deduction)).toBe(deduction);
});

// SII, tabla mensual de enero de 2027, columna "Cantidad a rebajar".
it("conserva los centavos de las siete rebajas de enero", () => {
  const deductions = buildSecondCategoryTaxBrackets(73239)
    .slice(1)
    .map(row => formatTaxTableAmount(row.deduction));
  expect(deductions).toEqual([
    "$39.549,06",
    "$127.435,86",
    "$328.843,11",
    "$815.882,46",
    "$1.303.654,20",
    "$1.707.933,48",
    "$2.843.137,98",
  ]);
});
