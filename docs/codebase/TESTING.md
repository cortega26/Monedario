# Testing — Monedario

> Documento descriptivo del harness de pruebas. Autoridad normativa: `docs/AI_ENGINEERING_CONSTITUTION.md` §5.
> Umbrales de cobertura: `vitest.config.ts` (numérico) y `docs/development/REGRESSION_PREVENTION.md` Regla 5.2 (por capa).

---

## Runner y configuración

| Herramienta | Versión | Configuración |
|---|---|---|
| **Vitest** | v4 | `vitest.config.ts` en raíz |
| **Node environment** | `node` (sin jsdom) | Definido en `vitest.config.ts` |
| **Alias** | `@` → `src/` | `resolve.alias` en `vitest.config.ts` |

Comandos: `pnpm run test` (corrida rápida, sin cobertura) y `pnpm run test:coverage` (la que usan CI y `check:ci`, con umbral de cobertura). Vitest ejecuta `tests/**/*.test.ts` salvo `tests/accessibility/**`, que corre con Playwright.

---

## Estructura de tests

```
tests/
├── domain/               # Funciones puras del dominio
├── application/          # Casos de uso con el snapshot económico real
├── infrastructure/       # Providers y adapters (EconomicParameterProvider)
├── integration/          # Comportamiento del sistema sin servidor
├── scripts/              # Scripts de CI/QA (gates check:*)
├── static-analysis/      # Contratos estáticos de workflows, artefactos y enlaces (*.e2e.test.ts)
├── unit/, utils/, config/, data/, pages/   # Unidades de UI, utilidades, configuración, datos y páginas
├── privacy/              # INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS (pnpm run test:privacy)
├── resilience/           # INVARIANT.RESILIENCE.* (pnpm run test:resilience)
├── workers/              # Cloudflare Workers de workers/
├── accessibility/        # Playwright + axe (requiere astro preview; fuera de Vitest)
└── test_*.py, conftest.py  # pytest (herramientas Python de scripts/)
```

Las tablas siguientes describen los archivos principales; no son un inventario exhaustivo (`ls tests/<dir>` es la fuente).

---

## Tests de dominio (`tests/domain/`)

Pruebas de funciones puras del dominio. Cero mocks, cero I/O.

| Archivo | Qué prueba |
|---|---|
| `EconomicParameters.test.ts` | Validación e invariantes de `EconomicParameters`; `assertEconomicParameters` |
| `TaxEngine.test.ts` | Tramos del Impuesto de Segunda Categoría; cálculo de montos y tasas marginales |

**Convención:** Las pruebas de dominio son las más simples — entrada → cálculo → resultado esperado. No deben mockear nada.

---

## Tests de aplicación (`tests/application/`)

Pruebas de casos de uso con parámetros reales tomados del snapshot económico.

| Archivo | Caso de uso probado |
|---|---|
| `CalculateNetSalary.test.ts` | Sueldo líquido completo |
| `CalculateMonthlyPayrollBase.test.ts` | Base imponible por tipo de contrato |
| `CalculateHonorariosNet.test.ts` | Liquidación boleta honorarios |
| `CalculateConsumerCredit.test.ts` | Cuota y TAE crédito de consumo |
| `CalculateMortgage.test.ts` | Dividendo hipotecario |
| `CalculateApvComparison.test.ts` | Comparativa APV A vs B |
| `CalculateRentAdjustment.test.ts` | Reajuste arriendo IPC |
| `CreditAmortization.test.ts` | Tabla de amortización |
| `EstimateFiniquito.test.ts` | Finiquito e indemnización |
| `EstimateUnemploymentCoverage.test.ts` | Cobertura seguro de cesantía |
| `SimulateCreditCardCost.test.ts` | Costo real tarjeta de crédito |
| `SimulateCreditPrepayment.test.ts` | Impacto prepago |
| `SimulateDebtRenegotiation.test.ts` | Renegociación de deuda |
| `SimulateOperacionRenta.test.ts` | Operación Renta |
| `SimulateRetirementProjection.test.ts` | Proyección pensión |
| `CalculatorPortfolio.test.ts` | Portafolio de calculadoras (contrato de todas) |
| `FinancialUseCases.regression.test.ts` | Suite de regresión: valores esperados fijos para todos los cálculos |

**Convención:** Los tests de aplicación reciben `EconomicParameters` reales (sin mock). Los valores vienen del snapshot `src/infrastructure/economic/economic-parameters.snapshot.json`.

---

## Tests de integración (`tests/integration/`)

Verifican comportamiento del sistema completo sin levantar un servidor.

| Archivo | Qué verifica |
|---|---|
| `canonical-urls.test.ts` | Todas las URLs canónicas son correctas y no usan `post.id` |
| `slug-collision.test.ts` | No hay colisión de slugs entre artículos |
| `homepage-content.test.ts` | Contenido mínimo de la homepage |
| `editorial-topic-policy.test.ts` | Política de no-canibalización entre temas |
| `cluster-source-of-truth.test.ts` | Coherencia de clústeres de enlazado interno |
| `analytics-utils.test.ts` | Utilidades de analytics (formato y sanitización) |
| `security-txt.test.ts` | Presencia y formato de `security.txt` |
| `safeGlobLoader.test.ts` | Carga segura de glob de contenido |

---

## Tests de scripts (`tests/scripts/`)

Pruebas de los scripts de QA y CI. La mayoría son unitarios de funciones internas de los scripts.

Categorías principales:
- **Hero images**: `hero-image-pool.test.ts`, `hero-images-config.test.ts`, `hero-images-prompt-plan.test.ts`, `check-hero-prompts.test.ts`
- **URL check**: `urlcheck-classify-external.test.ts`, `urlcheck-context.test.ts`, `urlcheck-external-artifacts.test.ts`, `urlcheck-extract-external.test.ts`, `urlcheck-host-registry.test.ts`
- **Editorial**: `frontmatter-schema.test.ts`, `check-editorial-timeliness.test.ts`, `refresh-editorial-volatile-data.test.ts`, `audit-topic-overlap.test.ts`
- **Legal**: `legal-citations.test.ts`
- **Images**: `check-images.test.ts`, `generate-images.test.ts`, `png-to-avif` (covered in `generate-images.test.ts`)
- **URL baseline guard**: `check-urls-baseline-guard.test.ts`
- **Domain boundaries**: `check-domain-boundaries.test.ts`
- **Weekly search report**: `build-weekly-search-report.test.ts`

---

## Tests de análisis estático (`tests/static-analysis/`)

Contratos sobre workflows, artefactos y enlaces que no requieren navegador (los archivos conservan el sufijo `*.e2e.test.ts`). Ejemplos: `workflow-artifacts.e2e.test.ts` (artefactos editoriales en `artifacts/`), `redirect-links.e2e.test.ts` (URLs oficiales que redirigen), `ci-build-artifact-reuse.e2e.test.ts` (reutilización de `dist/` en CI).

---

## Cobertura mínima requerida

- **Numérica:** umbral en `vitest.config.ts` (`coverage.thresholds`), aplicado por `pnpm run test:coverage` en CI y en `check:ci`.
- **Por capa** (`docs/development/REGRESSION_PREVENTION.md` Regla 5.2):

- Si se cambia `src/domain/**` → **al menos un archivo** en `tests/domain/**` debe añadirse o modificarse en el mismo PR.
- Si se cambia `src/application/**` → **al menos un archivo** en `tests/application/**` debe añadirse o modificarse en el mismo PR.
- Si se cambia `src/infrastructure/**` → **al menos un archivo** en `tests/infrastructure/**` debe añadirse o modificarse en el mismo PR.

---

## Regresiones conocidas

La suite `FinancialUseCases.regression.test.ts` es el artefacto de regresión primario. Contiene valores esperados fijados para cada calculadora. Si una fórmula cambia, **deben actualizarse los valores esperados y documentarse el cambio en el commit**.

---

## Snapshot económico en tests

Los tests de aplicación usan `src/infrastructure/economic/economic-parameters.snapshot.json` directamente (no hacen fetch). Si se actualiza el snapshot, algunos valores en tests de regresión pueden necesitar actualización.

---

## Convención de nombres

```
tests/<capa>/<NombreModulo>.test.ts         # unitario
tests/<capa>/<NombreModulo>.regression.test.ts  # regresión
```

---

## Referencias

- Configuración del runner: `vitest.config.ts`
- Umbrales de cobertura: `vitest.config.ts` y `docs/development/REGRESSION_PREVENTION.md` §5.2
- Gate de CI: `pnpm run test:coverage` (bloqueante en CI — `ci.yml`)
- Snapshot económico: `src/infrastructure/economic/economic-parameters.snapshot.json`
