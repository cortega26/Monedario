import { createRequire } from "node:module";
import { format } from "node:util";
const req = createRequire(process.cwd() + "/package.json");
const emit = (...args) => process.stdout.write(format(...args) + "\n");
const { chromium } = req(
  "./node_modules/.pnpm/playwright@1.65.1/node_modules/playwright"
);
const Axe = req("@axe-core/playwright").default,
  sharp = req("sharp");
const slug = process.argv[2],
  article = slug !== "deposito-a-plazo",
  target = article ? "article" : "main";
const lum = rgb =>
  rgb
    .map(x => x / 255)
    .map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
    .reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
(async () => {
  const b = await chromium.launch();
  try {
    for (const width of [375, 1366]) {
      const c = await b.newContext({
        viewport: { width, height: 850 },
        serviceWorkers: "block",
      });
      await c.route("**/*", r =>
        new URL(r.request().url()).origin === "http://127.0.0.1:48451"
          ? r.continue()
          : r.abort()
      );
      const p = await c.newPage();
      await p.goto(
        "http://127.0.0.1:48451/" +
          (article ? "posts" : "calculadoras") +
          "/" +
          slug +
          "/"
      );
      await p.evaluate(() => document.fonts.ready);
      const a = await new Axe({ page: p })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const points = await p.evaluate(target => {
        const ctx = document
          .createElement("canvas")
          .getContext("2d", { willReadFrequently: true });
        const rgb = color => {
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, 1, 1);
          return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
        };
        const out = [],
          w = document.createTreeWalker(
            document.querySelector(target),
            NodeFilter.SHOW_TEXT
          );
        while (w.nextNode()) {
          const node = w.currentNode,
            el = node.parentElement;
          if (
            !node.textContent.trim() ||
            !el.checkVisibility() ||
            el.closest("script,style,svg,[aria-hidden=true]")
          )
            continue;
          const r = new Range();
          r.selectNodeContents(node);
          const s = getComputedStyle(el);
          for (const rect of r.getClientRects())
            if (rect.width > 3 && rect.height > 4)
              out.push({
                x: Math.floor(rect.x + rect.width / 2),
                y: Math.floor(rect.y + rect.height / 2 + scrollY),
                rgb: rgb(s.color),
                tag: [
                  el.tagName,
                  el.className,
                  node.textContent.slice(0, 28),
                  el.closest("[aria-hidden=true]")?.tagName,
                  s.color,
                ],
                large:
                  parseFloat(s.fontSize) >= 24 ||
                  (parseFloat(s.fontSize) >= 18.67 &&
                    Number(s.fontWeight) >= 700),
              });
        }
        return out;
      }, target);
      await p.addStyleTag({
        content:
          target +
          " * { -webkit-text-fill-color:transparent!important;text-shadow:none!important }",
      });
      const { data, info } = await sharp(await p.screenshot({ fullPage: true }))
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      let low = [],
        checked = 0,
        min = 22;
      for (const q of points) {
        if (q.x < 0 || q.x >= info.width || q.y < 0 || q.y >= info.height)
          continue;
        const off = (q.y * info.width + q.x) * 3,
          bg = lum([...data.subarray(off, off + 3)]),
          fg = lum(q.rgb),
          ratio = (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
        checked++;
        min = Math.min(min, ratio);
        if (ratio < (q.large ? 3 : 4.5))
          low.push([q.tag, q.x, q.y, ratio.toFixed(2)]);
      }
      emit(
        JSON.stringify({
          width,
          slug,
          overflow: await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth
          ),
          violations: a.violations.map(x => [x.id, x.nodes.length]),
          manual: a.incomplete.map(x => x.id),
          checked,
          min,
          low: low.slice(0, 6),
          lowCount: low.length,
        })
      );
      await c.close();
    }
  } finally {
    await b.close();
  }
})();
