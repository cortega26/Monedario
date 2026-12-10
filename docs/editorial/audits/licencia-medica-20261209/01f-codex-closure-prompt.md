# Prompt de verificación de cierre — Codex (sesión independiente, solo lectura)

Actúa como auditor independiente de cierre (`ComplianceAgent` + `MathAuditAgent`) bajo `docs/editorial/AI_AUDIT_PROTOCOL.md` v1, reglas R1–R8. La sesión es independiente de la redacción y de la familia del redactor. No modifiques archivos del repositorio auditado; si necesitas ejecutar pruebas que escriban, usa una copia desechable y deja constancia.

## Objeto

Repositorio: copia aislada del HEAD de la rama `fix/risk-tiers-licencia-medica` (PR #857). Confirma el SHA con `git rev-parse HEAD`. Verifica la remediación de los hallazgos **P1–P7, AP-01 y AP-02** del informe `15-codex-reaudit.md` (SHA auditado `4293165b`). No re-audites N4 ni el issue #860: están fuera de alcance.

## Qué debes verificar

1. **P1–P6, producto.** Contrasta cada afirmación con la fuente primaria (D.S. 3/1984 arts. 39 y 40; Compendio L.II T.IV §§1–4 y L.III T.I §§3.2, 5, 7.2, 8 y 9; D.F.L. 44/1978 arts. 7, 8, 10 y 14; Ley 19.728 arts. 5, 8 y 9; Ley 19.880 arts. 25 y 59; Circular SUSESO 3.917/2026; Dictamen 34891-2016; D.S. 3 art. 19). Comprueba en el artículo, `articleLead`, la FAQ visible, el asistente (`src/config/decisionWizards.ts`), la página del asistente, `src/data/correcciones.json` y la matriz `12-canonical-claims-matrix.md`:
   - P1: 15 días hábiles desde la recepción del pronunciamiento de la Isapre; COMPIN del domicilio fijado en el contrato; 5 días hábiles desde la notificación; 30 días hábiles desde la presentación; legitimación del art. 39 (trabajador/cargas; empleador).
   - P2: atraso de la COMPIN que excede su plazo; invalidez respecto de licencias anteriores rechazadas o reducidas con dictamen definitivo y ejecutoriado; condiciones de agotamiento y todas las reposiciones resueltas.
   - P3: ámbito de origen común explícito en el artículo, el lead y la página del asistente; maternidad, accidentes del trabajo y sector público fuera.
   - P4: carencia en FAQ y explicación estática; suma de la duración autorizada; reliquidación de la primera licencia; rama de 11 días o más.
   - P5: base contractual supletoria de la AFC; período completo; tope de 90 UF; exclusiones; al menos un día de subsidio.
   - P6: subsidios previos en la fórmula abreviada; exclusión del art. 10; divisor 30, no 90.
2. **P7, guarda.** Ejecuta `pnpm exec vitest run tests/static-analysis/licencia-medica-claims-guard.test.ts` y verifica que hay 21 mutaciones, cada una atribuible a su regla (las 6 originales, las 7 de la ronda anterior, las 5 de la ronda 6 y 3 de cobertura). Verifica también `evidence/remediation7/mutations-suite.out.txt` y `run-mutations-real-files.out.txt`. Intenta al menos las cinco mutaciones adicionales por tu cuenta sobre una copia: Isapre desde la emisión, AFC por separado, divisor 90, FAQ que niega continuidad y `articleLead.answer` con diagnóstico idéntico.
3. **Fuente única.** Comprueba que `src/domain/editorial/licenciaMedicaClaims.ts` contiene reglas, condiciones, excepciones, plazos, eventos y citas primarias; que el asistente reutiliza sus textos; que artículo/lead/FAQ/registro/matriz se validan contra ella; y que el registro de correcciones sigue siendo JSON literal, sin generación dinámica.
4. **AP-01.** Ejecuta `uv run pytest tests/test_verify_human_signoff.py --no-cov -q` y revisa `evidence/remediation6/verify-signoff.py`. Comprueba que rechaza: fecha inválida o futura; decisión distinta de `APROBADO`; campos obligatorios ausentes; informes o hashes omitidos; auditoría sin PASS; SHA incorrecta o inexistente; cambios locales o posteriores distintos de la firma. Comprueba que el caso válido se acepta.
5. **AP-02.** Ejecuta `python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-evidence.py`. Verifica 13/13 en `remediation6`, 37/37, 43/43 y 32/32 presentes, y 16/16, 15/15 y 16/16 recuperables desde `47aa5012`. Comprueba que los manifiestos históricos `02-sources-sha256.txt` no se alteraron y que las notas no exageran la pérdida.
6. **Regresiones y CI.** Ejecuta `pnpm run check:ci`, `pnpm run build:ci`, `pnpm run check:rss`, `pnpm run check:urls:ci`, `pnpm run check:economic-snapshot-freshness`, `EDITORIAL_ENFORCE=1 pnpm run check:editorial`, `pnpm run check:small-details:enforce` y `uv run pytest --no-cov -q`. No presentes un CI verde como evidencia suficiente de exactitud normativa: contrasta las fuentes.
7. **C7-01–C7-06 (verificación de cierre anterior).** Verifica que esta ronda corrigió los seis defectos que la verificación de cierre anterior reportó sobre `ad8eb714`:
   - C7-01: el tope de la AFC no es 90 UF sin reajuste; la ley fija 90 UF reajustables y el tope vigente desde febrero de 2026 es 135,2 UF (Superintendencia de Pensiones, topes 2026). Debe estar corregido en artículo, registro, matriz, fuente canónica y guarda, con `volatileData` declarado.
   - C7-02: CC-06 incluye dependientes e independientes en la vía Isapre.
   - C7-03: el registro del cobro incluye el inicio desde la autorización posterior de cada licencia continuada.
   - C7-04: la base distingue el subsidio por incapacidad laboral y excluye expresamente el subsidio de cesantía (D.F.L. 44 art. 8); la FAQ no generaliza «subsidios».
   - C7-05: la guarda valida el campo `fixed` del registro por separado, exige la fuente primaria en la fila de la matriz y fija los archivos primarios esperados por claim; no basta con validar el JSON completo.
   - C7-06: el verificador de firma lee el informe de cierre, exige que mencione la SHA auditada y que su veredicto sea `PASS`; un informe `CONDITIONAL` con JSON `PASS` debe ser rechazado.
8. **C8-01–C8-07 (segunda verificación de cierre).** Verifica que esta ronda corrigió los siete defectos residuales de la segunda verificación:
   - C8-01: CC-05 incluye dependientes e independientes afiliados a Fonasa.
   - C8-02: una discrepancia de cálculo no exige agotar la COMPIN; en Fonasa se reclama primero ante la entidad pagadora (COMPIN o CCAF) y en Isapre ante la COMPIN en 15 días hábiles.
   - C8-03: la FAQ del empleador distingue licencia corta aislada de continuación y la reliquidación exige que la primera se haya pagado con carencia.
   - C8-04: lead, FAQ y registro delimitan la fórmula a dependientes, incluyen el SIL previo y remiten a las reglas de independientes.
   - C8-05: la guarda detecta tope AFC en el registro, inicio de la reposición, exclusiones del lead, cesantía en la FAQ, fuente de la matriz fuera de su columna y divisor 60.
   - C8-06: trazabilidad completa con extractos del art. 8 y del §8 de la Circular 3.917, plazo de CC-12 y resumen de P5 corregido.
   - C8-07: el verificador exige un único veredicto `PASS` y rechaza múltiples líneas, `CONDITIONAL`, `FAIL` y negaciones de `PASS`.
9. **Independencia y cadena de custodia.** Confirma el SHA con `git rev-parse HEAD`. La implementación de esta ronda está atribuida en Git a Carlos Ortega González con `Co-Authored-By: DeepSeek V4.1 Flash`, una familia distinta de Codex/OpenAI; verifica esa atribución y no la alteres. No alteres `15-codex-reaudit.md` ni los informes de rondas anteriores. Busca defectos nuevos dentro del mismo alcance; si encuentras uno, repórtalo con severidad, superficie (`product`/`audit-package`), evidencia y archivo/línea.

## Formato de salida

Devuelve un informe en español, con:

- SHA auditado y confirmación de que el repositorio quedó sin cambios.
- Tabla de cierre P1–P7/AP-01/AP-02: estado, evidencia primaria, comando y resultado.
- Defectos nuevos o residuales: ID, severidad, superficie, descripción, evidencia, estado.
- Veredicto explícito: `PASS`, `CONDITIONAL` o `FAIL`.
- Si el veredicto no es PASS, indica exactamente qué falta para cerrar.

Criterio de PASS: cero defectos de producto abiertos de cualquier severidad; AP-01 y AP-02 cerrados; matriz canónica completa; consistencia entre todas las superficies; mutaciones detectadas; CI y pruebas en verde; y ninguna conclusión de auditor alterada.
