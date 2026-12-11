import registry from "./licenciaMedicaClosedClaims.json";

export type ClosedClaimStatus = "proven" | "not_proven" | "out_of_scope";
export type ClosedClaimSurfaceAction = "keep" | "link" | "remove";

export interface ClosedClaimSource {
  readonly file: string;
  readonly quote: string;
  readonly instrument: string;
  readonly url: string;
  readonly fragment?: string;
}

export interface ClosedClaim {
  readonly id: string;
  readonly legacyId?: string;
  readonly articleAssertions: readonly string[];
  readonly vector: string;
  readonly statement: string;
  readonly sources: readonly ClosedClaimSource[];
  readonly instrumentDate: string | null;
  readonly versionDate: string | null;
  readonly validityDate: string;
  readonly consultedAt: string;
  readonly status: ClosedClaimStatus;
  readonly surfaceAction: ClosedClaimSurfaceAction;
  readonly reason: string | null;
  readonly mergedFrom?: readonly string[];
}

export const LICENCIA_MEDICA_CLOSED_META = {
  version: registry.version,
  generatedAt: registry.generatedAt,
  signedSnapshot: registry.signedSnapshot,
  signedHash: registry.signedHash,
  signedAt: registry.signedAt,
} as const;

export const LICENCIA_MEDICA_CLOSED_CLAIMS =
  registry.claims as unknown as readonly ClosedClaim[];
