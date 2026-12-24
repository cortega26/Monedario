import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("apv: sobre 600 UF reparte dentro del límite y avisa del excedente", async ({
  page,
}) => {
  await page.goto("/calculadoras/apv/");
  await page.waitForLoadState("networkidle");
  await page.locator("#sueldo").fill("5.000.000");
  await page.locator("#ahorro").fill("2.500.000");
  await page.locator("#calcBtn").click();

  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Podría convenirte dividir el aporte");
  await expect(result).toContainText("No destines ese excedente");
  await expect(result).toContainText("Estrategia mixta");
  await expect(result).toContainText("Lo que excede ese límite no recibe");
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth
  );
  expect(overflow).toBe(0);
});

test("apv: bajo el límite no avisa de excedente", async ({ page }) => {
  await page.goto("/calculadoras/apv/");
  await page.waitForLoadState("networkidle");
  await page.locator("#sueldo").fill("2.000.000");
  await page.locator("#ahorro").fill("100.000");
  await page.locator("#calcBtn").click();

  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Sugerencia orientativa");
  await expect(result).not.toContainText("Lo que excede ese límite");
});
