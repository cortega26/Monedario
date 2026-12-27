# PRODUCT.md — Monedario (`monedario.cl`)

## Product Identity

**Monedario** is an independent Chilean personal finance education portal and interactive calculator suite operating in a **YMYL (Your Money, Your Life)** domain.

- **Domain:** `https://monedario.cl`
- **Locale & Dialect:** Chilean Spanish (`es-CL`). Rioplatense voseo and marketing hype are forbidden.
- **Business Model:** Free, ad-free, no account/login required, reader-supported.
- **Architecture:** Static Astro site on Cloudflare Pages. All financial calculations run **100% locally in the browser** — user inputs and results never leave the device (`INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS`).

## Target Audience & Core Jobs-to-Be-Done

1. **Salaried workers & job changers:** Verify payslips, convert gross ↔ net salary (`sueldo líquido`), understand AFP/Fonasa/Isapre/AFC/Impuesto 2ª Categoría deductions, estimate severance (`finiquito`), and compare AFP commissions.
2. **Independent contractors & taxpayers:** Calculate `boletas de honorarios`, `Operación Renta`, APV tax regimes, and IVA.
3. **Savers, borrowers & households:** Convert UF/UTM, compare time deposits (`DAP`), evaluate mortgages, credit prepayments, debt renegotiation, and inflation/rent adjustments.

## Trust & Credibility Posture

Credibility on `monedario.cl` comes from **institutional restraint, verifiable sources, and calculation transparency** — never from promotional copy or visual decoration:

- Every YMYL guide and calculator declares explicit **cut-off dates** (`Fecha de corte`), **official Chilean sources** (SII, Superintendencia de Pensiones, Dirección del Trabajo, CMF, BCN, ChileAtiende), and a visible **methodology / error-reporting path**.
- Economic parameters (UF, UTM, IMM, AFP commissions) come from deterministic build-time snapshots via `getEconomicParameters()` — calculators never make third-party runtime API calls (`INVARIANT.RESILIENCE.CALC_LOCAL_DEPS`).
- Essential explanations and reference tables render cleanly without JavaScript (`INVARIANT.RESILIENCE.CONTENT_WITHOUT_JS`).

## Surface Modes

Every page on `monedario.cl` operates primarily in one of two surface modes (or a clean transition between them):

1. **`Read` mode** — Guides, long-form explainers, glossary entries, legal/methodology pages, and below-the-fold calculator explainers.
   - Priority: effortless comprehension, optimal reading measure (`65–72ch`), authoritative heading hierarchy, and frictionless scanning of tables and sources.
2. **`Operate` mode** — Interactive financial calculators, input forms, scenario comparisons, and itemized result breakdowns.
   - Priority: immediate input-to-output hierarchy, crisp numeric alignment, clear distinction between illustrative preview and live calculation, and zero visual clutter.

## Hard Product & Engineering Invariants

1. **Zero functional regressions:** UI and design-system work must never alter financial calculation logic, CLP integer math, UF/UTM/tax rules, Astro routes, canonical/SEO metadata, or JSON-LD structured data.
2. **Strict code hygiene:** Strict TypeScript (no `any`), no `console.*` in `src/`, styling maintained in design tokens and Tailwind utilities without one-off inline style hacks.
3. **Public identity contract:** Never derive public URLs from `post.id` (`URL.PUBLIC.NO_POST_ID`); preserve `trailingSlash: "always"` and existing route/RSS contracts.
4. **No filler marketing copy ("botsplaining"):** Every heading, helper text, and disclaimer must carry concrete informational value. Never narrate obvious UI mechanics or add decorative hype.
