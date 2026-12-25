/** IVA y conversores de UF y UTM: lectura de miles, decimales y errores. */
import { expect, test, type Page } from "@playwright/test";

const clp = (amount: number) =>
  `$${Math.round(amount).toLocaleString("es-CL", { useGrouping: "always" } as Intl.NumberFormatOptions)}`;

async function open(page: Page, slug: string) {
  await page.goto(`/calculadoras/${slug}/`);
  await page.waitForLoadState("networkidle");
}

for (const [text, neto, iva, bruto] of [
  ["1190", "$1.190", "$226", "$1.416"],
  ["1.190", "$1.190", "$226", "$1.416"],
  ["1.190,00", "$1.190", "$226", "$1.416"],
  ["1190.50", "$1.191", "$226", "$1.417"],
  ["1.500.000", "$1.500.000", "$285.000", "$1.785.000"],
] as const) {
  test(`iva: escribe ${text} y calcula sobre ${neto}`, async ({ page }) => {
    await open(page, "iva");
    const field = page.locator("#monto-input");
    await field.pressSequentially(text);
    await expect(page.locator("#res-neto")).toHaveText(neto);
    await expect(page.locator("#res-iva")).toHaveText(iva);
    await expect(page.locator("#res-bruto")).toHaveText(bruto);
    await expect(field).toHaveValue(text);
    // Más que la pausa del aviso (600 ms).
    await page.waitForTimeout(800);
    await expect(page.locator("#monto-error")).toBeHidden();
  });
}

for (const text of ["-1000", "1.00.000", "mil"]) {
  test(`iva: no entiende ${text} y lo dice`, async ({ page }) => {
    await open(page, "iva");
    await page.locator("#monto-input").fill("5000");
    await page.locator("#monto-input").fill(text);
    await expect(page.locator("#monto-error")).toContainText("escribe solo el");
    await expect(page.locator("#res-neto")).toHaveText("—");
    await page.locator("#monto-input").fill("5000");
    await expect(page.locator("#monto-error")).toBeHidden();
    await expect(page.locator("#res-neto")).toHaveText("$5.000");
  });
}

for (const unit of ["uf", "utm"] as const) {
  test(`conversor-${unit}: lee miles y decimales en ambos campos`, async ({
    page,
  }) => {
    await open(page, `conversor-${unit}`);
    const rate = Number(
      await page.locator("#economic-parameters").getAttribute(`data-${unit}`)
    );
    const amount = page.locator(`#${unit}-input`);
    const pesos = page.locator("#pesos-input");
    const result = page.locator("#resultado-texto");

    for (const [text, value] of [
      ["1.000", 1000],
      ["1.500,5", 1500.5],
      ["2,5", 2.5],
      ["1.2345", 1.2345],
    ] as const) {
      await amount.fill(text);
      await expect(result).toHaveText(clp(value * rate));
    }

    await pesos.fill("100000");
    const expected = await result.innerText();
    for (const text of ["100.000", "100000,00", "100.000,00"]) {
      await pesos.fill("1");
      await pesos.fill(text);
      await expect(result).toHaveText(expected);
    }
  });

  test(`conversor-${unit}: avisa si no entiende el número`, async ({
    page,
  }) => {
    await open(page, `conversor-${unit}`);
    const error = page.locator("#conversor-error");
    for (const [field, text] of [
      ["#pesos-input", "-5000"],
      [`#${unit}-input`, "2,5.5"],
    ] as const) {
      await page.locator(field).fill(text);
      await expect(error).toContainText("escribe solo el número");
      await expect(page.locator("#resultado")).toBeHidden();
      await page.locator(field).fill("10");
      await expect(error).toBeHidden();
      await expect(page.locator("#resultado")).toBeVisible();
    }
  });
}
