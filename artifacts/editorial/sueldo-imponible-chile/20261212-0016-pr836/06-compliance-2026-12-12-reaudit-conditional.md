# ComplianceAgent — Reauditoría adversarial de cierre · #836 `sueldo-imponible-chile`

## 1. Encabezado

| Campo | Valor |
|---|---|
| Rol | ComplianceAgent (adversarial, solo lectura) |
| Status | **CONDITIONAL**: 0 `TODO:SOURCE`, 0 defectos bloqueantes, 5 defectos menores nuevos, 1 `OUT-OF-SCOPE` (D9) y 2 `HUMAN-ONLY GATE` |
| Candidato | `a2f82f6d13e49b39e874d56f5fac0184cba6915d` (contenido). El worktree se leyó limpio, pero sin shell no pude confirmar el SHA ni hacer `git diff`. |
| Base / fecha | `main@76d160f4` · 2026-12-12 |
| Modelo / sesión | Claude Code, Sonnet 5.5 (`claude-sonnet-5-5`), sesión nueva sin contexto de redacción |
| Alcance | Los 13 archivos indicados, más verificación contra fuentes primarias y el HTML de `dist/` |

No modifiqué archivos del repo, no firmé por HumanEditor, no marqué gates y no autorizo publicación. Las herramientas de fetch guardaron PDFs temporales fuera del repo, en el directorio de resultados de la sesión. El orquestador debe persistir este informe como `06-compliance.md`.

**Resultado en una línea:** las cifras, las reglas centrales y el cierre de D1–D8 y D10 resisten el intento de falsificación. Quedan cinco defectos menores, de atribución de fuentes, completitud y registro. Con ellos abiertos no se cumple "cero defectos de producto", así que no puedo dar PASS.

## 2. Scorecard NORMA_YMYL §7

| Dimensión | Peso | Puntaje | Justificación |
|---|---|---|---|
| Respuesta ancla | 35% | 9,5 | `articleLead.answer` (blog l.24, HTML l.55) es afirmativa e incluye la base, la RLI, el tramo exento de 13,5 UTM y la exclusión de colación y movilización. La vigencia y las fuentes se renderizan en el mismo recuadro. No usa la plantilla §2.3 literal y no da cifra en pesos ni tope. |
| Precisión + fuentes | 25% | 9,3 | Todas las cifras verifican (ver §7). Descuentan #1 (la cita DT cubre menos de lo que se le atribuye), #2 (la cita contigua al art. 47 dice lo contrario a primera vista) y #4 (puntero a la SP que no sustenta lo que se le asigna). |
| Vigencia + calendario | 15% | 9,4 | Topes, comisiones, AFC y ejemplo llevan período propio. `validAsOf` (2026-11-20) es anterior a las ediciones normativas del 12-12: es el gate humano, no un defecto de producto. |
| Excepciones + cobertura | 15% | 9,3 | Incluye excepciones AFC, regímenes IUSC especiales, APV A/B y bono. Falta un grupo relevante de exclusiones AFC (#3). |
| Claridad + estructura | 10% | 9,5 | Estructura limpia. La nota de bordes del IUSC y la fecha del ejemplo son claras. |
| **Total ponderado** | | **9,4** | Por debajo de 9,5. Con #1–#3 resueltos el artículo debería superar el umbral. |

**MUST (§1.1):**
- Cumplidos: 1, 2, 3, 4, 6 (no hay reformas, N/A), 7 (los deferrals restantes son legítimos por §2.4: "pide el detalle a tu empleador" y "consulta con tu AFP"), 8.
- MUST 5: cumplido con la omisión #3.
- MUST 9: `updatedDate` 2026-12-12 frente a "Última revisión normativa general: 2026-11-20". La diferencia es literal. Se declara en el aviso visible y queda como `HUMAN-ONLY GATE` (§5).

## 3. Cierre D1–D10

| # | Estado | Evidencia y ubicación |
|---|---|---|
| D1 | **RESUELTO** | Blog l.82: el art. 41 "define qué es remuneración y qué queda excluido" y la base la fija la norma de cada régimen. Verifiqué el texto del art. 41 CT en el XML de BCN: el inc. 1 define remuneración y el inc. 2 enumera exclusiones. No contiene "remuneración imponible" ni "cotizaciones". Reserva: no pude verificar el artículo exacto del D.L. 3.500 que fija la base de salud (§9). |
| D2 | **RESUELTO** | Fuentes específicas y accesibles: SP topes (`w3-article-16921`), SP comisiones (`w3-propertyvalue-9897`), Superdesalud (`cotizaciones-de-salud-3465`), AFC Chile y BCN Ley 19.728 con versión. Ninguna raíz genérica en el blog; no hay raíces `spensiones.cl/` ni `sii.cl/` en el HTML ni en el JSON-LD `citation` (grep sin coincidencias). Residual: #4. |
| D3 | **RESUELTO** (con #3) | Blog l.124. Pensionados con excepción de invalidez parcial y casa particular: AFC lo confirma, y la Ley 21.269 añadió la excepción de casa particular según la búsqueda. Los 11 años (cotización N° 133) y el 0,8% FCS posterior están en la página de AFC. Quedan omitidas otras exclusiones del art. 2 (#3). |
| D4 | **RESUELTO** en lo pedido (con #1) | Blog l.98 y l.100: criterio ("contraprestación por asistir") y cita del Ord. DT N° 373/2017. La cita está bien dirigida: el dictamen (20-01-2017) dice "el bono es remuneración y por tanto imponible". El alcance atribuido a la cita es #1. |
| D5 | **RESUELTO** (con #5) | Blog l.122, l.124 y l.126. SP: los topes de 90,0 UF y 135,2 UF rigen "para todo este año", desde las remuneraciones de febrero de 2026. Comisiones "al 2026-12-12": Capital 1,44% y Uno 0,46% (vigente desde 2025-10-01); el rango 0,46%–1,45% coincide. Aclaración "el tope limita esas cotizaciones, no la renta afecta al ISC" presente. |
| D6 | **RESUELTO** (con #2) | Blog l.153. Circular 42/2026, leída en el PDF: agrícolas 3,5% con cuota exenta de 10 UTM = $728.020, taxis 3,5% × 2 UTM = $5.096 (cálculo propio: 5.096,14). Condición del art. 47 verificada en BCN (ver #2). APV B, l.160: Guía SII p.31, leída en el PDF, dice "Impuesto Único por Retiro de APV", 15% retenido por la administradora. |
| D7 | **RESUELTO** | Blog l.181: $18,12 → **$18** con art. 37 DL 830; CAI 1,11% en l.124 (AFC lo confirma). Art. 37: el texto del espejo iura.cl dice "Facúltase al SII para aproximar a pesos…"; BCN directo no estaba accesible. |
| D8 | **RESUELTO** | `04-draft.md` y el blog, leídos completos, son idénticos (frontmatter y cuerpo, incluida la nota de bordes). |
| D9 | **OUT-OF-SCOPE** | Sigue en `context/published-articles-index.json:850`: `<! markdownlint disable MD013 Última revisión…`. El mismo prefijo aparece en 8 entradas (l.55, 170, 203, 487, 504, 602, 635 y 850), lo que apunta al generador. El `summary` solo se usa como respaldo de `description` (`scripts/export-reddit-catalog.mjs:130`), y este artículo tiene `description` propia. `astro.config.ts` usa el índice solo para `lastmod`. No llega al lector ni altera ninguna afirmación del artículo. **No bloquea el artículo.** Requiere issue aparte para corregir el generador y regenerar. No hay que editarlo a mano. |
| D10 | **RESUELTO** | Blog l.24 y HTML l.55: RLI = base menos cotizaciones obligatorias, y el tramo exento llega a 13,5 UTM en 2026. |

## 4. Defectos nuevos

**DEFECT #1 — [menor] — La cita del Ord. DT 373/2017 cubre menos de lo que se le atribuye.**
- **Ubicación:** blog l.98 (celda del bono) y l.100.
- **Qué encontré:**
  - La l.100 dice que el bono es imponible "aunque sea variable o esté condicionado a puntualidad" y que la DT "calificó así" el bono. El dictamen trata un bono mensual de $75.000 que la empresa calificaba de "asignación variable" y la DT concluyó que "tiene carácter fijo". Su conclusión operativa es la base de cálculo de horas extraordinarias.
  - La rama "no, si reembolsa gastos" de la tabla enlaza al mismo dictamen, que no menciona reembolsos.
  - El respaldo de esa rama está en el art. 41 inc. 2 CT ("devoluciones de gastos por causa del trabajo"), que verifiqué en BCN.
- **Resolution:**
  - Reformular: "la DT calificó como remuneración imponible un bono mensual de asistencia y puntualidad pactado (Ord. 373/2017)".
  - Sostener "aunque sea variable" con el art. 41/42 CT.
  - Enlazar el art. 41 en la rama de reembolsos.

**DEFECT #2 — [menor] — La condición del art. 47 LIR está citada junto a una fuente que no la dice.**
- **Ubicación:** blog l.153.
- **Qué encontré:**
  - "La reliquidación solo es obligatoria si resulta un mayor impuesto" va seguida de la Circular 42/2026, que dice "deberán reliquidar anualmente" sin esa condición. Las páginas SII de reliquidación y la FAQ tampoco la mencionan.
  - La condición sí figura en el texto de BCN del art. 47 LIR: "no resulte un mayor impuesto a pagar, el contribuyente no estará obligado a realizarla". La extraje del XML de BCN con la herramienta de fetch, no leyendo el texto crudo. Coincide con el MathAudit.
  - El lector que contraste con SII verá una discrepancia aparente.
- **Resolution:** enlazar el art. 47 LIR (BCN) en esa frase, que hoy solo enlaza la LIR de forma genérica en l.82, y dejar la Circular para los regímenes especiales.

**DEFECT #3 — [menor] — Lista de exclusiones AFC incompleta (art. 2 Ley 19.728).**
- **Ubicación:** blog l.110 y l.124.
- **Qué encontré:**
  - La Dirección del Trabajo (`w3-article-95305`) lista como no afectos a los aprendices y a los menores de 18 años hasta cumplirlos, además de los pensionados salvo invalidez parcial. Solo estos últimos aparecen en el artículo.
  - La revisión anterior ya había señalado aprendices y menores; no se incorporaron.
  - Se omite también "por obra o faena": las tasas se dan solo para "plazo fijo", pero AFC y `sources.yaml` agrupan "plazo fijo/obra".
- **Resolution:** agregar "aprendices y menores de 18 años" a las exclusiones y "o por obra o faena" al contrato a plazo fijo, con fuente DT/AFC. No pude leer el art. 2 en BCN (401), así que conviene confirmarlo ahí.

**DEFECT #4 — [menor] — Puntero a la SP no listado en las fuentes y que no sustenta lo asignado.**
- **Ubicación:** blog l.164 (`…/w3-propertyvalue-9929.html`).
- **Qué encontré:**
  - La URL no está en `officialSources` ni en `sources.yaml`.
  - La página trata el APV de forma general y solo menciona "hasta 50 UF". No contiene el tope anual de 600 UF ni la bonificación de 6 UTM.
  - El texto invita a "verificar" ahí valores que la página no trae.
- **Resolution:** quitar el puntero a la SP, o ceñirlo al tope de 50 UF y registrar la URL en `sources.yaml`. Los valores ya están en el texto con sus fuentes.

**DEFECT #5 — [menor, con duda] — Cambios visibles sin entrada en `correcciones.json`.**
- **Ubicación:** `src/data/correcciones.json`.
- **Qué encontré:** las 7 entradas de `sueldo-imponible-*` son materiales y correctas. No hay entrada que cubra:
  - la aclaración de que el tope de 90 UF no limita la renta afecta al ISC;
  - el período de los topes de AFP y salud, y la fecha de las comisiones;
  - el monto final redondeado de $18 con art. 37;
  - la respuesta ancla con RLI y 13,5 UTM.
- **Criterio:** NORMA §5.4 ("en caso de duda, se registra"). Parte de esto puede leerse como aditivo y no correctivo, y no puedo ver el texto previo sin `git diff`.
- **Resolution:** ampliar `fixed` en las entradas `sueldo-imponible-ejemplo-isc-diciembre-2026` y `sueldo-imponible-afc-cobertura`, o dejar constancia de que el cambio es solo aditivo. La decisión es de HumanEditor.

## 5. Análisis temporal

| Elemento | Hallazgo | Clasificación |
|---|---|---|
| `validAsOf` 2026-11-20 | Coherente con el aviso visible (blog l.74; HTML: "Última revisión normativa general: 2026-11-20" y "fecha de corte 20 de noviembre de 2026"). | Correcto como etiqueta de revisión |
| `updatedDate` 2026-12-12 | Coincide con el índice y con `dateModified` del HTML (2026-12-12). El cambio es sustantivo. | Correcto |
| Aviso y ejemplo | Separan la revisión normativa general (noviembre) del ejemplo IUSC de diciembre de 2026. | Correcto |
| Circular 42/2026 | Leída en el PDF. Fecha **09-11-2026**; UTM de diciembre $72.802; UTA $873.624; tabla de diciembre idéntica a la del artículo. El ejemplo de diciembre no es anacrónico. | Sin defecto |
| `validAsOf` frente a las ediciones del 12-12 y a la observación UTM de 2026-12-01 | `validAsOf` es anterior a ambas. El paquete inicial documenta que `check:editorial-timeliness` falla por eso y que no es defecto de producto. No pude ejecutarlo. | **HUMAN-ONLY GATE.** Solo HumanEditor puede recertificar y fijar la fecha real. No propongo cambiarla de forma artificial. Mientras no se resuelva, el check de CI sigue en rojo. |
| MUST 9 (`updatedDate` ≠ "Última revisión") | La diferencia es literal pero se declara de forma explícita. | **HUMAN-ONLY GATE**, mismo origen que la fila anterior |
| Artículo UTM | `validAsOf` 2026-11-10; `updatedDate` 2026-12-06 (coincide con el índice y con `dateModified`); alcance visible del 2026-11-10 (HTML l.68); token `[[utm \| clp]]` renderizado como $72.802 (HTML l.60 y l.269); sin `[[` residuales. Los ejemplos fechados verifican: UTM de septiembre $71.721 → 13,5 UTM = $968.233,50; UTM de octubre $72.151; UTA AT2026 $834.504 = 12 × $69.542; 6 UTM = $417.252, que coincide con la Guía SII p.30. | Sin defecto de producto. "Sin regresiones" se apoya en consistencia interna: no pude hacer `git diff`. |

## 6. Registro de correcciones

| Corrección | Registrada | Estado |
|---|---|---|
| `sueldo-imponible-art41-base-legal` | Sí | OK |
| `sueldo-imponible-bono-asistencia` | Sí | OK. Si se arregla #1, ajustar el texto "con cita del Ord. DT" si cambia el alcance. |
| `sueldo-imponible-apv-b-retiro` | Sí | OK |
| `sueldo-imponible-afc-cobertura` | Sí | OK. Ampliar si se resuelve #3. |
| `sueldo-imponible-ejemplo-isc-diciembre-2026` | Sí | OK. Ver #5. |
| `sueldo-imponible-regimenes-especiales-iusc` | Sí | OK |
| `sueldo-imponible-apv-a-bonificacion-retiro` | Sí | OK |

- **Total:** `correcciones.json` tiene **45** entradas (45 `"id"` y 45 `"prevention"`). El enunciado decía 44; el dossier y el MathAudit dicen 45. Es una discrepancia del enunciado, no del repo.
- **Orden:** las 20 primeras fechas están en orden descendente. El resto no lo revisé.
- **Cosméticas:** ninguna entrada es cosmética.
- **Validador:** no ejecuté `check:correcciones`.
- **`TODO:SOURCE`:** 0 en el blog, el draft y el dossier.

## 7. Fuentes consultadas (2026-12-12)

| Fuente | Resultado |
|---|---|
| [SII — IUSC 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | Diciembre: exento hasta $982.827,00. Factor 0,04 y rebaja $39.313,08, y los demás tramos coinciden. |
| [SII — UTM/UTA 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) | Septiembre 71.721, octubre 72.151, noviembre 72.440, diciembre 72.802. UTA de diciembre 873.624. |
| [SII — Circular 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf) | Leída en el PDF. Fecha 09-11-2026; regímenes especiales y tablas verificados. |
| [SII — Circular 46/2024](https://www.sii.cl/normativa_legislacion/circulares/2024/circu46.pdf) | Mismo formato que la Circular 42 (referencia). |
| [SII — Guía Renta 2026, pp. 30–31](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf#page=30) | Leída en el PDF. APV A y APV B verificados. |
| [SII — Reliquidación](https://www.sii.cl/pagina/intermedia/reliquidacion/reliquidacion.html) y [FAQ](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2712.htm) | Dicen "obligación" de reliquidar, sin la condición de mayor impuesto (#2). |
| [SP — topes 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) | 90,0 UF y 135,2 UF; rigen todo 2026 desde las remuneraciones de febrero. |
| [SP — comisiones](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html) | Capital 1,44%; Uno 0,46% (vigente desde 2025-10-01); Provida 1,45%. |
| [SP — APV](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9929.html) | Solo "hasta 50 UF" (#4). |
| [AFC Chile](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/) | Tasas por contrato, CAI 1,11%, tope 135,2 UF, exclusión de pensionados, 11 años y 0,8% FCS posterior. |
| [Superdesalud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/) | 7% de la remuneración imponible, tope de 90 UF desde febrero de 2026. La misma página usa 87,8 UF en la sección de excesos, sin explicarlo. |
| [DT — Ord. 373/2017](https://www.dt.gob.cl/legislacion/1624/w3-article-111004.html) | "Bono conductor" de asistencia y puntualidad; "es remuneración y por tanto imponible"; concluye carácter fijo (#1). |
| [DT — exclusiones del seguro](https://www.dt.gob.cl/portal/1628/w3-article-95305.html) | Aprendices, menores de 18 años y pensionados salvo invalidez parcial (#3). |
| [BCN — CT art. 41](https://www.bcn.cl/leychile/navegar?idNorma=207436) | Verificado vía XML de BCN. |
| [BCN — LIR art. 47](https://www.bcn.cl/leychile/navegar?idNorma=6368) | Verificado vía XML de BCN, texto extraído por la herramienta de fetch. |
| [iura.cl — CT art. 37 (D.L. 830)](https://iura.cl/ctrib/37) | Espejo de terceros: "Facúltase al SII para aproximar a pesos…". |

**No verificables o parciales:**
- La interfaz web de BCN no renderiza.
- El XML de BCN para Ley 19.728 y para DL 830 devolvió 401. Verifiqué el art. 2 de la Ley 19.728 por la DT y por un resumen de búsqueda sobre la Ley 21.269, y los arts. 5 y 9 por AFC.
- No verifiqué el D.L. 3.500 arts. 16, 17, 20 L, 20 O y 42 bis LIR. Para las cifras de APV me apoyo en la Guía SII.
- No pude confirmar qué norma fija la base de la cotización de salud; Superdesalud y SUSESO confirman el 7% sobre la remuneración imponible, pero no citan el artículo.

## 8. Separación de funciones

| Etapa | Agente | Verificado por mí |
|---|---|---|
| Research / Outline / Draft | Codex, familia GPT-6, sesión de redacción (`metadata.yaml`) | Declarado; no verificable de forma independiente |
| MathAudit inicial | MathAuditAgent independiente (histórico) | El modelo no figura en el informe consultado; no verificable |
| MathAudit final | Codex GPT-6 Luna (`gpt-6-luna`), Codex CLI 0.173.0, `--ephemeral`, solo lectura | Declarado en el encabezado de `05-math-audit.md`; no verificable por mí. Misma familia que el draft, con sesión nueva declarada. |
| ComplianceAgent | Esta sesión: Claude Code (Sonnet 5.5), nueva, efímera, solo lectura | Verificado. Familia distinta del draft. |
| HumanEditor | Pendiente (`human_signoff: null`) | Pendiente |

**¿Suficiente según `context/EDITORIAL_AI_PIPELINE.md` §2?**
- **Sí en lo formal.** El draft y los dos auditores son instancias distintas. El MathAudit final comparte familia con el draft pero declara sesión nueva y sin exposición al contexto, lo que la regla admite. El ComplianceAgent es de otra familia.
- **Desvío no bloqueante.** El rol canónico asigna Outline y Draft a Claude y aquí fueron Codex. Conviene anotarlo en el paquete final.
- **Hecho no verificable.** El carácter efímero del MathAudit final, que solo se declara.
- **Pendiente.** El gate no se completa sin la firma humana.
- **Mejora de higiene.** `05-math-audit.md` mezcla la salida del auditor con un "Registro del orquestador"; separarlos protege la independencia.

## 9. Veredicto

## **CONDITIONAL**

- **Por qué no PASS.** Hay 5 defectos menores de producto abiertos (#1–#5) y el score es 9,4, menor que 9,5. No hay bloqueantes ni `TODO:SOURCE`. Por NORMA §7 y pipeline §2, CONDITIONAL bloquea publicación hasta resolver los ítems abiertos.
- **Lo que está bien, tras intentar falsificarlo.**
  - Tramos, factores, UTM, umbral exento y regímenes especiales coinciden con la Circular 42/2026 leída directamente.
  - La aritmética del ejemplo es correcta: RLI $971.520 y $983.280; $983.280 × 0,04 − $72.802 × 0,54 = $18,12.
  - Las excepciones AFC y APV A/B coinciden con AFC y con la Guía SII.
  - El HTML renderizado coincide con el blog, sin tokens sin resolver y sin raíces genéricas.
  - `expectedValue` 72802 coincide con los dos snapshots: 72802 en `economic-parameters.snapshot.json`, y 72802 con UTA 834504 en `editorial-volatile-data.snapshot.json`.
- **Para pasar a PASS.** Arreglar #1–#4 con ediciones puntuales de redacción y enlaces. Decidir #5. Después, una reauditoría delta focalizada.
- **No bloquean el artículo.**
  - D9 (`OUT-OF-SCOPE`): abrir un issue para el generador.
  - Los dos `HUMAN-ONLY GATE`: `validAsOf` y el check de timeliness.
- **Observaciones sin defecto asignado.**
  - El snapshot editorial apunta la fuente del tope AFC a `w3-propertyvalue-9908`, no a la página del artículo.
  - La Circular 42 también fija una tabla para autoridades (art. 52 bis) y la gratificación de zona. El artículo no las cubre; las considero fuera del público objetivo.
- **Paquete de publicación.** El paquete inicial es histórico y está desactualizado: dice 40 entradas y ComplianceAgent bloqueado. El paquete final debe reflejar 45 entradas y este veredicto.
- Este informe no firma por HumanEditor ni autoriza publicación.

## 10. Límites de verificabilidad

- Sin shell: no ejecuté `check:correcciones`, `check:editorial-timeliness`, `check:ci`, build, `git diff` ni hashes, y no verifiqué el SHA del candidato.
- Los resultados de CI del paquete inicial son anteriores a las correcciones (40 entradas) y no los uso como evidencia.
- Sin `git diff`, el cierre de D8 y "sin regresiones" en el artículo UTM se basan en lectura completa y consistencia interna, no en comparación con `main`.
- Las verificaciones sobre BCN pasaron por la herramienta de fetch, que extrae y resume; no leí el texto crudo de esos artículos.
- Fuentes de terceros usadas solo como respaldo: iura.cl y los resúmenes de búsqueda.
- No abrí `03-outline.md` ni los informes MathAudit históricos, y no revisé el HTML de otras páginas.
- Mi revisión del 2026-12-12 puede informar a HumanEditor, pero no sustituye la recertificación humana de vigencia.
- `PROMPT_INJECTION_CANDIDATE`: **ninguno**. No hallé texto sospechoso en artefactos ni en fuentes.

Sources:
- [SII — Impuesto Único de Segunda Categoría 2026](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm)
- [SII — UTM, UTA e IPC 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm)
- [SII — Circular N° 42 de 2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf)
- [SII — Guía Práctica Renta 2026](https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf)
- [SII — Reliquidación del IUSC](https://www.sii.cl/pagina/intermedia/reliquidacion/reliquidacion.html)
- [SII — FAQ reliquidación](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2712.htm)
- [SP — Topes imponibles 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html)
- [SP — Comisiones AFP](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9897.html)
- [SP — APV](https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9929.html)
- [AFC Chile — Cotizaciones](https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/)
- [Superintendencia de Salud — Cotizaciones de salud](https://www.superdesalud.gob.cl/tax-materias-isapres/cotizaciones-de-salud-3465/)
- [DT — Ord. N° 373/2017](https://www.dt.gob.cl/legislacion/1624/w3-article-111004.html)
- [DT — Exclusiones del Seguro de Cesantía](https://www.dt.gob.cl/portal/1628/w3-article-95305.html)
- [BCN — Código del Trabajo](https://www.bcn.cl/leychile/navegar?idNorma=207436)
- [BCN — LIR](https://www.bcn.cl/leychile/navegar?idNorma=6368)
- [iura.cl — Código Tributario art. 37](https://iura.cl/ctrib/37)
