/** Conversor de la portada, signo de las diferencias y plazos en años completos. */
import { expect, test, type Page } from "@playwright/test";

const digits = (text: string) => text.replace(/\D/g, "");

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}

for (const unit of ["uf", "utm"] as const) {
  test(`portada: convierte ${unit} con punto, coma y miles`, async ({
    page,
  }) => {
    await open(page, "/");
    const rate = Number(
      await page.locator("#home-quick-calc").getAttribute(`data-${unit}`)
    );
    await page.locator(`#hqc-tab-${unit}`).click();
    for (const [text, value] of [
      ["2.5", 2.5],
      ["2,5", 2.5],
      ["0.5", 0.5],
      ["1.000", 1000],
      ["1.500,5", 1500.5],
    ] as const) {
      await page.locator("#hqc-amount").fill(text);
      expect(digits(await page.locator("#hqc-result").innerText())).toBe(
        String(Math.round(value * rate))
      );
    }
    await page.waitForTimeout(800);
    await expect(page.locator("#hqc-error")).toBeHidden();
  });
}

test("portada: avisa si no entiende el número y se recupera", async ({
  page,
}) => {
  await open(page, "/");
  const error = page.locator("#hqc-error");
  for (const text of ["-5", "abc"]) {
    await page.locator("#hqc-amount").fill(text);
    await expect(page.locator("#hqc-result")).toHaveText("—");
    await expect(error).toContainText("Revisa «Monto en UF»");
    await page.locator('[data-hqc-preset="15"]').click();
    await expect(error).toBeHidden();
    await expect(page.locator("#hqc-result")).toContainText("$");
  }
  await page.locator("#hqc-amount").fill("");
  await page.waitForTimeout(800);
  await expect(error).toBeHidden();
});

for (const [ipc, label, monthly, annual] of [
  ["-1,5", "Rebaja", "−$6.750", "−$81.000"],
  ["1,5", "Aumento", "+$6.750", "+$81.000"],
  ["0", "Diferencia", "$0", "$0"],
] as const) {
  test(`reajuste-arriendo: IPC ${ipc} se muestra como ${label}`, async ({
    page,
  }) => {
    await open(page, "/calculadoras/reajuste-arriendo/");
    await page
      .locator('input[type="radio"][value="ipc"]')
      .check({ force: true });
    await page.locator("#arriendo-pesos-ipc").fill("450.000");
    await page.locator("#ipc-variacion").fill(ipc);
    await page.locator("#calcBtn").click();
    const rows = page.locator("#resultado-contenido > div");
    const row = (name: string) =>
      rows.filter({ hasText: `${label} ${name}` }).locator("span").last();
    await expect(row("mensual")).toHaveText(monthly);
    await expect(row("anual")).toHaveText(annual);
  });
}

test("sueldo-liquido: el comparador de AFP pone el signo antes del peso", async ({
  page,
}) => {
  await open(page, "/calculadoras/sueldo-liquido/");
  await page.locator("#sueldo").fill("1000000");
  await page.locator("#calcBtn").click();
  const body = page.locator("#afp-comparison-body");
  await expect(body).toContainText(/[+−]\$\d/);
  await expect(body).not.toContainText("$-");
});

for (const years of ["2.5", "2,5", "0", "51", "abc"]) {
  test(`interes-compuesto: rechaza ${years} años`, async ({ page }) => {
    await open(page, "/calculadoras/interes-compuesto/");
    await page.locator("#capital-inicial").fill("1000000");
    await page.locator("#tasa-anual").fill("0,5");
    await page.locator("#periodo-anos").fill("");
    await page.locator("#periodo-anos").pressSequentially(years);
    await page.locator("#calcBtn").click();
    await expect(page.locator("#calc-error")).toContainText("años completos");
    await expect(page.locator('[data-result-state="result"]')).toHaveCount(0);
  });
}

test("interes-compuesto: 2.5 años sin pulsar el botón marca el resultado como anterior", async ({
  page,
}) => {
  await open(page, "/calculadoras/interes-compuesto/");
  await page.locator("#capital-inicial").fill("1000000");
  await page.locator("#tasa-anual").fill("5");
  await page.locator("#calcBtn").click();
  const notice = page.locator("[data-result-stale]");
  await expect(page.locator('[data-result-state="result"]')).toBeVisible();
  await expect(notice).toBeHidden();
  await page.locator("#periodo-anos").fill("2.5");
  await expect(notice).toBeVisible();
  await page.locator("#periodo-anos").fill("3");
  await expect(notice).toBeHidden();
});

test("deposito-a-plazo: 1.000 días no es un día", async ({ page }) => {
  await open(page, "/calculadoras/deposito-a-plazo/");
  await page.locator("#monto-dap").fill("5.000.000");
  await page.locator("#plazo-dias").fill("1.000");
  await page.locator("#tasa-tir").fill("5");
  await page.locator("#calcBtn").click();
  // 5.000.000 × 5 % × 1.000 / 365 = 684.931,5
  await expect(page.locator("#resultado-contenido")).toContainText(
    "$5.684.932"
  );
});
