import {
  parseDepositField,
  depositUnits,
  formatDepositCLP,
} from "@/application/use-cases/CalculateTermDeposit";

export const depositFields = ["monto-dap", "plazo-dias", "tasa-tir"] as const;
export function parseDepositScenario(raw: unknown) {
  if (
    !raw ||
    typeof raw !== "object" ||
    Array.isArray(raw) ||
    Object.keys(raw).length !== depositFields.length
  )
    return null;
  const fields = raw as Record<string, string>;
  for (const key of depositFields) {
    const value = fields[key];
    if (
      !Object.hasOwn(fields, key) ||
      typeof value !== "string" ||
      /\p{Cc}/u.test(value)
    )
      return null;
  }
  const amount = parseDepositField("amount", fields["monto-dap"]);
  const termDays = parseDepositField("termDays", fields["plazo-dias"]);
  const annualRatePercent = parseDepositField(
    "annualRatePercent",
    fields["tasa-tir"]
  );
  return amount === null || termDays === null || annualRatePercent === null
    ? null
    : { amount, termDays, annualRatePercent };
}
export function depositSummary(r: ReturnType<typeof depositUnits>) {
  return [
    { label: "Monto al vencimiento", value: formatDepositCLP(r.total) },
    {
      label: "Interés pagado al vencimiento",
      value: formatDepositCLP(r.interest),
    },
  ];
}
export function currentDepositSummary(raw: unknown) {
  const input = parseDepositScenario(raw);
  return input ? depositSummary(depositUnits(input)) : null;
}
