/**
 * Reglas del finiquito en el navegador, con montos calculados a mano a partir
 * de la Dirección del Trabajo (consulta 60200), el Código del Trabajo y la Ley
 * 19.728. Las fechas son fijas para que el resultado no dependa del día.
 */
import { expect, test, type Page } from "@playwright/test";

const result = (page: Page) => page.locator("#resultado-contenido");
const error = (page: Page) => page.locator("#finiquito-error");

async function open(page: Page, salary: string) {
  await page.goto("/calculadoras/finiquito-indemnizacion/");
  await page.waitForLoadState("networkidle");
  await page.locator("#monthly-salary").fill(salary);
  await page.locator("#termination-date").fill("2026-12-24");
}

test("finiquito: el feriado se paga en días corridos", async ({ page }) => {
  await open(page, "900.000");
  await page.locator("label:has(#modo-vacaciones)").click();
  await page.locator("#vacation-months").fill("8");
  await page.locator("#calcBtn").click();
  await expect(result(page)).toContainText("18 días corridos");
  await expect(result(page)).toContainText("$540.000");
});

test("finiquito: distingue plazo fijo de obra o faena", async ({ page }) => {
  await open(page, "900.000");
  await page.locator("#months-worked").fill("10");
  await page.locator("#termination-cause").selectOption("vencimiento-plazo");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$0");

  await page.locator("#termination-cause").selectOption("vencimiento-obra");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$750.000");
});

test("finiquito: avisa y descuenta el aporte del empleador a la AFC", async ({
  page,
}) => {
  await open(page, "1.000.000");
  await page.locator("#years-worked").fill("10");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$10.000.000");
  await expect(result(page)).toContainText("El pago puede ser menor");

  await page.locator("#employer-afc-balance").fill("1.920.000");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$8.080.000");
  await expect(result(page)).not.toContainText("El pago puede ser menor");
});

test("finiquito: seis meses y un día suman otro año", async ({ page }) => {
  await open(page, "1.000.000");
  await page.locator("#years-worked").fill("3");
  await page.locator("#months-worked").fill("6");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$3.000.000");
  await page.locator("#days-worked").fill("10");
  await page.locator("#calcBtn").click();
  await expect(result(page).locator(".text-4xl")).toHaveText("$4.000.000");
});

test("finiquito: explica los errores en español", async ({ page }) => {
  await open(page, "900.000");
  await page.locator("#vacation-months").fill("14");
  await page.locator("#calcBtn").click();
  await expect(error(page)).toContainText("entre 0 y 12");
  await expect(error(page)).toContainText("Días hábiles pendientes");

  await page.locator("#vacation-months").fill("0");
  await page.locator("#years-worked").fill("-2");
  await page.locator("#calcBtn").click();
  await expect(error(page)).toContainText("Años completos trabajados");

  await page.locator("#years-worked").fill("0");
  await page.locator("#termination-date").fill("");
  await page.locator("#calcBtn").click();
  await expect(error(page)).toContainText("Último día de contrato");

  await page.locator("#termination-date").fill("2028-12-28");
  await page.locator("#vacation-months").fill("8");
  await page.locator("#calcBtn").click();
  await expect(error(page)).toContainText("festivos");
  await expect(error(page)).not.toContainText("must");
});
