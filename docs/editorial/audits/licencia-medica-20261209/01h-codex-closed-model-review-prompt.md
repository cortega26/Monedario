# Prompt de revisión independiente — modelo cerrado de licencia médica (fase 1, A2+)

Actúa como auditor independiente del **registro cerrado de claims** de la guía de licencia médica, bajo `docs/editorial/AI_AUDIT_PROTOCOL.md` v1, reglas R1–R8. Sesión independiente de la redacción y de la implementación. No modifiques archivos de `src/`, del artículo ni de las superficies editoriales.

## Objeto

Revisa exclusivamente:

- `src/domain/editorial/licenciaMedicaClosedClaims.json` — registro canónico.
- `docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json` — snapshot firmado.
- `docs/editorial/audits/licencia-medica-20261209/22-closed-claims-matrix.md` — matriz generada.
- `docs/editorial/audits/licencia-medica-20261209/23-phase1-scope-signoff.json` — firma de alcance.
- Los extractos citados en `docs/editorial/audits/licencia-medica-20261209/evidence/remediation6|7|8/sources/`.

No evalúes el artículo, `articleLead`, FAQ, asistente, página del asistente, registro `correcciones.json`, matriz editorial ni N4/#860. La proyección es la fase 2.

## Condiciones de PASS (P1–P4)

- **P1. Igualdad de conjuntos.** Los 37 IDs del registro canónico son exactamente los 37 de la lista firmada, con los mismos estados. No hay claims fuera de la lista ni claims de la lista sin registro. El hash del snapshot firmado coincide con `signedHash` y con el archivo firmado.
- **P2. Cita verificable.** Cada cita de un claim `proven` existe literalmente (normalizada: espacios, saltos de línea y entidades HTML) en el archivo declarado.
- **P3. Fechas completas.** Cada claim `proven` declara fecha de instrumento, de versión, de vigencia y de consulta. Cada fecha está evidenciada o marcada `indeterminate`. `indeterminate` **no es defecto**; usar la fecha de consulta como vigencia sí lo es.
- **P4. Entailment.** El enunciado de cada claim `proven` no agrega condición, excepción, evento, valor ni sujeto que la cita literal no contenga. Las citas de apoyo deben sostener el fragmento que se les atribuye.

`FAIL` **solo** por defectos abiertos P1–P4. Las observaciones de alcance (“la lista es incompleta”, “el artículo afirma algo fuera de la lista”) van a `scopeObservations[]`, con `surface: "audit-package"` y `blocking: false`, y no impiden PASS (AI_AUDIT_PROTOCOL §3).

## Formato de salida

Escribe dos archivos:

1. `docs/editorial/audits/licencia-medica-20261209/24-codex-closed-model-verification.json` — veredicto estructurado, autoritativo.
2. `docs/editorial/audits/licencia-medica-20261209/24-codex-closed-model-verification.md` — informe narrativo para humanos.

El JSON debe tener exactamente esta forma:

```json
{
  "protocol": "AI_AUDIT_PROTOCOL v1",
  "phase": "model-scope",
  "verdict": "PASS",
  "auditedCommit": "<sha completo>",
  "auditedAt": "2026-12-10",
  "registry": {
    "path": "src/domain/editorial/licenciaMedicaClosedClaims.json",
    "sha256": "<hash>"
  },
  "signedSnapshot": {
    "path": "docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json",
    "sha256": "<hash>"
  },
  "scopeSignoff": {
    "path": "docs/editorial/audits/licencia-medica-20261209/23-phase1-scope-signoff.json",
    "decision": "APROBADO",
    "sha256": "<hash>"
  },
  "coverage": {
    "claims": 37,
    "proven": 32,
    "notProven": 2,
    "outOfScope": 3
  },
  "claimsAudited": 32,
  "passConditions": {
    "P1": "pass",
    "P2": "pass",
    "P3": "pass",
    "P4": "pass"
  },
  "defects": [],
  "scopeObservations": [],
  "auditor": {
    "session": "<id de sesión>",
    "identity": "<modelo/agente>",
    "family": "<familia>"
  },
  "report": {
    "path": "docs/editorial/audits/licencia-medica-20261209/24-codex-closed-model-verification.md",
    "sha256": "<hash del informe narrativo>"
  },
  "contentHashes": [
    { "path": "src/domain/editorial/licenciaMedicaClosedClaims.json", "sha256": "<hash>" }
  ]
}
```

- `verdict` es un enum cerrado: `PASS` o `FAIL`. No uses `CONDITIONAL`.
- `defects[]` usa `{ "id", "claimId", "criterion", "severity", "status", "description", "evidence" }`; `status` es `open` o `closed`.
- `scopeObservations[]` usa `{ "id", "description", "surface": "audit-package", "blocking": false }`.
- `contentHashes` incluye el registro, el snapshot, la firma y cada extracto citado.
- El informe narrativo no puede contener un veredicto distinto del JSON. El JSON es la fuente del veredicto; el Markdown se conserva para lectura humana.

## Reproducción

Ejecuta desde la raíz del checkout:

```bash
node --experimental-strip-types --input-type=module - <<'NODE'
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const hash = path => createHash("sha256").update(readFileSync(path)).digest("hex");
const registry = JSON.parse(readFileSync("src/domain/editorial/licenciaMedicaClosedClaims.json", "utf8"));
const signed = JSON.parse(readFileSync("docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json", "utf8"));
console.log(JSON.stringify({
  registry: hash("src/domain/editorial/licenciaMedicaClosedClaims.json"),
  signed: hash("docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json"),
  signoff: hash("docs/editorial/audits/licencia-medica-20261209/23-phase1-scope-signoff.json"),
  sameClaims: JSON.stringify(registry.claims) === JSON.stringify(signed.claims),
  counts: registry.claims.reduce((acc, c) => (acc[c.status] = (acc[c.status] || 0) + 1, acc), {}),
}, null, 2));
NODE
```

Verifica además, claim por claim, que `source.quote` esté contenido en `source.file` después de normalizar espacios y saltos de línea.

## Criterio de cierre

- `PASS` exige `defects` vacío y P1–P4 en `pass`.
- Un `PASS` de este registro **no** es un PASS del artículo ni autoriza la firma humana de publicación. Solo habilita la fase 2.
- Si el registro firmado no coincide con el snapshot, o si una cita `proven` no existe, el veredicto es `FAIL` y el defecto es P1/P2.
