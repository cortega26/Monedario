# Revisión única (matemática y cumplimiento) del PR #889

- **Rama y SHA:** `fix/dap-aislado-13`, `b467a930016022c1e6914b943a9a2b4cbf49d1f2`
- **Base:** `origin/main` `6ed514793156b30151785060c35ec42139e497ff`
- **Fecha:** 2026-12-23
- **Criterio:** ADR-20261223-revision-unica-correcciones (puntos 3 y 4) y `docs/editorial/NORMA_YMYL.md`
- **Veredicto: PASS.** Sin bloqueos del punto 3. Quedan observaciones y límites para la firma humana.

## Método e independencia

- Soy un subagente de Claude (Sonnet 5.6) lanzado por una sesión de integración, que redactó mis instrucciones y actualizó la rama con `main`. No escribí los cambios revisados.
- El contexto heredado incluía instrucciones del proyecto, índice de memoria y mensajes del usuario a la coordinadora, pero no la conversación ni el razonamiento del autor.
- Consulté un asesor automático de Claude para el plan de revisión. Ejecuté las comprobaciones yo mismo.
- Los expedientes `dap-889-*` se usaron solo para localizar hallazgos. No heredo sus veredictos.
- Solo el punto 3 del ADR produce FAIL. Lo demás figura como observación.
- Worktree nuevo en `/tmp/claude-1000/revision-889/wt`. Sin commits, push, comentarios ni cambios de compuertas. Los archivos temporales de prueba se retiraron y el árbol quedó limpio.

## Comandos

```bash
git fetch origin
git worktree add --detach /tmp/claude-1000/revision-889/wt b467a930
git diff origin/main...HEAD
pnpm install --frozen-lockfile --prefer-offline
pnpm run build:ci
pnpm exec vitest run --coverage.enabled=false
pnpm exec astro check
pnpm run lint / format:check / check:boundaries / check:correcciones / check:editorial /
  check:editorial-timeliness / check:legal-citations / check:legal-constants / check:audit-artifacts /
  check:docs / check:context / check:risk-tiers / check:catalog-drift / check:article-registration /
  check:official-host-registry / check:homepage-surface-freshness / check:economic-source-consistency
pnpm exec astro preview --port 4389
pnpm exec playwright test -c <config temporal, puerto 4389> dap-contract dap-restore \
  calculator-scenario-consistency calculator-states calculator-result-a11y
python3 -I /tmp/claude-1000/revision-889/scripts/oracle.py
node /tmp/claude-1000/revision-889/scripts/{ui,ov,dv}.mjs
gh pr view 889 --json headRefOid,isDraft,mergeable,statusCheckRollup
curl / pdftotext sobre las fuentes (sin imitar navegador)
```

## Resultados

| Control | Resultado |
|---|---|
| Vitest | 237 archivos, 2433 pruebas aprobadas, 1 omitida |
| Playwright (cinco archivos indicados) | 93 aprobadas |
| `astro check` | 0 errores, 0 avisos |
| `build:ci` | Correcto, 27 comprobaciones posteriores sobre 334 páginas |
| Controles `check:*` listados | Correctos, salvo vigencia |
| `check:editorial-timeliness` | Falla solo por `bancos-y-fintech-chile.md` (fuera de alcance, #902) |
| CI en GitHub para este SHA | Controles ejecutados en verde. PR en Draft y `MERGEABLE` |

### Cálculo con código propio

- Oráculo con `Fraction` (sin importar el motor) para las cifras publicadas y los bordes.
- Contraste con aritmética entera propia contra `depositUnits` y `formatDepositCLP`: 200.000 casos pseudoaleatorios (montos hasta `MAX_SAFE_INTEGER`, 1 a 1095 días, 0,01% a 50%). Sin discrepancias en interés, total, identidad capital más interés ni TEA (tolerancia: el mayor entre 1e-6 absoluto y 1e-9 relativo).
- Cifras confirmadas: equilibrio 2,93%; 3,9452% simple y 3,8683% efectivo; $1.039.452, $1.029.784 y $1.049.704; reales 1,93%, 0,99% y 0%; $73.973 / $5.073.973; $123.288.

### Navegador (1366 px y 390 px)

- Cálculo válido, coma y punto decimal, empate de medio peso y monto máximo: correctos.
- Entradas inválidas después de un resultado válido: se borra el resultado, se ocultan compartir y acciones, y no se puede guardar.
- Guardar, comparar, recargar, cargar y eliminar en depósito a plazo: correcto. Un escenario con formato anterior se recalcula y uno incompatible queda excluido.
- El panel de escenarios es compartido. Guardar, cargar y eliminar funcionan también en crédito de consumo, sueldo líquido, interés compuesto, dividendo, tarjeta y jubilación. Un almacén corrupto muestra aviso sin errores de página.
- Sin errores de consola en depósito a plazo. Las solicitudes externas se bloquearon.
- Desbordamiento horizontal: ver observaciones 4 y 8.

### Fuentes primarias

| Fuente | Resultado |
|---|---|
| CMF, RAN 2-1 | Confirma 7 días, 90 días en UF o IVP, retrocompra y cuentas de ahorro a plazo |
| CMF Educa | Confirma mínimos de pago 7 y 90 días y la excepción fuera de UF o IVP |
| Banco Central, metodología UF | Confirma reajuste geométrico del día 10 al 9 con el IPC del mes anterior |
| LIR art. 57, texto refundido publicado por el SII (`dl824.pdf`, a Ley 21.047; `leyimpuestoalarenta.pdf`, a Ley 21.210) | Confirma 20 UTM en conjunto, diciembre y las demás rentas solo de los arts. 22 y/o 42 N.º 1. BCN respondió 401 a la descarga XML |
| SII 001.140.1289 | Confirma la no obligación de declarar y la inclusión de sueldo e intereses al superar el límite |
| SII 001.140.2738 (31/03/2026) | Confirma Global Complementario y la exención de 20 UTM |
| SII 001.140.0597 (27/03/2026) | Consultada. No contradice el texto |
| Compendio III.B.1 n.º 3 | Parcial, ver límite 1 |
| BancoEstado | No verificada, ver límite 2 |

### Otras páginas (punto 2 del ADR)

Busqué en `src/` y en parte de `dist/` promesas de neto, retención del 4%, TIR o tasa efectiva, 20 UTM, declaración de intereses, plazos y rescate. No encontré contradicciones con lo corregido. Ver observación 3.

### Hallazgos de expedientes anteriores

Revisé los README de `docs/editorial/audits/dap-889-*`, `20261213-1345-dap/defectos.json` y `20261222-1045-remediacion/02-dossier.md`. No reproduje ningún defecto de producto abierto en este SHA: redondeo y saldos grandes, TEA, validación de entradas, restauración de escenarios, persistencia, límite conjunto de la corrección, formato de porcentajes, fuentes, FAQ de comparación, rescate y promesa de neto. Los hallazgos `M-D1` y `C-DAP-A1` son del paquete de auditoría, no del producto. Queda como residuo menor `reviewPolicy.computedAt: 2026-05-14` en el artículo (`C-DAP-D3`), que no cae en el punto 3. El dossier de remediación menciona incidencias `D-005` y `D-006` cuyo detalle no está en ese archivo ni lo revisé. No repetí las mutaciones de las guardas (G1, CAT1). Siguen pendientes actos humanos: el ADR-20261213-dap-precision está `Proposed` y los paquetes de publicación están `BLOCKED` y sin firma.

## Bloqueos

Ninguno.

## Observaciones (no bloquean)

1. **Separador de miles (la más relevante).** En la calculadora, `500.000` se interpreta como $500 y `1.000` como $1, mientras que `5.000.000` se rechaza (`parseDepositField`, `src/application/use-cases/CalculateTermDeposit.ts`). No lo clasifico como función rota: la ayuda del campo dice «Sin separadores de miles», el resultado muestra el monto interpretado, y en `main` el campo numérico con `parseFloat` convierte `500.000` en 500 según la semántica estándar (inferido del código, no ejecutado en `main`). La conducta es deliberada según `dap-889-contract/README.md` («1.000 significa uno, nunca mil»). La ayuda del monto dice además «Usa punto o coma solo para decimales», aunque el campo exige pesos enteros. Aun así, es un error fácil para un lector chileno. Recomiendo una tarea que rechace un punto o coma seguido de exactamente tres cifras en el monto.
2. **Alcance del ADR.** El punto de Decisión excluye «cambios de motores de cálculo» y este PR modifica `CalculateTermDeposit`. La sección Transición nombra #889 expresamente, por lo que apliqué la revisión única. Conviene que el propietario confirme que acepta esa lectura.
3. **Rescate en otras páginas.** `fondo-emergencia-chile.md` (línea 105, página que el PR modifica en otra sección) y `como-elegir-inversion-segun-plazo-riesgo-objetivos.mdx` (línea 164) dicen que las condiciones varían o que se puede perder parte del interés, sin advertir que la institución puede negar el retiro. No es falso, pero está incompleto frente a la guía corregida. La línea 105 atribuye además las condiciones de retiro a normas de la CMF, mientras la guía corregida cita el Compendio del Banco Central. Es texto anterior al PR.
4. **`/correcciones/` a 390 px** desborda 194 px por direcciones largas en `sources`. El problema ya lo producen otras entradas (hasta 581 px de ancho de texto). Las del PR siguen el mismo patrón (584 px la mayor).
5. **Entrada histórica editada.** El PR reescribe el `fixed` de la corrección del 29 de septiembre. No es silencioso, porque el texto remite a la aclaración y hay una entrada nueva, pero NORMA §5.4 pide no reescribir el historial. Tampoco menciona la entrada del 13 de diciembre los importes del ejemplo que cambiaron en unos pesos.
6. **Vigencia en fondo de emergencia.** El aviso dice «vigente al 2026-05-03» y `updatedDate` es 2026-12-14. NORMA 1.1.9 pide coherencia si existe «Última revisión».
7. **Almacén de escenarios.** Ahora un valor que no sea lista, bajo cualquier clave, invalida el almacén para todas las calculadoras. Las filas dañadas cuentan para el cupo de seis. No encontré una vía normal que produzca esos datos.
8. **Cifras extremas a 390 px.** Con el monto máximo (unos 9.007 billones) hay 84 px de desbordamiento. Con montos de $999.999.999 no hay.
9. **FAQ del plazo mínimo reajustable.** Responde solo por el pago de intereses y reajustes. El cuerpo de la guía indica que los 90 días también rigen para contratar en UF o IVP. Es incompleta, no falsa.

## Límites

1. **Compendio III.B.1.** `bcentral.cl` y `coleccion.bcentral.cl` devolvieron una página de protección. No la evadí. Un extracto del buscador sobre el PDF oficial confirma la autorización facultativa previa solicitud y los 3 días hábiles bancarios. La parte sobre pago de devengados según lo convenido y tasas de mercado **no la verifiqué** de forma independiente, ni si la versión enlazada es la vigente. `20261222-1045-remediacion/sources.yaml` incluye la transcripción del n.º 3, con un cotejo en BCN `idNorma=257827`, y el artículo coincide con ella. Es evidencia del autor, no mía.
2. **BancoEstado.** La descarga devolvió «Página no encontrada». La afirmación de que ese producto no permite retiro anticipado **no está verificada**. Quien firme debe abrir el enlace en su navegador. El `sources.yaml` de remediación (S9, consulta del 2026-12-13) registra la cita «No, Banco Estado no permite retiro anticipado. Se debe esperar al vencimiento», que respalda la frase. Es evidencia del autor, sin captura archivada.
3. No verifiqué la página de indicadores diarios del Banco Central más allá de que responde.
4. Solo Chromium local. No probé producción, lectores de pantalla ni otros navegadores.
5. El texto refundido del art. 57 más reciente que leí llega a la Ley 21.210 (febrero de 2020). La vigencia de las 20 UTM la respaldan las FAQ del SII (1289, actualizada en 2025, y 2738, en 2026), no ese PDF.
6. No ejecuté `check:ci` completo ni `pnpm run build`; usé `build:ci` y los controles por separado.

## Pendiente para integrar

El ADR (punto 6) pide el registro como `05-math-audit.md` en la carpeta de la ejecución. No lo agregué porque no debía modificar la rama. Faltan además la firma humana y la autorización de publicación.

## Verificación posterior (sesión de integración, no es del revisor)

Los dos límites del informe se comprobaron el 2026-12-23 en el Chrome del propietario:

- **BancoEstado:** la pregunta frecuente de la página enlazada dice «No, Banco Estado
  no permite retiro anticipado. Se debe esperar al vencimiento».
- **Compendio III.B.1 n.º 3:** el PDF enlazado confirma la autorización facultativa,
  los 3 días hábiles bancarios, el pago de intereses y reajustes devengados en los
  términos que se convengan, las tasas de mercado y el deber de informar las
  condiciones generales. No se comprobó si existe una versión posterior.

## Comprobación posterior

- **SHA:** `011b1a6c592a8a1979a078a08a46e9355d9b61b1` (`origin/main` `d13525678b3e36f6b3af21755b3b5c1448e764b3`, con #902 y #937)
- **Fecha:** 2026-12-23
- **Veredicto: FAIL**, por un bloqueo de una sola línea.
- **Método:** mismo subagente de la revisión anterior, no autor de los cambios. Worktree nuevo `/tmp/claude-1000/revision-889/wt2`. Sin modificaciones, commits ni evasión de filtros. Alcance: resolución de conflictos (`git show --remerge-diff`), diferencia frente a `b467a930` y coherencia entre páginas (ADR, punto 5).

### Bloqueo

**B1. `/correcciones/` remite a una aclaración con una fecha que no existe.**

- **Dónde:** `src/data/correcciones.json`, línea 1308, entrada `deposito-a-plazo-retencion`, `fixed`: «Consulta la aclaración del 14 de diciembre de 2026 sobre cuándo declararlos».
- **Evidencia:** la entrada a la que remite (`fondo-emergencia-chile-intereses-dap-20261214`) ahora tiene `date: 2026-12-23`. No hay ninguna entrada fechada el 2026-12-14. En navegador, a 1366 y 390 px, `/correcciones/` muestra la mención al 14 de diciembre.
- **Categoría:** punto 3, dato falso introducido por el cambio de fecha en una página que el PR modifica.
- **Cierre:** cambiar «14» por «23 de diciembre de 2026» en esa línea y en el literal de `tests/application/TermDepositSurfaces.test.ts` (línea 302). Revisar si `tests/static-analysis/dap-no-retention-surfaces.test.ts` requiere ajuste y ejecutar `pnpm run test` y `check:correcciones`. Según el punto 5 del ADR, no corresponde otra ronda: si el propietario no lo corrige, lo acepta por escrito o retira el cambio.

### Comprobado sin hallazgos bloqueantes

- **Separador de miles** (navegador, ambos anchos): se rechazan `500.000`, `1.000`, `1,000`, `500,000`, `5.000.000` y `500.0000`. Se aceptan `500000`, `500000,00`, `500000.00` y `500.00` (quinientos pesos).
- **Guía de depósito:** conserva el texto de la rama. La nota de main sobre el escenario 2 es coherente con el 0% real.
- **Fondo de emergencia:** combina la respuesta tributaria ampliada con el texto de main sobre cuentas y depósitos. Ya no afirma que se pueda retirar con una tasa menor.
- **Retiro anticipado:** las páginas que main corrigió ya no contradicen la guía. Esto cierra la observación 3.
- **Correcciones:** las 58 entradas de main siguen iguales, salvo `deposito-a-plazo-retencion`, que la rama ya editaba. Las dos de la rama quedan con fecha 2026-12-23.
- **Controles:** `build:ci` correcto (28 comprobaciones, 334 páginas), Vitest 238 archivos con 2490 pruebas aprobadas y 1 omitida, `astro check` sin errores. Pasan lint, formato, correcciones, editorial, vigencia, citas y constantes legales, auditorías, documentación, contexto, catálogo, registro de artículos, niveles de riesgo e imágenes.

### Observaciones y límites

1. Al rechazar `500.000`, el mensaje dice «al menos $1» y no explica que sobra el separador.
2. La entrada de main `fondo-emergencia-tributacion-intereses` dice que la respuesta «se limita a lo que indica el SII». La guía integrada la amplía con el art. 57. La entrada nueva de la rama registra la ampliación.
3. No repetí Playwright ni la consulta de fuentes externas. Siguen vigentes los límites sobre BancoEstado y el Compendio.
4. Al consultar, en GitHub seguían sin resultado «Code standards & tests», «Accessibility audit» y «Cloudflare Pages» para este SHA.

### Cierre de B1 (sesión de integración, no es del revisor)

Corregido en `75bd4b7c`: la entrada remite al 23 de diciembre. `check:ci`, `build:ci` y el CI del PR en verde.
