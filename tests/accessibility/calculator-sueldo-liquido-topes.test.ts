/** Topes tributarios, comparador de AFP, costo del empleador y enlace. */
import { expect, test, type Page } from "@playwright/test";

const PATH = "/calculadoras/sueldo-liquido/";
const RESULT = "#resultado-contenido";

async function open(page: Page) {
  await page.goto(PATH);
  await page.waitForLoadState("networkidle");
}

const pick = (page: Page, value: string) =>
  page.locator(`label:has(input[value="${value}"])`).click();

async function calculate(page: Page) {
  await page.locator("#calcBtn").click();
  await expect(page.locator(RESULT)).toHaveAttribute(
    "data-result-state",
    "result"
  );
}

/** Abre el enlace copiado como lo haría otra persona, con sus propios datos. */
async function openSharedLink(page: Page, profile = {}) {
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text;
        },
      },
    });
  });
  await page.locator("#copy-link-btn").click();
  const link = await page.locator("body").getAttribute("data-copied");
  const context = await page.context().browser()!.newContext();
  const other = await context.newPage();
  const url = new URL(link!);
  expect(url.search).toBe("");
  expect(url.hash).toContain("bruto=");
  await other.goto(new URL(PATH, page.url()).href);
  await other.waitForLoadState("networkidle");
  for (const [selector, value] of Object.entries(profile)) {
    await other.locator(selector).fill(String(value));
  }
  await other.waitForTimeout(700);
  // Abrir el enlace en una navegación nueva (como abrirlo desde otro chat):
  // conservaría localStorage de la persona, pero no recarga si solo cambia `#`.
  await other.goto("about:blank");
  await other.goto(
    new URL(url.pathname + url.search + url.hash, page.url()).href
  );
  await other.waitForLoadState("networkidle");
  await expect(other.locator(RESULT)).toHaveAttribute(
    "data-result-state",
    "result"
  );
  expect(new URL(other.url()).search).toBe("");
  expect(new URL(other.url()).hash).toBe("");
  return other;
}

test("sueldo: avisa los topes que rebajan impuesto", async ({ page }) => {
  await open(page);
  await pick(page, "isapre");
  await page.locator("#isapre-adicional").fill("5");
  await page.locator("#advanced-toggle").click();
  await page.locator("#apv-regimen-b").fill("2.500.000");
  await page.locator("#sueldo").fill("12.000.000");
  await calculate(page);
  const notes = page.locator('[data-note="tope-tributario"]');
  await expect(notes).toHaveCount(2);
  await expect(notes.nth(0)).toContainText("7% del tope imponible");
  await expect(notes.nth(1)).toContainText("50 UF");
});

test("sueldo: la AFP actual calza con el líquido y es una sola", async ({
  page,
}) => {
  await open(page);
  await page.locator("#afp-tasa").selectOption("Capital");
  await page.locator("#advanced-toggle").click();
  await page.locator("#apv-regimen-b").fill("300.000");
  await page.locator("#otros-descuentos").fill("100.000");
  await page.locator("#sueldo").fill("6.000.000");
  await calculate(page);
  const current = page.locator("#afp-comparison-body > div", {
    hasText: "← actual",
  });
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("Capital");
  const net = await page.locator(`${RESULT} .font-display`).innerText();
  await expect(current).toContainText(net);
});

test("sueldo: once años de cesantía solo con contrato indefinido", async ({
  page,
}) => {
  await open(page);
  await page.locator("#sueldo").fill("1.200.000");
  await calculate(page);
  await expect(page.locator(RESULT)).toContainText("$973.560");
  await page.locator("#afc-once-anos").check();
  await calculate(page);
  await expect(page.locator(RESULT)).toContainText("$980.760");
  await pick(page, "plazo-fijo");
  await expect(page.locator("#afc-once-anos")).toBeHidden();
});

test("sueldo: el costo del empleador incluye la cotización previsional", async ({
  page,
}) => {
  // Fecha fija: la tasa del empleador sube cada agosto.
  await page.clock.setFixedTime(new Date("2026-12-24T15:00:00Z"));
  await open(page);
  await page.locator("#sueldo").fill("1.200.000");
  await calculate(page);
  await expect(page.locator(RESULT)).toContainText("$1.270.800");
  await expect(page.locator(RESULT)).toContainText("(3,5%)");
});

test("sueldo: el enlace conserva casa particular", async ({ page }) => {
  await open(page);
  await pick(page, "casa-particular");
  await page.locator("#sueldo").fill("1.200.000");
  await calculate(page);
  const other = await openSharedLink(page);
  await expect(other.locator(RESULT)).toContainText("$980.760");
  await other.context().close();
});

test("sueldo: el enlace conserva APV e Isapre e ignora datos ajenos", async ({
  page,
}) => {
  await open(page);
  await pick(page, "isapre");
  await page.locator("#isapre-adicional").fill("4,5");
  await page.locator("#advanced-toggle").click();
  await page.locator("#apv-regimen-b").fill("300.000");
  await page.locator("#sueldo").fill("3.000.000");
  await calculate(page);
  // El líquido exacto cambia con la UF del día: se compara con el original.
  const original = await page.locator(RESULT).innerText();
  expect(original).toContain("APV Régimen B");
  expect(original).toContain("$345.000");
  // Quien lo abre tenía otro imponible guardado en su navegador.
  const other = await openSharedLink(page, { "#sueldo-imponible": "700.000" });
  expect(await other.locator(RESULT).innerText()).toBe(original);
  await expect(other.locator("#sueldo-imponible")).toHaveValue("");
  await expect(other.locator("#apv-regimen-b")).toBeVisible();
  await other.context().close();
});
