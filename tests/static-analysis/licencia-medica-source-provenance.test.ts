import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Validación ESTRUCTURAL del registro de procedencia de fuentes. No sustituye
// la revisión semántica de compliance: garantiza que cada fuente declara
// organismo, instrumento, artículo, URL, fechas, extracto y hash, y que los
// hashes y las citas coinciden con los archivos archivados.

const registryPath =
  "docs/editorial/audits/licencia-medica-20261209/26-source-provenance.json";
const registry = JSON.parse(readFileSync(registryPath, "utf8")) as {
  sources: Array<{
    id: string;
    issuer: string;
    instrument: string;
    article: string;
    url: string | null;
    publicationDate: string | null;
    publicationDateNote: string | null;
    validity: { from: string; to: string | null; status: string; note: string };
    consultedAt: string;
    extractFile: string;
    extracts: Array<{
      quote: string;
      claimId: string;
      fragment?: string;
      file?: string;
      fileSha256: string;
      quoteSha256: string;
    }>;
    limitations: string;
    discrepancies: string;
  }>;
};

const normalize = (text: string): string =>
  text.replace(/\s+/g, " ").trim().toLowerCase();

const sha256 = (text: string): string =>
  createHash("sha256").update(text).digest("hex");

const iso = /^\d{4}-\d{2}-\d{2}$/;

describe("registro de procedencia de fuentes", () => {
  it("cada fuente declara organismo, instrumento, artículo y fechas", () => {
    const ids = new Set<string>();
    for (const source of registry.sources) {
      expect(ids.has(source.id), `fuente duplicada ${source.id}`).toBe(false);
      ids.add(source.id);
      expect(source.issuer.trim().length, `${source.id}: sin organismo`).toBeGreaterThan(0);
      expect(source.instrument.trim().length, `${source.id}: sin instrumento`).toBeGreaterThan(0);
      expect(source.article.trim().length, `${source.id}: sin artículo`).toBeGreaterThan(0);
      expect(source.consultedAt, `${source.id}: consultedAt inválido`).toMatch(iso);
      expect(source.limitations.trim().length, `${source.id}: sin limitaciones`).toBeGreaterThan(0);
      expect(source.validity.status, `${source.id}: sin estado de vigencia`).toMatch(
        /^(proven|indeterminate)$/
      );
      if (source.publicationDate === null) {
        expect(
          source.publicationDateNote?.trim().length,
          `${source.id}: fecha de publicación nula sin nota`
        ).toBeGreaterThan(0);
      } else {
        expect(source.publicationDate, `${source.id}: publicationDate inválida`).toMatch(iso);
      }
      if (source.validity.from === "indeterminate") {
        expect(
          source.validity.note.trim().length,
          `${source.id}: vigencia indeterminada sin nota`
        ).toBeGreaterThan(0);
      } else {
        expect(source.validity.from, `${source.id}: validity.from inválida`).toMatch(iso);
      }
    }
  });

  it("cada extracto existe, su archivo coincide y la cita está en el archivo", () => {
    for (const source of registry.sources) {
      expect(source.extracts.length, `${source.id}: sin extractos`).toBeGreaterThan(0);
      for (const extract of source.extracts) {
        const file = extract.file ?? source.extractFile;
        expect(existsSync(file), `${source.id}: falta ${file}`).toBe(true);
        const fileText = readFileSync(file, "utf8");
        expect(
          sha256(fileText),
          `${source.id}: hash del archivo no coincide en ${file}`
        ).toBe(extract.fileSha256);
        expect(extract.claimId.trim().length, `${source.id}: extracto sin claim`).toBeGreaterThan(0);
        expect(
          normalize(fileText),
          `${source.id}: cita no encontrada en ${file}`
        ).toContain(normalize(extract.quote));
        expect(
          sha256(normalize(extract.quote)),
          `${source.id}: hash de la cita no coincide`
        ).toBe(extract.quoteSha256);
      }
    }
  });

  it("las fuentes legales declaran URL canónica; el cálculo puede no tenerla", () => {
    for (const source of registry.sources) {
      if (source.extractFile.includes("recalculate-example")) continue;
      expect(source.url, `${source.id}: fuente legal sin URL`).toMatch(/^https:\/\//);
    }
  });
});
