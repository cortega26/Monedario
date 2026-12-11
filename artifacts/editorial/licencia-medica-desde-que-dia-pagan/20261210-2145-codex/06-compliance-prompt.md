# Prompt de compliance independiente — artículo recortado de licencia médica

Actúa como ComplianceAgent de la pipeline editorial YMYL del repo. Sesión independiente de la redacción y del math audit. No modifiques `src/`, el artículo vivo ni `correcciones.json`. Tu única salida son `06-compliance.md` y `06-compliance.json` en el run indicado.

## Objeto

- Borrador: `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/04-draft.md`.
- Registro atómico: `docs/editorial/audits/licencia-medica-20261209/28-atomic-claim-registry.json`.
- Procedencia de fuentes: `docs/editorial/audits/licencia-medica-20261209/26-source-provenance.json`.
- Math audit: `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/05-math-audit.md`.
- Inventario de superficies: `docs/editorial/audits/licencia-medica-20261209/27-surface-coherence-inventory.md`.
- Plan de alcance: `docs/backlog/PLAN-licencia-medica-option-c-2026-12-10.md`.
- Extractos citados en `docs/editorial/audits/licencia-medica-20261209/evidence/remediation6|7|8/sources/`.

## Qué verificar

1. **Cobertura.** Cada afirmación legal del borrador (cuerpo, `articleLead`, FAQ, tabla de plazos, ejemplos y checklist con contenido normativo) tiene una fila `proven` en el registro atómico. No hay afirmaciones legales huérfanas ni filas `proven` que no aparezcan en el borrador.
2. **Entailment semántico.** Para cada fila `proven`, la cita literal sostiene el enunciado completo. La mera existencia de la cita no basta. Marca como defecto cualquier condición, excepción, sujeto, plazo, valor o generalización que la cita no contenga. Revisa en especial:
   - “licencia autorizada” frente al texto del D.F.L. 44 art. 14;
   - la reliquidación del período continuo y la condición “si el primero se pagó con carencia”;
   - “diagnóstico distinto puede corresponder al mismo cuadro clínico”;
   - la regla inversa de evaluar por separado;
   - la AFC (0,6%, exclusiones, base, período, tope 90/135,2 UF);
   - el mínimo y la concurrencia;
   - los plazos 5/15/30 días y 6 meses, y sus eventos de inicio;
   - las excepciones de la SUSESO y de la prescripción.
3. **Procedencia.** Cada fuente declara organismo, instrumento, artículo, URL canónica, fecha de publicación (o motivo de ausencia), vigencia, fecha de consulta, extracto y hashes, limitaciones y discrepancias. No se aceptan fechas inventadas; `indeterminate` es válido si está documentado.
4. **Alcance.** El borrador no afirma ni delega injustificadamente requisitos de acceso, tabla de pagadores, plazos de presentación, plazos de resolución inicial, tope imponible de pensión/salud, pago del empleador en los tres primeros días, “Pendiente de Resolución”, maternidad, accidentes o sector público. `articleLead.answer`, `covers`, `limits` y FAQ deben ser coherentes con el cuerpo.
5. **Coherencia interna.** No hay contradicciones entre 5/15/30 días, 6 meses de reclamo y 6 meses de prescripción, carencia de 10 días, 7+5=12, AFC y mínimo. Verifica el math audit y los valores del ejemplo.
6. **Coherencia y mapa de integración.** Revisa el inventario `27-...md` y confirma que cada claim del borrador tiene una acción de superficie identificada (artículo, `articleLead`, FAQ, asistente, guarda, `correcciones.json`, derivadas). Las superficies que todavía no se hayan integrado —artículo vivo, asistente, guarda, correcciones y derivadas— se registran en `scopeObservations[]` como acciones post-PASS no bloqueantes. No son defectos del borrador si el mapa de integración es completo y no contradictorio. La integración efectiva ocurre después del PASS, según el orden del pipeline.
7. **Higiene editorial.** Sin `TODO`, sin URLs inventadas, sin enlaces internos sin `/` final, sin cifras sin fuente, sin afirmaciones de “garantizado” o “siempre” que la fuente no sostenga.

## Formato de salida

Escribe:

1. `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/06-compliance.json` — veredicto estructurado, autoritativo.
2. `artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex/06-compliance.md` — informe narrativo para humanos.

El JSON debe tener:

```json
{
  "protocol": "AI_AUDIT_PROTOCOL v1",
  "phase": "article-compliance",
  "verdict": "PASS",
  "auditedCommit": "<sha completo>",
  "auditedAt": "2026-12-10",
  "draft": { "path": "...", "sha256": "..." },
  "claimRegistry": { "path": "...", "sha256": "..." },
  "sourceRegistry": { "path": "...", "sha256": "..." },
  "mathAudit": { "path": "...", "verdict": "PASS", "sha256": "..." },
  "coverage": {
    "articleLegalClaims": 0,
    "provenClaims": 0,
    "outOfScopeClaims": 0,
    "unmappedArticleClaims": 0,
    "unusedProvenClaims": 0
  },
  "defects": [
    {
      "id": "D-01",
      "claimId": "C-01",
      "severity": "alta|media|baja",
      "category": "legal|evidence|scope|coherence|editorial",
      "status": "open|closed",
      "description": "...",
      "evidence": "..."
    }
  ],
  "scopeObservations": [
    { "id": "S-01", "description": "...", "surface": "audit-package", "blocking": false }
  ],
  "auditor": { "session": "...", "identity": "...", "family": "..." },
  "report": { "path": "...", "sha256": "..." }
}
```

- `verdict` es un enum cerrado: `PASS` o `FAIL`. No uses `CONDITIONAL`.
- `PASS` exige `defects` vacío. Un defecto de categoría `editorial` con `status: "open"` también bloquea; si es una observación no bloqueante, va a `scopeObservations`.
- El informe narrativo no puede contener un veredicto distinto del JSON. El JSON es la fuente del veredicto.
- Incluye el comando de reproducción y los hashes de los archivos auditados.

## Criterio de PASS

- Cero defectos abiertos.
- Cobertura completa: toda afirmación legal del borrador tiene fila `proven`; ninguna fila `proven` queda fuera del borrador.
- Entailment semántico verificado para cada fila.
- Procedencia completa y fechas no inventadas.
- Alcance explícito y sin delegaciones injustificadas.
- Coherencia interna y de superficies.

Un `PASS` de compliance **no** autoriza la publicación ni la firma humana: solo habilita la integración del contenido, la alineación de superficies y los gates. La firma del `HumanEditor` sigue siendo un paso separado.
