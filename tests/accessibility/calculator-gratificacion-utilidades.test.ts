/** Art. 47 del Código del Trabajo: 30 % de las utilidades, sin tope por persona. */
import { expect, test } from "@playwright/test";

test("gratificacion-legal: el reparto de utilidades no usa el tope del art. 50", async ({
  page,
}) => {
  await page.goto("/calculadoras/gratificacion-legal/");
  await page.waitForLoadState("networkidle");
  await page.locator("#mod-b").check();
  await expect(page.locator("#utilidades-input-hint")).toContainText(
    "10% del capital propio"
  );
  await page.locator("#utilidades-input").fill("200.000.000");
  await page.locator("#rem-trabajador-input").fill("14.400.000");
  await page.locator("#rem-empresa-input").fill("144.000.000");
  await page.locator("#calcular-btn").click();
  await expect(page.locator("#resultado-principal")).toHaveText(
    "$6.000.000 / año"
  );
});
