# DESIGN.md — Monedario Visual System

## Design Direction

**Authoritative, calm, institutional clarity — reference manual + precision tool.**

Credibility comes from typographic hierarchy, crisp 1px structural rules, disciplined data density, and restraint. The interface should feel like a well-edited financial reference publication paired with a precision instrument — never a SaaS marketing template.

---

## Color System & Contrast Contract

Core brand hue (`#1a4f8a` light / `#6cb1f5` dark) is locked. All text tiers are defined via semantic CSS custom properties — **never via opacity attenuation (`opacity-80`, `/75`, `/85`) on text**.

### Light Mode (`html[data-theme="light"]`)

| Role | Token | Value | Verified Contrast (WCAG AA ≥ 4.5:1) |
|---|---|---|---|
| Canvas (Read) | `--background` | `#f8f9fb` | — |
| Canvas (Operate) | `--calc-canvas` | `#f2f5f9` | — |
| Elevated surface | `--calc-card` | `#ffffff` | — |
| Subtle surface | `--calc-card-subtle` | `#f7f9fc` | — |
| Result highlight tint | `--calc-result-tint` | `#eef5fc` | — |
| Muted surface | `--muted` | `#dde3ed` | — |
| Primary ink | `--text-primary` / `--foreground` | `#1a2332` | 14.98:1 on `--background` |
| Secondary ink | `--text-secondary` | `color-mix(in srgb, #1a2332 75%, #f8f9fb)` | 6.75:1 on `--background` |
| Muted ink (hints, captions, placeholders) | `--text-muted` | `color-mix(in srgb, #1a2332 70%, #f8f9fb)` | 5.73:1 on `--background`, 6.02:1 on `#ffffff`, 4.68:1 on `--muted` |
| Primary accent (links, active states) | `--accent` | `#1a4f8a` | 7.88:1 on `--background`, 7.55:1 on `--calc-result-tint` |
| Secondary accent (net take-home / positive) | `--color-accent-2-text` | `#055f57` | AA verified on light tints |
| Hairline borders | `--border` / `--calc-border` | `#c8d3e0` / `#d3dce8` | Structural 1px rules |
| Semantic status text | `--color-success-text` / `--color-danger-text` / `--color-warning-text` | `#166534` / `#b91c1c` / `#854d0e` | AA verified |

### Dark Mode (`html[data-theme="dark"]`)

| Role | Token | Value | Verified Contrast (WCAG AA ≥ 4.5:1) |
|---|---|---|---|
| Canvas (Read) | `--background` | `#0f1923` | — |
| Canvas (Operate) | `--calc-canvas` | `#0b141d` | — |
| Elevated surface | `--calc-card` | `#13202e` | — |
| Subtle surface | `--calc-card-subtle` | `#18283a` | — |
| Result highlight tint | `--calc-result-tint` | `#152b42` | — |
| Muted surface | `--muted` | `#1e3a5f` | — |
| Primary ink | `--text-primary` / `--foreground` | `#e2e8f0` | 14.39:1 on `--background` |
| Secondary ink | `--text-secondary` | `color-mix(in srgb, #e2e8f0 75%, #0f1923)` | 8.50:1 on `--background` |
| Muted ink (hints, captions, placeholders) | `--text-muted` | `color-mix(in srgb, #e2e8f0 70%, #0f1923)` | 7.55:1 on `--background`, 6.37:1 on `--calc-card-subtle`, 4.90:1 on `--muted` |
| Primary accent | `--accent` | `#6cb1f5` | 7.81:1 on `--background`, 5.06:1 on `--muted` |
| Secondary accent | `--color-accent-2-text` | `#14b8a6` | AA verified |
| Hairline borders | `--border` / `--calc-border` | `#2a4a6b` / `#284461` | Structural 1px rules |
| Semantic status text | `--color-success-text` / `--color-danger-text` / `--color-warning-text` | `#4ade80` / `#f87171` / `#facc15` | AA verified |

**Contrast Invariant:** Every label, helper text, placeholder, metadata caption, and legal/methodology disclaimer MUST meet **WCAG 2.1 AA (≥ 4.5:1)** in both light and dark modes. Never apply `/75`, `/80`, `/85`, or `opacity-*` to text tokens.

---

## Typography System

| Role | Font Family | Usage |
|---|---|---|
| Wordmark | `General Sans` (600) | Site brand mark only (`Header.astro`) |
| Display (`--font-display`) | `Fraunces`, Georgia, serif | `Read` mode H1/H2 headings and flagship primary result headline (`sueldo-liquido`). Not loaded on general calculators to protect mobile LCP (`TD-0101`). |
| Body & UI (`--font-body`) | `Source Sans 3`, system-ui, sans-serif | All body copy, navigation, labels, controls, tables, and `Operate` mode headings. |

### Numeric Typography Invariant (`tabular-nums`)

**Every monetary figure (CLP, UF, UTM), percentage rate, input, ledger row, and data table column MUST enforce `font-variant-numeric: tabular-nums`.**

- Applied globally to `main[data-layout="calculator"]` inputs, tables, `#resultado`, `[data-calc-tabular]`, and `.app-prose table` (`th, td`).
- Never mix system monospace (`font-mono`) with `Source Sans 3` for normal currency ledger rows unless showing a formula expression; use `Source Sans 3` + `tabular-nums` + `font-semibold` for clean vertical alignment.

### Headings & Labels

- **Sentence case everywhere.** Do NOT use ALL-CAPS wide-tracked eyebrows (`uppercase tracking-widest`) above headings or inside cards.
- **Hierarchy via size, weight, and spacing** — primary page H1s use `text-foreground` (dark ink on light canvas) rather than link-accent color, keeping blue `--accent` reserved for interactive actions and links.

---

## Geometry, Borders & Elevation

Prefer **crisp `1px` borders, clean whitespace, and typographic contrast** over nested boxes and drop shadows.

| Element | Radius | Border & Shadow |
|---|---|---|
| Primary containers (form panel, result panel, summary block) | `rounded-lg` (`0.5rem`) | `1px solid var(--calc-border)` / `var(--border)`, hairline shadow (`0 1px 2px rgb(15 23 42 / 0.04)` in light, `none` in dark) |
| Interactive controls (inputs, selects, buttons, segmented controls) | `rounded-md` (`0.375rem`) | `1px solid`, no heavy shadows |
| Compact status indicators (`.calc-state-pill`) | `rounded` (`0.25rem`) | `1px solid`, subtle semantic tint |
| Section dividers | — | `1px solid var(--border)` (never dashed `<hr>` clutter between editorial sections) |

---

## Surface Mode Specifications

### Global Container (`app-layout`)

- **Max width:** `max-w-[85rem]` (`1360px`) with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`), giving `1296px` usable width on Full HD, QHD, and 4K displays without over-stretching scanning distance.

### `Read` Mode (Guides, Articles, Explainers, Methodology)

- **Reading measure:** Constrain long-form prose (`#article`, explainer sections) to `max-w-[68ch]` (65–72 characters per line) with generous vertical rhythm. Keep the sticky TOC (`w-56 xl:w-64`) anchored alongside the article via fixed gaps (`lg:gap-12 xl:gap-16`, never `justify-between`) so wide viewports do not create a floating void between prose and index. Cap article hero images at `max-w-6xl` (`1152px`) to avoid upscaling `1200px` assets.
- **Editorial brief (`ArticleDecisionIntro`):** Single flat bordered surface with border-separated columns (`Fecha de corte` and `Fuentes oficiales` divided by hairlines, not nested cards) and an unboxed collapsible scope disclosure below a `1px` rule.
- **Navigation & trust chrome (`TOCSidebar`, `VerificationBlock`, author bio, `ContextLinkSection`, `NextSteps`, `RelatedPosts`):** Flat, border-separated bands that stay subordinate to the article text. Zero decorative gradients, zero nested card-in-card containers.

### `Operate` Mode (Calculators, Forms, Result Breakdowns)

- **Layout:** Canonical asymmetric split (`calc-split-grid`: `minmax(0, 440px) minmax(0, 1fr)` on `lg+`, expanding to `minmax(0, 460px) minmax(0, 1fr)` with `2.5rem` gap on `xl+`) with a sticky result panel (`calc-result-sticky`).
- **Form panel (`CalculatorFormCard`):**
  - Presets (`CalculatorPresets`) render as an unboxed top strip separated by a `1px` bottom rule (no nested box, no decorative dot).
  - Step headings (`CalculatorStepHeading`) use crisp tabular numbers + sentence-case labels separated by `1px` top rules.
  - Inputs (`CalculatorField`) use `min-h-11` touch targets, `rounded-md` framing, `tabular-nums`, and AA-compliant `placeholder:text-muted`.
  - No pulsing "live" status dots; keep update status calm and understated.
- **Result panel (`CalculatorResultPanel`):**
  - Top `2px–3px` accent rule anchors the output surface.
  - Headline figure sits in a clean left-accent band (`border-l-2` dashed for preview, solid `--accent` for live calculation) — never a boxed card inside a card.
  - Itemized breakdown rows use clean horizontal hairline dividers (`border-b`) and right-aligned `tabular-nums`.
  - Secondary figures (annualized totals, employer cost, caps) and data freshness/disclaimers sit beneath `1px` top rules — never inside nested bordered mini-cards.
  - Mobile sticky bar (`CalculatorMobileBar`) uses an opaque surface (`bg-[var(--calc-card)]`) with crisp `1px` border and `shadow-sm` — never glassmorphism.

---

## Banned AI-Slop Patterns

The following patterns are explicitly forbidden across `monedario.cl`:

1. **Card-in-card nesting** — No bordered rounded cards placed inside another bordered rounded card. Use `1px` dividers, spacing, and typography to group sub-sections.
2. **Decorative gradients & background glows** — No `linear-gradient(...)`, `radial-gradient(...)`, `bg-gradient-to-*`, or soft tinted glow backdrops.
3. **Glassmorphism** — No `backdrop-blur-*` or translucent frosted cards/dropdowns/bars.
4. **ALL-CAPS tracked eyebrow pills above headings** — No `uppercase` + `tracking-wide`/`wider`/`widest`/`[0.14em]` kicker labels.
5. **Generic icon-in-tinted-box feature grids & emoji UI chrome** — No `🧮`/`🚀`/`✨` emojis or decorative icon badges in institutional blocks.
6. **Filler marketing copy ("botsplaining")** — No redundant explanations of obvious UI behavior.
7. **Bouncy, pulsing, or gratuitous animations** — No `animate-pulse`, `animate-bounce`, `animate-ping`, or spinning theme-toggle rotations. Respect `prefers-reduced-motion: reduce`.
8. **Heavy multi-layer drop shadows & mixed pill-radius soup** — No `shadow-lg` / wide diffuse shadows or `rounded-2xl` / `rounded-full` buttons mixed inconsistently with rectangular inputs.
9. **Opacity-attenuated text & one-off inline style hacks** — Use semantic color tokens and Tailwind utility classes.
