import { expect, test, type Page } from "@playwright/test";

/**
 * El impuesto único se aplica sobre la renta líquida imponible: el imponible
 * menos AFP, salud y cesantía (LIR art. 42 N°1). La página lo calculaba sobre
 * el imponible completo y cobraba impuesto a sueldos exentos.
 */
const pesos = (text: string) => Number(text.replace(/[^\d]/g, ""));

async function calculate(page: Page, imponible: number) {
  await page.locator("#imponible").fill(imponible.toLocaleString("es-CL"));
  await page.locator("#calcBtn").click();
  await expect(page.locator("#resultado-contenido")).toHaveAttribute(
    "data-result-state",
    "result"
  );
  return pesos(await page.locator("[data-tax-amount]").innerText());
}

/** Derivación independiente del motor, con la tabla de LIR art. 43 N°1. */
function expectedTax(
  imponible: number,
  params: { utm: number; uf: number; afp: number; afc: number }
) {
  const capped = Math.min(imponible, 90 * params.uf);
  const base =
    imponible -
    capped * (params.afp / 100 + 0.07) -
    Math.min(imponible, 135.2 * params.uf) * params.afc;
  const table: [number, number, number][] = [
    [13.5, 0, 0],
    [30, 0.04, 0.54],
    [50, 0.08, 1.74],
    [70, 0.135, 4.49],
    [90, 0.23, 11.14],
    [120, 0.304, 17.8],
    [310, 0.35, 23.32],
    [Infinity, 0.4, 38.82],
  ];
  const [, rate, rebate] = table.find(([limit]) => base <= limit * params.utm)!;
  return Math.round(base * rate - rebate * params.utm);
}

test.describe("base del impuesto único", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/impuesto-segunda-categoria/");
  });

  test("descuenta las cotizaciones antes de aplicar la tabla", async ({
    page,
  }) => {
    const { utm, uf } = await page
      .locator("#economic-parameters")
      .evaluate(el => ({
        utm: Number((el as HTMLElement).dataset.utm),
        uf: Number((el as HTMLElement).dataset.uf),
      }));
    const afp = Number(
      await page
        .locator("#afp-tasa option:checked")
        .getAttribute("data-commission")
    );

    for (const [contract, afc] of [
      ["indefinido", 0.006],
      ["plazo-fijo", 0],
      ["casa-particular", 0],
    ] as const) {
      await page.locator("#tipo-contrato").selectOption(contract);
      for (const imponible of [
        1_000_000, 1_200_000, 1_500_000, 3_000_000, 5_000_000, 12_000_000,
      ]) {
        const shown = await calculate(page, imponible);
        const expected = expectedTax(imponible, { utm, uf, afp, afc });
        expect(
          Math.abs(shown - expected),
          `${contract} ${imponible}: ${shown} vs ${expected}`
        ).toBeLessThanOrEqual(1);
      }
    }
  });

  test("coincide con la calculadora de sueldo líquido", async ({ page }) => {
    const tax = await calculate(page, 3_000_000);

    await page.goto("/calculadoras/sueldo-liquido/");
    await page.locator("#sueldo").fill("3.000.000");
    await page.locator("#calcBtn").click();
    const result = page.locator("#resultado-contenido");
    await expect(result).toHaveAttribute("data-result-state", "result");
    expect(tax).toBeGreaterThan(0);
    await expect(result).toContainText(tax.toLocaleString("es-CL"));
  });
});
