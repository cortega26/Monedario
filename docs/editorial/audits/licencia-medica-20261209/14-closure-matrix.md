# Matriz de cierre — informes 11 y 15 (Codex)

El SHA resultante de esta remediación es el HEAD de `fix/risk-tiers-licencia-medica` indicado en el cuerpo del PR #857 (un commit no puede contener su propia SHA). Todas las fuentes se verificaron de nuevo contra la fuente primaria antes de editar (`evidence/remediation6/sources/`, `evidence/remediation7/sources/`, `SHA256SUMS.txt`); las redacciones de Codex se usaron como referencia. Matriz de afirmaciones: `12-canonical-claims-matrix.md`. Fuente única: `src/domain/editorial/licenciaMedicaClaims.ts`.

**Estado global:** **ITERACIÓN DETENIDA SIN PASS.** La ronda 9 devolvió `CONDITIONAL` y dejó defectos de producto y de paquete abiertos. El diagnóstico de causa raíz está en `17-root-cause-diagnosis.md`. «Resuelto» en una tabla de ronda significa remediado con la evidencia de esa ronda, no aprobado.

**Nota de lectura:** las tablas de las rondas 5–8 conservan el estado declarado en su ronda. La ronda 9 no confirmó todos los cierres; el estado vigente es la tabla de la ronda 9. Ninguna fila «Resuelto» de una ronda anterior debe leerse como PASS final.

## Ronda 5 — informe 11 (SHA auditado `6a804eab`)

| Hallazgo | Sev. | Estado en la ronda 6 | Evidencia y fuente primaria | Archivos modificados | Pruebas |
|---|---|---|---|---|---|
| **LM-01** Isapre: el artículo y el asistente permitían saltar la reposición ante la COMPIN | Alta | **Cerrado por P1**: secuencia completa, domicilio contractual, legitimación y plazos hábiles | Compendio L.II T.IV §§1-4; D.S. 3/1984 arts. 39 y 40; Ley 19.880 arts. 25 y 59; ChileAtiende 682 | Artículo, `decisionWizards.ts`, página del asistente, registro | Reglas `ISAPRE_SEQ`, `ISAPRE_DIES_A_QUO`, `ISAPRE_LEGITIMACION`, `ISAPRE_RESOLUCION`, `ISAPRE_CONTINUACION`; mutaciones 1, 6, 14, 19, 20, 21 |
| **LM-02** Excepciones omitidas (pensión de invalidez; efecto de la gestión útil en cobro vs. reclamo; paso 4/asistente presentaban 6 meses como absoluto) | Media | **Cerrado por P2**: condiciones completas | Compendio L.II T.IV §4; L.III T.I §9; art. 155 | Artículo, asistente, registro | Reglas `EXCEPCIONES`, `EXCEPCIONES_PRECISAS`; mutaciones 3 y 7 |
| **LM-03** «Errores comunes» contradecía el cómputo (plazo desde la notificación) | Media | **Cerrado por P1**: tres eventos de inicio distintos | Circular 3.917/2026; D.S. 3 art. 40; Compendio L.II T.IV §§2 y 4 | Artículo, asistente, registro | Reglas `DIES_A_QUO`, `ISAPRE_DIES_A_QUO`; mutaciones 2 y 11 |
| **LM-04** «Mismo diagnóstico» categórico | Media | **Cerrado por P4**: mismo cuadro clínico, diagnóstico distinto posible, continuidad determinada por SUSESO, reliquidación en FAQ | Compendio L.III T.I §5; Dictamen 34891-2016 | `articleLead`, artículo, asistente, página del asistente, registro | Reglas `CUADRO_CLINICO`, `ARTICLE_LEAD_CUADRO`, `CARENCIA_FAQ`; mutaciones 9, 17, 18 |
| **LM-05** Condición del descuento de cesantía omitía el caso de continuación | Baja | **Cerrado por P5**: base contractual supletoria, período conjunto, tope y exclusiones | Ley 19.728 arts. 5, 8 y 9; Compendio L.III T.I §7.2 y §5 | Artículo, registro | Reglas `AFC`, `AFC_BASE`; mutación 5, 15 |
| **LM-06** Fórmula con «tres meses anteriores» y asistente sin precisar cotizaciones | Media | **Cerrado por P6**: fórmula completa, subsidios previos y art. 10 | D.F.L. 44 arts. 7, 8 y 10; Compendio L.III T.I §3.2 y §7.2 | Artículo, asistente, registro | Reglas `FORMULA`, `FORMULA_SUBSIDIOS`, `FORMULA_ART10`, `FORMULA_DIVISOR`; mutación 8, 16 |
| **LM-07** Guarda débil | Baja | **Cerrado por P7**: 34 mutaciones, cada una con regla atribuible | Reproducción sobre los archivos reales y la suite | `tests/static-analysis/licencia-medica-claims-guard.test.ts` | 41 pruebas; 34/34 mutaciones detectadas |

## Ronda 6 — informe 15 (SHA auditado `4293165b`)

| Hallazgo | Sev. | Estado | Evidencia y fuente primaria | Archivos modificados | Pruebas |
|---|---|---|---|---|---|
| **P1** Plazos y competencia Isapre; legitimación del art. 39; 30 días hábiles | Media | **Resuelto** | D.S. 3 arts. 39 y 40; Compendio L.II T.IV §§2-3; Ley 19.880 arts. 25 y 59 | Artículo, `decisionWizards.ts` (4 resultados), página del asistente, registro | `ISAPRE_SEQ`, `ISAPRE_DIES_A_QUO`, `ISAPRE_LEGITIMACION`, `ISAPRE_RESOLUCION`, `ISAPRE_CONTINUACION` |
| **P2** Excepciones demasiado amplias en los resúmenes | Media | **Resuelto** | Circular 3.917/2026; Compendio L.II T.IV §4 | Artículo, asistente (`licencia-apelar` paso 5), registro | `EXCEPCIONES`, `EXCEPCIONES_PRECISAS` |
| **P3** Ámbito de origen común solo en el paquete | Media | **Resuelto**: instrucción explícita en artículo, lead y página del asistente | D.F.L. 1/2005 art. 155; Circular 3.917; Compendio L.III §8-9 | Artículo, `articleLead`, página del asistente | `SCOPE` |
| **P4** Carencia en FAQ y salidas del asistente | Baja | **Resuelto**: suma de duración autorizada y reliquidación | D.F.L. 44 art. 14; Compendio L.III T.I §5; Dictamen 34891-2016 | Artículo (FAQ), `decisionWizards.ts` (`licencia-larga-privado-dia-1`), página del asistente | `CARENCIA_FAQ`; mutación 17 |
| **P5** Base supletoria y condiciones de la AFC | Baja | **Resuelto**: base contractual, período completo, tope legal 90 UF / vigente 135,2 UF, exclusiones | Ley 19.728 arts. 5, 6, 8 y 9; Compendio L.III T.I §7.2; SP topes 2026 | Artículo, registro, matriz | `AFC`, `AFC_BASE`; mutaciones 15 y 22 |
| **P6** Subsidios previos fuera de la fórmula abreviada | Media | **Resuelto**: fórmula completa y art. 10 | D.F.L. 44 arts. 8 y 10; Compendio L.III T.I §3.2 | Artículo, asistente (2 resultados), registro | `FORMULA_SUBSIDIOS`, `FORMULA_ART10`, `FORMULA_DIVISOR`; mutación 16 |
| **P7** Cobertura declarada supera lo comprobado | Baja | **Resuelto**: 5 mutaciones adicionales, 3 de cobertura, 4 de la primera verificación de cierre y 9 de la segunda | Reproducción de las 5 regresiones de la ronda 6 | Guarda | 34 mutaciones, 41 pruebas |
| **AP-01** El verificador acepta registros incompletos | Baja | **Resuelto**: fecha, decisión, informes, hashes, PASS, SHAs y cambios locales | `verify-signoff.py`; `13-human-signoff.template.json`; `08-package-for-human-approval.md` | Verificador, plantilla, paquete | `tests/test_verify_human_signoff.py` (19 pruebas) |
| **AP-02** Falta un hash y las notas exageran la pérdida | Baja | **Resuelto**: 13/13; manifiestos recoverable y verificación ejecutable | `remediation6/SHA256SUMS.txt`, `manifest-integrity.md`, `verify-evidence.py` | Manifiestos suplementarios y notas | `verify-evidence.py` → 37/37, 43/43, 32/32, 16/16, 15/15, 16/16 |

## Ronda 7 — verificación de cierre (C7-01–C7-06)

| Hallazgo | Sev. | Estado | Evidencia y fuente primaria | Archivos modificados | Pruebas |
|---|---|---|---|---|---|
| **C7-01** Tope AFC: 90 UF sin reajuste | Media | **Resuelto**: 90 UF legales reajustables; 135,2 UF vigente desde febrero de 2026 | Ley 19.728 arts. 5, 6, 8 y 9; Resolución Exenta 236; Compendio L.III §7.2 | Artículo, registro, matriz, fuente canónica | `AFC_BASE`; mutación 22 |
| **C7-02** CC-06 limitaba la Isapre a dependientes | Baja | **Resuelto**: dependientes e independientes | D.S. 3 arts. 39-40; Superintendencia de Salud | Matriz | `MATRIZ`; mutación 25 |
| **C7-03** Registro omitía la autorización posterior del cobro | Baja | **Resuelto**: por licencia, desde su término o autorización posterior | Compendio L.III T.I §8; Circular 3.917 | Registro | `COBRO_ANCLA`; mutación 23 |
| **C7-04** Base no excluía el subsidio de cesantía | Baja | **Resuelto**: base del SIL; exclusión expresa del subsidio de cesantía | D.F.L. 44 art. 8 | Artículo, FAQ, registro, asistente, matriz | `FORMULA_SUBSIDIOS`; mutación 24 |
| **C7-05** Guarda validaba el JSON completo y no la fuente de la matriz | Baja | **Resuelto**: `fixed` por separado, fuente primaria en la fila y archivos esperados por claim | Registro y matriz | Guarda | Pruebas de campo y allowlist de fuentes |
| **C7-06** Verificador aceptaba informe CONDITIONAL si el JSON decía PASS | Media | **Superado por C8-07/AP-01 (abierto)**: lee el informe y exige SHA auditada, pero el parser de veredicto sigue siendo heurístico | `verify-signoff.py` | Verificador y pruebas | 17 pruebas, incluye CONDITIONAL y omisión de SHA |

## Ronda 8 — segunda verificación de cierre (C8-01–C8-07)

| Hallazgo | Sev. | Estado | Evidencia y fuente primaria | Archivos modificados | Pruebas |
|---|---|---|---|---|---|
| **C8-01** CC-05 limitaba Fonasa a dependientes | Baja | **Resuelto**: dependientes e independientes | Compendio L.II T.IV §1 | Matriz, fuente canónica | `MATRIZ` |
| **C8-02** El asistente exigía agotar la COMPIN para un cálculo con CCAF | Media | **Abierto (ronda 9)**: primera instancia ante la entidad pagadora, pero falta precisar la entidad de reposición y el evento del art. 47 | SUSESO, ciclo de vida del reclamo | Artículo, asistente | `SUSESO_CALCULO`; mutación 26 |
| **C8-03** La FAQ del empleador negaba la continuidad | Baja | **Abierto (ronda 9)**: persisten reliquidaciones incondicionales en lead, FAQ y `fixed[1]` | Dictamen 11882-1992; Compendio L.III T.I §5 | Artículo, asistente, página del asistente | `CARENCIA_FAQ`; mutación 27 |
| **C8-04** Lead/FAQ/registro generalizaban la base | Media | **Resuelto**: delimitan a dependientes, incluyen SIL previo y remiten a independientes | D.F.L. 44 arts. 7 y 8; Compendio L.III T.II §5 | Lead, FAQ, registro, matriz | `ARTICLE_LEAD_CUADRO`, `FORMULA_AMBITO`; mutaciones 28 y 29 |
| **C8-05** Guarda dejaba pasar regresiones | Media | **Resuelto**: tope AFC en registro, reposición, exclusiones del lead, cesantía en FAQ, columna de fuente y divisor 60 | Reproducción de la ronda 8 | Guarda | Mutaciones 30–34 |
| **C8-06** Trazabilidad canónica incompleta | Baja | **Parcial (ronda 9)**: faltan art. 6 en CC-04, `sourceRefs` de CC-13 y la nota del §8 residual | D.F.L. 44 art. 8; Circular 3.917; D.S. 3 art. 19 | Fuente canónica, matriz, paquete | Pruebas de citas y allowlist |
| **C8-07** Verificador aceptaba un PASS mencionado como requisito | Media | **Abierto (ronda 9)**: acepta veredictos negados, contradictorios o múltiples en prosa libre | `verify-signoff.py` | Verificador y pruebas | 19 pruebas |

## Ronda 9 — tercera verificación de cierre (estado vigente)

| ID | Sev. | Estado vigente | Evidencia / observación |
|---|---|---|---|
| P1 | Media | **Confirmado** | Plazos, competencia y legitimación Isapre; sin defecto residual en la ronda 9. |
| P2 | Media | **Parcial** | Rechazo y reducción confirmados; la vía de cálculo sigue abierta en C8-02. |
| P3 | Media | **Confirmado** | Ámbito de origen común explícito y exclusiones en artículo, lead y página del asistente. |
| P4 | Baja | **Parcial** | Continuidad confirmada en FAQ corta y rama larga; la reliquidación incondicional persiste en otras superficies (C8-03). |
| P5 | Baja | **Confirmado** | Base contractual, período completo, tope legal 90 UF / vigente 135,2 UF y exclusiones. |
| P6 | Media | **Parcial** | SIL previo, art. 10 y divisor 30 confirmados; falta la base de la primera licencia en continuaciones (C9-01). |
| P7 | Baja | **Parcial** | Suite 41/41 y 27/27 mutaciones reales; tres escapes reproducidos (C9-02). |
| AP-01 | Baja | **Abierto** | El parser de veredicto acepta `PASS no concedido`, `PASS / FAIL` y un segundo veredicto `FAIL` (C8-07/AP-01). |
| AP-02 | Baja | **Confirmado** | 13/13, 7/7, 37/37, 43/43, 32/32, 16/16, 15/15 y 16/16; manifiestos históricos intactos. |

### Defectos abiertos de la ronda 9

| ID | Sev. | Superficie | Estado | Evidencia |
|---|---|---|---|---|
| C8-02 | Media | `product` | **Abierto**: vía de cálculo y evento inicial imprecisos; el asistente pide agotar una reposición sin nombrar la entidad; el artículo omite la vía Isapre para pago insuficiente; el evento de 15 días no coincide con el art. 47. | D.S. 3 art. 47; SUSESO, ciclo del reclamo; `decisionWizards.ts`, artículo. |
| C8-03 | Baja | `product` | **Abierto**: lead, FAQ de continuación larga, FAQ del empleador y `fixed[1]` reliquidan sin exigir que la primera licencia se haya pagado con carencia. | Artículo, registro. |
| C9-01 | Media | `product` | **Abierto**: la fórmula de la rama de 11 días o más usa el mes de inicio de «la licencia» y no conserva la base de la primera licencia de la serie; falta la salvedad en CC-03. | Dictamen 25245-2006; Dictamen 131921-2022; Compendio L.III T.I §3.2. |
| C9-02 | Baja | `product` | **Abierto**: la guarda siguió en 41/41 al cambiar la reposición Fonasa de 5 a 15 días, eliminar las exclusiones AFC de `fixed` y quitar la exclusión del sector público de la explicación estática. | Reproducción de la ronda 9. |
| C8-06 | Baja | `audit-package` | **Parcial**: CC-04 no cita el art. 6; CC-13 no tiene `sourceRefs`; el §8 vigente conserva un párrafo sobre la última licencia que conviene registrar en CC-10. | Matriz, fuente canónica, Compendio §8. |
| C8-07/AP-01 | Media | `audit-package` | **Abierto**: el verificador acepta veredictos negados, contradictorios o múltiples en prosa libre. | `verify-signoff.py`. |

## Criterio de cierre

El cierre exige: cero defectos de producto abiertos, matriz canónica completa, consistencia entre superficies, mutaciones detectadas, CI completo en verde, veredicto **PASS** de Codex sobre la SHA definitiva y paquete preparado para aprobación humana. La firma humana es independiente y no se sustituye por esta matriz.
