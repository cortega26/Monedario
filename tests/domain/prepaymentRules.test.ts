import { describe, expect, it } from "vitest";
import {
  maxPrepaymentCommission,
  requiresCreditorConsent,
} from "@/domain/credit/prepaymentRules";

describe("prepago: límites de la Ley 18.010 art. 10", () => {
  const base = { prepaidPrincipal: 1_000_000, monthlyRateDecimal: 0.01 };

  it("limita la comisión a un mes de intereses, o mes y medio si es reajustable", () => {
    expect(maxPrepaymentCommission({ ...base, isIndexed: false })).toBe(10_000);
    expect(maxPrepaymentCommission({ ...base, isIndexed: true })).toBe(15_000);
  });

  it("exige consentimiento solo bajo el 10 % del saldo", () => {
    expect(requiresCreditorConsent(999_999, 10_000_000)).toBe(true);
    expect(requiresCreditorConsent(1_000_000, 10_000_000)).toBe(false);
  });
});
