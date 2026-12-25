/** Edades vacías, calendario del empleador y su fuente. */
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-24T15:00:00Z"));
  await page.goto("/calculadoras/simulador-jubilacion/");
  await page.waitForLoadState("networkidle");
  await page.locator("#sueldo").fill("1.000.000");
});

for (const [field, message] of [
  ["#edad", "Ingresa tu edad actual"],
  ["#edad-jubilacion", "Ingresa la edad de jubilación"],
  ["#expectativa-vida", "Ingresa la expectativa de vida"],
] as const) {
  test(`jubilación: pide el dato si ${field} está vacío`, async ({ page }) => {
    await page.locator(field).fill("");
    await page.locator("#calcBtn").click();
    await expect(page.locator("#jubilacion-error")).toContainText(message);
    await expect(page.locator('[data-result-state="result"]')).toHaveCount(0);
  });
}

test("jubilación: explica una expectativa de vida muy baja", async ({
  page,
}) => {
  await page.locator("#expectativa-vida").fill("65");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#jubilacion-error")).toHaveText(
    "La expectativa de vida debe ser mayor que la edad de jubilación."
  );
});

test("jubilación: proyecta con el calendario de la Ley 21.735", async ({
  page,
}) => {
  await page.locator("#edad").fill("40");
  await page.locator("#saldo-actual").fill("20.000.000");
  await page.locator("#lagunas").selectOption("0");
  await page.locator("#calcBtn").click();
  const result = page.locator("#resultado-contenido");
  // Suma de los aportes del empleador, calculada aparte. No depende de la UF.
  await expect(result).toContainText("$11.798.000");
  await expect(result).toContainText("$611.387");
  await expect(result.getByRole("link")).toHaveAttribute(
    "href",
    /w3-propertyvalue-10906/
  );
});
