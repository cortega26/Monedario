import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), "utf8");

const calculatorPages = readdirSync(join(root, "src/pages/calculadoras"))
  .filter(file => file.endsWith(".astro") && file !== "index.astro")
  .sort();

describe("Calculator UI/UX standard (all 22 calculators)", () => {
  it("uses the canonical asymmetric split grid across every calculator page", () => {
    expect(calculatorPages.length).toBeGreaterThanOrEqual(22);

    for (const file of calculatorPages) {
      const content = read(`src/pages/calculadoras/${file}`);
      expect(content, `${file}: missing calc-split-grid`).toContain(
        "calc-split-grid"
      );
      expect(
        content,
        `${file}: legacy 50/50 sm:grid-cols-2 section layout detected`
      ).not.toMatch(/<section[^>]*sm:grid-cols-2/);
    }
  });

  it("uses shared CalculatorFormCard and CalculatorResultPanel across every calculator page", () => {
    for (const file of calculatorPages) {
      const content = read(`src/pages/calculadoras/${file}`);
      expect(content, `${file}: missing CalculatorFormCard`).toContain(
        "<CalculatorFormCard"
      );
      expect(content, `${file}: missing CalculatorResultPanel`).toContain(
        "<CalculatorResultPanel"
      );
      expect(content, `${file}: missing CalculatorHero`).toContain(
        "<CalculatorHero"
      );
    }
  });
});
