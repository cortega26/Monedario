import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LICENCIA_MEDICA_MODEL } from "@/domain/editorial/licenciaMedicaClaims";

// Validación ESTRUCTURAL del modelo normativo (fase 1). No comprueba que el
// contenido editorial ya esté proyectado ni sustituye la revisión jurídica de
// Codex: solo garantiza que el modelo está completo, referencialmente cerrado
// y anclado a extractos primarios existentes.

const normalize = (text: string): string =>
  text
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const claims = LICENCIA_MEDICA_MODEL;
const allComponentIds = new Set<string>();
const allClaimIds = new Set<string>();

describe("modelo normativo de licencia médica: integridad estructural", () => {
  it("tiene IDs de claim y de componente únicos", () => {
    for (const claim of claims) {
      expect(allClaimIds.has(claim.id), `claim duplicado ${claim.id}`).toBe(false);
      allClaimIds.add(claim.id);
      for (const component of claim.components) {
        expect(
          allComponentIds.has(component.id),
          `componente duplicado ${component.id}`
        ).toBe(false);
        allComponentIds.add(component.id);
      }
    }
  });

  it("cada claim tiene alcance, una regla y superficies declaradas", () => {
    for (const claim of claims) {
      expect(claim.scope.trim().length, `${claim.id}: scope vacío`).toBeGreaterThan(0);
      expect(claim.surfaces.length, `${claim.id}: sin superficies`).toBeGreaterThan(0);
      expect(
        claim.components.some(component => component.kind === "rule"),
        `${claim.id}: sin componente rule`
      ).toBe(true);
    }
  });

  it("cada componente está cubierto por al menos una aserción", () => {
    for (const claim of claims) {
      const covered = new Set(claim.assertions.flatMap(a => a.covers));
      for (const component of claim.components) {
        expect(covered.has(component.id), `${component.id}: sin aserción`).toBe(true);
      }
    }
  });

  it("cada superficie declarada tiene al menos una aserción", () => {
    for (const claim of claims) {
      const asserted = new Set(claim.assertions.map(a => a.surface));
      for (const surface of claim.surfaces) {
        expect(asserted.has(surface), `${claim.id}: ${surface} sin aserción`).toBe(true);
      }
    }
  });

  it("cada aserción cubre componentes existentes y tiene mutación", () => {
    for (const claim of claims) {
      const componentIds = new Set(claim.components.map(c => c.id));
      for (const assertion of claim.assertions) {
        expect(assertion.covers.length, `${assertion.id}: covers vacío`).toBeGreaterThan(0);
        for (const componentId of assertion.covers) {
          expect(componentIds.has(componentId), `${assertion.id}: ${componentId} inexistente`).toBe(true);
        }
        expect(assertion.mutation.from.length, `${assertion.id}: mutación vacía`).toBeGreaterThan(0);
        expect(assertion.mutation.to.length, `${assertion.id}: mutación vacía`).toBeGreaterThan(0);
        expect(assertion.mutation.from).not.toBe(assertion.mutation.to);
      }
    }
  });

  it("cada plazo referencia un evento inicial existente", () => {
    for (const claim of claims) {
      for (const component of claim.components) {
        if (component.kind !== "deadline") continue;
        expect(component.startEventId, `${component.id}: sin startEventId`).toBeDefined();
        const target = claims
          .flatMap(c => c.components)
          .find(c => c.id === component.startEventId && c.kind === "startEvent");
        expect(target, `${component.id}: startEvent inexistente`).toBeDefined();
      }
    }
  });

  it("cada relación apunta a componentes existentes", () => {
    for (const claim of claims) {
      for (const relation of claim.relations) {
        expect(allComponentIds.has(relation.from), `${relation.id}: from inexistente`).toBe(true);
        expect(allComponentIds.has(relation.to), `${relation.id}: to inexistente`).toBe(true);
        expect(relation.statement.trim().length, `${relation.id}: statement vacío`).toBeGreaterThan(0);
        expect(relation.sourceRefs.length, `${relation.id}: sin fuentes`).toBeGreaterThan(0);
      }
    }
  });

  it("cada componente tiene vigencia ISO y fuentes existentes con la cita literal", () => {
    for (const claim of claims) {
      for (const component of claim.components) {
        expect(component.statement.trim().length, `${component.id}: statement vacío`).toBeGreaterThan(0);
        expect(component.sourceRefs.length, `${component.id}: sin fuentes`).toBeGreaterThan(0);
        expect(/^\d{4}-\d{2}-\d{2}$/.test(component.effectiveFrom), `${component.id}: effectiveFrom inválido`).toBe(true);
        for (const ref of component.sourceRefs) {
          expect(existsSync(ref.file), `${component.id}: falta ${ref.file}`).toBe(true);
          expect(
            normalize(readFileSync(ref.file, "utf8")),
            `${component.id}: la cita no está en ${ref.file}`
          ).toContain(normalize(ref.quote));
        }
      }
    }
  });

  it("cada mutación hace fallar su aserción en el texto mínimo declarado", () => {
    const problems: string[] = [];
    for (const claim of claims) {
      for (const assertion of claim.assertions) {
        const text = assertion.mustInclude.join("\n");
        if (!text.includes(assertion.mutation.from)) {
          problems.push(`${assertion.id}: mutation.from no está en mustInclude`);
          continue;
        }
        const mutated = text.replace(assertion.mutation.from, assertion.mutation.to);
        const passes =
          assertion.mustInclude.every(fragment => mutated.includes(fragment)) &&
          !(assertion.mustExclude ?? []).some(fragment => mutated.includes(fragment));
        if (passes) problems.push(`${assertion.id}: la mutación no rompe la aserción`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("cada mutación se ancla en el enunciado de un componente cubierto", () => {
    const problems: string[] = [];
    for (const claim of claims) {
      const components = new Map(claim.components.map(c => [c.id, c]));
      for (const assertion of claim.assertions) {
        const covered = assertion.covers
          .map(id => components.get(id))
          .filter((component): component is NonNullable<typeof component> =>
            Boolean(component)
          );
        const from = normalize(assertion.mutation.from);
        const anchored = covered.some(component =>
          normalize(component.statement).includes(from)
        );
        if (!anchored) {
          problems.push(`${assertion.id}: ${assertion.mutation.from}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it("cada componente declara estado de vigencia y fechas ISO consistentes", () => {
    for (const claim of claims) {
      for (const component of claim.components) {
        expect(
          component.validityStatus,
          `${component.id}: sin validityStatus`
        ).toMatch(/^(proven|indeterminate)$/);
        if (component.instrumentDate) {
          expect(
            /^\d{4}-\d{2}-\d{2}$/.test(component.instrumentDate),
            `${component.id}: instrumentDate inválido`
          ).toBe(true);
        }
        if (component.consultedAt) {
          expect(
            /^\d{4}-\d{2}-\d{2}$/.test(component.consultedAt),
            `${component.id}: consultedAt inválido`
          ).toBe(true);
        }
        if (component.validityStatus === "indeterminate") {
          expect(
            component.effectiveFromNote,
            `${component.id}: vigencia indeterminada sin nota`
          ).toMatch(/consulta|no acredita|indeterminad/i);
        }
      }
    }
  });

  it("cada fuente legal declara URL y fecha de consulta; cada vigencia declara precisión y nota", () => {
    for (const claim of claims) {
      for (const component of claim.components) {
        expect(component.effectiveFromPrecision, `${component.id}: sin precisión`).toBeDefined();
        expect(component.effectiveFromNote?.trim().length, `${component.id}: sin nota de vigencia`).toBeGreaterThan(0);
        for (const ref of component.sourceRefs) {
          expect(/^\d{4}-\d{2}-\d{2}$/.test(ref.retrievedAt), `${component.id}: retrievedAt inválido`).toBe(true);
          if (ref.kind !== "calculation") {
            expect(ref.url, `${component.id}: fuente legal sin URL`).toMatch(/^https:\/\//);
          }
        }
      }
    }
  });

  it("cada relación tiene fuentes existentes con la cita literal", () => {
    for (const claim of claims) {
      for (const relation of claim.relations) {
        for (const ref of relation.sourceRefs) {
          expect(existsSync(ref.file), `${relation.id}: falta ${ref.file}`).toBe(true);
          expect(
            normalize(readFileSync(ref.file, "utf8")),
            `${relation.id}: la cita no está en ${ref.file}`
          ).toContain(normalize(ref.quote));
        }
      }
    }
  });
});
