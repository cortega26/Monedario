import { test, expect } from "@playwright/test";
test("DAP restaura todo o nada y compara sin usar cifras guardadas", async ({
  page,
}) => {
  await page.goto("/calculadoras/deposito-a-plazo/");
  await page.evaluate(() => {
    const inputs = {
      "monto-dap": "638750",
      "plazo-dias": "180",
      "tasa-tir": "1.13",
    };
    const values = [
      inputs,
      inputs,
      { ...inputs, "tasa-tir": "4\n9" },
      { "monto-dap": "1" },
      { ...inputs, "scenario-name-input": "extra" },
      { ...inputs, "plazo-dias": "1\r0" },
    ];
    localStorage.setItem(
      "monedario_scenarios",
      JSON.stringify({
        [location.pathname]: values.map((inputs, i) => ({
          id: String(i),
          name: "DAP" + i,
          ts: 1,
          inputs,
          summary: [
            { label: "Interés pagado al vencimiento", value: "$3.559" },
          ],
        })),
      })
    );
  });
  await page.reload();
  await page.evaluate(() =>
    document.addEventListener(
      "calculator:result",
      () =>
        (document.body.dataset.events =
          (document.body.dataset.events ?? "") + "!")
    )
  );
  const storage = () =>
    page.evaluate(() => localStorage.getItem("monedario_scenarios"));
  const before = await storage();
  const load = (i: number) =>
    page.getByText("Cargar", { exact: true }).nth(i).click();
  await load(0);
  const panel = page.locator("#resultado-contenido");
  const result = await panel.innerText();
  await page.click("#scenario-compare-toggle");
  await expect
    .soft(page.locator("#scenario-compare"))
    .toHaveText(/3\.560.*3\.560/s, { timeout: 500 });
  expect.soft(await page.innerText("#scenario-compare")).not.toContain("3.559");
  expect(await panel.innerText()).toBe(result);
  expect(await storage()).toBe(before);
  for (const i of [2, 3, 4, 5]) {
    await load(i);
    expect
      .soft(await page.innerText("#scenario-feedback"))
      .toContain("rechazado");
    expect.soft(await page.inputValue("#tasa-tir")).toBe("1.13");
    expect.soft(await page.inputValue("#monto-dap")).toBe("638750");
    expect.soft(await page.inputValue("#plazo-dias")).toBe("180");
    expect.soft(await page.inputValue("#scenario-name-input")).toBe("");
    expect.soft(await panel.getAttribute("data-result-state")).toBe("invalid");
    expect
      .soft(await page.locator("body").getAttribute("data-events"))
      .toBe("!");
  }
  await page.click("#scenario-save");
  await expect(page.locator("#scenario-feedback")).toContainText(
    "Primero realiza"
  );
  await expect(page.locator("#scenario-list")).toContainText("excluido");
  await load(1);
  await expect(panel).toContainText("Sin cambios");
  await expect(page.locator("#scenario-feedback")).toContainText("cargado");
  expect(await storage()).toBe(before);
});

test("DAP guarda la terna validada y solo confirma escrituras verificadas", async ({
  page,
}) => {
  await page.goto("/calculadoras/deposito-a-plazo/");
  await page.fill("#monto-dap", "+638750.00");
  await page.fill("#plazo-dias", "\t180");
  await page.fill("#tasa-tir", "1,1300 ");
  await page.click("#calcBtn");
  const result = page.locator("#resultado-contenido");
  const original = await result.innerText();
  await page.click("#scenario-save");
  const submit = () => page.press("#scenario-name-input", "Enter");
  await submit();
  const storage = () => page.evaluate(() => localStorage.monedario_scenarios);
  const before = await storage();
  await page.reload();
  await page.getByText("Cargar", { exact: true }).click();
  expect(await result.innerText()).toBe(original);
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("denied", "SecurityError");
    };
  });
  const feedback = page.locator("#scenario-feedback");
  await page.getByText("Eliminar", { exact: true }).click();
  await expect(feedback).toContainText("No se pudo confirmar");
  await page.click("#scenario-save");
  await submit();
  await expect(feedback).toContainText("No se pudo confirmar");
  expect(await storage()).toBe(before);
  await page.reload();
  await page.evaluate(() => {
    const data = JSON.parse(localStorage.monedario_scenarios);
    data[location.pathname][0].name = "Otro";
    localStorage.monedario_scenarios = JSON.stringify(data);
  });
  await page.getByText("Eliminar", { exact: true }).click();
  await expect(feedback).toContainText("No se pudo confirmar");
  await expect(page.locator("#scenario-list")).toContainText("Otro");
  await page.getByText("Eliminar", { exact: true }).click();
  await expect(feedback).toContainText("eliminado");
});
