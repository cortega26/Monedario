import { expect, test } from "@playwright/test";

for (const width of [375, 1280]) {
  test(`tablas de referencia y fuentes del SII a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/calculadoras/conversor-utm/");
    const jump = page.getByRole("link", { name: /Ver tabla de UTM a pesos/ });
    await expect(jump).toBeVisible();
    await jump.click();
    await expect(page).toHaveURL(/#tabla-utm$/);
    const table = page.locator("#tabla-utm").getByRole("table");
    await expect(table.getByRole("row").first()).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("link", { name: "SII", exact: true }).first())
      .toHaveAttribute("href", /^https:\/\/www\.sii\.cl\/valores_y_fechas\/utm\/utm\d{4}\.htm$/);

    await page.goto("/calculadoras/impuesto-segunda-categoria/");
    await page.getByRole("link", { name: /Ver tabla de tramos SII/ }).click();
    await expect(page.locator("#tabla-tramos h2")).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("link", { name: "Consultar la tabla de segunda categoría en el SII" }))
      .toHaveAttribute("href", /^https:\/\/www\.sii\.cl\/valores_y_fechas\/impuesto_2da_categoria\/impuesto\d{4}\.htm$/);
  });
}
