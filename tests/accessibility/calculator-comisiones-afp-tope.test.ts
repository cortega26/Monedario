/** La comisión AFP se cobra solo hasta el tope imponible. */
import { expect, test, type Page } from "@playwright/test";

async function calculate(page: Page, amount: string) {
  await page.locator("#imponible").fill(amount);
  await page.locator("#calcBtn").click();
}

test("comisiones: sobre el tope no sigue subiendo y lo explica", async ({
  page,
}) => {
  await page.goto("/calculadoras/comisiones-afp/");
  await page.waitForLoadState("networkidle");
  const table = page.locator("#afp-table-body");
  const summary = page.locator("#savings-text");

  await calculate(page, "5.000.000");
  await expect(summary).toContainText("tope imponible: 90 UF");
  await expect(summary).not.toContainText("$49.500");
  const capped = await table.innerText();

  await calculate(page, "8.000.000");
  expect(await table.innerText()).toBe(capped);
});

test("comisiones: bajo el tope usa el sueldo completo", async ({ page }) => {
  await page.goto("/calculadoras/comisiones-afp/");
  await page.waitForLoadState("networkidle");
  await calculate(page, "1.200.000");
  await expect(page.locator("#savings-text")).toContainText("$11.880/mes");
  await expect(page.locator("#savings-text")).not.toContainText("tope");
  await expect(page.locator('[data-afp="ProVida"]')).toContainText("$17.400");
});
