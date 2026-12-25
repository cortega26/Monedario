/** Plazos enteros, exclusiones de la renegociación y referencias del conversor de UF. */
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, slug: string) {
  await page.goto(`/calculadoras/${slug}/`);
  await page.waitForLoadState("networkidle");
}

for (const [slug, field, error] of [
  ["prepago-credito", "#meses-restantes", "#prepago-error"],
  ["credito-consumo", "#plazo", "#calc-error"],
  ["boleta-honorarios-liquido", "#issued-months", "#honorarios-error"],
  ["seguro-cesantia", "#meses-cotizados", "#cesantia-error"],
  ["simulador-renegociacion", "#plazo-renego", "#calc-error"],
  ["simulador-renegociacion", ".deuda-dias >> nth=0", "#calc-error"],
  ["simulador-renegociacion", ".deuda-dias >> nth=2", "#calc-error"],
] as const) {
  test(`${slug} ${field}: pide un número entero`, async ({ page }) => {
    await open(page, slug);
    if (field.endsWith("nth=2")) await page.locator("#agregar-deuda").click();
    for (const text of ["24.5", "24,5", "-5", "abc"]) {
      await page.locator(field).fill("");
      await page.locator(field).pressSequentially(text);
      await page.locator("#calcBtn").click();
      await expect(page.locator(error)).toContainText(
        "escribe un número entero"
      );
      await expect(page.locator('[data-result-state="result"]')).toHaveCount(0);
    }
    await page.locator(field).fill("5");
    await page.locator("#calcBtn").click();
    await expect(page.getByText("escribe un número entero")).toHaveCount(0);
  });
}

async function fillRenegotiation(page: Page, term: string) {
  await open(page, "simulador-renegociacion");
  for (const index of [0, 1]) {
    await page.locator(".deuda-monto").nth(index).fill("2.000.000");
    await page.locator(".deuda-dias").nth(index).fill("1.000");
    await page.locator(".deuda-acreedor").nth(index).fill("Banco");
  }
  await page.locator("#ingreso").fill("900.000");
  await page.locator("#primera-categoria").selectOption("no");
  await page.locator("#juicio-ejecutivo").selectOption("no");
  await page.locator("#documentos-completos").selectOption("si");
  await page.locator("#plazo-renego").fill(term);
  await page.locator("#calcBtn").click();
}

test("renegociación: advierte las deudas excluidas antes y después de calcular", async ({
  page,
}) => {
  await fillRenegotiation(page, "36");
  await expect(page.locator("#deudas-excluidas")).toContainText(
    "pensiones de alimentos"
  );
  const result = page.locator("#resultado-contenido");
  await expect(result).toContainText("Cumples el filtro básico");
  await expect(result).toContainText("ninguna deuda ingresada está excluida");
  await expect(page.locator("main")).not.toContainText(
    "usa la tasa máxima convencional"
  );
});

test("renegociación: un plazo vacío no se calcula como 36 meses", async ({
  page,
}) => {
  await fillRenegotiation(page, "");
  await expect(page.locator("#calc-error")).toContainText(
    "Ingresa el plazo de renegociación"
  );
});

test("conversores: sin botón invertir y con el umbral vigente de fraudes", async ({
  page,
}) => {
  await open(page, "conversor-utm");
  await expect(page.getByRole("button", { name: /invertir/ })).toHaveCount(0);
  await open(page, "conversor-uf");
  await expect(page.getByRole("button", { name: /invertir/ })).toHaveCount(0);
  await expect(page.locator("main")).toContainText(
    "35 UF (umbral Ley de Fraudes)"
  );
  await expect(page.locator("main")).not.toContainText("tope Ley fraude");
});
