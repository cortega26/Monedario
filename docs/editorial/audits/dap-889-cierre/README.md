# #889 · Cierre de C8 y 17 (D1/D2) para reauditoría independiente

Estado Draft. Sin dictamen nuevo, sin firma y sin Compliance. El dictamen
histórico FAIL sobre `4ea3c0d2` (98 afirmaciones: 96 VERIFIED, 2 ERROR en
`17` y `C8`, 0 TODO:SOURCE; ZIP externo SHA-256
`4445da116a4654ea9eb7d589b8d9671b7cf263ab8d522aa26c888858da6b36b8`) permanece
intacto y no se sobrescribe. Este expediente es la entrega de remediación del
implementador para una instancia nueva e independiente; ninguna afirmación se
marca VERIFIED aquí por decisión de quien corrigió el producto.

- Base auditada: `4ea3c0d272b9a69ee3fb88e84cb3695fd36eb3bd`
- Producto corregido: `1a2d6bf43ad076b990c0d11eceed1d7344ac8028`
- Delta de producto: solo `src/data/correcciones.json` y
  `tests/static-analysis/dap-no-retention-surfaces.test.ts` frente a la base.
  Artículo DAP, guía de fondo de emergencia, componentes de ingeniería,
  fechas (`context/page-lastmod-index.json`) y gobernanza: byte-idénticos
  (verificado por `git hash-object`). Sin cambios de URL, RSS ni slugs.

## Defectos corregidos

| ID | Causa | Cambio | Evidencia |
|---|---|---|---|
| D1 | La entrada `fondo-emergencia-chile-intereses-dap-20261214` decía «si juntos no superan 20 UTM» tras «sueldo e intereses», sumando el sueldo al límite | `fixed[0]` sustituido por la redacción del art. 57: solo el total de intereses entre todas las instituciones, con el sueldo expresamente excluido y límite inclusivo de diciembre del año respectivo | `evidence/red-guard-before-fix.log`, `evidence/oracle-art57.txt`, `evidence/surfaces.json` (`/correcciones/` en build) |
| D2 | La guarda C8 solo exigía frases en la guía y prohibía «se declaran/debes declararlos» en todo el registro; con D1 presente la suite quedaba verde (4/4) | La guarda lee el JSON, identifica la entrada por su ID y verifica los cuatro criterios (sujeto exclusivo del límite, agregación entre instituciones, exclusión expresa del sueldo, límite inclusivo); incluye un predicado que rechaza el texto defectuoso y variantes equivalentes que suman sueldo e intereses | Rojo: 1 failed / 5 passed (`evidence/red-guard-before-fix.log`). Verde: 6/6 (`evidence/green-guard-after-fix.log`) |

## Contraste normativo

- Art. 57 inc. 1° LIR (cita fijada S6, BCN LeyChile, 2026-12-13): exime las
  rentas del art. 20 N.º 2 «cuando el monto total de ellas no exceda en
  conjunto de veinte UTM de diciembre de cada año», siempre que las demás
  rentas sean solo del art. 22 y/o 42 N.º 1. El conjunto de 20 UTM son solo
  las rentas del art. 20 N.º 2; el sueldo condiciona la elegibilidad y no
  integra la suma. BCN no entrega texto por extractor en esta sesión (shell
  SPA, mismo comportamiento registrado por el MathAudit); se reusa la cita
  S6 fijada y se corrobora con el SII en vivo.
- SII 001.140.1289.014 (actualizada 17-07-2025, reconsultada 2026-12-14): el
  dependiente no está obligado a declarar en el Formulario 22 los intereses
  que no superan 20 UTM manteniendo su condición; si los supera, sueldo e
  intereses van a la base (eso no convierte al sueldo en parte del umbral).
- SII 001.140.2738.017 (AT 2026, reconsultada 2026-12-14): regla general
  IGC con la exención del art. 57 para quien obtiene solo sueldos o rentas
  de pequeño contribuyente.
- Contraejemplos (`evidence/oracle-art57.txt`): sueldo 35 UTM + intereses
  12+8 entre bancos = dentro del límite (el texto defectuoso lo excluía);
  12+8=20 cumple por límite inclusivo; 12+9=21 queda fuera.

## Seis superficies (build)

Ver `evidence/surfaces.json`: cuerpo de la guía de fondo correcto y sin
cambios; metadatos sin promesa fiscal; JSON-LD sin cambios de contenido;
catálogo/LLM y RSS reproducen la guía corregida; relacionados ya alineados
(guía DAP y calculadora sin cambios, `/correcciones/` con el texto corregido
y sin la variante defectuosa); motor sin cambios y guarda nueva en verde.

## Validación ejecutada (sobre el árbol corregido)

- Guarda DAP: roja antes de D1 y verde después (`evidence/*guard*.log`).
- Pruebas pertinentes: `CalculateTermDeposit`, `TermDepositSurfaces` y la
  guarda estática, 22/22 (`evidence/pertinent-tests.log`).
- Playwright DAP (`dap-contract`, `dap-restore`): 3/3
  (`evidence/playwright-dap.log`). En esta máquina el puerto 4321 estaba
  ocupado por un servidor ajeno; se usó preview propio en 4339 con config
  temporal eliminada tras la corrida.
- `pnpm run check:ci`: exit 0 (236 archivos, 2392 pruebas aprobadas, 1 omitida).
- `pnpm run build`: exit 0 (9856 enlaces, 0 internos rotos).
- Post-build: `check:correcciones` (47 entradas), `check:rss`,
  `check:urls:ci`, `check:indexable-url-freeze`, `check:toc-i18n`,
  `check:editorial-guard` y `check:economic-snapshot-freshness` en exit 0
  (`evidence/postbuild-gates.txt`).

## Reproducción desde la raíz

```bash
export PATH="$HOME/.nvm/versions/node/v22.24.0/bin:$PATH"
pnpm install --frozen-lockfile
pnpm exec vitest run tests/static-analysis/dap-no-retention-surfaces.test.ts
pnpm run check:ci
pnpm run build
grep -o "El sueldo no se incluye en el cálculo de este límite" dist/correcciones/index.html
git diff 4ea3c0d272b9a69ee3fb88e84cb3695fd36eb3bd 1a2d6bf43ad076b990c0d11eceed1d7344ac8028 --stat
```

Para reproducir el rojo, revertir solo `src/data/correcciones.json` a
`4ea3c0d2` en una rama aislada y repetir la primera prueba: debe fallar la
entrada pública por ID mientras el resto de la guarda rechaza las variantes.

Alcance acotado: no se tocaron la guía ya corregida, el artículo DAP, el
motor, las fechas ni la gobernanza; no se aceptó ningún ADR, no se firmó
ninguna puerta y #889 permanece en Draft.
