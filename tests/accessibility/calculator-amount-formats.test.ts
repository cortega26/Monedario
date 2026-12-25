import { expect, test, type Page } from "@playwright/test";

/**
 * Los montos se escriben como en Chile. Con `type="number"` el navegador leía
 * "500.000" como 500, "1.500.000" como 1,5 y "2,5" como 25, sin ningún aviso.
 * Cada calculadora debe dar el mismo resultado con o sin separadores, y
 * rechazar un monto que no se entiende.
 */
interface Case {
  slug: string;
  name?: string;
  amounts: Record<string, number>;
  /** Tasas y UF: se escriben con punto y con coma. */
  decimals?: Record<string, string>;
  button?: string;
  setup?: (page: Page) => Promise<unknown>;
  beforeSubmit?: (page: Page) => Promise<unknown>;
  error: string;
}

const CASES: Case[] = [
  {
    slug: "actualizador-inflacion",
    amounts: { "#monto-input": 1500000 },
    button: "#calcular-btn",
    error: "#resultado-error",
  },
  {
    slug: "boleta-honorarios-liquido",
    amounts: { "#gross-fee": 1500000 },
    decimals: { "#withholding-rate": "15.25" },
    error: "#honorarios-error",
  },
  {
    slug: "comisiones-afp",
    amounts: { "#imponible": 1500000 },
    error: "#imponible-error",
  },
  {
    slug: "credito-consumo",
    amounts: { "#monto": 2000000, "#seguro": 5000, "#gastos": 50000 },
    decimals: { "#tasa": "2.5" },
    error: "#calc-error",
  },
  {
    slug: "deposito-a-plazo",
    amounts: { "#monto-dap": 5000000 },
    decimals: { "#tasa-tir": "4.5" },
    setup: page => page.locator("#plazo-dias").fill("180"),
    error: "#calc-error",
  },
  {
    slug: "dividendo-hipotecario",
    amounts: { "#propertyValue": 5000 },
    decimals: {
      "#annualRate": "4.8",
      "#desgravamen": "0.025",
      "#fireInsurance": "0.5",
    },
    error: "#calc-error",
  },
  {
    slug: "finiquito-indemnizacion",
    amounts: { "#monthly-salary": 1500000 },
    setup: page => page.locator("#years-worked").fill("3"),
    error: "#finiquito-error",
  },
  {
    slug: "gratificacion-legal",
    amounts: { "#remuneracion-input": 1500000 },
    button: "#calcular-btn",
    error: "#resultado-error",
  },
  {
    slug: "impuesto-segunda-categoria",
    amounts: { "#imponible": 2500000 },
    error: "#segunda-categoria-error",
  },
  {
    slug: "interes-compuesto",
    amounts: { "#capital-inicial": 1500000 },
    decimals: { "#tasa-anual": "8.5" },
    error: "#calc-error",
  },
  {
    slug: "operacion-renta",
    amounts: { "#renta-neta-sueldos": 15000000, "#impuesto-unico": 800000 },
    error: "#form-error",
  },
  {
    slug: "prepago-credito",
    amounts: {
      "#saldo": 15000000,
      "#cuota": 350000,
      "#monto-prepago": 2000000,
      "#costo-prepago": 120000,
    },
    decimals: { "#tasa-credito": "0.8" },
    error: "#prepago-error",
  },
  {
    slug: "reajuste-arriendo",
    amounts: { "#uf-antes": 38500, "#uf-hoy": 39500 },
    decimals: { "#arriendo-uf": "15.5" },
    error: "#reajuste-error",
  },
  {
    slug: "seguro-cesantia",
    amounts: { "#sueldo": 1500000, "#saldo-actual": 4500000 },
    error: "#cesantia-error",
  },
  {
    slug: "simulador-jubilacion",
    amounts: { "#sueldo": 1500000, "#saldo-actual": 8000000 },
    error: "#jubilacion-error",
  },
  {
    slug: "simulador-renegociacion",
    amounts: { ".deuda-monto >> nth=0": 1500000, "#ingreso": 900000 },
    decimals: { "#tasa-renego": "1.5" },
    setup: async page => {
      await page.locator("#primera-categoria").selectOption("no");
      await page.locator("#juicio-ejecutivo").selectOption("no");
      await page.locator("#documentos-completos").selectOption("si");
      for (const creditor of await page.locator(".deuda-acreedor").all()) {
        await creditor.fill("Banco");
      }
    },
    error: "#calc-error",
  },
  {
    slug: "sueldo-liquido",
    amounts: { "#sueldo": 1500000 },
    error: "#calc-error",
  },
  {
    slug: "tarjeta-credito",
    amounts: { "#deuda": 1500000, "#pago-fijo": 80000 },
    decimals: { "#tasa": "3.49" },
    error: "#calc-error",
  },
  // Otros modos de las mismas calculadoras.
  {
    slug: "dividendo-hipotecario",
    name: "en pesos",
    amounts: { "#propertyValue": 120000000 },
    decimals: { "#annualRate": "4.8" },
    setup: page => page.locator('input[value="pesos"]').check({ force: true }),
    error: "#calc-error",
  },
  {
    slug: "prepago-credito",
    name: "en UF",
    amounts: { "#saldo": 2000, "#cuota": 15, "#monto-prepago": 1000 },
    decimals: { "#tasa-credito": "0.4" },
    setup: page => page.locator('input[value="UF"]').check({ force: true }),
    error: "#prepago-error",
  },
  {
    slug: "reajuste-arriendo",
    name: "por IPC",
    amounts: { "#arriendo-pesos-ipc": 450000 },
    decimals: { "#ipc-variacion": "4.7" },
    setup: page => page.locator('input[value="ipc"]').check({ force: true }),
    error: "#reajuste-error",
  },
  {
    slug: "reajuste-arriendo",
    name: "en pesos",
    amounts: { "#arriendo-pesos": 450000 },
    setup: page => page.locator('input[value="pesos"]').check({ force: true }),
    error: "#reajuste-error",
  },
  {
    slug: "gratificacion-legal",
    name: "modalidad B",
    amounts: {
      "#utilidades-input": 50000000,
      "#rem-trabajador-input": 9600000,
      "#rem-empresa-input": 300000000,
    },
    setup: page => page.locator("#mod-b").check({ force: true }),
    button: "#calcular-btn",
    error: "#resultado-error",
  },
  {
    slug: "sueldo-liquido",
    name: "modo avanzado plegado",
    amounts: { "#sueldo": 1500000, "#colacion": 40000, "#horas-extra": 50000 },
    // Los montos se escriben con el panel abierto y se pliega antes de calcular.
    setup: page => page.locator("#advanced-toggle").click(),
    beforeSubmit: page => page.locator("#advanced-toggle").click(),
    error: "#calc-error",
  },
  {
    slug: "simulador-renegociacion",
    name: "deuda agregada con el botón",
    amounts: { ".deuda-monto >> nth=2": 1500000, "#ingreso": 900000 },
    setup: async page => {
      await page.locator("#agregar-deuda").click();
      await page.locator("#primera-categoria").selectOption("no");
      await page.locator("#juicio-ejecutivo").selectOption("no");
      await page.locator("#documentos-completos").selectOption("si");
      for (const creditor of await page.locator(".deuda-acreedor").all()) {
        await creditor.fill("Banco");
      }
    },
    error: "#calc-error",
  },
];

const thousands = (n: number) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

async function calculate(
  page: Page,
  c: Case,
  write: (amount: number) => string,
  decimal: (value: string) => string = v => v
): Promise<string> {
  await page.goto(`/calculadoras/${c.slug}/`);
  await page.waitForLoadState("networkidle");
  await c.setup?.(page);
  // Teclea como una persona: `fill` rechaza en `type="number"` lo que el
  // teclado sí deja escribir.
  const type = async (selector: string, text: string) => {
    await page.locator(selector).fill("");
    await page.locator(selector).pressSequentially(text);
  };
  for (const [selector, value] of Object.entries(c.decimals ?? {})) {
    await type(selector, decimal(value));
  }
  for (const [selector, value] of Object.entries(c.amounts)) {
    await type(selector, write(value));
  }
  await c.beforeSubmit?.(page);
  const before = await page.locator("main").innerText();
  await page.locator(c.button ?? "#calcBtn").click();
  await page.waitForTimeout(1500);
  if (!write(1000).includes("1.50.000")) {
    // Sin error y con un resultado propio: tres fallos iguales no cuentan.
    await expect(page.locator(c.error)).toBeHidden();
    expect(await page.locator("main").innerText()).not.toBe(before);
  }
  return page.locator("main").innerText();
}

for (const c of CASES) {
  test(`${[c.slug, c.name].join(" ")}: acepta montos con separador de miles`, async ({ page }) => {
    const plain = await calculate(page, c, String);

    expect(await calculate(page, c, thousands)).toBe(plain);
    const signed = await calculate(
      page,
      c,
      n => `$${thousands(n)}`,
      v => v.replace(".", ",")
    );
    expect(signed).toBe(plain);
  });

  test(`${[c.slug, c.name].join(" ")}: rechaza un monto que no se entiende`, async ({ page }) => {
    await calculate(page, c, () => "1.50.000");
    await expect(page.locator(c.error)).toBeVisible();
    await expect(page.locator(c.error)).toContainText("Revisa");
  });

  test(`${[c.slug, c.name].join(" ")}: un error no deja el resultado anterior`, async ({
    page,
  }) => {
    await calculate(page, c, thousands);
    const result = await page.locator("main").innerText();
    const first = Object.keys(c.amounts)[0]!;
    // En sueldo líquido el panel vuelve a abrirse para corregir el monto.
    await page.locator(first).fill("1.50.000");
    await page.locator(c.button ?? "#calcBtn").click();
    await expect(page.locator(c.error)).toContainText("Revisa");
    expect(await page.locator("main").innerText()).not.toBe(result);
    await expect(page.locator('[data-result-state="result"]')).toHaveCount(0);
  });
}

test("sueldo-liquido: el enlace compartido acepta miles", async ({ page }) => {
  await page.goto("/calculadoras/sueldo-liquido/?bruto=1.500.000");
  await expect(page.locator("#sueldo")).toHaveValue("1500000");
});

test("operacion-renta: el estimador acepta miles", async ({ page }) => {
  const estimate = async (text: string) => {
    await page.goto("/calculadoras/operacion-renta/");
    await page.waitForLoadState("networkidle");
    await page.locator("#sueldos-estimacion > summary, summary#sueldos-estimacion").first().click();
    await page.locator("#est-sueldo-bruto").pressSequentially(text);
    await page.locator("#est-aplicar").click();
    return page.locator("#renta-neta-sueldos").inputValue();
  };
  const plain = await estimate("1500000");
  expect(plain).not.toBe("");
  expect(await estimate("1.500.000")).toBe(plain);
});

for (const [slug, field, section] of [
  ["dividendo-hipotecario", "#propertyValue", "#amort-section"],
  ["interes-compuesto", "#capital-inicial", "#tabla-evolucion-section"],
  ["sueldo-liquido", "#sueldo", "#afp-comparison"],
  ["comisiones-afp", "#imponible", "#savings-summary"],
] as const) {
  test(`${slug}: un error oculta las secciones del cálculo anterior`, async ({
    page,
  }) => {
    await calculate(page, CASES.find(c => c.slug === slug)!, thousands);
    await expect(page.locator(section)).toBeVisible();
    await page.locator(field).fill("x1");
    await page.locator("#calcBtn").click();
    await expect(page.locator(section)).toBeHidden();
  });
}

test("prepago-credito: el conversor de tasa anual acepta coma", async ({
  page,
}) => {
  await page.goto("/calculadoras/prepago-credito/");
  await page.waitForLoadState("networkidle");
  const helper = page.locator("#tasa-anual-helper");
  await helper.pressSequentially("12,5");
  await expect(page.locator("#tasa-credito")).toHaveValue("0.99");
  await helper.fill("x");
  await expect(page.locator("#tasa-credito")).toHaveValue("");
});

test("prepago-credito en UF: acepta cuatro decimales", async ({ page }) => {
  const uf = CASES.find(c => c.name === "en UF")!;
  const exact = { ...uf, amounts: { ...uf.amounts, "#cuota": 0 } };
  const run = (text: string) =>
    calculate(
      page,
      {
        ...exact,
        setup: uf.setup,
        beforeSubmit: p => p.locator("#cuota").fill(text),
      },
      String
    );
  expect(await run("15,4407")).toBe(await run("15.4407"));
});

test("dividendo-hipotecario: acepta decimales en UF sin cambiar de moneda", async ({
  page,
}) => {
  await page.goto("/calculadoras/dividendo-hipotecario/");
  await page.waitForLoadState("networkidle");
  await page.locator("#propertyValue").pressSequentially("2850,125");
  await page.locator("#annualRate").fill("4,8");
  await page.locator("#calcBtn").click();
  await expect(page.locator("#calc-error")).toBeHidden();
  await expect(page.locator("#amort-section")).toBeVisible();
});
