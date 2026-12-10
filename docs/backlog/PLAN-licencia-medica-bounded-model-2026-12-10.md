# Plan — modelo acotado de licencia médica (fase 1, A2+)

Fecha: 2026-12-10 · Estado: **plan propuesto, no ejecutado.** Reemplaza el enfoque de parches por una lista cerrada de claims con evidencia por claim. No se proyecta a superficies editoriales hasta que el alcance esté firmado y la revisión 5 devuelva PASS.

## 1. Contexto

La fase 1 falló cuatro revisiones independientes (`69f87494`, `763a6733`, `0cb79c84`, `7ede45f7`). El diagnóstico está en `docs/editorial/audits/licencia-medica-20261209/19-phase1-model-root-cause-diagnosis.md`; el inventario del artículo, en `20-article-assertion-inventory.md`.

El inventario encontró 64 aserciones en el artículo, `articleLead`, FAQ y metadatos. Ocho no tienen extracto primario en el expediente y 14 tienen respaldo solo administrativo o parcial. El modelo actual cubre 15 claims y no cubre la tabla de pagadores, los plazos de presentación/resolución, los requisitos de independientes/dependientes ni el silencio administrativo.

Decisión del usuario: **A2+ — ampliar el expediente y modelar ~30–36 claims atómicos**, con firma humana del alcance antes de la revisión 5.

## 2. Evidencia nueva ya incorporada

Se agregaron extractos en `evidence/remediation8/sources/`:

- `ds3-arts-11-13-24-25-39.txt`: plazos de presentación, envío del empleador, resolución, silencio administrativo y legitimación.
- `dfl44-arts-4-15-17.txt`: requisitos de afiliación/cotización, mantención del subsidio tras el contrato y mínimo/concurrencia.
- `dfl1-2005-art149.txt`: requisitos de independientes y regla del 1 de julio–30 de junio.
- `suseso-sil-payers-requirements.txt`: entidades pagadoras, cotizaciones durante la licencia, requisitos de independientes y regla de boletas.
- `dl3500-art16.txt`: límite imponible y su reajuste por la Superintendencia de Pensiones.

Estos extractos se agregan a `SHA256SUMS.txt` y se citan en la matriz. No se modificó el artículo.

## 3. Lista cerrada propuesta (30–36 claims)

La lista se deriva del inventario, no del modelo de 143 componentes. Agrupación inicial:

| Grupo | Claims | Aserciones del artículo |
|---|---|---|
| Carencia y continuidad | C-01–C-07 | A-01, A-02, A-06–A-08, A-34–A-38 |
| Ámbito, pagadores y requisitos | C-08–C-15 | A-04, A-09, A-10, A-13–A-18, A-59 |
| Cálculo, base y AFC | C-16–C-26 | A-19–A-33 |
| Ejemplo numérico | C-27 | A-25, A-26 |
| Rechazo o reducción | C-28–C-34 | A-45–A-53 |
| Prescripción | C-35–C-36 | A-54–A-56 |
| Presentación, resolución y devolución | C-37–C-40 | A-39–A-44, A-57 |
| Contrato, empleador y estados | C-41–C-43 | A-58, A-60–A-62 |
| Derivadas / enlaces | C-44–C-45 | A-63, A-64 |

Regla de atomicidad: **un claim = una proposición + una cita literal**. Si una fila necesita dos citas para sostener dos proposiciones, se divide. El límite de parada es 40 claims; si el inventario firmado supera 40, se escala a la Opción C (recortar el artículo con alta material en `correcciones.json`).

## 4. Registro único y formato

Se creará `docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json` como registro canónico de la fase 1. Campos por claim:

```json
{
  "id": "C-01",
  "articleAssertions": ["A-01", "A-06", "A-07", "A-08"],
  "vector": "V1",
  "statement": "…",
  "source": {
    "instrument": "D.F.L. 44/1978 art. 14",
    "file": "docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/dfl44-art14.txt",
    "quote": "…",
    "url": "https://www.bcn.cl/leychile/navegar?idNorma=4252"
  },
  "instrumentDate": "1978-06-01",
  "versionDate": "1978-07-24",
  "validityDate": "1978-07-24",
  "consultedAt": "2026-12-10",
  "status": "proven",
  "reason": null,
  "surfaceAction": "keep",
  "surfaces": ["article", "articleLead", "faq", "wizard", "registry", "matrix"]
}
```

Estados permitidos: `proven`, `proven_indeterminate_date`, `not_proven`, `out_of_scope`. `validityDate: "indeterminate"` es un estado PASS-able; no se usa la fecha de consulta como fecha de vigencia.

La matriz Markdown `22-closed-claims-matrix.md` se **genera** del JSON. No se mantiene a mano. Un test verifica que el JSON y la matriz coincidan y que cada cita `proven` exista en su archivo.

## 5. Refactor del modelo

1. Congelar `src/domain/editorial/licenciaMedicaModel.ts` como evidencia histórica inmutable en `docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/archive/` (fuera de `src/`).
2. Crear `src/domain/editorial/licenciaMedicaClosedModel.ts` con los claims `C-01…C-nn`, sus fechas, fuentes, estados y superficies.
3. Actualizar `src/domain/editorial/licenciaMedicaClaims.ts` para exportar el modelo cerrado; quitar el `export *` del modelo de 143 componentes.
4. Agregar un test que verifique que ningún archivo de `src/` importa el modelo archivado.
5. Adaptar la guarda de proyección para leer el modelo cerrado; las aserciones se generan desde `surfaces` y `surfaceAction`.

## 6. Criterio de PASS de la revisión 5 (P1–P4)

El nuevo prompt de Codex audita solo la lista cerrada y aplica cuatro condiciones:

- **P1. Igualdad de conjuntos.** Los IDs del modelo cerrado son exactamente los de la lista firmada. Nada fuera de la lista.
- **P2. Cita verificable.** Cada claim `proven` tiene una cita literal (normalizada) en el archivo declarado.
- **P3. Fechas completas.** Cada claim `proven` declara instrumento, versión, vigencia y consulta; cada fecha está evidenciada o marcada `indeterminate`. `indeterminate` no es defecto.
- **P4. Entailment.** El enunciado no agrega condición, excepción, evento ni valor que la cita no contenga.

`FAIL` solo por P1–P4. Las observaciones de alcance (“la lista es incompleta”) van a `scopeObservations[]`, advisory, `surface: "audit-package"`, no bloqueantes (AI_AUDIT_PROTOCOL §3).

## 7. Firma humana del alcance

Antes de lanzar la revisión 5, el responsable del producto firma:

- la lista `C-01…C-nn` y el mapa `articleAssertions`;
- el estado de cada claim (`proven`, `proven_indeterminate_date`, `not_proven`, `out_of_scope`);
- la acción de superficie (`keep`, `link`, `remove`) para cada `not_proven`/`out_of_scope`.

Sin esta firma no se lanza la revisión 5. Un quinto FAIL sobre una frontera no firmada repite el modo de fallo.

## 8. Condiciones de parada y reversión

- **Parada A2+:** si la lista firmada supera 40 claims, o si ≥3 claims `proven` no tienen cita literal, detener y escalar a Opción C (recortar el artículo con alta material en `correcciones.json`).
- **Reversión:** el modelo de 143 componentes se conserva archivado; el artículo no se toca hasta que el alcance esté firmado. El punto de reversión de código es `9e8358b1` (inventario) o `8511eb23` (diagnóstico).
- **No** se hace push, merge, deploy ni firma humana de publicación en esta fase.

## 9. Entregables

1. `21-closed-claims.json` — registro canónico.
2. `22-closed-claims-matrix.md` — matriz generada.
3. `licenciaMedicaClosedModel.ts` — modelo cerrado.
4. Modelo de 143 componentes archivado y sin importadores.
5. Test de P1–P4 y de no importación del archivo histórico.
6. Prompt `01h-codex-closed-model-review-prompt.md` con P1–P4.
7. Firma de alcance del responsable del producto.
