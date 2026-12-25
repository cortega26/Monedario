// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";

import {
  applyShareableFormSnapshot,
  buildFormattedShareSummary,
  buildShareableUrl,
  decodeHashToFormSnapshot,
  encodeFormSnapshotToHash,
  readShareableFormSnapshot,
} from "../../src/utils/calculatorUrlState";

function mountSampleForm(): HTMLElement {
  document.body.innerHTML = `
    <div id="calculator-form-card">
      <input id="saldo" value="5000000" />
      <input id="vacio" value="   " />
      <select id="plazo">
        <option value="12">12</option>
        <option value="24" selected>24</option>
      </select>
      <input type="radio" name="moneda" value="CLP" checked />
      <input type="radio" name="moneda" value="UF" />
      <input type="checkbox" id="seguro" checked />
      <div data-live-ignore>
        <input id="ignorado" value="999" />
      </div>
    </div>`;
  return document.getElementById("calculator-form-card")!;
}

describe("calculatorUrlState", () => {
  it("reads non-empty fields, checked radios and checkboxes while ignoring data-live-ignore", () => {
    const form = mountSampleForm();
    expect(readShareableFormSnapshot(form)).toEqual({
      saldo: "5000000",
      plazo: "24",
      "r:moneda": "CLP",
      "c:seguro": "1",
    });
  });

  it("round-trips form snapshots through the #m= hash fragment", () => {
    const original = {
      saldo: "5000000",
      "r:moneda": "UF",
      "c:seguro": "1",
    };
    const hash = encodeFormSnapshotToHash(original);
    expect(hash.startsWith("#m=")).toBe(true);
    expect(decodeHashToFormSnapshot(hash)).toEqual(original);
  });

  it("ignores unrelated hashes, empty payloads and prototype pollution keys", () => {
    expect(decodeHashToFormSnapshot("")).toBeNull();
    expect(decodeHashToFormSnapshot("#tabla-tramos")).toBeNull();
    expect(decodeHashToFormSnapshot("#m=")).toBeNull();
    expect(
      decodeHashToFormSnapshot("#m=__proto__=bad&constructor=bad&saldo=100")
    ).toEqual({ saldo: "100" });
  });

  it("builds a shareable URL in memory without adding empty hashes", () => {
    expect(
      buildShareableUrl("https://monedario.cl/calculadoras/prepago/#viejo", {
        saldo: "1000",
      })
    ).toBe("https://monedario.cl/calculadoras/prepago/#m=saldo=1000");

    expect(
      buildShareableUrl("https://monedario.cl/calculadoras/prepago/", {})
    ).toBe("https://monedario.cl/calculadoras/prepago/");
  });

  it("applies a decoded snapshot back into inputs, selects, radios and checkboxes", () => {
    const form = mountSampleForm();
    const applied = applyShareableFormSnapshot(form, {
      saldo: "2500000",
      plazo: "12",
      "r:moneda": "UF",
      "c:seguro": "0",
      noexiste: "1",
    });

    expect(applied).toBe(4);
    expect((document.getElementById("saldo") as HTMLInputElement).value).toBe(
      "2500000"
    );
    expect((document.getElementById("plazo") as HTMLSelectElement).value).toBe(
      "12"
    );
    expect(
      document.querySelector<HTMLInputElement>("input[value='UF']")!.checked
    ).toBe(true);
    expect(
      (document.getElementById("seguro") as HTMLInputElement).checked
    ).toBe(false);
  });

  it("formats a clean summary for sharing", () => {
    expect(
      buildFormattedShareSummary(
        "Prepago crédito: ahorro neto $450.000",
        "https://monedario.cl/calculadoras/prepago-credito/#m=saldo=5000000"
      )
    ).toContain("Prepago crédito: ahorro neto $450.000");
  });
});
