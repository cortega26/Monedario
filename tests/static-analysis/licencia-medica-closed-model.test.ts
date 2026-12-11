import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  LICENCIA_MEDICA_CLOSED_CLAIMS,
  LICENCIA_MEDICA_CLOSED_META,
} from "@/domain/editorial/licenciaMedicaClosedModel";

// Validación ESTRUCTURAL del registro cerrado de la fase 1 (P1-P4). No sustituye
// la revisión jurídica de Codex: garantiza que la lista firmada, las citas y las
// fechas están completas y que el modelo de 143 componentes quedó archivado.

const normalize = (text: string): string =>
  text
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const claims = LICENCIA_MEDICA_CLOSED_CLAIMS;

const walk = (dir: string): string[] => {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (path.endsWith(".ts") || path.endsWith(".tsx")) out.push(path);
  }
  return out;
};

describe("registro cerrado de licencia médica: P1-P4", () => {
  it("P1: IDs únicos y exactamente la lista firmada C-01..C-37", () => {
    const expected = Array.from(
      { length: 37 },
      (_, index) => `C-${String(index + 1).padStart(2, "0")}`
    );
    expect(claims.map(claim => claim.id)).toEqual(expected);
    expect(new Set(claims.map(claim => claim.id)).size).toBe(claims.length);
  });

  it("P2: cada cita proven existe en el archivo declarado", () => {
    for (const claim of claims) {
      if (claim.status !== "proven") continue;
      expect(claim.sources.length, `${claim.id}: sin fuentes`).toBeGreaterThan(0);
      for (const source of claim.sources) {
        expect(existsSync(source.file), `${claim.id}: falta ${source.file}`).toBe(
          true
        );
        expect(
          normalize(readFileSync(source.file, "utf8")),
          `${claim.id}: la cita no está en ${source.file}`
        ).toContain(normalize(source.quote));
      }
    }
  });

  it("P3: cada proven declara vigencia y consulta; las fechas son ISO o indeterminate", () => {
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    for (const claim of claims) {
      if (claim.status !== "proven") continue;
      expect(claim.validityDate, `${claim.id}: sin vigencia`).toBeTruthy();
      expect(
        iso.test(claim.validityDate) || claim.validityDate === "indeterminate",
        `${claim.id}: vigencia inválida`
      ).toBe(true);
      expect(iso.test(claim.consultedAt), `${claim.id}: consultedAt inválido`).toBe(
        true
      );
      if (claim.instrumentDate) {
        expect(
          iso.test(claim.instrumentDate),
          `${claim.id}: instrumentDate inválido`
        ).toBe(true);
      }
      if (claim.versionDate) {
        expect(
          iso.test(claim.versionDate),
          `${claim.id}: versionDate inválido`
        ).toBe(true);
      }
    }
  });

  it("P4: cada proven tiene enunciado y cada no auditable tiene razón y acción", () => {
    for (const claim of claims) {
      expect(claim.statement.trim().length, `${claim.id}: sin enunciado`).toBeGreaterThan(
        0
      );
      if (claim.status === "proven") continue;
      expect(claim.reason?.trim().length, `${claim.id}: sin razón`).toBeGreaterThan(0);
      expect(["keep", "link", "remove"]).toContain(claim.surfaceAction);
    }
  });

  it("el snapshot firmado coincide con el registro canónico y con su hash", () => {
    const raw = readFileSync(LICENCIA_MEDICA_CLOSED_META.signedSnapshot, "utf8");
    const snapshot = JSON.parse(raw) as { claims: unknown };
    expect(snapshot.claims).toEqual(claims);
    expect(createHash("sha256").update(raw).digest("hex")).toBe(
      LICENCIA_MEDICA_CLOSED_META.signedHash
    );
  });

  it("el modelo de 143 componentes está archivado y no tiene importadores en src", () => {
    expect(existsSync("src/domain/editorial/licenciaMedicaModel.ts")).toBe(false);
    const offenders = walk("src").filter(file =>
      readFileSync(file, "utf8").includes("licenciaMedicaModel")
    );
    expect(offenders).toEqual([]);
  });
});
