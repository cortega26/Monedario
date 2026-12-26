// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";

import {
  buildComparisonBars,
  buildGrowthColumns,
  buildStackedCompositionBar,
} from "../../src/utils/calculatorCharts";

const fmt = (n: number) => `$${Math.round(n)}`;

describe("buildComparisonBars", () => {
  it("renders visible labels and values with widths relative to the max", () => {
    const figure = buildComparisonBars(
      "Intereses",
      [
        { label: "Sin prepago", value: 200, tone: "danger" },
        { label: "Con prepago", value: 50, tone: "success" },
        { label: "Negativo", value: -100, tone: "muted" },
      ],
      fmt
    );

    expect(figure.tagName).toBe("FIGURE");
    expect(figure.querySelector("figcaption")?.textContent).toBe("Intereses");
    expect(figure.textContent).toContain("Sin prepago");
    expect(figure.textContent).toContain("$200");
    expect(figure.textContent).toContain("$-100");

    const bars = Array.from(
      figure.querySelectorAll<HTMLElement>("[aria-hidden='true'] > div")
    );
    expect(bars.map(bar => bar.style.width)).toEqual([
      "100.00%",
      "25.00%",
      "50.00%",
    ]);
    expect(bars[0].className).toContain("bg-red-500/70");
    expect(bars[1].className).toContain("bg-green-600/70");
  });

  it("renders zero-width bars when every value is zero or invalid", () => {
    const figure = buildComparisonBars(
      "Vacío",
      [
        { label: "Cero", value: 0, tone: "accent" },
        { label: "NaN", value: Number.NaN, tone: "accent" },
      ],
      fmt
    );
    const widths = Array.from(
      figure.querySelectorAll<HTMLElement>("[aria-hidden='true'] > div")
    ).map(bar => bar.style.width);
    expect(widths).toEqual(["0.00%", "0.00%"]);
  });
});

describe("buildGrowthColumns", () => {
  it("stacks base and gain per point and exposes a text summary", () => {
    const figure = buildGrowthColumns(
      "Crecimiento",
      [
        { label: "Año 1", base: 100, gain: 0 },
        { label: "Año 2", base: 100, gain: 100 },
      ],
      "Pasa de $100 a $200"
    );

    expect(figure.querySelector(".sr-only")?.textContent).toBe(
      "Pasa de $100 a $200"
    );
    const columns = figure.querySelectorAll<HTMLElement>(
      "[aria-hidden='true'].flex.h-40 > div"
    );
    expect(columns).toHaveLength(2);
    const [gain2, base2] = Array.from(
      columns[1].children
    ) as HTMLElement[];
    expect(gain2.style.height).toBe("50.00%");
    expect(base2.style.height).toBe("50.00%");
    expect(columns[0].title).toBe("Año 1");
    expect(figure.textContent).toContain("Año 1");
    expect(figure.textContent).toContain("Año 2");
    expect(figure.textContent).toContain("Interés acumulado");
  });

  it("handles an empty series without throwing", () => {
    const figure = buildGrowthColumns("Vacío", [], "Sin datos", {
      base: "Base",
      gain: "Ganancia",
    });
    expect(figure.textContent).toContain("Ganancia");
  });
});

describe("buildStackedCompositionBar", () => {
  it("renders proportional segments and percentage legend for positive values", () => {
    const figure = buildStackedCompositionBar(
      "Composición",
      [
        { label: "Líquido", value: 840, tone: "teal" },
        { label: "Retención", value: 160, tone: "accent" },
        { label: "Cero", value: 0, tone: "muted" },
      ],
      fmt
    );

    expect(figure.dataset.chart).toBe("stacked");
    expect(figure.textContent).toContain("Líquido 84.0%");
    expect(figure.textContent).toContain("Retención 16.0%");
    expect(figure.textContent).not.toContain("Cero");

    const slices = Array.from(
      figure.querySelectorAll<HTMLElement>("[aria-hidden='true'] > div")
    );
    expect(slices.map(s => s.style.width)).toEqual(["84.00%", "16.00%"]);
  });
});
