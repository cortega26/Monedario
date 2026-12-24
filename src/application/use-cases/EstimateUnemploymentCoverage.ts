import type { EconomicParameters } from "@/domain/economic/EconomicParameters";

/** Ley 19.728 art. 15: la última tasa rige para el sexto giro y los que siguen,
 * hasta agotar el saldo. */
const PAYOUT_RATES = [0.7, 0.6, 0.45, 0.4, 0.35, 0.3] as const;
/** Un último giro de hasta el 20% del anterior se paga junto con ese (art. 15). */
const MERGED_LAST_PAYOUT_SHARE = 0.2;
/** Más giros que estos indican un saldo mal escrito para ese sueldo. */
const MAX_PAYOUTS = 60;
/** Ley 19.728 art. 9: la cuenta individual recibe aportes por hasta 11 años. */
const MAX_CIC_CONTRIBUTION_MONTHS = 132;

const DEFAULT_MONTHLY_TAXABLE_CAP_UF = 135.2;

const CIC_CONTRIBUTION_RATES = {
  indefinido: 0.022,
  "casa-particular": 0.022,
  "plazo-fijo": 0.028,
} as const;

const SOLIDARITY_FUND_CONTRIBUTION_RATES = {
  indefinido: 0.008,
  "casa-particular": 0.008,
  "plazo-fijo": 0.002,
} as const;

const CIC_MINIMUM_CONTRIBUTIONS = {
  indefinido: 10,
  "casa-particular": 10,
  "plazo-fijo": 5,
} as const;

const SOLIDARITY_FUND_REFERENCE = {
  label:
    "Superintendencia de Pensiones - valores del Fondo de Cesantía Solidario vigentes 2026-03",
  url: "https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9925.html",
  validUntil: "2027-02-28",
} as const;

/** Pagos ordinarios del Fondo Solidario: [tasa, valor superior, valor inferior].
 * Ley 19.728 art. 25; misma fuente y vigencia que SOLIDARITY_FUND_REFERENCE. */
const SOLIDARITY_FUND_OPEN_ENDED_PAYMENTS = [
  [0.7, 1_004_003, 301_201],
  [0.6, 860_574, 258_171],
  [0.45, 645_429, 193_629],
  [0.4, 573_718, 172_115],
  [0.35, 502_002, 150_602],
] as const;
const SOLIDARITY_FUND_PAYMENTS = {
  indefinido: SOLIDARITY_FUND_OPEN_ENDED_PAYMENTS,
  "casa-particular": SOLIDARITY_FUND_OPEN_ENDED_PAYMENTS,
  "plazo-fijo": [
    [0.6, 860_574, 258_161],
    [0.4, 573_718, 172_115],
    [0.35, 502_002, 150_602],
    [0.3, 430_288, 129_085],
    [0.3, 430_288, 129_085],
  ],
} as const;

export type UnemploymentContractType = keyof typeof CIC_CONTRIBUTION_RATES;
export type UnemploymentBalanceSource = "provided" | "estimated";
export type SolidarityFundStatus =
  | "minimum-criteria-met"
  | "needs-more-contributions"
  | "ineligible-cause"
  | "sufficient-individual-balance"
  | "requires-continuity-check";

export interface UnemploymentCoverageInput {
  /** Promedio de las últimas 10 remuneraciones cotizadas (5 a plazo fijo). */
  grossSalary: number;
  contractType: UnemploymentContractType;
  terminationCause:
    "necesidad" | "vencimiento" | "liquidacion" | "renuncia" | "despido-culpa";
  monthsContributed: number;
  currentCicBalance?: number;
  lastThreeContinuousContributions?: boolean;
  economicParameters: Pick<EconomicParameters, "uf" | "afcTopes">;
}

export interface UnemploymentCoverageOutput {
  taxableCapClp: number;
  taxableSalaryClp: number;
  payoutBaseSalaryClp: number;
  balanceSource: UnemploymentBalanceSource;
  monthlyCicContribution: number;
  monthlySolidarityContribution: number;
  cicContributionRatePercent: number;
  solidarityFundContributionRatePercent: number;
  estimatedCicBalance: number;
  minimumContributionsRequired: number;
  meetsMinimumContributions: boolean;
  eligibleForSolidarityFund: boolean;
  solidarityFundStatus: SolidarityFundStatus;
  solidarityFundMinimumContributionsRequired: number;
  solidarityFundReference: {
    label: string;
    url: string;
    validUntil: string;
  };
  assumptions: string[];
  payouts: number[];
  payoutRates: number[];
  monthsCovered: number;
  totalCoverage: number;
}

function assertInput(input: UnemploymentCoverageInput): void {
  if (!Number.isFinite(input.grossSalary) || input.grossSalary <= 0) {
    throw new Error("grossSalary must be a finite number greater than 0.");
  }
  if (
    !Number.isFinite(input.monthsContributed) ||
    input.monthsContributed < 0
  ) {
    throw new Error("monthsContributed must be a finite number >= 0.");
  }
  if (
    input.currentCicBalance !== undefined &&
    (!Number.isFinite(input.currentCicBalance) || input.currentCicBalance < 0)
  ) {
    throw new Error("currentCicBalance must be a finite number >= 0.");
  }
  if (
    !Number.isFinite(input.economicParameters.uf) ||
    input.economicParameters.uf <= 0
  ) {
    throw new Error(
      "economicParameters.uf must be a finite number greater than 0."
    );
  }
}

function payoutsUntilBalanceRunsOut(balance: number, salary: number) {
  const payouts: number[] = [];
  const payoutRates: number[] = [];
  let remaining = balance;
  // Un saldo menor que un peso es residuo de coma flotante.
  while (remaining >= 1) {
    const rate = PAYOUT_RATES[payouts.length] ?? PAYOUT_RATES.at(-1)!;
    const payout = Math.min(salary * rate, remaining);
    const previous = payouts.at(-1);
    if (
      previous !== undefined &&
      payout === remaining &&
      payout <= previous * MERGED_LAST_PAYOUT_SHARE
    ) {
      payouts[payouts.length - 1] = previous + payout;
      break;
    }
    if (payouts.length === MAX_PAYOUTS) {
      throw new RangeError("currentCicBalance is too high for grossSalary.");
    }
    payouts.push(payout);
    payoutRates.push(rate);
    remaining -= payout;
  }
  return { payouts, payoutRates };
}

/** Total que pagaría el Fondo Solidario en sus cinco giros ordinarios. */
function solidarityFundTotal(
  contractType: UnemploymentContractType,
  salary: number
): number {
  return SOLIDARITY_FUND_PAYMENTS[contractType].reduce(
    (total, [rate, upper, lower]) =>
      total + Math.min(Math.max(salary * rate, lower), upper),
    0
  );
}

export function estimateUnemploymentCoverage(
  input: UnemploymentCoverageInput
): UnemploymentCoverageOutput {
  assertInput(input);

  const taxableCapUf =
    input.economicParameters.afcTopes?.monthlyTaxableCapUf ??
    DEFAULT_MONTHLY_TAXABLE_CAP_UF;
  const taxableCapClp = taxableCapUf * input.economicParameters.uf;
  const taxableSalaryClp = Math.min(input.grossSalary, taxableCapClp);
  const monthlyCicContribution =
    taxableSalaryClp * CIC_CONTRIBUTION_RATES[input.contractType];
  const monthlySolidarityContribution =
    taxableSalaryClp * SOLIDARITY_FUND_CONTRIBUTION_RATES[input.contractType];
  const balanceSource: UnemploymentBalanceSource =
    input.currentCicBalance === undefined ? "estimated" : "provided";

  const estimatedCicBalance =
    input.currentCicBalance ??
    monthlyCicContribution *
      Math.min(input.monthsContributed, MAX_CIC_CONTRIBUTION_MONTHS);

  const minimumContributionsRequired =
    CIC_MINIMUM_CONTRIBUTIONS[input.contractType];
  const meetsMinimumContributions =
    input.monthsContributed >= minimumContributionsRequired;
  const eligibleCauses: UnemploymentCoverageInput["terminationCause"][] = [
    "necesidad",
    "vencimiento",
    "liquidacion",
  ];
  const meetsSolidarityFundMinimumContributions = input.monthsContributed >= 10;
  const causeEligible = eligibleCauses.includes(input.terminationCause);
  const continuityConfirmed =
    input.lastThreeContinuousContributions === undefined
      ? null
      : input.lastThreeContinuousContributions;

  let solidarityFundStatus: SolidarityFundStatus;
  if (!causeEligible) {
    solidarityFundStatus = "ineligible-cause";
  } else if (!meetsSolidarityFundMinimumContributions) {
    solidarityFundStatus = "needs-more-contributions";
  } else if (
    // Art. 24 letra c): el saldo individual debe ser insuficiente para pagar
    // los giros que entregaría el fondo.
    estimatedCicBalance >=
    solidarityFundTotal(input.contractType, taxableSalaryClp)
  ) {
    solidarityFundStatus = "sufficient-individual-balance";
  } else if (continuityConfirmed !== true) {
    solidarityFundStatus = "requires-continuity-check";
  } else {
    solidarityFundStatus = "minimum-criteria-met";
  }

  const eligibleForSolidarityFund =
    solidarityFundStatus === "minimum-criteria-met";

  const { payouts, payoutRates } = payoutsUntilBalanceRunsOut(
    estimatedCicBalance,
    taxableSalaryClp
  );

  const totalCoverage = payouts.reduce((acc, value) => acc + value, 0);
  const monthsCovered = payouts.length;
  const assumptions = [
    balanceSource === "provided"
      ? "Se usó el saldo CIC informado por la persona usuaria."
      : "Se estimó la CIC solo con cotizaciones que van a la cuenta individual, sin rentabilidad, comisiones, retiros previos ni ajustes AFC.",
    "Desde el sexto giro se paga el 30% hasta agotar el saldo, mientras sigas cesante. Si el último giro es de hasta el 20% del anterior, se pagan juntos.",
    "La cuenta individual recibe aportes por un máximo de 11 años en cada trabajo.",
    "La calculadora no estima montos del Fondo de Cesantía Solidario; solo revisa el filtro mínimo y referencia la tabla oficial vigente.",
  ];

  return {
    taxableCapClp,
    taxableSalaryClp,
    payoutBaseSalaryClp: taxableSalaryClp,
    balanceSource,
    monthlyCicContribution,
    monthlySolidarityContribution,
    cicContributionRatePercent:
      CIC_CONTRIBUTION_RATES[input.contractType] * 100,
    solidarityFundContributionRatePercent:
      SOLIDARITY_FUND_CONTRIBUTION_RATES[input.contractType] * 100,
    estimatedCicBalance,
    minimumContributionsRequired,
    meetsMinimumContributions,
    eligibleForSolidarityFund,
    solidarityFundStatus,
    solidarityFundMinimumContributionsRequired: 10,
    solidarityFundReference: { ...SOLIDARITY_FUND_REFERENCE },
    assumptions,
    payouts,
    payoutRates,
    monthsCovered,
    totalCoverage,
  };
}
