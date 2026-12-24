/** Pago mínimo de la NCG 537 y pagos fijos que no cubren los intereses. */
import { expect, test, type Page } from "@playwright/test";

async function calculate(page: Page, values: Record<string, string>) {
  await page.goto("/calculadoras/tarjeta-credito/");
  await page.waitForLoadState("networkidle");
  for (const [id, value] of Object.entries(values)) {
    await page.locator(`#${id}`).fill(value);
  }
  await page.locator("#calcBtn").click();
}

test("tarjeta: el pago mínimo incluye los intereses y el 5% del saldo", async ({
  page,
}) => {
  await calculate(page, { deuda: "500.000", tasa: "3,49" });
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("$848.337");
  await expect(result).toContainText("$42.450");
  await expect(result).toContainText("10 años y 8 meses");
  await expect(page.locator("#aviso-bajo-minimo")).toHaveCount(0);
});

test("tarjeta: no reemplaza un pago fijo que no cubre los intereses", async ({
  page,
}) => {
  await calculate(page, {
    deuda: "500.000",
    tasa: "3,49",
    "pago-fijo": "10.000",
  });
  await expect(page.locator("#calc-error")).toContainText(
    "Con $10.000 al mes tu deuda no baja"
  );
  await expect(page.locator("#resultado-contenido")).not.toContainText(
    "50 años"
  );
});

test("tarjeta: avisa la mora con un pago fijo menor que el mínimo", async ({
  page,
}) => {
  await calculate(page, {
    deuda: "500.000",
    tasa: "3,49",
    "pago-fijo": "30.000",
  });
  await expect(page.locator("#aviso-bajo-minimo")).toContainText("$42.450");
});

test("tarjeta: rechaza un mínimo bajo el piso de la CMF", async ({ page }) => {
  await calculate(page, { deuda: "500.000", "pago-minimo-pct": "3" });
  await expect(page.locator("#calc-error")).toContainText(
    "entre 5% y 100% del saldo"
  );
});
