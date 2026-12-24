# PR 902 · Triaje de remediación R2

Referencia inmutable ../20261217-1922-vigencia/06-compliance.md, FAIL provisional 6,98. N = NORMA_YMYL, P = EDITORIAL_AI_PIPELINE, A = AI_AUDIT_PROTOCOL. Son criterios de aceptación, no un dictamen. Todos los D quedan en B para contraste independiente. A reserva decisión y firma humana posteriores. C reúne soportes y validaciones mecánicas.

| ID | Defecto o precisión | Norma | Corrección requerida | Evidencia para revisor |
|---|---|---|---|---|
| D1 | Edición posterior al autor sin contraste independiente | P §2, A R8 | Nueva redacción íntegra, congelar antes de auditar | Comparar salida de Claude, 04, blog y diff de ambos candidatos. No se conserva en Git la salida inicial de Sonnet anterior a ac354c0b |
| D2 | Atribución incompleta | P §§2,4 | Registrar roles, sesiones y límites observables. Firma al final | 07 histórico y R2, recibos de ejecutor, SHA de cada revisión |
| D3 | Familia repetida | P §2, A §1 | Preferencia, sin veto automático. Aislamiento demostrable, recálculo independiente o justificar inaplicabilidad y contraste primario | Adjuntar comandos, resultados y pasajes de cada auditor |
| D4 | Síntesis jurídica sin alcance | N §3 | Cita previa y nota orientativa con límites | F12, arts. 5, 7 y 23 |
| D5 | Calendario mezclado | N §4 | Separar regla general, títulos II y III, primera dictación, plazo y despliegue | F1, F4, F10, F12–13, F15, F17. Recalcular plazo en 05 |
| D6 | Respuesta y vigencia genéricas | N §§1,2.3 | Plantilla inicial, excepciones y fecha por bloque | Inicio visible, F5 y F7–9 |
| D7 | Acceso no reproducible | N §2.4, P §6 | Separar consulta, emisión, curl y lectura web | Catálogo R2, URLs, extractos y hashes disponibles. Reabrir fuentes |
| D8 | Versión y fechas sin cotejo | N MUST 4,6 | Ficha de versión única, publicación y articulado | F1 pp. 1,3,4,13,34 y F12–13 |
| D9 | FAQ contradictoria | N MUST 8 | Explicar por qué prevalece el anuncio específico para TEF nacionales | F5 ambas FAQ, F6 y fecha efectiva |
| D10 | Precios omitidos | N §2.4 | Importes por operación, motivo y canal | F5, contrastar cajeros propios y ajenos |
| D11 | Inferencia sobre seguridad | N §§2,3 | Retirar garantías y FAQ ambigua, separar comprobaciones | F2–3, F14, F16 |
| D12 | Falta consulta bancaria | N MUST 1,4 | Buscar razón social en lista CMF | F14, banco estatal |
| D13 | Falta cobertura cuantitativa | P §§3,4,8, A §1 | Exigir 05 independiente aunque no haya simulador | Catálogo, cotejo integral de cifras, condiciones y fechas. Sin dictamen hasta acreditar sesión |
| D14 | Adultos y extranjeros sin precisión | N MUST 5 | Limitar a CuentaRUT, documento literal y excepciones presenciales | F5 requisitos y menores |
| D15 | Generalizaciones | N §§2,3 | Suprimir afirmaciones universales de facilidad, renta, migración y liquidez | F5, F7–9 |
| D16 | Titulares, fuentes y fecha | N MUST 9, §5 | Titular acotado, enlaces de verificación. computedAt se preserva porque afirma revisión humana según scripts/compute-review-policies.mjs L259–272 | Contrastar lead, enlace interno, updatedDate, validAsOf y check:editorial-timeliness |
| D17 | Alcance de corrección sin diff | N §§5.3–5.4 | Precisar tarifas sin inventar error histórico. La base ya decía que las TEF por app/web eran gratuitas | git diff 4f7957ca HEAD -- src/data/blog/bancos-y-fintech-chile.md src/data/correcciones.json y check:correcciones |

Registro §5.3 del 17-12-2026. Revisión sustantiva por fechas legales erróneas, generalización de acceso y confusión de registro con autorización. Se precisan además liquidez y cargos por canal según F1–F17. Se mantiene la fecha de la revisión del mismo PR.
