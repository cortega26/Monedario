# ComplianceAgent — Informe adversarial · #836 `sueldo-imponible-chile`

## 1. Encabezado

| Campo | Valor |
|---|---|
| Rol | ComplianceAgent (adversarial, solo lectura) |
| Status | **CONDITIONAL**. Hay 2 deferrals injustificados, que el pipeline trata como bloqueantes, y 8 defectos materiales o menores. |
| Candidato | `a501061ea43e892bc642a4c516489c451287e33f`. El árbol leído estaba limpio, pero sin shell no pude comparar commits. |
| Base / fecha | `main@76d160f4` · 2026-12-12 |
| Modelo / sesión | Claude Code (Sonnet 5.5), sesión nueva, efímera y sin contexto de redacción |
| Alcance | NORMA_YMYL, brief, draft, 3 informes MathAudit, blog, dossier, `sources.yaml`, correcciones, snapshots, índice, artículo UTM y HTML de `dist/` |

No modifiqué archivos. No firmé por HumanEditor, no marqué gates y no autorizo publicación. Este informe debe persistirlo el orquestador como `06-compliance.md`, porque yo no puedo escribir.

La aritmética y las cifras del producto son correctas. Los defectos están en trazabilidad, cobertura de excepciones y deferrals, que es donde la NORMA y el pipeline exigen más que MathAudit.

## 2. Scorecard NORMA_YMYL §7

| Dimensión | Peso | Puntaje | Justificación |
|---|---|---|---|
| Respuesta ancla | 35% | 8,8 | Hay una regla concreta y afirmativa («En resumen»). No usa la plantilla §2.3, que pide excepciones, vigencia y fuentes en el mismo bloque. No incluye ninguna cifra. |
| Precisión + fuentes | 25% | 8,5 | Todas las cifras verifican. Pero el art. 41 CT está mal atribuido (D1), las fuentes son genéricas o faltan (D2) y el bono de asistencia está sin fuente (D4). |
| Vigencia + calendario | 15% | 8,8 | La separación entre «revisión general» y «ejemplo de diciembre» es correcta. Los topes y comisiones no llevan su período en la propia regla (D5). |
| Excepciones + cobertura | 15% | 8,0 | Hay deferral de excepciones AFC que son públicas (D3), «depende» sin criterios (D4) y regímenes especiales omitidos (D6). |
| Claridad + estructura | 10% | 9,3 | Buena estructura. La nota de bordes IUSC es clara. |
| **Total ponderado** | | **≈ 8,7** | Es < 9,5, así que la NORMA §7 impide publicar. |

MUST: cumplidos 2, 3 (con matiz D5), 6, 7, 8. Incumplidos o parciales: 4 (D2) y 5 (D3, D4, D6). El MUST 9 se discute en la sección 4.

## 3. Defectos

**DEFECT #1 — [material] — El art. 41 CT no define «remuneración imponible».**
- **Dónde:** blog l. 74 («Está regulado en el artículo 41… como… la base afecta a descuentos»), columna «Fundamento: Art. 41 CT» (l. 82–85) y `officialSources[0]`.
- **Qué encontré:** el art. 41 define «remuneración» y enumera exclusiones. No usa los términos «remuneración imponible», «cotizaciones» ni «base imponible». Lo verifiqué en un espejo de BCN (iura.cl); BCN directo no respondió. La base de cada cotización la fijan las normas de cada régimen, como el D.L. 3.500 y la Ley 19.728.
- **Resolution:** reformular así: «El art. 41 define qué es remuneración y qué queda excluido; la base imponible de cada cotización la fija su norma propia». Citar el artículo de cada régimen con URL específica.
- **Nota:** no puedo decir con solo lectura si la frase es anterior al diff. Aplica igual, porque `updatedDate` se renovó.

**DEFECT #2 — [bloqueante: deferral por fuente genérica, pipeline §6 y NORMA §2.4] — Fuentes oficiales genéricas o ausentes para valores públicos.**
- **Dónde:**
  - `articleLead.officialSources[1]` → `https://www.spensiones.cl/`.
  - Blog l. 118 y l. 152 enlazan `spensiones.cl/` y `sii.cl/`.
  - El JSON-LD `citation` del HTML repite la raíz de spensiones.
  - Sin enlace inline: comisiones AFP (Capital 1,44%, Uno 0,46%, rango 0,46%–1,45%), salud 7% (cita «Ley 18.469 / 18.933» sin URL) y tasas AFC (Ley 19.728 sin URL).
- **Qué encontré:** las URL específicas ya están en `sources.yaml`. Todas respondieron y confirman los valores.
- **Resolution:** reemplazar las raíces por los enlaces de `sources.yaml`.
  - Topes: `…/594/w3-article-16921.html`.
  - Comisiones: `…/594/w3-propertyvalue-9897.html`.
  - AFC: la URL de afc.cl más BCN Ley 19.728.
  - Salud: la URL de la Superintendencia de Salud. Su página no cita la ley del 7%, así que hay que corregir o quitar «Ley 18.469/18.933», que no pude verificar.

**DEFECT #3 — [bloqueante: deferral injustificado, §2.4] — Excepciones AFC delegadas aunque son públicas.**
- **Dónde:** blog l. 116 («La cobertura y sus excepciones deben verificarse para cada vínculo»). Esa frase la introdujo la corrección `sueldo-imponible-afc-cobertura`.
- **Qué encontré:** la página de AFC indica que los pensionados no son beneficiarios activos y que la obligación dura 11 años por relación laboral (cotización N° 133). El 0,6% del trabajador por tanto termina, y después el empleador sigue pagando solo 0,8% al FCS. Un resumen de la Superintendencia de Pensiones sobre la Ley 19.728 añade menores de 18 años y aprendices (art. 2). Esta última lectura vino de un fragmento de búsqueda y no verifiqué la versión BCN vigente.
- **Resolution:** listar esas excepciones con su fuente en lugar de delegar. Luego actualizar o añadir la entrada de correcciones, porque cambia el alcance.

**DEFECT #4 — [material] — Bono de asistencia: «Depende» sin criterios y remisión a la raíz de dt.gob.cl.**
- **Dónde:** blog l. 90 y l. 92.
- **Qué encontré:** es un patrón prohibido (NORMA §2.2). El draft no documenta ningún `TODO:SOURCE`, como exige §2.4. Los fragmentos de dictámenes DT que vi (Ord. 323/2025 y otros) sugieren que un bono de asistencia pagado por trabajar se trata como remuneración. No pude leer los textos completos, así que **no está verificado**.
- **Resolution:** leer el dictamen aplicable. Enunciar la regla y cuándo no es imponible, con el enlace específico a la DT.

**DEFECT #5 — [menor] — MUST 3: reglas sin período propio.**
- **Dónde:** blog l. 114–118. Los topes de 90,0 y 135,2 UF, las comisiones y las tasas AFC no llevan su marco temporal.
- **Qué encontré:** la Superintendencia de Pensiones dice que los topes rigen para remuneraciones desde febrero de 2026 durante todo 2026. La fecha de las comisiones solo está publicada para Uno (desde 2025-10-01).
- **Resolution:** añadir «(2026; desde remuneraciones de febrero de 2026)» al tope y «según la SP al 2026-12-12» a las comisiones.

**DEFECT #6 — [menor] — Excepciones relevantes omitidas.**
- **IUSC:** la propia Circular 42 que respalda la tabla fija regímenes especiales para dic-2026:
  - Trabajadores agrícolas: 3,5% con cuota exenta de 10 UTM, que son $728.020.
  - Choferes de taxi no propietarios: $5.096.
  - Reliquidación por varios empleadores (art. 47 LIR).

  El blog presenta los 8 tramos como regla única.
- **Tope y base del IUSC:** no aclara si los 90 UF limitan la renta afecta al IUSC. El SII la define como remuneraciones brutas menos cotizaciones, y su FAQ no menciona el tope. Este punto no está plenamente verificado.
- **APV B:** omite el «Impuesto Único por Retiro de APV» (15%) cuando los fondos del régimen B se retiran sin destino previsional. Está en la Guía SII p. 31.
- **Resolution:** una línea breve por excepción, con fuente.

**DEFECT #7 — [menor] — Redondeo y carry-forward de ítems VERIFIED (§6.2, pipeline §4 y §6).**
- **Dónde:** blog l. 169, «antes del redondeo… $18,12».
- **Qué encontré:** no hay monto final ni regla de redondeo. MathAudit marcó el redondeo (art. 37 DL 830) y la CAI 1,11% como VERIFIED, pero ninguno aparece en el artículo. No pude verificar por mi cuenta el art. 37: el espejo consultado devolvió otro texto y BCN no respondió.
- **Resolution:** enunciar el resultado final con su norma, verificada primero. Alternativa: que 05 marque esas filas como «fuera del alcance visible».

**DEFECT #8 — [menor] — `04-draft.md` desactualizado.**
- **Dónde:** `04-draft.md` l. 126–139 no incluye la nota «Lectura de los tramos» que sí está en el blog l. 139.
- **Resolution:** sincronizar el draft con `a501061e`.

**DEFECT #9 — [menor] — Resumen del índice dañado.**
- **Dónde:** `context/published-articles-index.json:850` empieza con `<! markdownlint disable MD013 Última revisión… 2026 11 20…`.
- **Qué encontré:** es un residuo de comentario HTML y no contiene la respuesta del artículo. MathAudit dijo que ya estaba en la base.
- **Resolution:** corregir en el generador del resumen y regenerar, no a mano.

**DEFECT #10 — [menor] — Plantilla de Respuesta Ancla (§2.3).**
- **Dónde:** `articleLead.answer`.
- **Qué encontré:** no integra una cifra o criterio operativo ni «excepciones · vigencia · fuente» en el mismo bloque. Esos elementos están repartidos en el recuadro lateral.
- **Resolution:** añadir la regla operativa, por ejemplo la fórmula de la RLI y el tope 2026, con vigencia y fuente en la misma respuesta.

## 4. Análisis temporal

| Elemento | Hallazgo | Clasificación |
|---|---|---|
| `validAsOf` 2026-11-20 y aviso «Última revisión normativa general: 2026-11-20» | Coherentes entre sí. El recuadro renderizado dice «fecha de corte 20 de noviembre de 2026». | Correcto como etiqueta de revisión |
| Ejemplo IUSC de diciembre | **No es anacrónico.** Leí la Circular SII 42/2026 (fechada 09-11-2026). Publica UTM dic **$72.802**, UTA **$873.624** y la tabla de dic-2026, todo anterior al 20-11. | Sin defecto |
| `updatedDate` 2026-12-12 frente a «Última revisión» 2026-11-20 | Diferencia literal con el MUST 9. Es honesta, porque 12-12 es la fecha de la corrección y no una recertificación normativa. | **HUMAN-ONLY GATE.** No propongo cambiar `validAsOf` artificialmente. |
| `check:editorial-timeliness` (observación UTM 2026-12-01 > 11-20) | No lo pude ejecutar. El paquete y el dossier lo dan por fallido. | **HUMAN-ONLY GATE** |
| Artículo UTM | `validAsOf` 2026-11-10, `updatedDate` 2026-12-06 (coincide con el índice), alcance visible 11-10. El HTML muestra `$72.802`, el ejemplo `$71.721` (septiembre) y `$968.233,50`, sin tokens `[[` sin resolver. | Sin defecto de producto |

Mi clasificación de la sección 4 no depende de los defectos D1–D10. Esos son de producto y deben resolverse antes de cualquier firma.

## 5. Registro de correcciones

| Corrección | Registrada | `wrong` / `fixed` / `affected` / `sources` / `prevention` | Estado |
|---|---|---|---|
| APV A (`sueldo-imponible-apv-a-bonificacion-retiro`) | Sí | Completos. Fuentes: BCN y Guía SII. | OK |
| Alcance AFC (`sueldo-imponible-afc-cobertura`) | Sí | Completos. | OK, pero **debe actualizarse** si se corrige D3 |
| Ejemplo IUSC y nota de bordes (`sueldo-imponible-ejemplo-isc-diciembre-2026`) | Sí | Completos. Incluye bordes y el encabezado. | OK |

- **Cantidad y orden:** `correcciones.json` tiene 41 entradas, ordenadas por fecha descendente.
- **Cosméticas:** no vi correcciones cosméticas indebidas.
- **Validador:** no pude ejecutar `check:correcciones`.
- **`TODO:SOURCE`:** no hay en el blog, el draft ni el dossier. Los deferrals de D2, D3 y D4 son equivalentes a uno no resuelto, según el pipeline.

## 6. Fuentes consultadas (2026-12-12)

| Fuente | Resultado |
|---|---|
| [SII IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | Dic: exento hasta $982.827,00 y siguiente tramo desde $982.827,01. Factor 4% con rebaja $39.313,08. Los 8 tramos coinciden. La página no declara la convención de bordes: la deduje de la tabla, y la nota del artículo es coherente con ella. |
| [SII UTM/UTA 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) | Sep 71.721 · Oct 72.151 · Nov 72.440 · Dic 72.802. UTA dic = 873.624. |
| [SII UTM 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm) | UTM dic-2025 $69.542; UTA $834.504. |
| [SII AT2026](https://www.sii.cl/valores_y_fechas/renta/2026/personas_naturales.html) | 13,5 UTA = $11.265.804, con UTA $834.504. |
| [Circular SII 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf) | Leída directamente. Fecha 09-11-2026. Tabla dic coincide con el artículo. |
| [SP topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) | 90,0 UF y 135,2 UF, desde remuneraciones de febrero de 2026. |
| [SP comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html) | Capital 1,44% · Uno 0,46% · Provida 1,45% (rango 0,46%–1,45%). |
| [SP cotización 10%](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html) | 10% con tope de 90 UF. |
| [AFC](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/) | Indefinido: trabajador 0,6% y empleador 2,4% (1,6 CIC + 0,8 FCS). Plazo fijo/obra 2,8 + 0,2. Casa particular 2,2 + 0,8, más CAI 1,11%. Tope 135,2 UF. Exclusiones y 11 años. |
| [Superintendencia de Salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/) | 7%, tope 90 UF. No cita la ley del 7%. |
| [Guía SII Renta 2026, pp. 30–31](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30) | Leída. Bonificación 15%, retiro, rentabilidad que tributa y F22, devolución a TGR (el 15% o el saldo remanente, si es menor). |
| DL 3.500 arts. 20 L y 20 O, y art. 16 | Leídos vía espejo [iura.cl](https://iura.cl/dl3500/20-o). Coinciden con el artículo: 15%, 6 UTM al 31-12, 10× cotizaciones, 600 UF conjunto, 50 UF mensuales y aportes sucesivos. |
| Art. 41 CT | Verificado vía espejo iura.cl (ver D1). |

**No verificables o parcialmente verificadas:**
- BCN directo: respondió con tiempo agotado (timeout).
- Art. 37 DL 830 y LIR 42 bis: no los verifiqué por mi cuenta.
- Textos completos de dictámenes DT: solo vi fragmentos.
- Ley 19.728: leída solo vía resumen de la Superintendencia de Pensiones.

## 7. Separación de funciones

| Etapa | Agente | Estado |
|---|---|---|
| Research / Outline / Draft | Codex, GPT-6, sesión de redacción (`metadata.yaml`) | Declarado. No lo puedo verificar de forma independiente. |
| MathAudit inicial | MathAuditAgent independiente (informe histórico) | El modelo no figura en el informe. No verificable. |
| MathAudit final | Codex GPT-6 Luna, sesión nueva, efímera, solo lectura | Declarado en el propio informe. Es de la misma familia que el draft. |
| ComplianceAgent | Esta sesión: Claude Code, nueva, efímera, solo lectura | Verificado por mí. Familia distinta del draft. |
| HumanEditor | — | **Pendiente.** `humanSignoff: null` |

**¿Es suficiente según `context/EDITORIAL_AI_PIPELINE.md` §2?** Sí en lo formal: son instancias distintas y los dos auditores usaron sesión nueva. La sesión efímera del MathAudit final no la puedo comprobar. El gate no se completa hasta la firma humana.

El rol canónico asigna Outline y Draft a Claude y aquí fueron Codex. Eso no rompe las reglas duras, pero conviene anotarlo en el paquete.

El archivo `05-math-audit.md` mezcla la salida del auditor con un «Registro del orquestador». Mantenerlos separados protege la independencia.

## 8. Veredicto

## **CONDITIONAL**

- No es PASS: hay 10 defectos y el puntaje es ≈ 8,7, menor que 9,5.
- Las cifras, el ejemplo y las correcciones registradas están bien. Intenté falsificarlos y no encontré errores numéricos.
- Antes de pasar a firma humana: D2 y D3 son bloqueantes por pipeline. D1 y D4 son materiales. D5–D10 se corrigen con cambios mínimos.
- Si se tocan D1–D7, hace falta una reauditoría focalizada.
- Esto no firma por HumanEditor ni autoriza publicación.

## 9. Límites de verificabilidad

- No tuve shell. No ejecuté `check:correcciones`, `check:editorial-timeliness`, `git diff`, hashes ni build.
- Leí el estado actual del árbol (`HEAD` 95f2774b, posterior al candidato) y no pude confirmar que el contenido sea idéntico al de `a501061e`.
- No pude verificar el art. 37 DL 830, ni la afirmación de que el 0,6% AFC es deducible del IUSC (el SII habla de «cotizaciones previsionales y de salud»).
- No hubo texto sospechoso en artefactos ni fuentes: ningún `PROMPT_INJECTION_CANDIDATE`.

Sources:
- [SII — Impuesto Único de Segunda Categoría 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm)
- [SII — UTM, UTA e IPC 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm)
- [SII — UTM, UTA e IPC 2025](https://www.sii.cl/valores_y_fechas/utm/utm2025.htm)
- [SII — Renta AT2026, personas naturales](https://www.sii.cl/valores_y_fechas/renta/2026/personas_naturales.html)
- [SII — Circular N° 42 de 2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf)
- [SII — Guía Práctica Renta 2026](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf)
- [SII — Cómo se calcula el IUSC](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_3545.htm)
- [SP — Topes imponibles 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html)
- [SP — Comisiones AFP](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html)
- [SP — Cotización obligatoria](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html)
- [AFC Chile — Cotizaciones](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/)
- [Superintendencia de Salud — Cotizaciones de salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/)
- [Iura — DL 3.500 art. 20 O](https://iura.cl/dl3500/20-o)
- [Iura — DL 3.500 art. 20 L](https://iura.cl/dl3500/20-l)
- [Iura — DL 3.500 art. 16](https://iura.cl/dl3500/16)
- [Iura — Código del Trabajo art. 41](https://iura.cl/ct/41)
