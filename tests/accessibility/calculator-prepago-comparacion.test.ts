/** Prepagar o invertir, comisión legal y plazo con cuota redondeada. */
import { expect, test, type Page } from "@playwright/test";

async function fill(page: Page, values: Record<string, string>) {
  await page.goto("/calculadoras/prepago-credito/");
  await page.waitForLoadState("networkidle");
  for (const [id, value] of Object.entries(values)) {
    await page.locator(`#${id}`).fill(value);
  }
}

test("prepago: recomienda prepagar cuando el crédito cuesta más que la inversión", async ({
  page,
}) => {
  await fill(page, {
    saldo: "10.000.000",
    cuota: "332.143",
    "tasa-credito": "1",
    "meses-restantes": "36",
    "monto-prepago": "1.000.000",
  });
  await page.locator('label:has(input[value="reducir-cuota"])').click();
  await page.locator("#rentabilidad-alternativa").selectOption("10");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#resultado-contenido")).toContainText(
    "Conviene prepagar"
  );
  const comparison = page.locator("#comparacion-inversion");
  await expect(comparison).toContainText("36 meses");
  await expect(comparison).toContainText("$1.331.000");
  await expect(comparison).toContainText("Ventaja de prepagar");
  const notes = page.locator("#prepago-notas");
  await expect(notes).toContainText("un mes de intereses sobre el abono: $10.000");
  await expect(notes).not.toContainText("menor al 10%");
  await expect(notes).not.toContainText("termina en");
});

test("prepago en UF: tope de mes y medio, abono pequeño y plazo distinto", async ({
  page,
}) => {
  await fill(page, {});
  await page.locator('label:has(input[value="UF"])').click();
  await expect(page.locator("#rentabilidad-label")).toHaveText(
    "Rentabilidad alternativa sobre la UF (% anual)"
  );
  for (const [id, value] of Object.entries({
    saldo: "2000",
    cuota: "15",
    "tasa-credito": "0,4",
    "meses-restantes": "240",
    "monto-prepago": "100",
  })) {
    await page.locator(`#${id}`).fill(value);
  }
  await page.locator("#calcBtn").click();
  const notes = page.locator("#prepago-notas");
  await expect(notes).toContainText("un mes y medio de intereses");
  await expect(notes).toContainText(/UF\s0,60/);
  await expect(notes).toContainText("menor al 10% del saldo");
  await expect(notes).toContainText("descuenta la inflación");
  await expect(notes).toContainText("no en 240");
});
