/**
 * Gráficos livianos para resultados de calculadoras (UX v2).
 *
 * Sin librerías ni canvas: barras HTML/CSS con los montos visibles como texto,
 * de modo que el gráfico sea legible para lectores de pantalla, imprimible y
 * respete el modo oscuro vía tokens. Las barras son decorativas (aria-hidden):
 * la información vive en el texto.
 */

export type ChartTone = "danger" | "success" | "accent" | "muted";

export interface ComparisonBarItem {
  label: string;
  value: number;
  tone: ChartTone;
}

export interface GrowthPoint {
  label: string;
  base: number;
  gain: number;
}

export interface StackedSegment {
  label: string;
  value: number;
  tone: ChartTone | "teal";
}

const TONE_CLASS: Record<ChartTone, string> = {
  danger: "bg-red-500/70",
  success: "bg-green-600/70",
  accent: "bg-accent",
  muted: "bg-border",
};

const STACKED_TONE_CLASS: Record<ChartTone | "teal", string> = {
  ...TONE_CLASS,
  teal: "bg-[var(--color-accent-2)]",
};

function safeRatio(value: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(1, value / max));
}

function toPercent(ratio: number): string {
  return `${(ratio * 100).toFixed(2)}%`;
}

export function buildComparisonBars(
  title: string,
  items: ComparisonBarItem[],
  format: (value: number) => string
): HTMLElement {
  const figure = document.createElement("figure");
  figure.className = "my-5";
  figure.dataset.chart = "comparison";

  const caption = document.createElement("figcaption");
  caption.className =
    "mb-3 text-xs font-bold tracking-wide text-muted uppercase";
  caption.textContent = title;
  figure.append(caption);

  const max = Math.max(0, ...items.map(item => Math.abs(item.value)));
  const list = document.createElement("ul");
  list.className = "space-y-3";

  for (const item of items) {
    const row = document.createElement("li");

    const header = document.createElement("div");
    header.className = "mb-1 flex items-baseline justify-between gap-3 text-sm";
    const label = document.createElement("span");
    label.className = "text-secondary";
    label.textContent = item.label;
    const value = document.createElement("span");
    value.className = "font-mono font-semibold text-foreground tabular-nums";
    value.textContent = format(item.value);
    header.append(label, value);

    const track = document.createElement("div");
    track.className =
      "h-2.5 w-full overflow-hidden rounded-full bg-surface-muted";
    track.setAttribute("aria-hidden", "true");
    const bar = document.createElement("div");
    bar.className = `h-full rounded-full ${TONE_CLASS[item.tone]}`;
    bar.style.width = toPercent(safeRatio(Math.abs(item.value), max));
    track.append(bar);

    row.append(header, track);
    list.append(row);
  }

  figure.append(list);
  return figure;
}

/**
 * Columnas apiladas (base + ganancia) por período. Pensado para mostrar cómo
 * crece un capital: la parte base en tono neutro y la ganancia en acento.
 * `summary` describe el gráfico en texto para tecnologías de asistencia; el
 * detalle numérico debe existir en una tabla visible de la página.
 */
export function buildGrowthColumns(
  title: string,
  points: GrowthPoint[],
  summary: string,
  legend: { base: string; gain: string } = {
    base: "Capital",
    gain: "Interés acumulado",
  }
): HTMLElement {
  const figure = document.createElement("figure");
  figure.className = "my-5";
  figure.dataset.chart = "growth";

  const caption = document.createElement("figcaption");
  caption.className =
    "mb-3 text-xs font-bold tracking-wide text-muted uppercase";
  caption.textContent = title;

  const description = document.createElement("p");
  description.className = "sr-only";
  description.textContent = summary;

  const max = Math.max(0, ...points.map(point => point.base + point.gain));
  const chart = document.createElement("div");
  chart.className = "flex h-40 items-end gap-px border-b border-border";
  chart.setAttribute("aria-hidden", "true");

  for (const point of points) {
    const column = document.createElement("div");
    column.className = "flex h-full min-w-0 flex-1 flex-col justify-end";
    column.title = point.label;

    const gain = document.createElement("div");
    gain.className = "w-full rounded-t-sm bg-accent";
    gain.style.height = toPercent(safeRatio(point.gain, max));

    const base = document.createElement("div");
    base.className = "w-full bg-border";
    base.style.height = toPercent(safeRatio(point.base, max));

    column.append(gain, base);
    chart.append(column);
  }

  const axis = document.createElement("div");
  axis.className = "mt-1 flex justify-between text-[11px] text-muted";
  axis.setAttribute("aria-hidden", "true");
  const first = document.createElement("span");
  first.textContent = points[0]?.label ?? "";
  const last = document.createElement("span");
  last.textContent = points[points.length - 1]?.label ?? "";
  axis.append(first, last);

  const legendRow = document.createElement("div");
  legendRow.className =
    "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted";
  legendRow.setAttribute("aria-hidden", "true");
  for (const [text, swatchClass] of [
    [legend.base, "bg-border"],
    [legend.gain, "bg-accent"],
  ] as const) {
    const item = document.createElement("span");
    item.className = "inline-flex items-center gap-1.5";
    const swatch = document.createElement("span");
    swatch.className = `inline-block h-2 w-2 rounded-full ${swatchClass}`;
    item.append(swatch, text);
    legendRow.append(item);
  }

  figure.append(caption, description, chart, axis, legendRow);
  return figure;
}

/**
 * Barra apilada horizontal (composición 100%) con leyenda textual visible.
 * Pensada para mostrar cómo se distribuye un monto total (ej. bruto →
 * líquido + descuentos, boleta → líquido + retención, crédito → capital +
 * intereses). Las barras son decorativas (aria-hidden): toda la información
 * vive en la leyenda textual.
 */
export function buildStackedCompositionBar(
  title: string,
  segments: StackedSegment[],
  format: (value: number) => string
): HTMLElement {
  const figure = document.createElement("figure");
  figure.className = "my-4";
  figure.dataset.chart = "stacked";

  const caption = document.createElement("figcaption");
  caption.className =
    "mb-2 text-xs font-bold tracking-wide text-muted uppercase";
  caption.textContent = title;

  const positive = segments.filter(
    seg => Number.isFinite(seg.value) && seg.value > 0
  );
  const total = positive.reduce((acc, seg) => acc + seg.value, 0);

  const track = document.createElement("div");
  track.className =
    "flex h-3 w-full gap-px overflow-hidden rounded-full bg-surface-muted";
  track.setAttribute("aria-hidden", "true");

  const legend = document.createElement("ul");
  legend.className = "mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs";

  for (const seg of positive) {
    const ratio = safeRatio(seg.value, total);
    const slice = document.createElement("div");
    slice.className = `h-full transition-[width] duration-300 ${STACKED_TONE_CLASS[seg.tone]}`;
    slice.style.width = toPercent(ratio);
    slice.title = `${seg.label}: ${format(seg.value)} (${(ratio * 100).toFixed(1)}%)`;
    track.append(slice);

    const item = document.createElement("li");
    item.className = "inline-flex items-center gap-1.5 text-secondary";
    const swatch = document.createElement("span");
    swatch.className = `inline-block h-2 w-2 shrink-0 rounded-full ${STACKED_TONE_CLASS[seg.tone]}`;
    swatch.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.className = "tabular-nums";
    text.textContent = `${seg.label} ${(ratio * 100).toFixed(1)}%`;
    item.append(swatch, text);
    legend.append(item);
  }

  figure.append(caption, track, legend);
  return figure;
}
