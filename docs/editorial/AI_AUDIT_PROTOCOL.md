# Protocolo de auditoría independiente por IA (AI_AUDIT_PROTOCOL)

Versión: v1 (2026-09-29)
Ámbito: cálculos, datos y claims YMYL de Monedario (calculadoras, dominio,
contenido editorial).
Base: `docs/adr/ADR-20260929-ai-independent-audit-protocol.md`,
`context/EDITORIAL_AI_PIPELINE.md` (roles y separación de funciones).

> La auditoría por IA es un **pre-gate**: antecede a la firma humana y no la
> reemplaza. Un veredicto `FAIL` o `CONDITIONAL` bloquea la publicación.

## 1. Independencia (separación de funciones)

- Quien redactó o implementó la pieza no puede auditarla. Redacción,
  MathAuditAgent (plataforma habilitada por el pipeline §2) y ComplianceAgent (Claude Code) requieren tres
  instancias distintas, según `context/EDITORIAL_AI_PIPELINE.md` §2.
- Cada auditor inicia una sesión nueva sin acceso al historial, al estado
  conversacional ni al razonamiento previo del redactor. Recibe solo los
  insumos de su etapa y el paquete de auditoría del SHA examinado. Cambiar
  el nombre del rol o el modelo en la misma sesión incumple esta regla.
- Se prefiere otra familia de modelos. Si coincide con la del redactor,
  el auditor debe acreditar expresamente el aislamiento de su sesión,
  la reimplementación independiente de los cálculos y el contraste
  adversarial con las fuentes primarias. Debe adjuntar comandos, resultados
  y pasajes comprobados. Si no hay cálculos en el alcance, debe justificarlo.
  La preferencia no altera las asignaciones ni exime a ningún auditor de R1–R8.
- Registrar rol, familia, modelo y versión, sesión, SHA y método en los
  artefactos del §3 y referenciarlos desde el mapa de roles del paquete
  de publicación. El auditor registra hallazgos sin modificar el producto.

### Acreditación previa de 05

Conservar en `evidence/` de un alcance nuevo el ID externo de ejecución,
plataforma, proveedor, modelo y versión observables, fecha, SHA, inventario
con hashes, mandato, controles de acceso y evidencia de lanzamiento vinculada
al informe. Identificar los datos no expuestos y el respaldo alternativo
según el [procedimiento IND](../adr/ADR-20261215-ind-stage05.md).
La declaración del auditor o del operador por sí sola es insuficiente.

Si no se inició la auditoría, registrar `preflightStatus: BLOCKED`, causa IND,
evidencia y siguiente acción en el registro de preflight de `evidence/`.
Aplicar Bucket B del pipeline §9 y su triaje cuando corresponda.
No emitir 05 ni resultado técnico. Si ya existe una plantilla pendiente
conservar `verdict: null`. No trasladar esta salida a una auditoría iniciada
para omitir defectos o el veredicto exigido por R6.

### Revisión posterior a un dictamen

Aplicar el [pipeline §9](../../context/EDITORIAL_AI_PIPELINE.md#9-blocked-pipeline-protocol)
y la autorización del [ADR funcional](../adr/ADR-20261217-stage05-functional-eligibility.md).
Conservar cada dictamen. Clasificar la evidencia tardía como pendiente de
contraste en la matriz existente. No editar el resultado original ni sumar
parciales como verificadas. La preparación de fuentes corresponde al equipo
editorial. El auditor verifica directamente su autoridad, vigencia y alcance.

En una revisión diferencial, registrar por ID qué cambió, sus dependencias,
la evidencia aplicable y las pruebas que deben repetirse. Empezar por las
brechas. Incluir en el análisis las correcciones en otras superficies, los
cambios de fecha o norma y las entregas posteriores al cierre. Reutilizar
salidas instrumentales solo tras comprobar procedencia, integridad, vigencia,
entradas, versiones y equivalencia de la superficie. Repetir si cambian, hay
dudas o lo exige el mandato. Reconciliar cada afirmación original y las nuevas,
justificar las retiradas con el diferencial y revisar todas las superficies
exigibles. Si el impacto no se puede delimitar o la evidencia anterior perdió
integridad, ampliar a revisión completa. El auditor aplica R1–R8, recalcula cada vector y emite su propio
dictamen. Ningún PASS se hereda. Un esquema válido no acredita cobertura.

Para correcciones de contenido ya publicado rige
[ADR-20261223](../adr/ADR-20261223-revision-unica-correcciones.md): una revisión única, sin VM ni liberación, con
alcance y criterios de bloqueo propios. R1–R8 siguen aplicando a lo revisado.

## 2. Reglas anti-alucinación (R1–R8)

| # | Regla | Cómo se verifica |
|---|---|---|
| R1 | **Nada de aritmética de memoria.** Todo número se obtiene ejecutando código (node/python) y se adjunta la salida cruda. | Cada claim numérico apunta a un comando + salida en `evidence/`. |
| R2 | **Anclaje a fuente primaria.** Cada parámetro (UTA, UF, IMM, tasas, plazos) con URL oficial, extracto textual y fecha de consulta. Las orientaciones de uso común siguen `NORMA_YMYL.md` §2.5. | Campos `source.url`, `source.quote`, `source.retrievedAt` completos. |
| R3 | **Reimplementación independiente.** El auditor recalcula cada vector por su cuenta y compara con el motor; divergencia = defecto. | `claims[].independentValue` + comparación exacta (tolerancia 0; redondeos documentados). |
| R4 | **Trazabilidad claim→evidencia.** Ninguna afirmación sin evidencia asociada. | Sin `evidenceRef` → claim inválido. |
| R5 | **Adversarial, no confirmatorio.** El objetivo es encontrar errores: bordes (topes, límites de tramo, exenciones, negativos, redondeos, períodos). | Lista de casos borde ejecutados en el artefacto. |
| R6 | **Veredicto explícito.** `FAIL` / `CONDITIONAL` / `PASS` + defectos con severidad, superficie (`product`/`audit-package`) y estado. | `verdict` y `defects[]` obligatorios. |
| R7 | **Reproducibilidad.** Commit SHA, entorno y comandos exactos; un tercero debe poder repetir el audit. | Campos `scope.commit`, `method.commands`. |
| R8 | **No arreglar durante el audit.** Los hallazgos se registran; el fix va en otro cambio con su propio ciclo. | El audit no modifica `src/`. |

## 3. Artefacto de auditoría

Carpeta por scope: `docs/editorial/audits/<scope-id>/`.

```
<scope-id>/
├── 00-scope.json          # alcance machine-readable (commits, archivos, vectores, fuentes)
├── 01-auditor-prompt.md   # prompt exacto para la sesión auditora (rol + R1–R8 + formato)
├── 02-result.json         # resultado estructurado (lo llena el auditor)
├── 03-report.md           # resumen humano-legible del resultado
└── evidence/              # salidas crudas de comandos, capturas, extractos
```

### Esquema de `02-result.json`

```json
{
  "auditId": "plan-115-correctitud",
  "protocolVersion": "v1",
  "scope": { "commit": "<sha>", "files": ["..."], "vectors": ["..."] },
  "auditor": { "role": "MathAuditAgent", "model": "<modelo+version>", "session": "<id>", "date": "YYYY-MM-DD" },
  "method": { "commands": ["..."], "edgeCases": ["..."] },
  "claims": [
    {
      "id": "C1",
      "claim": "<afirmación verificada>",
      "source": { "url": "https://...", "quote": "<extracto>", "retrievedAt": "YYYY-MM-DD" },
      "reproduction": { "command": "...", "output": "evidence/C1.txt" },
      "independentValue": "<valor recalculado>",
      "engineValue": "<valor del motor>",
      "status": "OK | DIVERGENT | UNVERIFIED"
    }
  ],
  "defects": [
    {
      "id": "D1",
      "severity": "alta|media|baja",
      "surface": "product | audit-package",
      "description": "...",
      "evidence": "evidence/D1.txt",
      "status": "open|resolved"
    }
  ],
  "verdict": "FAIL | CONDITIONAL | PASS",
  "humanSignoff": null
}
```

**Superficie del defecto** (`surface`, refinamiento 2026-09-29): `product` es
un defecto del sitio auditado (código, copy, datos, UI); `audit-package` es un
defecto del propio paquete de auditoría (scope, prompts, evidencia,
versionado). Ausente ⇒ `product` (default conservador: lo no clasificado
bloquea).

`PASS` exige **0 defectos abiertos de `product`** y evidencia suficiente para
verificar las afirmaciones y la independencia. Un defecto exclusivamente
documental de `audit-package`, como una errata que no impide identificar el
SHA, se registra y corrige sin bloquear por sí solo la publicación.
Si falta una fuente material, un recálculo exigible o la prueba de independencia,
clasificar la incidencia como `audit-package` no acredita el requisito pendiente.
No procede `PASS`. Aplicar el criterio de la etapa correspondiente.

`FAIL` y `CONDITIONAL` bloquean la publicación. La revisión humana completa
`humanSignoff` con fecha y responsable antes de cualquier divulgación pública.

## 4. Divulgación pública (plantilla aprobada)

Se permite afirmar únicamente lo verificable:

> Verificación adversarial independiente por IA — modelo `<modelo>`,
> protocolo `AI_AUDIT_PROTOCOL v1`, commit `<sha>`, fecha `<fecha>`.
> Revisión humana: `<pendiente|realizada el YYYY-MM-DD>`.

Prohibido: "certificado", "auditado por expertos", "independiente" sin
especificar que la auditoría fue por IA, o cualquier claim sin artefacto
enlazado. Dónde publicar: bloque de verificación en URLs existentes; una
página dedicada de auditorías es URL nueva (FOCO ESTRICTO hasta 2026-11-02 o
excepción aprobada).

**Los artefactos viven en el repositorio del proyecto** (público desde
2026-11-18). La divulgación pública, si ocurre, es un resumen redactado para la
web (método, modelo, protocolo, fecha, veredicto y revisión humana), no
necesariamente el artefacto completo.

## 5. Matriz de superficies (cierre por clase)

Un mismo hecho (una tasa, un tope, una fórmula) vive en varias superficies.
Toda remediación debe barrer **las seis** y la auditoría debe verificarlas:

| Superficie | Ejemplos |
|---|---|
| Cuerpo | copy de página/artículo, ejemplos numéricos |
| Metadatos | `<title>`, `seoTitle`, meta description |
| Datos estructurados | JSON-LD (`CalculatorJsonLd`, `Article`, FAQ) |
| Catálogo / LLM | `src/config/calculatorPortfolio.ts`, `llms-full.txt` |
| Contenido relacionado | posts, glosario, guías y hubs que citan el hecho |
| Motor y tests | dominio/use-cases + vectores y guardas |

Regla de cierre: por cada hallazgo se (a) barren las seis superficies buscando
el valor y **sus variantes** (15,25 vs 14,5; "4%"; "N°4"; 150 vs 310), (b) se
agrega una guarda de regresión que impida la reaparición, y (c) la auditoría
re-verifica con esta matriz, no ad-hoc. Estos defectos son
`surface: "product"`.

## 6. Integración

- **Pipeline editorial** (`src/data/blog`): el resultado reemplaza/complementa
  `05-math-audit.md` en `docs/editorial/artifacts/editorial/<slug>/<run-id>/`.
- **Calculadoras/dominio**: carpeta propia en `docs/editorial/audits/` (este
  protocolo).
- **Fase 2 (implementada 2026-09-29)**: `pnpm run check:audit-artifacts` valida
  el esquema de cada `02-result.json` (plantilla pendiente o veredicto con
  claims; FAIL/CONDITIONAL exigen defectos declarados, que pueden quedar en
  `resolved` tras la remediación a la espera de la re-auditoría; `surface`
  válida cuando existe y `PASS` sin defectos `product` abiertos;
  `humanSignoff` validado cuando existe). Corre en `check:ci` y en CI.
