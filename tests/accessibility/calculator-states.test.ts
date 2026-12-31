import { expect, test, type Page } from "@playwright/test";

/**
 * Plan 114 / audit F-01 + F-06: an invalid attempt must never leave the
 * illustrative example (or a stale result) visible as if it belonged to the
 * user's input. Contract: the result container carries
 * `data-result-state="invalid"` after a rejected attempt and
 * `data-result-state="result"` after a successful calculation.
 */

interface CalculatorStateConfig {
  slug: string;
  invalidate: (page: Page) => Promise<void>;
  errorSelector: string;
}

const CALCULATORS: CalculatorStateConfig[] = [
  {
    slug: "sueldo-liquido",
    invalidate: async page => {
      await page.locator("#sueldo").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "reajuste-arriendo",
    invalidate: async page => {
      await page.locator("#arriendo-uf").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#reajuste-error",
  },
  {
    slug: "deposito-a-plazo",
    invalidate: async page => {
      await page.locator("#monto-dap").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "boleta-honorarios-liquido",
    invalidate: async page => {
      await page.locator("#gross-fee").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#honorarios-error",
  },
  {
    slug: "dividendo-hipotecario",
    invalidate: async page => {
      await page.locator("#propertyValue").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "operacion-renta",
    invalidate: async page => {
      await page.locator("#renta-neta-sueldos").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#form-error",
  },
  {
    slug: "simulador-renegociacion",
    invalidate: async page => {
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "seguro-cesantia",
    invalidate: async page => {
      await page.locator("#sueldo").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#cesantia-error",
  },
  {
    slug: "impuesto-segunda-categoria",
    invalidate: async page => {
      await page.locator("#imponible").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#segunda-categoria-error",
  },
  {
    slug: "credito-consumo",
    invalidate: async page => {
      await page.locator("#monto").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "simulador-jubilacion",
    invalidate: async page => {
      await page.locator("#sueldo").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#jubilacion-error",
  },
  {
    slug: "iva",
    invalidate: async page => {
      await page.locator("#monto-input").fill("0");
    },
    errorSelector: "#monto-error",
  },
  {
    slug: "tarjeta-credito",
    invalidate: async page => {
      await page.locator("#deuda").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "interes-compuesto",
    invalidate: async page => {
      await page.locator("#capital-inicial").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#calc-error",
  },
  {
    slug: "apv",
    invalidate: async page => {
      await page.locator("#sueldo").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#form-error",
  },
  {
    slug: "prepago-credito",
    invalidate: async page => {
      await page.locator("#saldo").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#prepago-error",
  },
  {
    slug: "finiquito-indemnizacion",
    invalidate: async page => {
      await page.locator("#monthly-salary").fill("0");
      await page.locator("#calcBtn").click();
    },
    errorSelector: "#finiquito-error",
  },
];

const exampleLocator = (page: Page) =>
  page.locator("[data-is-example='true']").first();

test("seguro-cesantia: accepts a real zero balance and distinguishes it from missing data", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/calculadoras/seguro-cesantia/");
  await page.waitForLoadState("networkidle");

  await page.getByLabel("Sueldo bruto mensual").fill("1000000");
  await page.getByLabel("Saldo actual en CIC").fill("0");
  await page.getByLabel("¿Tus 3 últimas cotizaciones").selectOption("si");

  const calculate = page.getByRole("button", { name: "Calcular cesantía" });
  const result = page.locator("#resultado-contenido");
  const alert = page.locator("#cesantia-error");
  await calculate.focus();
  await page.keyboard.press("Enter");
  await expect(result).toHaveAttribute("data-result-state", "result");
  await expect(result).toContainText("Saldo CIC informado");
  await expect(
    result.getByText("Total cobertura CIC", { exact: true }).locator("..")
  ).toContainText("$0 · 0 meses");
  await expect(result).toContainText("Cumple mínimo");
  await expect(alert).toBeHidden();

  await page.getByLabel("Saldo actual en CIC").fill("");
  await calculate.click();
  await expect(alert).toBeVisible();
  await expect(result).toHaveAttribute("data-result-state", "invalid");
  await expect(result).not.toContainText("Total cobertura CIC");

  await page.getByText("Estimaré mi CIC por cotizaciones", { exact: true }).click();
  await calculate.click();
  await expect(result).toHaveAttribute("data-result-state", "result");
  await expect(result).toContainText("Saldo CIC estimado");
  await expect(result).toContainText("$528.000");
});

test("prepago-credito: a commission does not turn a full payoff into partial prepayment", async ({
  page,
}) => {
  await page.goto("/calculadoras/prepago-credito/");
  await page.waitForLoadState("networkidle");

  await page.locator("#saldo").fill("100000");
  await page.locator("#cuota").fill("60000");
  await page.locator("#tasa-credito").fill("1");
  await page.locator("#meses-restantes").fill("2");
  await page.locator("#costo-prepago").fill("2000");
  await page.locator("#monto-prepago").fill("99999");

  const calculate = page.locator("#calcBtn");
  const result = page.locator("#resultado-contenido");
  await calculate.click();
  await expect(result).toHaveAttribute("data-result-state", "result");

  await page.locator("#monto-prepago").fill("100000");
  await calculate.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toContainText("liquidación total");
  await expect(result).toHaveAttribute("data-result-state", "invalid");
});

test.describe("Chilean converter inputs", () => {
  test.use({ locale: "es-CL" });

  for (const unit of ["uf", "utm"] as const) {
    test(`conversor-${unit}: accepts comma and dot decimals from the keyboard`, async ({
      page,
    }) => {
      await page.goto(`/calculadoras/conversor-${unit}/`);
      await page.waitForLoadState("networkidle");

      const rate = Number(
        await page.locator("#economic-parameters").getAttribute(`data-${unit}`)
      );
      const expected = new Intl.NumberFormat("es-CL", {
        currency: "CLP",
        style: "currency",
      }).format(Math.round(2.5 * rate));
      const amount = page.locator(`#${unit}-input`);
      const result = page.locator("#resultado-texto");
      for (const value of ["2,5", "2.5"]) {
        await amount.clear();
        await amount.pressSequentially(value);
        await expect(result).toHaveText(expected);
        await expect(amount).toBeFocused();
      }
      await amount.fill("2,5.5");
      await expect(page.locator("#resultado")).toBeHidden();
      await expect(page.locator("#pesos-input")).toHaveValue("");
    });
  }

  for (const unit of ["uf", "utm"]) {
    test(`conversor-${unit}: conversion table caption separates the date`, async ({
      page,
    }) => {
      await page.goto(`/calculadoras/conversor-${unit}/`);
      const [date] = (await page.locator(`#${unit}-fecha`).innerText()).split(" · ");
      await expect(
        page.locator("caption").filter({ hasText: "Conversión de" })
      ).toHaveText(`Conversión de ${unit.toUpperCase()} a pesos chilenos al ${date}`);
    });
  }

  test("conversor-uf: accepts grouped pesos and plain pesos with the same value", async ({
    page,
  }) => {
    await page.goto("/calculadoras/conversor-uf/");
    await page.waitForLoadState("networkidle");

    const rate = Number(
      await page.locator("#economic-parameters").getAttribute("data-uf")
    );
    const expected = (100_000 / rate).toLocaleString("es-CL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    });
    const pesos = page.locator("#pesos-input");
    for (const value of ["100000", "100.000", "$100.000"]) {
      await pesos.fill(value);
      await expect(page.locator("#resultado-texto")).toHaveText(`${expected} UF`);
    }
    await pesos.fill("1.00.000");
    await expect(page.locator("#resultado")).toBeHidden();
    await expect(page.locator("#uf-input")).toHaveValue("");
  });

  test("conversor-uf: reads a historical value from the static build", async ({
    page,
  }) => {
    await page.goto("/calculadoras/conversor-uf/");
    await page.waitForLoadState("networkidle");

    const date = page.locator("#fecha-historica");
    const result = page.locator("#resultado-historico");
    await date.fill("2020-01-01");
    await expect(result).toContainText("UF el 01/01/2020: $28.310,86");
    await expect(result).toBeVisible();
    await date.clear();
    await expect(result).toBeHidden();
  });

  test("conversor-uf: applies a date by keyboard and restores today's table on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/calculadoras/conversor-uf/");
    await page.waitForLoadState("networkidle");
    const uf = page.locator("#uf-input");
    const pesos = page.locator("#pesos-input");
    const table = page.locator("#uf-tabla");
    const original = await table.innerText();
    await uf.fill("10");
    const today = await pesos.inputValue();
    await page.locator("#fecha-historica").fill("2020-01-01");
    const apply = page.locator("#uf-aplicar");
    await expect(apply).toBeVisible();
    await expect(pesos).toHaveValue(today);
    await apply.press("Enter");
    await expect(uf).toBeFocused();
    await expect(uf).toHaveValue("10");
    await expect(pesos).toHaveValue("283109");
    await expect(page.locator("#resultado-sub")).toContainText("2020-01-01");
    await expect(table.locator("caption")).toContainText("1 de enero de 2020");
    await expect(table.locator('[data-uf-amount="10"] td')).toHaveText(
      "$283.109"
    );
    await expect(table.locator('[data-uf-amount="600"] th')).toHaveText(
      "600 UF"
    );
    await expect(page.locator("#uf-fuente-actual")).toBeHidden();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(375);
    await page.locator("#uf-hoy").click();
    await expect(pesos).toHaveValue(today);
    expect(await table.innerText()).toBe(original);
    await expect(page.locator("#uf-fuente-actual")).toBeVisible();
  });

  test("conversor-uf: preserves pesos and confirms the effective date before fallback", async ({
    page,
  }) => {
    await page.route("**/api/uf-historico-lookup.json?date=2020-01-02", route =>
      route.fulfill({
        json: {
          first: "2020-01-01",
          last: "2020-01-03",
          lookup: { "2020-01-01": 28310.86 },
        },
      })
    );
    await page.goto("/calculadoras/conversor-uf/");
    await page.waitForLoadState("networkidle");
    const date = page.locator("#fecha-historica");
    const uf = page.locator("#uf-input");
    const pesos = page.locator("#pesos-input");
    await pesos.fill("100000");
    const today = await uf.inputValue();
    await date.fill("2020-01-02");
    await page.getByRole("button", { name: "Usar UF del 01/01/2020" }).click();
    await expect(date).toHaveValue("2020-01-01");
    await expect(uf).toHaveValue(
      (100000 / 28310.86).toFixed(4).replace(".", ",")
    );
    await date.fill("1999-12-31");
    await expect(page.locator("#resultado-historico-error")).toBeVisible();
    await expect(page.locator("#uf-aplicar")).toBeHidden();
    await expect(page.locator("#uf-aplicada")).toContainText(
      "1 de enero de 2020"
    );
    await date.clear();
    await expect(uf).toHaveValue(today);
    await expect(pesos).toHaveValue("100000");
  });

  test("conversor-uf: an older failed request cannot replace the same date selected again", async ({
    page,
  }) => {
    const historicalDate = "2020-01-01";
    const olderRequest = `**/api/uf-historico-lookup.json?date=${historicalDate}`;
    const release = Promise.withResolvers<void>();
    await page.route(olderRequest, async route => {
      await release.promise;
      await route.abort();
    }, { times: 1 });
    await page.goto("/calculadoras/conversor-uf/");
    await page.waitForLoadState("networkidle");

    const date = page.locator("#fecha-historica");
    const result = page.locator("#resultado-historico");
    const pending = page.waitForRequest(olderRequest);
    await date.fill(historicalDate);
    await pending;
    const olderFailure = page.waitForEvent("requestfailed", request =>
      request.url().endsWith(`?date=${historicalDate}`)
    );
    try {
      await date.clear();
      await date.fill(historicalDate);
      await expect(result).toContainText("UF el 01/01/2020: $28.310,86");
    } finally {
      release.resolve();
    }
    await olderFailure;
    await page.waitForLoadState("networkidle");
    await expect(result).toBeVisible();
    await expect(page.locator("#resultado-historico-error")).toBeHidden();
  });
});

test.describe("Calculator result states (Plan 114)", () => {
  for (const cfg of CALCULATORS) {
    test(`${cfg.slug}: invalid attempt replaces the example with a corrective state`, async ({
      page,
    }) => {
      await page.goto(`/calculadoras/${cfg.slug}/`);
      await page.waitForLoadState("networkidle");

      await expect(exampleLocator(page)).toBeAttached();

      await cfg.invalidate(page);
      await expect(page.locator(cfg.errorSelector)).toBeVisible();

      const resultContainer = page
        .locator("[data-result-state='invalid']")
        .first();
      await expect(resultContainer).toBeAttached();
      await expect(resultContainer).toContainText("Corrige los datos");
      await expect(page.locator("[data-is-example='true']")).toHaveCount(0);
    });
  }

  test("sueldo-liquido: el ejemplo ilustrativo coincide con el cálculo real", async ({
    page,
  }) => {
    await page.goto("/calculadoras/sueldo-liquido/");
    await page.waitForLoadState("networkidle");

    const exampleText = await page
      .locator("#resultado-contenido")
      .innerText();

    await page.locator("#sueldo").fill("1200000");
    await page.locator("#calcBtn").click();
    const resultText = await page
      .locator("#resultado-contenido")
      .innerText();

    // Montos independientes de los parámetros mensuales (auditoría F08).
    for (const amount of ["$1.200.000", "$135.240", "$84.000", "$7.200"]) {
      expect(exampleText).toContain(amount);
      expect(resultText).toContain(amount);
    }

    // El impuesto de 2ª categoría y el líquido dependen de la UTM/UF vigente
    // (el tramo exento se cruza con el refresh económico mensual; ver #631),
    // así que el invariante es que todo monto del ejemplo provenga del mismo
    // motor que el cálculo real, no un valor congelado que queda obsoleto con
    // cada refresh. El resultado agrega montos auxiliares propios.
    const amountsIn = (text: string) =>
      new Set(text.match(/\$[\d.]+/g) ?? []);
    const exampleAmounts = amountsIn(exampleText);
    const resultAmounts = amountsIn(resultText);
    expect(exampleAmounts.size).toBeGreaterThan(0);
    for (const amount of exampleAmounts) {
      expect(resultAmounts.has(amount), `falta ${amount} en el resultado`).toBe(
        true
      );
    }
  });

  test("operacion-renta: la estimación desde sueldo bruto marca la base como estimada", async ({
    page,
  }) => {
    await page.goto("/calculadoras/operacion-renta/");
    await page.waitForLoadState("networkidle");

    await page.locator("#sueldos-estimacion summary").click();
    await page.locator("#est-sueldo-bruto").fill("1500000");
    await page.locator("#est-aplicar").click();

    // Habitat 11,27% + Fonasa 7% + AFC 0,6% sobre $1.500.000 × 12.
    await expect(page.locator("#renta-neta-sueldos")).toHaveValue("14603400");

    await page.locator("#calcBtn").click();
    await expect(page.locator("#resultado-contenido")).toContainText(
      "renta neta estimada"
    );
  });

  test.describe("result trust block (F-08)", () => {
    for (const cfg of CALCULATORS) {
      test(`${cfg.slug}: result states the estimate is referential`, async ({
        page,
      }) => {
        await page.goto(`/calculadoras/${cfg.slug}/`);
        await page.waitForLoadState("networkidle");
        await expect(page.locator("main")).toContainText(
          "Estimación referencial"
        );
      });
    }
  });

  test.describe("sueldo-liquido boundary inputs", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/calculadoras/sueldo-liquido/");
      await page.waitForLoadState("networkidle");
    });

    for (const value of ["", "0", "-1"]) {
      test(`invalid input ${JSON.stringify(value)} does not keep the example`, async ({
        page,
      }) => {
        await page.locator("#sueldo").fill(value);
        await page.locator("#calcBtn").click();
        await expect(page.locator("#calc-error")).toBeVisible();
        await expect(page.locator("[data-result-state='invalid']")).toContainText(
          "Corrige los datos"
        );
        await expect(page.locator("[data-is-example='true']")).toHaveCount(0);
        await expect(page.locator("#result-actions")).toBeHidden();
      });
    }

    test("a decimal amount renders a real result and clears the example flag", async ({
      page,
    }) => {
      await page.locator("#sueldo").fill("1234.56");
      await page.locator("#calcBtn").click();
      await expect(page.locator("#calc-error")).toBeHidden();
      const container = page.locator("#resultado-contenido");
      await expect(container).toHaveAttribute("data-result-state", "result");
      await expect(page.locator("[data-is-example='true']")).toHaveCount(0);
      await expect(container).toContainText("$");
    });

    test("a very high amount renders a real result", async ({ page }) => {
      await page.locator("#sueldo").fill("999999999");
      await page.locator("#calcBtn").click();
      await expect(page.locator("#calc-error")).toBeHidden();
      await expect(page.locator("#resultado-contenido")).toHaveAttribute(
        "data-result-state",
        "result"
      );
    });
  });
});

test.describe("APV · validación del formulario", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/apv/");
    await page.waitForLoadState("networkidle");
    await page.locator("#ahorro").fill("100000");
  });

  test("pide el bruto antes de comparar el imponible", async ({ page }) => {
    await page.locator("#sueldo-imponible").fill("1000000");
    const gross = page.locator("#sueldo");
    const error = page.locator("#form-error");
    const submit = page.locator("#calcBtn");
    await submit.click();
    await expect(error).toHaveText(
      "Ingresa un sueldo bruto mensual mayor que cero."
    );
    await expect(gross).toBeFocused();
    await gross.fill("900000");
    await submit.click();
    await expect(error).toContainText("no puede ser mayor");
    await gross.fill("1500000");
    await submit.click();
    await expect(error).toBeHidden();
  });

  test("acepta los extremos y decimales, rechaza porcentajes fuera de rango", async ({
    page,
  }) => {
    await page.locator("#sueldo").fill("1500000");
    await page.getByRole("radio", { name: "Isapre (7%+)" }).check();
    const rate = page.locator("#isapre-adicional");
    const result = page.locator("#resultado-contenido");
    for (const value of [
      "0",
      "20",
      "2,5",
      "20,1",
      "-1",
      "25",
      "abc",
      "",
      "2.5",
    ]) {
      await rate.fill(value);
      await page.locator("#calcBtn").click();
      const invalid = ["20,1", "-1", "25", "abc"].includes(value);
      await expect(result).toHaveAttribute(
        "data-result-state",
        invalid ? "invalid" : "result"
      );
      if (invalid) {
        await expect(page.locator("#form-error")).toContainText("entre 0 y 20");
        await expect(rate).toBeFocused();
      } else {
        await expect(page.locator("#form-error")).toBeHidden();
      }
    }
  });

  test("Fonasa ignora un valor inválido oculto de Isapre", async ({ page }) => {
    await page.locator("#sueldo").fill("1500000");
    const submit = page.locator("#calcBtn");
    const result = page.locator("#resultado-contenido");
    await submit.click();
    await expect(result).toHaveAttribute("data-result-state", "result");
    const original = await result.innerText();
    await page.getByRole("radio", { name: "Isapre (7%+)" }).check();
    await page.locator("#isapre-adicional").fill("-1");
    await page.getByRole("radio", { name: "Fonasa (7%)" }).check();
    await submit.click();
    await expect(page.locator("#form-error")).toBeHidden();
    expect(await result.innerText()).toBe(original);
  });
});
