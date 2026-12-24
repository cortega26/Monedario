import { expect, test } from "@playwright/test";

test("DAP conserva la entrada, los saldos y la diferencia visible", async ({
  page,
}) => {
  await page.goto("/calculadoras/deposito-a-plazo/");
  await page.evaluate(() =>
    document.addEventListener(
      "calculator:result",
      e => (document.body.dataset.share = (e as CustomEvent).detail.summaryText)
    )
  );
  const panel = page.locator("#resultado-contenido");
  async function run(a: string, d: string, r: string) {
    await page.evaluate(() => delete document.body.dataset.share);
    for (const [id, v] of Object.entries({
      "monto-dap": a,
      "plazo-dias": d,
      "tasa-tir": r,
    }))
      await page.fill("#" + id, v);
    await page.click("#calcBtn");
    return page.locator("body").getAttribute("data-share");
  }
  for (const [a, d, r] of [
    ["9007199254740990.6", "365", "10"],
    ["1", "365", "49.999999999999999"],
    ["1", "1095.00000000000001", "1"],
    ["1e3", "1", "1"],
    ["1", "1", ""],
  ]) {
    expect(await run(a, d, r)).toBeNull();
    await expect(page.locator("#calc-error")).toBeVisible();
  }
  let previous: bigint | undefined;
  for (const bp of [
    49,
    50,
    51,
    49,
    ...Array.from({ length: 24 }, (_, i) => 1 + i * 199),
  ]) {
    const amount = bp <= 51 ? 36500n : 9007199254740991n;
    const days = bp <= 51 ? 1 : 1095;
    const share = await run(
      String(amount),
      String(days),
      (bp / 100).toFixed(2).replace(".", ",") + "0"
    );
    const total =
      amount + (2n * amount * BigInt(bp * days) + 3650000n) / 7300000n;
    const money = (v: bigint) =>
      "$" + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    expect(share).toContain("→ " + money(total));
    await expect(panel).toContainText(money(total));
    if (previous !== undefined) {
      const delta = total - previous;
      await expect(panel).toContainText(
        (delta === 0n
          ? "Sin cambios"
          : delta > 0n
            ? "▲ +" + money(delta)
            : "▼ −" + money(-delta)) + " vs. cálculo anterior"
      );
    }
    previous = total;
  }
});
