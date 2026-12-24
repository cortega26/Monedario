/** Ley 19.728: giros hasta agotar el saldo (art. 15) y saldo insuficiente (art. 24 c). */
import { expect, test } from "@playwright/test";

test("seguro-cesantia: sigue pagando después del sexto mes y revisa el saldo para el fondo", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/calculadoras/seguro-cesantia/");
  await page.waitForLoadState("networkidle");
  await page.locator("#sueldo").fill("1.000.000");
  await page.locator("#saldo-actual").fill("5.000.000");
  await page.locator("#continuidad").selectOption("si");
  await page.locator("#calcBtn").click();

  const result = page.locator("#resultado-contenido");
  await expect(
    result.getByText("Total cobertura CIC", { exact: true }).locator("..")
  ).toContainText("$5.000.000 · 14 meses");
  await expect(result).toContainText("Mes 14 (saldo final)");
  await expect(result).toContainText("Saldo suficiente");
  await expect(result).not.toContainText("Cumple mínimo");
});

test("seguro-cesantia: un saldo incoherente se explica en español", async ({
  page,
}) => {
  await page.goto("/calculadoras/seguro-cesantia/");
  await page.waitForLoadState("networkidle");
  await page.locator("#sueldo").fill("1.000");
  await page.locator("#saldo-actual").fill("5.000.000");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#cesantia-error")).toContainText(
    "demasiado alto para el sueldo"
  );
});
