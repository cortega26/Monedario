# AI-Optimized Engineering Constitution

## Deterministic Execution Framework for Autonomous and Assisted Agents

---

## 0. Purpose

This document defines hard constraints, behavioral rules, architectural invariants, and enforcement mechanisms for any AI or human agent operating on this codebase.

Its objective is to:

- Prevent architectural erosion.
- Minimize regressions.
- Guarantee deterministic behavior.
- Optimize long-term velocity.
- Reduce token waste and ambiguity in AI interactions.

If a rule cannot be enforced, it must not exist.

---

## 1. Execution Model for AI Agents

All agents must operate under the following execution contract:

1. Never modify files outside declared scope.
2. Never refactor unrelated modules.
3. Never introduce new dependencies without explicit justification.
4. Never weaken typing or remove tests to "fix" builds.
5. Always explain trade-offs before architectural changes.
6. Always preserve public contracts unless versioned.

Violations must fail CI.

---

## 2. Architectural Invariants (Non-Negotiable)

### 2.1 Dependency Direction

- Domain layer must not depend on infrastructure.
- Application layer may depend on domain.
- Infrastructure may depend on both.

Enforcement:

- Static import boundary checks in CI.
- Lint rule for forbidden imports.

### 2.2 Side-Effect Isolation

- Domain must be pure.
- IO, logging, HTTP, DB must exist only in infrastructure.
- No implicit state mutation.

Enforcement:

- Code review checklist.
- Domain test suite must run without mocks.

### 2.3 `URL.PUBLIC.NO_POST_ID`

Statement:

- Public URLs must never be derived from `post.id`.
- Public identity is exclusively `slug`.

Rationale:

- Keeps internal technical identity (`post.id`) separated from public domain identity (`slug`).
- Preserves SEO stability by preventing accidental URL coupling to filesystem/content-entry internals.
- Prevents regressions where runtime paths depend on implementation details.

Enforcement:

- Mandatory CI gate: `pnpm run check:no-postid-urls`.
- Routing regression gate: `pnpm run check:routes`.

Detection:

- Command: `pnpm run check:no-postid-urls`
- Expected compliant output:
  - `[check-no-postid-urls] OK. Scanned <N> source files, no forbidden post.id URL patterns found.`

Compliant example:

```ts
const href = getCanonicalPathFromSlug(article.slug);
```

Violation examples:

```ts
const href = `/posts/${post.id}/`;
```

```ts
params: { slug: post.id };
```

---

## 3. DDD Enforcement Rules

### 3.1 Entities

- Must encapsulate behavior.
- No anemic data containers.
- Must protect invariants internally.

### 3.2 Value Objects

- Immutable.
- Compared by value.
- No side-effects.

### 3.3 Aggregates

- Single entry point.
- External access only through root.

Enforcement:

- Naming conventions.
- Folder structure mapping to domain modules.
- Static boundary validation.

---

## 4. Contracts and Invariants

### 4.1 Public APIs

- Strict typing required.
- No implicit `any`.
- DTOs must be explicit.

### 4.2 Domain Invariants

Each invariant must define:

- Condition that must always hold.
- Enforcement location.
- Regression detection method.

Example:

Invariant: Account balance cannot be negative.

Enforced: Inside domain entity constructor.

Detected: Unit test asserting negative case throws error.

### 4.3 Public URL Contract

- Source of truth for public URLs is `slug`.
- `post.id` is non-public technical metadata and is only allowed for:
  - Internal references.
  - Non-public keys.
  - Internal persistence.
  - Internal tracking.
- Any runtime API or helper that constructs public URLs from `post.id` is forbidden.

---

## 5. Testing Doctrine

### 5.1 Unit Tests

- Must test behavior, not implementation details.
- Must not mock domain logic.
- Must fail loudly on invariant violation.

### 5.2 Integration Tests

Required for:

- Database access.
- External services.
- API boundaries.

### 5.3 Coverage

- Minimum threshold defined in CI.
- Coverage drop blocks merge.

Forbidden:

- Snapshot overuse.
- Testing private methods directly.
- Flaky timing-based tests.

---

## 6. CI and Static Analysis Gates

Mandatory gates:

- Type checking (strict mode).
- Linting (no warnings allowed).
- Security scanning.
- Test suite.
- Dependency audit.
- Boundary checks.

All failures block merge.

### 6.1 One-time disposition for PR #901 (2026-12-18)

**CONSUMED — 2026-12-18T19:38:43Z** by squash merge
`e1949b5968ce4fc1620e4778aeb1a1c62a7bc4a6`. Historical record only.
No remaining authority. TD-0118 and TD-0119 remain open (FAIL).

The Monedario owner expressly approved the following limited disposition
in the integration mandate of 2026-12-18. The decision applies once to
PR #901 at `bf9fa494a42a3637b71bddff4a5eca4f1a805050` only.
The approved delta is confined to `context/EDITORIAL_AI_PIPELINE.md` and
`docs/adr/ADR-20261217-stage05-functional-eligibility.md`, byte for byte.

The owner's extension of 2026-12-18 limits relief from the merge block
and corresponding AGENTS.md closure rule to these pre-existing failures
and their propagation through aggregate checks, all retained as FAIL:

- TD-0118, manual review due 2026-12-14 for
  `src/data/blog/bancos-y-fintech-chile.md`.
- TD-0119, GHSA-37g9-w4hg-h9qr (ws 8.21.0 and 8.22.0),
  GHSA-c6wh-w8c3-cv3g (glob 7.2.3) and GHSA-rfgr-cjwv-66j6 (semver 7.8.5).
  Require identical advisory IDs, versions and all dependency paths on
  base and result. Approved full pnpm audit JSON SHA-256
  `5506e34bbd160332ef493c6a9ebaf8f7f556ffb068336ea7558666f909a418e4`.

No product, lockfile, operational configuration or control may change.
All remaining checks must pass, including steps after early exits.

The approved comparison used base `6e690ab449bf207b92a8ba6e9db09678aea1d643`
and result tree `e2986d43ac228878ec3b7e74f481021a647b7c25`.
Revalidate and obtain owner confirmation for changed references before use.
This authority expires automatically on integration or closure of #901.
Record consumption immediately upon integration with the resulting commit.
It creates no precedent and grants no audit verdict or publication approval
for #902 or #889. All other requirements of this Constitution remain in force.

### 6.2 Disposición transitoria de identidad observable de etapa 05

**CONSUMIDA** el 2026-12-18T21:34:06Z por #903, commit
`dcdebf3f50fe9ae77f90d0485d6ebfe2f24f220d`. Sin efecto residual
para integrar. TD-0118 y TD-0119 abiertos. El uso de auditoría se registra aparte.

El propietario de Monedario aprobó íntegramente la decisión SHA-256
`a27866b28681af31d57f3b1bc8dfcc505d3c0b4ae1adafea730318ad62005397`.
Registro UTC 2026-12-18T21:29:34Z. Se incorpora por referencia su texto íntegro.
La aprobación sustituye el estado de propuesta del original custodiado.

Desde la aprobación y para integrar una sola vez el parche documental
`dd2f29e7ea986ec809c7c63d7d7b479af3491c2f06f05a87ba82cd6acdbaac50`,
solo TD-0118 y TD-0119 en los términos exactos de la decisión quedan
exceptuados del efecto de bloqueo del §6 y del cierre de AGENTS.md,
incluidos los agregados. Conservar FAIL, verificar igualdad frente a
la base y exigir todos los demás controles y protecciones. Caduca al
integrar o abandonar el cambio. No revive §6.1 ni permite cambios de
producto. La autorización prospectiva de un único arranque nuevo del
#902 solo se activa al comprobar la integración exacta en main, sujeta
a las garantías previas de la decisión. Sin efecto sobre #889.

---

## 7. Performance Guardrails

- No unbounded loops on hot paths.
- No synchronous blocking in async context.
- Caching strategy must be explicit.
- Observability hooks required for critical flows.

Performance regressions must fail CI when measurable.

---

## 8. Technical Debt Governance

Debt must:

- Be logged in `/docs/TECH_DEBT_BACKLOG.md`.
- Include severity score (1-5).
- Include impact description.
- Include resolution strategy.

Severity 4-5 cannot remain unresolved beyond one release cycle.

---

## 9. Documentation Rules

- Every module must define responsibility.
- Architectural changes require ADR.
- Commit messages must follow structured format:

`TYPE(scope): description`

Types:

- `feat`
- `fix`
- `refactor`
- `chore`
- `test`
- `perf`
- `docs`

---

## 10. Deterministic Agent Protocol

When modifying code, the agent must:

1. State scope of change.
2. Identify impacted modules.
3. Confirm no contract break.
4. Confirm invariant preservation.
5. Confirm tests updated or unaffected.
6. Confirm CI gates pass logically.

If uncertainty exists, halt and request clarification.

---

## 11. Forbidden Patterns

- God objects.
- Circular dependencies.
- Hidden side-effects.
- Implicit global state.
- Business logic in controllers.
- Silent error swallowing.

---

## 12. Optimization Goal

This constitution exists to:

- Increase clarity.
- Reduce entropy.
- Enforce structural integrity.
- Make AI collaboration predictable.
- Eliminate regression classes.

If a proposed change increases entropy, it must be rejected.

---

## End of Constitution
