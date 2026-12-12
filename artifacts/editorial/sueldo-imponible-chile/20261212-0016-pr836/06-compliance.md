# ComplianceAgent — informe independiente final

## Expediente de ejecución

- Rol: ComplianceAgent.
- Modelo: Claude Code, Sonnet 5.5 (`claude-sonnet-5-5`).
- Sesión: `ba78e0e1-d14e-4ec4-8eaa-d5bfca7cc63e`, nueva, autenticada, efímera (`--no-session-persistence`), solo lectura y sin contexto de redacción.
- Candidato de contenido auditado: `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea`; commit de evidencia leído: `b1b9e0db0cf7df317d44450246aedf5ed2d83764`. El contenido no cambió entre ambos.
- Base: `main@76d160f4`.
- Fecha: 2026-12-12.
- Scorecard NORMA_YMYL: **9,50/10**.
- Veredicto: **PASS**.
- Historial: `06-compliance-2026-12-12-blocked.md` (sin veredicto; autenticación); `06-compliance-2026-12-12-conditional.md` (CONDITIONAL sobre `a501061e`); `06-compliance-2026-12-12-reaudit-conditional.md` (CONDITIONAL sobre `a2f82f6d`, 5 defectos menores).
- Límite declarado por el auditor: sin shell no pudo confirmar el HEAD ni ejecutar gates; el orquestador verificó el árbol limpio, el SHA del contenido y los controles. `humanSignoff` permanece `null`.

---

# ComplianceAgent: reauditoría delta de cierre, `sueldo-imponible-chile` (PR #836)

## 1. Encabezado

| Campo | Valor |
|---|---|
| Rol | ComplianceAgent (sesión fresca, efímera, solo lectura) |
| Estado | Informe emitido; no modifiqué archivos, no marqué gates, no firmé por HumanEditor, no autorizo publicación |
| Candidato | `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea` |
| Base | `main@76d160f4` |
| Fecha | 2026-12-12 |
| Modelo/sesión | Claude Code, Sonnet 5.5 (`claude-sonnet-5-5`) |
| Alcance | Cierre de 5 defectos menores de la reauditoría sobre `a2f82f6d` (CONDITIONAL 9,4), búsqueda de defectos nuevos, scorecard NORMA_YMYL §7, derivados (snapshots, HTML, índice, artículo UTM) |

No pude ejecutar shell. No corrí `check:*`, build ni `git diff`, y no pude confirmar que el HEAD del worktree sea `0858ce6f`. Detalle en §10.

## 2. Scorecard NORMA_YMYL §7

| Dimensión | Peso | Nota | Base |
|---|---|---|---|
| Respuesta ancla | 35% | 9,5 | Regla afirmativa, RLI, 13,5 UTM, exclusiones, vigencia y fuentes en el mismo bloque. No sigue la plantilla literal de §2.3 y no incluye tope en el ancla. |
| Precisión + fuentes | 25% | 9,6 | Todos los valores verificados. Las 3 atribuciones defectuosas quedaron cerradas. Quedan matices menores (O-2 y la celda combinada de la tabla). |
| Vigencia + calendario | 15% | 9,4 | Períodos presentes en los valores volátiles. MUST 9 y timeliness dependen de gates humanos. |
| Excepciones + cobertura | 15% | 9,5 | Exclusiones AFC completas para trabajadores del Código del Trabajo, regímenes especiales, APV A y B, y bono. |
| Claridad + estructura | 10% | 9,4 | El bullet AFC es denso (~170 palabras). El diagrama (l.110) y el párrafo (l.124) no están armonizados. |
| **Total ponderado** | | **9,50** | 3,325 + 2,400 + 1,410 + 1,425 + 0,940 |

Cumple el umbral de 9,5 sin margen. Las notas son un juicio subjetivo de ±0,1, y no hay margen para absorber una lectura más estricta.

**MUSTs (§1.1):**
- Cumplidos: 1–6 y 8.
- MUST 7: discutible, ver O-3.
- MUST 9: coincidencia literal pendiente por gate humano, ver §5.

## 3. Cierre de los cinco defectos

| # | Defecto previo | Estado | Evidencia y ubicación |
|---|---|---|---|
| 1 | Ord. DT 373/2017 cubría más de lo que dice el dictamen; la rama de reembolso no citaba art. 41 | **RESUELTO** | l.100 atribuye al dictamen solo "un bono de asistencia y puntualidad pactado en un caso concreto". Aclara que es calificación de caso y que no vuelve imponible todo bono variable. La rama de reembolso o exclusión expresa cita art. 41. La celda de la tabla (l.98) dice "Art. 41 CT; Ord. DT". La página de la DT confirma el Ord. 373 del 20-01-2017: bono de hasta $75.000 con descuentos por ausencias y atrasos, concluido como remuneración imponible. La DT aplica el art. 42 letra a), no menciona art. 41 ni reembolsos. |
| 2 | Condición del art. 47 LIR pegada a la Circular 42/2026, que no la contiene | **RESUELTO** | l.153: enlace a art. 47 (`idParte=9510136`) junto a "la reliquidación solo es obligatoria si resulta un mayor impuesto". La Circular 42/2026 (leída p.1–4, punto 7) dice "deberán reliquidar anualmente…" sin condición. Ahora se cita solo para regímenes especiales. Límite: la condición la corroboré con iura.cl (cita textual) y con lecturas BCN de auditorías previas, no directamente en BCN. |
| 3 | Exclusiones AFC omitían aprendices, menores de 18 y "por obra o faena" | **RESUELTO** | l.124 incluye "plazo fijo o por obra o faena", pensionados (salvo invalidez parcial o casa particular), aprendices y menores de 18 hasta que los cumplan. También incluye CAI 1,11% y el cierre a 11 años (cotización N° 133, luego 0,8% al FCS). La página de exclusiones de la DT lista los mismos grupos. |
| 4 | Puntero SP `w3-propertyvalue-9929` fuera de las fuentes y sin respaldar 50/600 UF ni 6 UTM | **RESUELTO** | El puntero ya no está (l.159–164); el cierre remite a "la Guía Práctica Renta 2026 del SII". La Guía respalda lo publicado: p.30 (APV A: 15%, tope $417.252 = 6 UTM al 31.12.2025, retiro anticipado), p.31 (B: Impuesto Único 15%), p.32 (B: 50 UF mensuales, 600 UF independientes/año). |
| 5 | `correcciones.json` sin entradas o ampliaciones para tope 90 UF/ISC, períodos, $18 final y respuesta ancla | **RESUELTO** | 45 entradas, fechas descendentes. Las 7 entradas `sueldo-imponible-*` cubren lo pedido: `art41-base-legal` (períodos y ancla), `bono-asistencia` (alcance y cautela), `afc-cobertura`, `ejemplo-isc-diciembre-2026` (90 UF no limita la base ISC, $18 con art. 37, bordes), `regimenes-especiales-iusc` y las dos de APV. No hay entradas cosméticas. |

Nit no bloqueante del defecto 1: la rama de reembolso cita art. 41 pero no lo enlaza en línea.

## 4. Defectos nuevos

**Ningún defecto de producto nuevo** tras intentar falsificar el contenido. Intenté refutar el cálculo del ejemplo, las tablas IUSC en pesos, los topes, las comisiones AFP, la cobertura AFC y los valores del APV contra fuentes primarias. Todo coincidió (ver §7).

Observaciones no bloqueantes, para HumanEditor:

| ID | Ubicación | Observación | Arreglo mínimo opcional |
|---|---|---|---|
| O-1 | l.110 vs l.124 | El diagrama AFC dice "plazo fijo y casa particular" y no menciona "obra o faena". No es contradicción. | Armonizar la frase. |
| O-2 | tabla de componentes | Cita solo art. 41 para sueldo, horas extra, comisiones y gratificación, que el art. 42 CT enumera. La definición general del art. 41 los cubre. | Añadir "y 42". |
| O-3 | tabla de componentes | MUST 7: no lleva etiqueta "resumen orientativo". No lo traté como defecto porque es en su mayoría paráfrasis legal directa, y la única fila inferencial (bono) está matizada en prosa. La práctica del repo es mixta (13 de ~54 artículos usan la etiqueta) y ninguna auditoría previa lo levantó. Si HumanEditor lo lee estrictamente, el veredicto bajaría a CONDITIONAL. | Decisión editorial humana. |
| O-4 | l.124 | Bullet AFC denso (~170 palabras). | Dividir en sub-bullets. |
| O-5 | `sources.yaml` | Dice "razonables" para colación/movilización, palabra que no está en el art. 41. Es solo del artefacto, no se publica. | Corregir el artefacto. |
| O-6 | `05-math-audit.md` | El MathAudit final es solo delta (sin tabla VERIFIED) y mezcla un log del orquestador con el output del auditor. El PASS integral es de `a501061e`. | Separar log y auditoría. |
| O-7 | art. 47 LIR | La vigencia del texto depende de fuentes secundarias y lecturas previas. iura.cl lo marca "sin modificaciones", pero la Circular SII 19/2020 indica que la Ley 21.210 lo modificó. | Verificación humana en BCN. |
| O-8 | `reviewPolicy.computedAt` | Es `2026-10-19`; el paquete reporta `stale=0`, pero no lo evalué. | Confirmar con `check:editorial-timeliness`. |

## 5. Análisis temporal

| Elemento | Hallazgo |
|---|---|
| `validAsOf` | `2026-11-20`. Coincide con el aviso visible "fecha de corte 20 de noviembre de 2026" (HTML). |
| `updatedDate` | `2026-12-12`. Coincide con el índice y con `dateModified` del HTML. |
| Ejemplo de diciembre 2026 | No es anacrónico: la Circular 42/2026, fechada 2026-11-09, ya publicó la tabla de diciembre. UTM $72.802 coincide en snapshot economic, snapshot editorial, `expectedValue` y HTML. |
| Artículo UTM | `validAsOf 2026-11-10`, `updatedDate 2026-12-06`, bloque de alcance visible, token `[[utm | clp]]` renderiza `$72.802`. La aritmética del ejemplo se verifica (6×$69.542 = $417.252; 13,5 UTA = $11.265.804). No vi regresiones, pero sin `git diff` es solo por consistencia interna. |

**HUMAN-ONLY GATE 1: `validAsOf` y oportunidad.**
- `validAsOf` (2026-11-20) es anterior a la observación de UTM del 2026-12-01, por lo que `check:editorial-timeliness` falla (como en el paquete inicial).
- Recertificar la vigencia es decisión de HumanEditor. **No propongo cambiar el valor artificialmente.**

**HUMAN-ONLY GATE 2: MUST 9.**
- `updatedDate` 12-12 no coincide literalmente con "Última revisión normativa general" 11-20.
- Es la misma raíz que el gate 1 y se resuelve en la misma decisión humana.

Ninguno de los dos es un defecto de producto.

## 6. Registro de correcciones

- `correcciones.json` tiene **45 entradas**, con fechas descendentes (12-12 ×7 … 09-28).
- Las 7 entradas de `sueldo-imponible-*` cubren todos los cambios sustantivos del delta (ver defecto 5).
- La eliminación del puntero SP no tiene entrada. La juzgué no material: era un puntero de referencia, no una afirmación. No pude confirmar si existía en `main`. Si HumanEditor prefiere registrarlo ("en caso de duda, se registra", §5.4), es una línea.
- No pude ejecutar `check:correcciones`.

## 7. Fuentes

**Primarias consultadas, coinciden con el artículo:**
- Circular SII 42/2026 (PDF leído, p.1–4): UTM $72.802, tabla IUSC por tramos (13,5/30/50/70/90/120/310 UTM; 4/8/13,5/23/30,4/35/40%), rebajas, exento hasta $982.827, rebaja del 4% $39.313,08, taxis 3,5% de 2 UTM = $5.096, agrícolas cuota exenta $728.020.
- Guía SII Renta 2026 (PDF leído, p.30–34): APV A y B.
- Página SII IUSC: coincide.
- Superintendencia de Pensiones: topes 90,0 UF y 135,2 UF desde remuneraciones de febrero 2026; comisiones AFP (Capital 1,44%, Cuprum 1,44%, Habitat 1,27%, Modelo 0,58%, Planvital 1,16%, Provida 1,45%, Uno 0,46%), rango 0,46–1,45% correcto.
- Superintendencia de Salud: 7% de la remuneración y tope 90 UF. La misma página cita 87,8 UF en la sección de excedentes sin conciliar, lo que no afecta al artículo.
- Dirección del Trabajo: Ord. 373/2017 y exclusiones AFC.
- AFC Chile: cotización 2,2% CIC + 0,8% FCS para casa particular, CAI 1,11%, 11 años, cotización N° 133.
- Aritmética del ejemplo recalculada de forma independiente:
  - $1.200.000 − AFP $137.280 − salud $84.000 − AFC $7.200 = RLI $971.520, exenta.
  - Con Uno: RLI $983.280, supera $982.827 por $453.
  - $983.280×0,04 − $72.802×0,54 = $18,12, redondeado a $18.

**APV, últimas verificaciones** (búsqueda final):
- El tope anual de 600 UF está respaldado por [SII, Circular 31/2002](https://www.sii.cl/documentos/circulares/2002/circu31.pdf) ("en ningún caso esta rebaja podrá exceder 600 UF… al 31 de diciembre").
- [iura.cl, art. 20 DL 3.500](https://iura.cl/dl3500/20) y [SUSESO](https://www.suseso.gob.cl/612/w3-propertyvalue-185123.html) respaldan el beneficio hasta 600 UF anuales por trabajador.
- El tope mensual de 50 UF por planilla está respaldado por las mismas fuentes.
- **No verificado de forma explícita:** que el límite de 600 UF sea *conjunto* para las letras a) y b). Las fuentes lo sugieren (el art. 42 bis habla de la diferencia entre 600 UF y el ahorro voluntario total), pero ninguna lo dice con esas palabras. La frase del artículo es preexistente y fue verificada por MathAudit. Queda como punto de verificación humana en BCN.

**No verificables por mí directamente:**
- Texto de BCN/LeyChile: HTTP 401 y la interfaz web no renderiza.
- Afectados: CT arts. 41 y 42, LIR arts. 42 bis y 47, Ley 19.728 arts. 2, 5 y 9, DL 3.500 arts. 20 L y 20 O, y DL 830 art. 37.
- El art. 37 lo corroboré con iura.cl (redondeo a pesos, desprecia cifras inferiores a cincuenta centavos).
- `idParte=9510136` del art. 47 no lo pude abrir.

## 8. Separación de funciones

| Etapa | Agente |
|---|---|
| Research / Outline / Draft | Codex, familia GPT-6, sesión de redacción |
| MathAudit inicial | MathAuditAgent independiente (histórico) |
| MathAudit final | Codex GPT-6 Luna (`gpt-6-luna`), Codex CLI 0.173.0, `--ephemeral`, solo lectura, sesión nueva |
| ComplianceAgent | Esta sesión: Claude Code (Sonnet 5.5), efímera, solo lectura |
| HumanEditor | Pendiente (`human_signoff: null`) |

**¿Es suficiente bajo `EDITORIAL_AI_PIPELINE.md` §2?**
- Sí, no hay violación de las reglas duras.
- DraftAgent ≠ instancias de MathAudit y Compliance: cumplido, con modelos y sesiones distintas.
- Los auditores de la misma familia usan sesión fresca sin exposición al borrador: cumplido según lo declarado.
- Las asignaciones canónicas son Outline/Draft en Claude y MathAudit en ChatGPT. Aquí el Draft fue Codex (GPT) y Compliance fue Claude. Es una **desviación de la asignación canónica**, pero no una violación de separación de funciones.
- La efimeridad del MathAudit final solo está declarada; no puedo verificarla.

## 9. Veredicto

# **PASS**

Cumple los criterios de PASS:
- Cero defectos de producto.
- Cero `TODO:SOURCE` en blog, dossier, borrador, HTML y artefactos vigentes. Las coincidencias de `propertyvalue-9929|TODO:SOURCE` están solo en informes históricos.
- Score 9,50 ≥ 9,5, **sin margen**.

**D9 `OUT-OF-SCOPE`:**
- Es el prefijo del generador `"summary": "<! markdownlint…` en `published-articles-index.json`, presente en 8 entradas (verifiqué las 8).
- Es preexistente, no es visible para el lector y no pertenece a este PR.
- Requiere un issue aparte; no debe corregirse a mano. No bloquea.

**Qué sigue pendiente de un humano:**
1. **HUMAN-ONLY GATE: `validAsOf` y oportunidad.** HumanEditor decide si recertifica la vigencia. Hasta entonces `check:editorial-timeliness` seguirá fallando.
2. **HUMAN-ONLY GATE: MUST 9.** Se resuelve con la misma decisión.
3. **Firma de HumanEditor** (`human_signoff: null`) y **publicación**: no autorizo ni marco nada.
4. Revisar O-3 (etiqueta "resumen orientativo"). Una lectura estricta de MUST 7 bajaría este veredicto a CONDITIONAL.
5. El orquestador debe persistir este informe como `06-compliance.md` y escribir el `07-publish-packet.md` final (45 entradas y este veredicto). Con los gates 1 y 2 abiertos, no es publicable hasta la firma humana.

## 10. Límites de verificabilidad

- **Sin shell:** no ejecuté `check:correcciones`, `check:editorial-timeliness`, `check:ci`, build ni `git diff`. No pude confirmar que HEAD sea `0858ce6f` ni comparar con `a2f82f6d` o `main`. El "sin regresiones" del artículo UTM es por consistencia interna.
- **BCN no legible:** corroboré el texto legal con DT, AFC, SP, SII, la Guía y la Circular, además de iura.cl, SUSESO, resúmenes de búsqueda e informes de auditoría previos.
- **Resúmenes de fetch:** la herramienta resume las páginas y su fidelidad es baja en algunos puntos. Por eso leí los PDF directamente.
- **Inyección de prompts:** `PROMPT_INJECTION_CANDIDATE: ninguno`. Ninguna página ni PDF contenía texto dirigido a un agente de IA. No puedo descartar al 100% contenido en streams comprimidos de los PDF; las páginas renderizadas que leí como imagen no mostraban nada.
- **Tope conjunto de 600 UF (letras a y b):** no confirmado de forma explícita (ver §7).
- **Hash del hero:** `05-math-audit.md` menciona uno (`36eaf111…`) que no coincide con el del HTML (`c247110f…`). No es material y no lo investigué.
- **No abrí:** `03-outline.md`, `01-brief.yaml` ni el detalle de los FAIL históricos del MathAudit.
- **Efimeridad del MathAudit final:** solo declarada.
- Esta revisión no sustituye la recertificación de vigencia que corresponde a HumanEditor.

**Privacidad:** no incluí en ninguna consulta externa datos del usuario, del proyecto ni de su correo.

Sources:
- [SII, Circular 31/2002](https://www.sii.cl/documentos/circulares/2002/circu31.pdf)
- [iura.cl, art. 20 DL 3.500](https://iura.cl/dl3500/20)
- [SUSESO, art. 42 bis LIR / APV](https://www.suseso.gob.cl/612/w3-propertyvalue-185123.html)

---

## Registro humano posterior

- 2026-12-12: Carlos Ortega (HumanEditor) aprobó la vigencia editorial del candidato `27e9314f0fe4c2a4624ff8f69135f464374432f2`, incluidas las resoluciones O-3 y O-7. `articleLead.validAsOf` se fijó en `2026-12-12`.
- La verificación externa de O-7 fue realizada por **ChatGPT como asistente de IA**, no por HumanEditor. La versión fechada de la LIR (`idVersion=2026-11-01`) no renderizó; el texto de LeyChile sin ese parámetro confirmó la disposición del art. 47.
- Esta aprobación no autoriza publicación, Ready, merge ni deploy. `humanSignoff` registrado en `metadata.yaml` y `07-publish-packet.md`.
- 2026-12-12: el HumanEditor y propietario **autorizó la publicación** del paquete `8f933fe1aee882f92bd25db74fb7541bb047e367` (contenido/aprobación `eb58b664f88a6964a9cc037293768464476ea940`), con checklist de publicación, Ready y squash merge. Es una autorización distinta de la firma de vigencia editorial. No autoriza cambios sustantivos adicionales ni intervenciones en Cloudflare, #857, #860 o #867.
