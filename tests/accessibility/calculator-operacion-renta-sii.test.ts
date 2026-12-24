import { expect, test } from "@playwright/test";

/**
 * Casos prácticos de la Guía de Renta 2026 del SII: la retención de honorarios
 * paga primero cotizaciones y los intereses hipotecarios rebajan la base.
 */
test.beforeEach(async ({ page }) => {
  await page.goto("/calculadoras/operacion-renta/");
});

test("la retención de honorarios no se devuelve completa", async ({ page }) => {
  const result = page.locator("#resultado-contenido");
  await page.locator("#honorarios-brutos").fill("5.000.000");
  await page.locator("#ppm-honorarios").fill("725.000");
  // La guía supone una comisión de 2%, que ninguna AFP cobra hoy.
  await page
    .locator("#afp-honorarios option:checked")
    .evaluate(option => option.setAttribute("data-commission", "12"));

  await page.locator("#cobertura-honorarios").selectOption("parcial");
  await page.locator("#calcBtn").click();
  await expect(result).toContainText("Devolución estimada");
  await expect(result).toContainText("$19.800");

  await page.locator("#cobertura-honorarios").selectOption("total");
  await page.locator("#calcBtn").click();
  await expect(result).toContainText("Sin diferencia");
  await expect(result).toContainText("$347.800");
  await expect(result).toContainText("faltan $132.200");

  await page.locator("#cobertura-honorarios").selectOption("exento");
  await page.locator("#calcBtn").click();
  await expect(result).toContainText("$725.000");
  await expect(result).toContainText("no hay cotizaciones obligatorias");
});

test("los intereses hipotecarios dependen de la renta anual", async ({
  page,
}) => {
  const result = page.locator("#resultado-contenido");
  await page.locator("#renta-neta-sueldos").fill("15.500.000");
  await page.locator("#impuesto-unico").fill("175.213");
  await page.locator("#intereses-hipotecarios").fill("1.560.000");
  await page.locator("#calcBtn").click();
  await expect(result).toContainText("$13.940.000");
  await expect(result).toContainText("$68.245");

  await page.locator("#renta-neta-sueldos").fill("133.520.640");
  await page.locator("#calcBtn").click();
  await expect(result).toContainText("$27.271.591");
  await expect(result).toContainText("no puedes rebajar intereses");
});

test("la estimación desde el bruto usa los topes de 2025", async ({ page }) => {
  await page.locator("#sueldos-estimacion summary").click();
  await page.locator("#est-sueldo-bruto").fill("5.000.000");
  await page.locator("#est-aplicar").click();
  await expect(page.locator("#est-feedback")).toContainText("$51.992.657");
});
