import { calculateAnnualIncomeTax } from "@/domain/taxation/TaxEngine";
import {
  calculateIndependentContributions,
  type HonorariosCoverage,
  type IndependentContributionsOutput,
} from "@/domain/taxation/independentContributions";
import type { TaxYearParameters } from "@/domain/taxation/TaxYearParameters";

export type SueldosBaseMode = "declarada" | "estimada";

export interface OperacionRentaInput {
  /**
   * Renta Total Neta Pagada por sueldos (certificado de rentas del empleador o
   * F22 precargado): remuneraciones imponibles menos cotizaciones
   * previsionales. Nunca el sueldo bruto.
   */
  sueldosRentaNeta: number;
  /** Trazabilidad: si la base de sueldos es declarada o estimada desde bruto. */
  sueldosBaseMode: SueldosBaseMode;
  honorariosBrutos: number;
  arriendos: number;
  impuestoUnicoRetenido: number;
  /** Retenciones y PPM de honorarios. Primero pagan cotizaciones. */
  ppmHonorarios: number;
  /** Cobertura elegida en el F22; sin opción expresa rige la total. */
  honorariosCoverage: HonorariosCoverage;
  /** 10% más comisión de la AFP, en puntos porcentuales. */
  afpRatePercent: number;
  apvRegimenB: number;
  interesesHipotecarios: number;
  /** Parámetros fiscales congelados del año tributario. */
  taxYear: TaxYearParameters;
}

export interface OperacionRentaOutput {
  sueldosRentaNeta: number;
  sueldosBaseMode: SueldosBaseMode;
  taxYear: number;
  commercialYear: number;
  rentaNetaHonorarios: number;
  gastosPresuntos: number;
  arriendos: number;
  rentaNetaGlobal: number;
  apvAplicado: number;
  apvCap: number;
  interesesAplicados: number;
  interesesCap: number;
  /** Porcentaje deducible según la renta bruta anual (art. 55 bis), 0 a 1. */
  interesesPorcentaje: number;
  totalDeducciones: number;
  baseImponibleIGC: number;
  igcCalculado: number;
  tasaMarginal: number;
  impuestoUnicoRetenido: number;
  ppmHonorarios: number;
  cotizacionesHonorarios: IndependentContributionsOutput;
  /** Retención de honorarios que queda tras pagar cotizaciones. */
  ppmDisponible: number;
  totalCreditosRetenciones: number;
  saldoFinal: number;
  esDevolución: boolean;
  montoDevolución: number;
  montoPago: number;
}

function assertInput(input: OperacionRentaInput): void {
  if (!Number.isFinite(input.sueldosRentaNeta) || input.sueldosRentaNeta < 0) {
    throw new Error("sueldosRentaNeta debe ser un número mayor o igual a 0.");
  }
  if (!Number.isFinite(input.honorariosBrutos) || input.honorariosBrutos < 0) {
    throw new Error("honorariosBrutos debe ser un número mayor o igual a 0.");
  }
  if (!Number.isFinite(input.arriendos) || input.arriendos < 0) {
    throw new Error("arriendos debe ser un número mayor o igual a 0.");
  }
  if (input.sueldosRentaNeta + input.honorariosBrutos + input.arriendos <= 0) {
    throw new Error("Debes ingresar al menos una fuente de ingreso.");
  }
  if (
    input.sueldosBaseMode !== "declarada" &&
    input.sueldosBaseMode !== "estimada"
  ) {
    throw new Error("sueldosBaseMode debe ser 'declarada' o 'estimada'.");
  }
  if (!Number.isFinite(input.taxYear.uta) || input.taxYear.uta <= 0) {
    throw new Error("Parámetro UTA inválido.");
  }
  if (
    !Number.isFinite(input.taxYear.ufDecember) ||
    input.taxYear.ufDecember <= 0
  ) {
    throw new Error("Parámetro UF de diciembre inválido.");
  }
}

/**
 * Imponible anual aproximado que ya cotizó como dependiente: la renta neta
 * viene sin AFP, salud (7%) ni cesantía (0,6%). Solo se usa para saber cuánto
 * tope imponible queda para los honorarios.
 */
function estimateDependentTaxableIncome(
  netIncome: number,
  afpRatePercent: number
): number {
  return netIncome / (1 - (afpRatePercent / 100 + 0.07 + 0.006));
}

/**
 * Parte de los intereses hipotecarios que se puede rebajar (LIR art. 55 bis):
 * completa bajo 90 UTA de renta bruta, decreciente hasta 150 UTA y nula sobre
 * ese monto.
 */
export function mortgageInterestDeductibleShare(
  grossAnnualIncome: number,
  uta: number
): number {
  const incomeInUta = grossAnnualIncome / uta;
  if (incomeInUta < 90) return 1;
  if (incomeInUta > 150) return 0;
  return Math.max(0, (250 - 1.667 * incomeInUta) / 100);
}

export function simulateOperacionRenta(
  input: OperacionRentaInput
): OperacionRentaOutput {
  assertInput(input);

  // UTA congelada del año tributario (cierre del año comercial). La tabla IGC
  // usa la misma estructura progresiva del impuesto único mensual pero en UTA.
  const { uta, ufDecember } = input.taxYear;

  // Gastos presuntos de honorarios: 30% del bruto, tope 15 UTA (DL 824 art. 50)
  const topeGastosPresuntos = 15 * uta;
  const gastosPresuntos = Math.min(
    input.honorariosBrutos * 0.3,
    topeGastosPresuntos
  );
  const rentaNetaHonorarios = Math.max(
    0,
    input.honorariosBrutos - gastosPresuntos
  );

  const rentaNetaGlobal =
    input.sueldosRentaNeta + rentaNetaHonorarios + input.arriendos;

  // APV Régimen B: reduce la base imponible, tope 600 UF de diciembre del año
  // comercial (DL 824 art. 42 bis)
  const apvCap = 600 * ufDecember;
  const apvAplicado = Math.min(Math.max(0, input.apvRegimenB), apvCap);

  // Intereses hipotecarios: tope 8 UTA, reducido según la renta bruta. El SII
  // la define como las rentas del F22 menos el APV (código 765).
  const interesesCap = 8 * uta;
  const interesesPorcentaje = mortgageInterestDeductibleShare(
    rentaNetaGlobal - apvAplicado,
    uta
  );
  const interesesAplicados =
    Math.min(Math.max(0, input.interesesHipotecarios), interesesCap) *
    interesesPorcentaje;

  const totalDeducciones = apvAplicado + interesesAplicados;
  const baseImponibleIGC = Math.max(0, rentaNetaGlobal - totalDeducciones);

  const igcResult = calculateAnnualIncomeTax({
    taxableIncome: baseImponibleIGC,
    uta,
  });

  const igcCalculado = igcResult.taxAmount;
  const tasaMarginal = igcResult.marginalRate;

  const impuestoUnicoRetenido = Math.max(0, input.impuestoUnicoRetenido);
  const ppmHonorarios = Math.max(0, input.ppmHonorarios);

  // La retención de honorarios paga cotizaciones "con preeminencia a otro
  // cobro, imputación o pago" (DL 3.500 art. 92 F). Solo el resto es crédito.
  const cotizacionesHonorarios = calculateIndependentContributions({
    grossFees: input.honorariosBrutos,
    withheld: ppmHonorarios,
    coverage: input.honorariosCoverage,
    afpRatePercent: input.afpRatePercent,
    dependentTaxableIncome: estimateDependentTaxableIncome(
      input.sueldosRentaNeta,
      input.afpRatePercent
    ),
    taxYear: input.taxYear,
  });
  const ppmDisponible = cotizacionesHonorarios.remainingWithholding;
  const totalCreditosRetenciones = impuestoUnicoRetenido + ppmDisponible;

  // Saldo positivo = pago adicional; negativo = devolución
  const saldoFinal = igcCalculado - totalCreditosRetenciones;
  const esDevolución = saldoFinal < 0;

  return {
    sueldosRentaNeta: input.sueldosRentaNeta,
    sueldosBaseMode: input.sueldosBaseMode,
    taxYear: input.taxYear.taxYear,
    commercialYear: input.taxYear.commercialYear,
    rentaNetaHonorarios,
    gastosPresuntos,
    arriendos: input.arriendos,
    rentaNetaGlobal,
    apvAplicado,
    apvCap,
    interesesAplicados,
    interesesCap,
    interesesPorcentaje,
    totalDeducciones,
    baseImponibleIGC,
    igcCalculado,
    tasaMarginal,
    impuestoUnicoRetenido,
    ppmHonorarios,
    cotizacionesHonorarios,
    ppmDisponible,
    totalCreditosRetenciones,
    saldoFinal,
    esDevolución,
    montoDevolución: esDevolución ? Math.abs(saldoFinal) : 0,
    montoPago: !esDevolución ? saldoFinal : 0,
  };
}
