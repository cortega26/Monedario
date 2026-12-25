// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  applyPresetValues,
  bindCalculatorPresets,
  bindLiveRecalc,
  createCompletionGuard,
  parsePresetValues,
} from "../../src/utils/calculatorLive";

function mountForm(): HTMLElement {
  document.body.innerHTML = `
    <div id="form">
      <input id="saldo" />
      <select id="tasa"><option value="1">1</option><option value="2">2</option></select>
      <input type="radio" name="moneda" value="CLP" checked />
      <input type="radio" name="moneda" value="UF" />
      <input id="ignored" data-live-ignore />
      <button id="btn" type="button">Calcular</button>
    </div>
    <div id="presets">
      <button data-calculator-preset='{"saldo":"500","tasa":"2","@moneda":"UF"}'>A</button>
      <button data-calculator-preset='{"saldo":"900"}'>B</button>
    </div>`;
  return document.getElementById("form")!;
}

describe("bindLiveRecalc", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("debounces field changes into one silent live run", () => {
    const form = mountForm();
    const run = vi.fn();
    bindLiveRecalc(form, run, 300);

    const saldo = document.getElementById("saldo")!;
    saldo.dispatchEvent(new Event("input", { bubbles: true }));
    saldo.dispatchEvent(new Event("input", { bubbles: true }));
    vi.advanceTimersByTime(299);
    expect(run).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(run).toHaveBeenCalledTimes(1);
    expect(run).toHaveBeenCalledWith({ silent: true, trigger: "live" });
  });

  it("ignores non-field targets and opted-out fields", () => {
    const form = mountForm();
    const run = vi.fn();
    bindLiveRecalc(form, run, 100);

    document
      .getElementById("btn")!
      .dispatchEvent(new Event("input", { bubbles: true }));
    document
      .getElementById("ignored")!
      .dispatchEvent(new Event("input", { bubbles: true }));
    vi.advanceTimersByTime(200);
    expect(run).not.toHaveBeenCalled();
  });

  it("stops listening and cancels pending runs on dispose", () => {
    const form = mountForm();
    const run = vi.fn();
    const dispose = bindLiveRecalc(form, run, 100);

    const saldo = document.getElementById("saldo")!;
    saldo.dispatchEvent(new Event("change", { bubbles: true }));
    dispose();
    vi.advanceTimersByTime(200);
    saldo.dispatchEvent(new Event("input", { bubbles: true }));
    vi.advanceTimersByTime(200);
    expect(run).not.toHaveBeenCalled();
  });
});

describe("presets", () => {
  it("parses JSON objects and rejects malformed payloads", () => {
    expect(parsePresetValues('{"a":1,"b":"x"}')).toEqual({ a: "1", b: "x" });
    expect(parsePresetValues("[1,2]")).toEqual({});
    expect(parsePresetValues("null")).toEqual({});
    expect(parsePresetValues("{bad")).toEqual({});
    expect(parsePresetValues(undefined)).toEqual({});
  });

  it("applies ids and radio groups and reports missing fields", () => {
    const form = mountForm();
    const missing = applyPresetValues(form, {
      saldo: "1000",
      tasa: "2",
      "@moneda": "UF",
      noexiste: "1",
      "@grupo": "x",
    });
    expect((document.getElementById("saldo") as HTMLInputElement).value).toBe(
      "1000"
    );
    expect((document.getElementById("tasa") as HTMLSelectElement).value).toBe(
      "2"
    );
    expect(
      document.querySelector<HTMLInputElement>("input[value='UF']")!.checked
    ).toBe(true);
    expect(missing).toEqual(["noexiste", "@grupo"]);
  });

  it("applies a preset on click, marks it pressed and notifies", () => {
    const form = mountForm();
    const presets = document.getElementById("presets")!;
    const onApplied = vi.fn();
    const dispose = bindCalculatorPresets(presets, form, onApplied);

    const [first, second] = Array.from(presets.querySelectorAll("button"));
    first.click();
    expect((document.getElementById("saldo") as HTMLInputElement).value).toBe(
      "500"
    );
    expect(first.getAttribute("aria-pressed")).toBe("true");
    expect(second.getAttribute("aria-pressed")).toBe("false");
    expect(onApplied).toHaveBeenCalledWith({
      saldo: "500",
      tasa: "2",
      "@moneda": "UF",
    });

    second.click();
    expect(first.getAttribute("aria-pressed")).toBe("false");
    expect(second.getAttribute("aria-pressed")).toBe("true");

    dispose();
    first.click();
    expect(onApplied).toHaveBeenCalledTimes(2);
  });
});

describe("createCompletionGuard", () => {
  it("always counts explicit actions but only the first live completion", () => {
    const shouldTrack = createCompletionGuard();
    expect(shouldTrack("live")).toBe(true);
    expect(shouldTrack("live")).toBe(false);
    expect(shouldTrack("manual")).toBe(true);
    expect(shouldTrack("preset")).toBe(true);
    expect(shouldTrack("live")).toBe(false);
  });

  it("does not count live runs after an explicit completion", () => {
    const shouldTrack = createCompletionGuard();
    expect(shouldTrack("manual")).toBe(true);
    expect(shouldTrack("live")).toBe(false);
  });
});
