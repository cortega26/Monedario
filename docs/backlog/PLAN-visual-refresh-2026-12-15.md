# Plan: visual refresh — sistema base + 3 tipos de página

Fecha: 2026-12-15
Estado: Implemented 2026-12-15 (pendiente de revisión humana / PR)
Rama: `feat/visual-refresh` (worktree `/tmp/opencode/monedario-visual-refresh`,
desde `origin/main@760f9a1b`). El directorio principal de trabajo queda fuera de
esta rama para no interferir con el trabajo paralelo de fondo (artículos y
matemáticas) de otro agente.

## Propósito

Crear el sistema visual mínimo que hoy no existe (tokens de elevación, botón
único, campo de calculadora accesible, panel de resultado con jerarquía) y
aplicarlo en los tres tipos de página del sitio: home, una calculadora de
referencia y el tipo artículo. Sin cambiar rutas, fórmulas, contenido YMYL ni
semántica pública.

## Scope block

In scope:

- `src/styles/global.css` (tokens `--shadow-card`/`--shadow-raised` light+dark
  y su exposición a Tailwind v4 vía `@theme inline`).
- Nuevo `src/components/Button.astro` (`primary|secondary|ghost`,
  `sm|md|lg`, anchor si hay `href`, `<button>` en caso contrario).
- Mejora retrocompatible de `src/components/calculator/CalculatorField.astro`
  (alto táctil 44px, foco visible, `prefix`/`suffix`, `error`, `*` de
  obligatorio) y de `calculator/CalculatorResultPanel.astro` (elevación).
- Aplicación en home: `src/pages/index.astro`, `src/components/HeroHomepage.astro`,
  `src/components/Card.astro` (solo clase de elevación).
- Aplicación en calculadora de referencia: `src/pages/calculadoras/sueldo-liquido.astro`
  solo en sus campos principales (`inputmode` numérico; el prefijo `$` no se
  aplica ahí porque todos sus labels ya incluyen `($)` y `formController.ts`
  reescribe el texto del label) y vía
  `src/components/PrimaryCTA.astro` y `src/components/CalculatorCard.astro`.
- Aplicación en tipo artículo: `src/components/CalculatorCTA.astro` (fuera el
  emoji 🧮, entra `Button`) y `src/components/ArticleDecisionIntro.astro`.
- Este plan y, al cerrar, su fila de evidencia.

Out of scope:

- `src/data/blog/**` y cualquier contenido editorial/YMYL (otra sesión paralela).
- `src/domain/**`, `src/application/**`, fórmulas y parámetros económicos.
- Rutas, slugs, canonical, RSS, sitemap: cero cambios.
- Migrar el resto de calculadoras/artículos: lo adoptan al usar los componentes
  compartidos; la migración página a página es trabajo posterior.
- `LinkButton` en paginación/back/socials: se conserva; migrará a `Button ghost`
  en una pasada posterior.

## Autoridad e invariantes

- Precedencia: `docs/AI_ENGINEERING_CONSTITUTION.md` > `AGENTS.md` >
  `context/*.md` > código.
- `URL.PUBLIC.NO_POST_ID`: no se construye ninguna URL pública nueva.
- Sin nuevas superficies indexables (foco estricto hasta 2026-11-02): esta
  rama no crea rutas.
- `no-console: error` en `src/`: el componente nuevo no usa consola.
- Criterios de calidad visual: contraste AA ya tokenizado en `global.css`,
  objetivos táctiles ≥44px, foco visible (WCAG 2.2 §2.4.7), respeto de
  `prefers-reduced-motion` ya presente en la base.

## Supuestos

- A1: se preservan IDs, atributos ARIA, `data-analytics-*` y textos de CTA en
  todas las migraciones; solo cambian clases/componentes.
- A2: `CalculatorField` conserva su API actual; `prefix`/`suffix`/`error` son
  aditivos y nadie los pasa todavía salvo la calculadora de referencia.
- A3: la sombra es decorativa: ningún test debe depender de ella.

## Verificación

| Pieza | Comando | Esperado |
|---|---|---|
| Tipos/componentes | `pnpm exec astro check` | sin errores |
| Lint + formato | `pnpm run lint`, `pnpm run format:check` | sin errores |
| Tests unitarios | `pnpm run test` | suite en verde |
| Build completo | `pnpm run build` | build + gates post-build en verde |
| A11y calculadora | Playwright `tests/accessibility/calculator-semantics.test.ts` con preview | en verde (labels/foco) |
| Diff de rutas | `pnpm run check:routes` | sin cambios de rutas (no hay cambios de URL) |

Rollback: revertir la rama completa (`git revert` del merge) o descartarla;
no hay migraciones de datos ni cambios de contenido.

## Progress log

- 2026-12-15: creada rama/worktree desde `origin/main@760f9a1b`; auditoría
  previa en sesión anterior (sistema visual: 24 CTAs pill duplicados, 154
  `rounded-xl border`, ~7 sombras, inputs sin foco visible).
- 2026-12-15: plan creado antes de editar (Rule 2.13/2.14).
- 2026-12-15: implementado el sistema base (`Button`, tokens de elevación,
  `CalculatorField` accesible, `CalculatorResultPanel` elevado) y aplicado en
  home (`index` + `HeroHomepage` + `Card`), calculadora de referencia
  (`sueldo-liquido` vía componentes compartidos + `inputmode`) y tipo artículo
  (`CalculatorCTA` sin emoji, `ArticleDecisionIntro`).
- 2026-12-15: verificación — `astro check` 0 errores (697 ficheros); `lint`
  limpio; `test` 233 ficheros / 2359 tests en verde (1 skipped);
  `build` OK (postbuild 26 checks, 334 páginas, urlcheck 9818 enlaces sin
  rotos); `check:routes` sin cambios (54 = 54); `check:rss` OK (el alta de 1
  ítem es drift previo del baseline en `origin/main`, ajeno a esta rama);
  `check:docs` y `format:check` OK; Playwright `calculator-semantics`
  3 passed contra el build (config temporal en puerto 4327 porque el 4321 lo
  ocupa otro proyecto local; config borrada al terminar).
- 2026-12-15: revisión visual previa al push (capturas desktop/móvil de home,
  calculadora de referencia, artículo, índice de calculadoras, foco por
  teclado y modo oscuro): todo correcto — H1 Fraunces, botones unificados,
  foco punteado visible, input de 44px, contraste dark OK. Única corrección:
  `CalculatorCard` adopta también `shadow-card` para no verse plana frente a
  `Card`. Observaciones preexistentes fuera de alcance: el CTA «VER TODOS» de
  indicadores se envuelve en móvil, y quedan `focus:outline-none` en
  componentes aún no migrados.
- Riesgos/notas para la migración posterior: quedan `focus:outline-none` en
  componentes aún no migrados (p. ej. chips de escenarios en sueldo-liquido);
  en páginas que reescriben el texto del label vía `labelId`, el `*` visual de
  obligatorio desaparece al cambiar el modo (el atributo `required` semántico
  permanece); la API `prefix`/`suffix` de `CalculatorField` queda lista pero
  sin estrenar en sueldo-liquido por lo indicado en el bloque de alcance.
