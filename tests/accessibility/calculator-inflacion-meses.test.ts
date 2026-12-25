/** Mes de origen, mensajes de rango y serie del actualizador por IPC. */
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page) {
  await page.goto("/calculadoras/actualizador-inflacion/");
  await page.waitForLoadState("networkidle");
  const { serie, last } = JSON.parse(
    (await page.locator("#ipc-serie-data").textContent())!
  ) as { serie: { fecha: string; valor: number }[]; last: string };
  return { serie, last: last.split("-").map(Number) as [number, number] };
}

async function calculate(page: Page, year: number, month: number) {
  await page.locator("#monto-input").fill("1.000.000");
  await page.locator("#from-year").selectOption(String(year));
  await page.locator("#from-month").selectOption(String(month));
  await page.locator("#calcular-btn").click();
}

test("inflación: desde el penúltimo mes aplica una sola variación", async ({
  page,
}) => {
  const { serie } = await open(page);
  const [year, month] = serie.at(-2)!.fecha.split("-").map(Number);
  await calculate(page, year!, month!);
  const expected = Math.round(1_000_000 * (1 + serie.at(-1)!.valor / 100));
  await expect(page.locator("#resultado-valor")).toHaveText(
    `$${expected.toLocaleString("es-CL")}`
  );
  await expect(page.locator("#resultado-detalle")).toContainText(
    "1 mes de variación"
  );
});

test("inflación: distingue el último mes de uno sin IPC", async ({ page }) => {
  const { last } = await open(page);
  const error = page.locator("#resultado-error");
  await calculate(page, last[0], last[1]);
  await expect(error).toContainText("es el último con IPC publicado");
  // En enero no hay un mes futuro que elegir si el último dato es diciembre.
  test.skip(last[1] === 12, "la serie termina en diciembre");
  await calculate(page, last[0], last[1] + 1);
  await expect(error).toContainText("aún no tiene IPC publicado");
});
