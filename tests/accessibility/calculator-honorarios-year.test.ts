/** Retención, tope y cobertura según el año en que se emiten las boletas. */
import { expect, test, type Page } from "@playwright/test";

const URL = "/calculadoras/boleta-honorarios-liquido/";

async function openAt(page: Page, date: string) {
  await page.clock.setFixedTime(new Date(date));
  await page.goto(URL);
  await page.waitForLoadState("networkidle");
}

test("honorarios: el 31 de diciembre de 2026 usa 15,25% y el 1 de enero, 16%", async ({
  page,
}) => {
  await openAt(page, "2026-12-31T23:00:00-03:00");
  await expect(page.locator("#issue-year")).toHaveValue("2026");
  await expect(page.locator("#withholding-rate")).toHaveValue("15,25");

  await openAt(page, "2027-01-01T00:30:00-03:00");
  await expect(page.locator("#issue-year")).toHaveValue("2027");
  await expect(page.locator("#withholding-rate")).toHaveValue("16");
  await page.locator("#gross-fee").fill("1.000.000");
  await page.locator("#calcBtn").click();
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Retención (16%)");
  await expect(result).toContainText("$840.000");
  await expect(result).toContainText("01/07/2028 al 30/06/2029");
  await expect(result).toContainText("El tope de 2027 aún no se conoce");
});

test("honorarios: la base anual de 2026 tiene tope y cubre desde julio de 2027", async ({
  page,
}) => {
  await openAt(page, "2026-12-24T12:00:00-03:00");
  await page.locator("#gross-fee").fill("8.000.000");
  await page.locator("#calcBtn").click();
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Base anual de cobertura (tope 2026)");
  await expect(result).toContainText("$45.012.780");
  await expect(result).toContainText("$3.751.065");
  await expect(result).toContainText("01/07/2027 al 30/06/2028");
});

test("honorarios: cambiar el año actualiza la retención y permite ajustarla", async ({
  page,
}) => {
  await openAt(page, "2026-12-24T12:00:00-03:00");
  await page.locator("#issue-year").selectOption("2027");
  await expect(page.locator("#withholding-rate")).toHaveValue("16");
  await page.locator("#withholding-rate").fill("0");
  await page.locator("#gross-fee").fill("500.000");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#honorarios-error")).toHaveText(
    "La retención debe ser un porcentaje mayor que 0 y menor que 100."
  );
});

test("honorarios: NextBestStep enlaza Operación Renta y APV y pre-rellena honorarios brutos", async ({
  page,
}) => {
  await openAt(page, "2027-01-02T12:00:00-03:00");
  await page.locator("#gross-fee").fill("1.500.000");
  await page.locator("#calcBtn").click();

  const nextBest = page.locator("[data-next-best-step]");
  await expect(nextBest).toContainText("Simular Operación Renta →");
  await expect(nextBest).toContainText("Calcular APV →");
  await expect(nextBest).toContainText("Servicio de Impuestos Internos");

  await nextBest
    .getByRole("link", { name: "Simular Operación Renta →" })
    .click();
  await page.waitForURL("**/calculadoras/operacion-renta/");
  await expect(page.locator("#honorarios-brutos")).toHaveValue("18000000");
  await expect(page.locator("#ppm-honorarios")).toHaveValue("");
  await expect(page.locator("#profile-prefill-hint")).toBeVisible();
});

test("honorarios: enlace compartido #m= precarga escenario 2027 al 16%", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-25T12:00:00-03:00"));
  await page.goto(
    `${URL}#m=gross-fee=1000000&issue-year=2027&issued-months=12&withholding-rate=16`
  );
  await page.waitForLoadState("networkidle");
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Retención (16%)");
  await expect(result).toContainText("$840.000");
});
