import { createRequire } from "node:module";
import { format } from "node:util";
const req = createRequire(process.cwd() + "/package.json");
const emit = (...args) => process.stdout.write(format(...args) + "\n");
const { chromium } = req(
  "./node_modules/.pnpm/playwright@1.65.1/node_modules/playwright"
);
import assert from "node:assert/strict";
(async () => {
  const b = await chromium.launch();
  try {
    const c = await b.newContext({ locale: "es-CL", serviceWorkers: "block" });
    await c.route("**/*", r =>
      new URL(r.request().url()).origin === "http://127.0.0.1:48451"
        ? r.continue()
        : r.abort()
    );
    const p = await c.newPage();
    await p.goto("http://127.0.0.1:48451/calculadoras/deposito-a-plazo/");
    await p.evaluate(() =>
      document.addEventListener(
        "calculator:result",
        e => (window.summary = e.detail.summaryText)
      )
    );
    for (const [amount, days, rate, valid = true] of [
      [1000000, 180, 8],
      [5000000, 180, 5],
      [5000000, 90, 6],
      [36500, 1, 0.5],
      [100000, 365, 2],
      [100000, 1095, 50],
      [1000000, 7, 0.01],
      [1000000, 180, 2],
      [1000000, 365, 8],
      [1000000, 1, 8],
      [1000000, 1, 2],
      [1000000, 0, 8, false],
      [100000, 1.5, 8, false],
      [100000, 1096, 8, false],
      [100000, 90, 0.001, false],
      [100000, 90, 51, false],
      [0, 90, 5, false],
      [1.5, 90, 5, false],
      [100000, 90, 1.234, false],
    ]) {
      await p.evaluate(() => (window.summary = null));
      for (const [id, value] of Object.entries({
        "monto-dap": amount,
        "plazo-dias": days,
        "tasa-tir": rate,
      }))
        await p.locator("#" + id).fill(String(value));
      await p.locator("#calcBtn").click();
      const summary = await p.evaluate(() => window.summary);
      const output = await p
        .locator(valid ? "#resultado-contenido" : "#calc-error")
        .innerText();
      emit(JSON.stringify({ amount, days, rate, valid, summary, output }));
      assert.equal(!!summary, valid);
      assert(output.length > 0);
    }
  } finally {
    await b.close();
  }
})();
