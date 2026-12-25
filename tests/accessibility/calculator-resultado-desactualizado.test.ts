/** Al cambiar los datos, el resultado anterior no puede pasar por el nuevo. */
import { expect, test, type Page } from "@playwright/test";

interface Case {
  slug: string;
  fill: Record<string, string>;
  select?: Record<string, string>;
  /** Campo que cambia después de calcular. */
  change: [selector: string, value: string];
  result?: string;
}

const CASES: Case[] = [
  {
    slug: "impuesto-segunda-categoria",
    fill: { "#imponible": "2000000" },
    change: ["#imponible", "3000000"],
  },
  {
    slug: "boleta-honorarios-liquido",
    fill: { "#gross-fee": "1000000" },
    change: ["#issued-months", "6"],
  },
  {
    slug: "apv",
    fill: { "#sueldo": "2000000", "#ahorro": "100000" },
    change: ["#ahorro", "200000"],
  },
  {
    slug: "comisiones-afp",
    fill: { "#imponible": "1000000" },
    change: ["#imponible", "2000000"],
    result: "#savings-summary",
  },
  {
    slug: "simulador-jubilacion",
    fill: { "#sueldo": "1000000", "#saldo-actual": "10000000" },
    change: ["#edad", "45"],
  },
  {
    slug: "finiquito-indemnizacion",
    fill: { "#monthly-salary": "1000000", "#years-worked": "3" },
    change: ["#years-worked", "5"],
  },
  {
    slug: "gratificacion-legal",
    fill: { "#remuneracion-input": "1000000" },
    change: ["#remuneracion-input", "700000"],
    result: "#resultado",
  },
  {
    slug: "seguro-cesantia",
    fill: { "#sueldo": "1000000", "#saldo-actual": "900000" },
    change: ["#meses-cotizados", "30"],
  },
  {
    slug: "credito-consumo",
    fill: { "#monto": "5000000" },
    change: ["#plazo", "36"],
  },
  {
    slug: "tarjeta-credito",
    fill: { "#deuda": "1000000", "#pago-fijo": "100000" },
    change: ["#pago-fijo", "150000"],
  },
  {
    slug: "reajuste-arriendo",
    fill: {
      "#arriendo-uf": "15",
      "#uf-antes": "38000",
      "#uf-hoy": "40000",
    },
    change: ["#arriendo-uf", "18"],
  },
  {
    slug: "deposito-a-plazo",
    fill: { "#monto-dap": "1000000", "#plazo-dias": "30", "#tasa-tir": "0,4" },
    change: ["#plazo-dias", "60"],
  },
  {
    // Las filas de deudas no tienen id.
    slug: "simulador-renegociacion",
    fill: {
      ".deuda-row:nth-child(1) .deuda-monto": "3000000",
      ".deuda-row:nth-child(2) .deuda-monto": "3000000",
      ".deuda-row:nth-child(1) .deuda-acreedor": "Banco A",
      ".deuda-row:nth-child(2) .deuda-acreedor": "Banco B",
      "#ingreso": "1500000",
    },
    select: {
      "#primera-categoria": "no",
      "#juicio-ejecutivo": "no",
      "#documentos-completos": "si",
    },
    change: [".deuda-row:nth-child(1) .deuda-dias", "10"],
  },
];

interface LiveCase extends Case {
  /** Campos cuya limpieza impide recalcular y debe mostrar el aviso. */
  clearSelectors: string[];
}

const LIVE_CASES: LiveCase[] = [
  {
    slug: "operacion-renta",
    fill: { "#renta-neta-sueldos": "15000000" },
    change: ["#honorarios-brutos", "4000000"],
    clearSelectors: ["#renta-neta-sueldos", "#honorarios-brutos"],
  },
  {
    slug: "dividendo-hipotecario",
    fill: { "#propertyValue": "3000", "#annualRate": "4,5" },
    change: ["#annualRate", "5"],
    clearSelectors: ["#propertyValue"],
  },
  {
    slug: "prepago-credito",
    fill: {
      "#saldo": "50000000",
      "#cuota": "550000",
      "#monto-prepago": "5000000",
    },
    change: ["#monto-prepago", "8000000"],
    clearSelectors: ["#saldo"],
  },
  {
    slug: "actualizador-inflacion",
    fill: { "#monto-input": "100000" },
    change: ["#monto-input", "200000"],
    clearSelectors: ["#monto-input"],
    result: "#resultado",
  },
  {
    slug: "interes-compuesto",
    fill: { "#capital-inicial": "1000000", "#tasa-anual": "5" },
    change: ["#periodo-anos", "20"],
    clearSelectors: ["#capital-inicial"],
  },
];

const notice = (page: Page) => page.locator("[data-result-stale]");
const share = (page: Page) => page.locator("#share-calculator-result");

async function open(page: Page, slug: string) {
  await page.goto(`/calculadoras/${slug}/`);
  await page.waitForLoadState("networkidle");
}

for (const { slug, fill, select, change, result } of CASES) {
  test(`${slug}: avisa que el resultado es de los datos anteriores`, async ({
    page,
  }) => {
    await open(page, slug);
    for (const [selector, value] of Object.entries(fill)) {
      await page.locator(selector).fill(value);
    }
    for (const [selector, value] of Object.entries(select ?? {})) {
      await page.locator(selector).selectOption(value);
    }
    const calculate = page.locator("#calcBtn, #calcular-btn");
    await calculate.click();
    const container = page.locator(result ?? "#resultado-contenido");
    await expect(container).toBeVisible();
    if (!result) {
      await expect(container).toHaveAttribute("data-result-state", "result");
    }
    await expect(share(page)).toBeVisible();
    await expect(notice(page)).toHaveCount(0);

    const field = page.locator(change[0]);
    const original = await field.inputValue();
    await field.fill(change[1]);
    await expect(notice(page)).toBeVisible();
    await expect(share(page)).toBeHidden();

    await field.fill(original);
    await expect(notice(page)).toHaveCount(0);
    await expect(share(page)).toBeVisible();

    await field.fill(change[1]);
    await expect(notice(page)).toBeVisible();
    await calculate.click();
    await expect(notice(page)).toHaveCount(0);
    await expect(share(page)).toBeVisible();
  });
}

for (const { slug, fill, change, clearSelectors, result } of LIVE_CASES) {
  test(`${slug}: recalcula en vivo y avisa si queda sin datos válidos`, async ({
    page,
  }) => {
    await open(page, slug);
    for (const [selector, value] of Object.entries(fill)) {
      await page.locator(selector).fill(value);
    }
    const calculate = page.locator("#calcBtn, #calcular-btn");
    await calculate.click();
    const container = page.locator(result ?? "#resultado-contenido");
    await expect(container).toBeVisible();
    await expect(share(page)).toBeVisible();
    await expect(notice(page)).toHaveCount(0);

    const before = await container.innerText();
    await page.locator(change[0]).fill(change[1]);
    await expect.poll(() => container.innerText()).not.toBe(before);
    await expect(notice(page)).toHaveCount(0);
    await expect(share(page)).toBeVisible();

    // Al vaciar los campos principales no puede recalcular en vivo: aparece el aviso.
    for (const selector of clearSelectors) {
      await page.locator(selector).fill("");
    }
    await expect(notice(page)).toBeVisible();
    await expect(share(page)).toBeHidden();
  });
}

test("sueldo-liquido: recalcula al cambiar la AFP o el contrato sin mover el foco", async ({
  page,
}) => {
  await open(page, "sueldo-liquido");
  const result = page.locator("#resultado-contenido");
  await page.locator("#sueldo").fill("1200000");
  await page.locator("#calcBtn").click();
  await expect(result).toHaveAttribute("data-result-state", "result");

  const before = await result.innerText();
  const afp = page.locator("#afp-tasa");
  await afp.focus();
  const other = await afp.evaluate((select: HTMLSelectElement) => {
    const current = select.options[select.selectedIndex]!.dataset.commission;
    return [...select.options].find(o => o.dataset.commission !== current)!
      .value;
  });
  await afp.selectOption(other);
  await expect.poll(() => result.innerText()).not.toBe(before);
  await expect(afp).toBeFocused();

  const withAfp = await result.innerText();
  await page
    .locator('label:has(input[name="tipo-contrato"][value="plazo-fijo"])')
    .click();
  await expect.poll(() => result.innerText()).not.toBe(withAfp);
  await expect(notice(page)).toHaveCount(0);

  // Sin sueldo no hay con qué recalcular: queda el aviso.
  await page.locator("#sueldo").fill("");
  await expect(notice(page)).toBeVisible();
});

test("seguro-cesantia: avisa también si no se cumple el mínimo", async ({
  page,
}) => {
  await open(page, "seguro-cesantia");
  await page.locator("#sueldo").fill("1000000");
  await page.locator("#saldo-actual").fill("100000");
  await page.locator("#meses-cotizados").fill("2");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#resultado-contenido")).toContainText(
    "No cumples el mínimo"
  );
  await page.locator("#meses-cotizados").fill("24");
  await expect(notice(page)).toBeVisible();
});

test("operacion-renta: el estimador avisa solo al aplicar su valor", async ({
  page,
}) => {
  await open(page, "operacion-renta");
  await page.locator("#renta-neta-sueldos").fill("15000000");
  await page.locator("#calcBtn").click();
  await page.locator("#sueldos-estimacion summary").click();
  await page.locator("#est-sueldo-bruto").fill("2000000");
  // Más que la espera del aviso (700 ms).
  await page.waitForTimeout(1000);
  await expect(notice(page)).toHaveCount(0);
  await page.locator("#est-aplicar").click();
  await expect(notice(page)).toBeVisible();
});

test("un intento inválido retira el aviso junto con el resultado", async ({
  page,
}) => {
  await open(page, "comisiones-afp");
  await page.locator("#imponible").fill("1000000");
  await page.locator("#calcBtn").click();
  await page.locator("#imponible").fill("");
  await expect(notice(page)).toBeVisible();
  await page.locator("#calcBtn").click();
  await expect(notice(page)).toHaveCount(0);
  await expect(page.locator("#savings-summary")).toBeHidden();
});

for (const [slug, field] of [
  ["iva", "#monto-input"],
  ["conversor-uf", "#uf-input"],
  ["conversor-utm", "#utm-input"],
] as const) {
  test(`${slug}: calcula en vivo y no muestra el aviso`, async ({ page }) => {
    await open(page, slug);
    await page.locator(field).fill("10");
    await page.locator(field).fill("20");
    await page.waitForTimeout(1000);
    await expect(notice(page)).toHaveCount(0);
  });
}
