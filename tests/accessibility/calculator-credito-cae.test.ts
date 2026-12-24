/** CAE oficial, tasa anual lineal y aviso de tasa sobre el máximo legal. */
import { expect, test, type Page } from "@playwright/test";

async function calculate(page: Page, values: Record<string, string>) {
  for (const [id, value] of Object.entries(values)) {
    await page.locator(`#${id}`).fill(value);
  }
  await page.locator("#calcBtn").click();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/calculadoras/credito-consumo/");
  await page.waitForLoadState("networkidle");
});

test("crédito: la CAE es la tasa mensual por 12, con seguros y gastos", async ({
  page,
}) => {
  await calculate(page, {
    monto: "2.000.000",
    plazo: "24",
    tasa: "2",
    seguro: "5.000",
    gastos: "50.000",
  });
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("31,70%");
  await expect(result).toContainText("24,00%");
  await expect(page.locator("#aviso-tmc")).toHaveCount(0);
});

test("crédito: divide por 12 la tasa anual", async ({ page }) => {
  await page.locator('label:has(input[value="anual"])').click();
  await expect(page.locator("#tasa")).toHaveValue("24");
  await calculate(page, { monto: "2.000.000", plazo: "24" });
  await expect(page.locator("#resultado-contenido")).toContainText("$105.742");
});

test("crédito: avisa si la tasa supera el máximo legal", async ({ page }) => {
  await calculate(page, { monto: "5.000.000", plazo: "24", tasa: "3,3" });
  await expect(page.locator("#aviso-tmc")).toContainText("34,02% anual");
});

test("crédito: explica en español los gastos mayores que el monto", async ({
  page,
}) => {
  await calculate(page, { monto: "100.000", plazo: "24", gastos: "100.000" });
  await expect(page.locator("#calc-error")).toHaveText(
    "Los gastos deben ser menores que el monto del crédito."
  );
});
