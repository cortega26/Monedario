import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("correcciones: no desborda en un teléfono", async ({ page }) => {
  await page.goto("/correcciones/");
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth
  );
  expect(overflow).toBe(0);
});

test("correcciones: Enter en el buscador no recarga la página", async ({
  page,
}) => {
  await page.goto("/correcciones/");
  await page.waitForLoadState("networkidle");
  // `astro preview` no envía la CSP de producción, que bloquea los handlers
  // escritos en el marcado: el formulario no puede depender de uno.
  await expect(page.locator("#corrections-search")).not.toHaveAttribute(
    "onsubmit"
  );
  await page.locator("#corrections-query").fill("arriendo");
  await page.locator("#corrections-query").press("Enter");
  await page.waitForTimeout(500);
  expect(new URL(page.url()).search).toBe("");
  await expect(page.locator("#corrections-query")).toHaveValue("arriendo");
});
