import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Validación ESTRUCTURAL del registro atómico de afirmaciones. No sustituye la
// auditoría semántica de compliance: garantiza que cada afirmación tiene una
// fuente identificable, una cita literal y una nota de respaldo semántico, y
// que las afirmaciones fuera de alcance no simulan respaldo.

const registryPath =
  "docs/editorial/audits/licencia-medica-20261209/28-atomic-claim-registry.json";
const provenancePath =
  "docs/editorial/audits/licencia-medica-20261209/26-source-provenance.json";

type Source = {
  id: string;
  extractFile: string;
  claims: string[];
};
type ClaimSource = {
  sourceId: string;
  quote: string;
  semanticSupport: string;
};
type Claim = {
  id: string;
  section: string;
  statement: string;
  status: "proven" | "out_of_scope";
  surface: string[];
  surfaceAction: string;
  reason?: string;
  sources: ClaimSource[];
};

const registry = JSON.parse(readFileSync(registryPath, "utf8")) as {
  claims: Claim[];
};
const provenance = JSON.parse(readFileSync(provenancePath, "utf8")) as {
  sources: Source[];
};
const sourceById = new Map(provenance.sources.map(source => [source.id, source]));

const normalize = (text: string): string =>
  text.replace(/\s+/g, " ").trim().toLowerCase();

describe("registro atómico de afirmaciones", () => {
  it("IDs únicos y cada claim declara sección, enunciado, estado y superficie", () => {
    const ids = new Set<string>();
    for (const claim of registry.claims) {
      expect(ids.has(claim.id), `claim duplicado ${claim.id}`).toBe(false);
      ids.add(claim.id);
      expect(claim.section.trim().length, `${claim.id}: sin sección`).toBeGreaterThan(0);
      expect(claim.statement.trim().length, `${claim.id}: sin enunciado`).toBeGreaterThan(0);
      expect(["proven", "out_of_scope"]).toContain(claim.status);
      expect(claim.surface.length, `${claim.id}: sin superficies`).toBeGreaterThan(0);
      expect(["keep", "link", "remove"]).toContain(claim.surfaceAction);
    }
  });

  it("cada claim proven tiene fuente, cita y respaldo semántico", () => {
    for (const claim of registry.claims) {
      if (claim.status !== "proven") continue;
      expect(claim.sources.length, `${claim.id}: sin fuentes`).toBeGreaterThan(0);
      for (const source of claim.sources) {
        expect(
          sourceById.has(source.sourceId),
          `${claim.id}: fuente inexistente ${source.sourceId}`
        ).toBe(true);
        expect(source.quote.trim().length, `${claim.id}: cita vacía`).toBeGreaterThan(0);
        expect(
          source.semanticSupport.trim().length,
          `${claim.id}: sin respaldo semántico`
        ).toBeGreaterThan(0);
      }
    }
  });

  it("cada cita existe literalmente en el archivo de su fuente", () => {
    for (const claim of registry.claims) {
      if (claim.status !== "proven") continue;
      for (const source of claim.sources) {
        const entry = sourceById.get(source.sourceId);
        expect(entry, `${claim.id}: fuente inexistente`).toBeDefined();
        if (!entry) continue;
        const text = readFileSync(entry.extractFile, "utf8");
        expect(
          normalize(text),
          `${claim.id}: la cita no está en ${entry.extractFile}`
        ).toContain(normalize(source.quote));
      }
    }
  });

  it("cada claim fuera de alcance tiene razón y no simula respaldo", () => {
    for (const claim of registry.claims) {
      if (claim.status !== "out_of_scope") continue;
      expect(claim.reason?.trim().length, `${claim.id}: sin razón`).toBeGreaterThan(0);
      expect(claim.sources.length, `${claim.id}: fuera de alcance con fuentes`).toBe(0);
    }
  });

  it("el mapa de claims por fuente coincide con el registro atómico", () => {
    for (const source of provenance.sources) {
      const expected = registry.claims
        .filter(claim => claim.sources.some(item => item.sourceId === source.id))
        .map(claim => claim.id)
        .sort();
      expect(source.claims.slice().sort(), `${source.id}: claims desalineados`).toEqual(
        expected
      );
    }
  });

  it("el registro no impone un límite artificial de claims", () => {
    expect(registry.claims.length).toBeGreaterThan(0);
    expect(new Set(registry.claims.map(claim => claim.id)).size).toBe(
      registry.claims.length
    );
  });
});
