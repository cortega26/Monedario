import { describe, expect, it } from "vitest";
import { estimateFiniquito } from "@/application/use-cases/EstimateFiniquito";
import {
  finiquitoInitialExampleInput,
  finiquitoWorkedExample,
} from "@/application/use-cases/EstimateFiniquito.methodology";

describe("estimateFiniquito", () => {
  it("estimates years of service, substitute notice and proportional vacation", () => {
    const result = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 4,
      additionalMonthsWorked: 7,
      pendingSalaryDays: 12,
      monthsSinceLastVacationCycle: 8,
      additionalVacationDaysWorked: 15,
      terminationDate: "2026-11-30",
      terminationCause: "necesidad",
      noticeGiven: false,
    });

    expect(result.serviceYearsCounted).toBe(5);
    expect(result.cappedServiceYears).toBe(5);
    expect(result.pendingSalaryAmount).toBe(360000);
    // 10,625 hábiles desde el 1-12-2026: suman 4 de fin de semana y el 8-12.
    expect(result.vacationWorkingDays).toBe(10.625);
    expect(result.vacationNonWorkingDays).toBe(5);
    expect(result.proportionalVacationAmount).toBeCloseTo(468750, 6);
    expect(result.yearsOfServiceIndemnity).toBe(4500000);
    expect(result.substituteNoticeIndemnity).toBe(900000);
    // No judicial cause → no surcharge, no gratificación
    expect(result.art168SurchargePercent).toBe(0);
    expect(result.art168SurchargeAmount).toBe(0);
    expect(result.gratificacionProporcionalAmount).toBe(0);
    expect(result.totalEstimate).toBeCloseTo(6228750, 6);
  });

  it("applies the 11-year cap and removes legal indemnities when the cause does not qualify", () => {
    const result = estimateFiniquito({
      monthlySalary: 1200000,
      yearsWorked: 14,
      additionalMonthsWorked: 2,
      monthsSinceLastVacationCycle: 3,
      terminationDate: "2026-11-30",
      terminationCause: "renuncia",
      noticeGiven: false,
    });

    expect(result.serviceYearsCounted).toBe(14);
    expect(result.cappedServiceYears).toBe(11);
    expect(result.yearsOfServiceIndemnity).toBe(0);
    expect(result.substituteNoticeIndemnity).toBe(0);
    // 3,75 hábiles entre el martes 1 y el viernes 4: sin días inhábiles.
    expect(result.proportionalVacationAmount).toBeCloseTo(150000, 6);
  });

  it("marks judicial cases for professional review while keeping a base estimate", () => {
    const result = estimateFiniquito({
      monthlySalary: 1000000,
      yearsWorked: 2,
      additionalMonthsWorked: 6,
      terminationCause: "judicial",
      noticeGiven: true,
    });

    expect(result.compensationProfile.appliesYearsOfService).toBe(true);
    expect(result.compensationProfile.appliesSubstituteNotice).toBe(false);
    expect(result.compensationProfile.requiresProfessionalReview).toBe(true);
    // 6 meses exactos no suman año (fracción debe ser SUPERIOR a 6, art. 163).
    expect(result.serviceYearsCounted).toBe(2);
    expect(result.yearsOfServiceIndemnity).toBe(2000000);
  });

  // ── TD-0109: art. 168 CT vigente (recargo por causal declarada) ─────────
  it("art. 168: improcedente art. 161 → 30% de recargo", () => {
    const result = estimateFiniquito({
      monthlySalary: 800000,
      yearsWorked: 2,
      terminationCause: "judicial",
      noticeGiven: true,
      judicialDeclarationType: "improcedente-161",
    });

    expect(result.art168SurchargePercent).toBe(0.3);
    expect(result.yearsOfServiceIndemnity).toBe(1600000);
    expect(result.art168SurchargeAmount).toBe(480000);
    expect(result.compensationProfile.requiresProfessionalReview).toBe(true);
  });

  it("art. 168: injustificada art. 159 o sin causal → 50% de recargo", () => {
    const result = estimateFiniquito({
      monthlySalary: 1000000,
      yearsWorked: 4,
      additionalMonthsWorked: 7,
      terminationCause: "judicial",
      noticeGiven: false,
      judicialDeclarationType: "injustificada-159",
    });

    expect(result.serviceYearsCounted).toBe(5);
    expect(result.art168SurchargePercent).toBe(0.5);
    expect(result.yearsOfServiceIndemnity).toBe(5000000);
    expect(result.art168SurchargeAmount).toBe(2500000);
  });

  it("art. 168: indebida art. 160 → 80% de recargo", () => {
    const result = estimateFiniquito({
      monthlySalary: 1200000,
      yearsWorked: 8,
      terminationCause: "judicial",
      noticeGiven: true,
      judicialDeclarationType: "indebida-160",
    });

    expect(result.art168SurchargePercent).toBe(0.8);
    expect(result.yearsOfServiceIndemnity).toBe(9600000);
    expect(result.art168SurchargeAmount).toBe(7680000);
  });

  it("art. 168: sin tipo de declaración no se estima recargo", () => {
    const result = estimateFiniquito({
      monthlySalary: 1000000,
      yearsWorked: 5,
      terminationCause: "judicial",
      noticeGiven: true,
    });

    expect(result.art168SurchargePercent).toBe(0);
    expect(result.art168SurchargeAmount).toBe(0);
  });

  it("non-judicial cause has zero art. 168 surcharge", () => {
    const result = estimateFiniquito({
      monthlySalary: 1000000,
      yearsWorked: 10,
      terminationCause: "necesidad",
      noticeGiven: false,
    });

    expect(result.art168SurchargePercent).toBe(0);
    expect(result.art168SurchargeAmount).toBe(0);
  });

  // ── TD-0109: tope 90 UF (art. 172) ──────────────────────────────────────
  it("FIN-01: topa la base de las indemnizaciones a 90 UF", () => {
    const ufValue = 40000; // 90 UF = 3.600.000
    const result = estimateFiniquito({
      monthlySalary: 5000000,
      ufValue,
      yearsWorked: 10,
      terminationCause: "necesidad",
      noticeGiven: false,
    });

    expect(result.baseSalaryCappedByUf).toBe(true);
    expect(result.cappedSalaryBase).toBe(3600000);
    // Indemnización y aviso previo usan la base topada.
    expect(result.yearsOfServiceIndemnity).toBe(36000000);
    expect(result.substituteNoticeIndemnity).toBe(3600000);
  });

  it("FIN-01: sin tope cuando la remuneración está bajo 90 UF", () => {
    const result = estimateFiniquito({
      monthlySalary: 2000000,
      ufValue: 40000,
      yearsWorked: 3,
      terminationCause: "necesidad",
      noticeGiven: true,
    });

    expect(result.baseSalaryCappedByUf).toBe(false);
    expect(result.cappedSalaryBase).toBe(2000000);
    expect(result.yearsOfServiceIndemnity).toBe(6000000);
  });

  // ── TD-0109: requisito de 1 año y fracción >6 meses (art. 163) ──────────
  it("FIN-02: contrato bajo 1 año no genera indemnización por años de servicio", () => {
    const result = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 0,
      additionalMonthsWorked: 8,
      terminationCause: "necesidad",
      noticeGiven: false,
    });

    expect(result.compensationProfile.appliesYearsOfService).toBe(false);
    expect(result.yearsOfServiceIndemnity).toBe(0);
    // El aviso previo no depende de la antigüedad (art. 162 inc. 4).
    expect(result.substituteNoticeIndemnity).toBe(900000);
  });

  it("FIN-03: exactamente 6 meses no suma año; 7 meses sí", () => {
    const sixMonths = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 1,
      additionalMonthsWorked: 6,
      terminationCause: "necesidad",
      noticeGiven: true,
    });
    const sevenMonths = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 1,
      additionalMonthsWorked: 7,
      terminationCause: "necesidad",
      noticeGiven: true,
    });

    expect(sixMonths.serviceYearsCounted).toBe(1);
    expect(sixMonths.yearsOfServiceIndemnity).toBe(900000);
    expect(sevenMonths.serviceYearsCounted).toBe(2);
    expect(sevenMonths.yearsOfServiceIndemnity).toBe(1800000);
  });

  // ── TD-0109: obra o faena (art. 163 inc. 3) ─────────────────────────────
  it("FIN-05: obra o faena paga 2,5 días por mes trabajado", () => {
    const result = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 1,
      additionalMonthsWorked: 6,
      terminationCause: "vencimiento-obra",
      noticeGiven: true,
    });

    // 18 meses × 2,5 días × (900.000/30) = 18 × 2,5 × 30.000 = 1.350.000
    expect(result.obraFaenaIndemnity).toBe(1350000);
    expect(result.yearsOfServiceIndemnity).toBe(0);
  });

  it("FIN-05: obra o faena bajo 1 mes no genera indemnización", () => {
    const result = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 0,
      additionalMonthsWorked: 0,
      terminationCause: "vencimiento-obra",
      noticeGiven: true,
    });

    expect(result.obraFaenaIndemnity).toBe(0);
  });

  it("FIN-06: los supuestos advierten excluir horas extra y bonos anuales", () => {
    const result = estimateFiniquito({
      monthlySalary: 900000,
      yearsWorked: 3,
      terminationCause: "necesidad",
      noticeGiven: true,
    });

    expect(result.assumptions.join(" ")).toContain("horas extra");
    expect(result.assumptions.join(" ")).toContain("90 UF");
  });

  // ── Auditoría 2026-12-24 ────────────────────────────────────────────────
  describe("auditoría 2026-12-24", () => {
    const base = {
      monthlySalary: 900_000,
      yearsWorked: 0,
      terminationCause: "renuncia" as const,
    };

    it("FIN-01: paga el feriado proporcional en días corridos", () => {
      const result = estimateFiniquito({
        ...base,
        monthsSinceLastVacationCycle: 8,
        terminationDate: "2026-12-24",
      });
      // 10 hábiles + 6 de fin de semana + 25-12 y 1-1.
      expect(result.vacationCalendarDays).toBe(18);
      expect(result.proportionalVacationAmount).toBe(540_000);
      expect(result.totalEstimate).toBe(540_000);
    });

    it("FIN-01: exige la fecha de término si hay feriado que compensar", () => {
      expect(() =>
        estimateFiniquito({ ...base, monthsSinceLastVacationCycle: 8 })
      ).toThrow("terminationDate");
    });

    it("FIN-07: suma los días pendientes de períodos anteriores", () => {
      const result = estimateFiniquito({
        ...base,
        monthsSinceLastVacationCycle: 4,
        pendingVacationDays: 5,
        terminationDate: "2026-12-24",
      });
      expect(result.vacationWorkingDays).toBe(10);
      expect(result.vacationCalendarDays).toBe(18);
    });

    it("FIN-02: un plazo fijo vencido no genera indemnización", () => {
      const input = { ...base, additionalMonthsWorked: 10 };
      expect(
        estimateFiniquito({ ...input, terminationCause: "vencimiento-plazo" })
          .totalEstimate
      ).toBe(0);
      expect(
        estimateFiniquito({ ...input, terminationCause: "vencimiento-obra" })
          .obraFaenaIndemnity
      ).toBe(750_000);
    });

    it.each([
      [6, 0, 3],
      [6, 1, 4],
      [6, 10, 4],
      [5, 29, 3],
      [7, 0, 4],
    ])(
      "FIN-05: 3 años, %i meses y %i días cuentan %i años",
      (additionalMonthsWorked, additionalDaysWorked, years) => {
        const result = estimateFiniquito({
          monthlySalary: 1_000_000,
          yearsWorked: 3,
          additionalMonthsWorked,
          additionalDaysWorked,
          terminationCause: "necesidad",
          noticeGiven: true,
        });
        expect(result.yearsOfServiceIndemnity).toBe(years * 1_000_000);
      }
    );

    it("con menos de 1 año completo no cuenta años de servicio ni con más de 6 meses", () => {
      const result = estimateFiniquito({
        monthlySalary: 1_500_000,
        yearsWorked: 0,
        additionalMonthsWorked: 8,
        terminationCause: "necesidad",
        noticeGiven: true,
      });
      expect(result.serviceYearsCounted).toBe(0);
      expect(result.cappedServiceYears).toBe(0);
      expect(result.yearsOfServiceIndemnity).toBe(0);
    });

    it.each([
      [0, 20, 0],
      [1, 15, 75_000],
      [1, 16, 150_000],
    ])(
      "obra o faena: %i meses y %i días → $%i",
      (additionalMonthsWorked, additionalDaysWorked, expected) => {
        expect(
          estimateFiniquito({
            ...base,
            additionalMonthsWorked,
            additionalDaysWorked,
            terminationCause: "vencimiento-obra",
          }).obraFaenaIndemnity
        ).toBe(expected);
      }
    );

    describe("FIN-03: imputación del aporte del empleador a la AFC", () => {
      const tenYears = {
        monthlySalary: 1_000_000,
        yearsWorked: 10,
        terminationCause: "necesidad" as const,
        noticeGiven: true,
      };

      it("descuenta el saldo ingresado del total, no de la indemnización", () => {
        const result = estimateFiniquito({
          ...tenYears,
          employerAfcBalance: 1_920_000,
        });
        expect(result.yearsOfServiceIndemnity).toBe(10_000_000);
        expect(result.afcDeduction).toBe(1_920_000);
        expect(result.afcDeductionUnknown).toBe(false);
        expect(result.totalEstimate).toBe(8_080_000);
      });

      it("avisa cuando falta el saldo y acepta un saldo cero", () => {
        expect(estimateFiniquito(tenYears).afcDeductionUnknown).toBe(true);
        expect(
          estimateFiniquito({ ...tenYears, employerAfcBalance: 0 })
            .afcDeductionUnknown
        ).toBe(false);
      });

      it("no descuenta más que la indemnización ni toca el aviso previo", () => {
        const result = estimateFiniquito({
          ...tenYears,
          yearsWorked: 1,
          noticeGiven: false,
          employerAfcBalance: 5_000_000,
        });
        expect(result.afcDeduction).toBe(1_000_000);
        expect(result.totalEstimate).toBe(1_000_000);
      });

      it("también aplica a obra o faena (art. 163 inc. 3)", () => {
        const result = estimateFiniquito({
          ...base,
          additionalMonthsWorked: 10,
          terminationCause: "vencimiento-obra",
          employerAfcBalance: 200_000,
        });
        expect(result.totalEstimate).toBe(550_000);
      });

      it("no descuenta con renuncia ni con declaración judicial", () => {
        for (const terminationCause of ["renuncia", "judicial"] as const) {
          const result = estimateFiniquito({
            ...tenYears,
            terminationCause,
            employerAfcBalance: 1_920_000,
          });
          expect(result.afcDeduction).toBe(0);
          expect(result.afcDeductionUnknown).toBe(false);
        }
      });
    });

    describe("FIN-04: gratificación anual", () => {
      const input = {
        ...base,
        yearsWorked: 2,
        additionalMonthsWorked: 6,
        imm: 553_553,
        annualGratification: "art-50" as const,
      };

      it("art. 50: 25% desde enero con tope de 4,75 IMM proporcional", () => {
        const amount = estimateFiniquito({
          ...input,
          terminationDate: "2026-06-30",
        }).gratificacionProporcionalAmount;
        // Tope: 4,75 × 553.553 × 6/12 = 1.314.688 (el tope mensual se redondea).
        expect(Math.abs(amount - 1_314_688)).toBeLessThanOrEqual(6);
      });

      it("art. 50: usa los meses del año, no los del aniversario", () => {
        const amount = estimateFiniquito({
          ...input,
          monthlySalary: 600_000,
          terminationDate: "2026-02-15",
        }).gratificacionProporcionalAmount;
        expect(amount).toBeCloseTo(600_000 * 0.25 * 1.5, 6);
      });

      it("art. 50: no cuenta más meses que los trabajados", () => {
        const amount = estimateFiniquito({
          ...input,
          monthlySalary: 600_000,
          yearsWorked: 0,
          additionalMonthsWorked: 3,
          terminationDate: "2026-12-31",
        }).gratificacionProporcionalAmount;
        expect(amount).toBe(450_000);
      });

      it("art. 47: no inventa un monto sin las utilidades", () => {
        expect(
          estimateFiniquito({
            ...input,
            annualGratification: "art-47",
            terminationDate: "2026-06-30",
          }).totalEstimate
        ).toBe(0);
      });

      it("art. 50: exige fecha de término e ingreso mínimo", () => {
        expect(() => estimateFiniquito(input)).toThrow("terminationDate");
      });
    });

    it("FIN-06: el ejemplo inicial suma sus partes", () => {
      const result = estimateFiniquito(finiquitoInitialExampleInput);
      expect(result.pendingSalaryAmount).toBe(450_000);
      // 10 hábiles desde el 1-12-2026: 4 de fin de semana y el 8-12.
      expect(result.proportionalVacationAmount).toBe(450_000);
      expect(result.substituteNoticeIndemnity).toBe(900_000);
      expect(result.yearsOfServiceIndemnity).toBe(2_700_000);
      expect(result.totalEstimate).toBe(4_500_000);
    });
  });

  it("preserves optional input range validation after the refactor", () => {
    expect(() =>
      estimateFiniquito({
        monthlySalary: 900000,
        yearsWorked: 3,
        additionalMonthsWorked: 12,
        terminationCause: "renuncia",
      })
    ).toThrow("additionalMonthsWorked must be a finite number between 0 and 11.");

    expect(() =>
      estimateFiniquito({
        monthlySalary: 900000,
        yearsWorked: 3,
        pendingSalaryDays: 31,
        terminationCause: "renuncia",
      })
    ).toThrow("pendingSalaryDays must be a finite number between 0 and 30.");
  });

  describe("ejemplo de metodología — anti-drift", () => {
    it("la indemnización real coincide con el ejemplo publicado", () => {
      // Si la fórmula cambia y el ejemplo mostrado al usuario queda
      // desactualizado, este test falla.
      const result = estimateFiniquito(finiquitoWorkedExample.input);
      const expected = finiquitoWorkedExample.expected;
      expect(result.yearsOfServiceIndemnity).toBe(
        expected.yearsOfServiceIndemnity
      );
      expect(result.substituteNoticeIndemnity).toBe(
        expected.substituteNoticeIndemnity
      );
      expect(result.totalEstimate).toBe(expected.totalEstimate);
    });
  });
});
