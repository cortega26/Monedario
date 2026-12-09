# Informe de auditoría — licencia-medica-20261209

- **Pieza:** `src/data/blog/licencia-medica-desde-que-dia-pagan.md` (artículo completo, FAQ, metadatos, `articleLead`) y superficies que repiten sus hechos.
- **Commit auditado:** `2912ab9d264c0e6bcc10a047d3e3db9bc9c52509` (HEAD `5b73cd9a`; `git diff 2912ab9d HEAD -- src/` vacío).
- **Rol:** MathAuditAgent (adversarial) + revisión de exactitud normativa. Protocolo `AI_AUDIT_PROTOCOL v1`.
- **Auditor:** `claude-opus-5-5`, sesión fresca. **La independencia es de sesión, no de familia de modelo:** el redactor (commits `2912ab9d` y `5b73cd9a`) es Claude Sonnet 5.5, de la misma familia Anthropic.
- **Fecha de consulta de todas las fuentes:** 2026-12-09.
- **Veredicto: `FAIL`.** Hay 14 defectos de producto abiertos (6 altos, 6 medios y 2 bajos) y 3 defectos del paquete de auditoría (bajos).
- **No es un dictamen de publicabilidad.** `humanSignoff: null`. Este informe no reemplaza `06-compliance.md` ni la firma humana.

## 1. Método

1. Lectura línea por línea del artículo (160 líneas), del `articleLead` y de las superficies encontradas con grep (`evidence/04-surface-sweep.txt`).
2. Fuentes primarias descargadas con `curl`. Los textos legales vienen del XML de leychile: D.F.L. 44 (`idNorma=4252`, versión 2011-10-17), D.S. 3/1984 de Salud (`idNorma=7281`, versión 2020-03-19) y Ley 19.880 (`idNorma=210676`). Las demás fuentes son páginas de SUSESO, DT, ChileAtiende, Superintendencia de Pensiones y SII. Cada texto quedó en `evidence/sources/` y su sha256 en `evidence/02-sources-manifest.txt`. Previred se usa solo como fuente secundaria.
3. Recálculo independiente en Python con `Decimal` (`evidence/03-recalc.py`, cuya salida cruda está en `evidence/03-recalc.txt`). Cubre los bordes de 10 y 11 días, las continuaciones, la base imponible frente a la neta para 7 AFP y 2 tipos de contrato, el impuesto contra la UTM de cada mes, el subsidio mínimo y el tope.
4. Comprobación automática de que cada cita es literal (`evidence/05-quote-check.txt`).
5. Limitaciones:
   - WebSearch no estuvo disponible por límite de uso.
   - No se encontró una fuente primaria para C16, C17 y C21, que quedan en estado `UNVERIFIED`.
   - No se observaron instrucciones inyectadas en el contenido web.

## 2. Tabla claim → estado → fuente → extracto

| ID | Claim (dónde) | Estado | Fuente | Extracto literal |
|---|---|---|---|---|
| C1 | Día 4 si dura 10 días o menos; día 1 si dura 11 o más (cuerpo l. 56-57, FAQ, lead, wizard) | OK | [D.F.L. 44 art. 14](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252) | "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo." |
| C2 | Lead: una licencia continuada por el mismo diagnóstico cuenta como una sola | OK | [SUSESO SIL común](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html) | "Cuando una licencia es otorgada inmediatamente a continuación de otra licencia y por el mismo diagnóstico, se consideran como una sola licencia…" |
| C3 | Continuación "sin interrupción mayor a 15 días" (l. 96) | **DIVERGENT** | [SUSESO FAQ 19932](https://www.suseso.gob.cl/606/w3-article-19932.html) | "…cuando ha sido extendida sin solución de continuidad, esto es, inmediatamente a continuación de la anterior, y por el mismo diagnóstico." |
| C4 | Base = promedio de remuneraciones **imponibles** de los "últimos 3 meses" (l. 80; wizard l. 46 y 181) | **DIVERGENT** | [D.F.L. 44 arts. 7-8](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252) | "Remuneración neta, para la determinación de las bases de cálculo, es la remuneración imponible con deducción de la cotización personal y de los impuestos…" / "…promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia." |
| C5 | Ejemplo: $28.333/día (l. 82-88) | **DIVERGENT** | [SP comisiones](https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html), [SII UTM](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm), [SII impuesto](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) | "AFP Uno tiene la comisión más baja, de 0,46%…". Recálculo: base neta de **$23.216/día** (rango de $22.936 a $23.386). |
| C6 | Monto diario = base ÷ 30 | OK | D.F.L. 44 art. 16 | "El monto diario de los subsidios será una cantidad equivalente a la trigésima parte de su base de cálculo." |
| C7 | "Tope mensual establecido por SUSESO" (l. 90 y 132) | **DIVERGENT** | D.F.L. 44 art. 8 inc. 2; [SUSESO SIL](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html); [D.L. 3.500 art. 16](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7147) | El único límite del art. 8 aplica a "los subsidios del inciso primero del articulo 195, del inciso segundo del artículo 196 y del artículo 197 bis" (maternales). La sección MONTO de SUSESO no menciona un tope. |
| C8 | La COMPIN o la Isapre resuelven en "6 días hábiles" (l. 102) | **DIVERGENT** | [D.S. 3 art. 24](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7281) | "La Compin y la Unidad de Licencias Médicas… tendrán un plazo de siete días hábiles… Las ISAPRE… dentro del plazo fatal de tres días hábiles…" |
| C9 | Silencio = autorizada (l. 102) | OK | D.S. 3 art. 25 | "…sin que la entidad competente emita el pronunciamiento respectivo sobre la licencia, ésta se entenderá autorizada…" |
| C10 | Quién paga: dependientes en Fonasa, en Isapre y sector público (tabla) | OK | SUSESO SIL | "Las Comisiones de Medicina Preventiva e Invalidez (COMPIN)… respecto de las personas afiliadas a FONASA no afiliadas a CCAF." / "…tienen derecho a la mantención de sus remuneraciones." |
| C11 | Al independiente le paga "Fonasa" (tabla l. 70) | **DIVERGENT** | SUSESO SIL | "…la Subsecretaría de Salud Pública centraliza el pago de los subsidios otorgados a estas personas afiliadas." |
| C12 | Independientes con cotizaciones "al día hasta el cierre de la última Operación Renta" (l. 72) | **DIVERGENT** | SUSESO SIL | "…se entenderán cumplidos los requisitos… a partir del día 1 de julio del año en que se pagaron las cotizaciones y hasta el día 30 de junio del año siguiente a dicho pago." |
| C13 | Reclamar "ante la entidad (COMPIN o Isapre)"; plazo de "días contados" (l. 104 y 112) | **DIVERGENT** | [SUSESO FAQ 19938](https://www.suseso.gob.cl/606/w3-article-19938.html), [ChileAtiende 53052](https://www.chileatiende.gob.cl/fichas/53052), D.S. 3 art. 40, Ley 19.880 art. 59 | "…si es una ISAPRE quien rechaza… se debe reclamar ante la COMPIN… dentro del plazo de 15 días hábiles…" / "El plazo para apelar es de cinco días hábiles contados desde que recibiste la resolución." |
| C14 | Apelación final ante SUSESO (l. 113) | OK | SUSESO FAQ 19938 | "…en contra de la resolución de la COMPIN se puede apelar ante la Superintendencia de Seguridad Social…" |
| C15 | "El empleador no puede descontarte los días" (FAQ l. 150 y FAQPage JSON-LD) | **DIVERGENT** | [DT](https://www.dt.gob.cl/portal/1628/w3-article-95277.html), [SUSESO FAQ 19933](https://www.suseso.gob.cl/606/w3-article-19933.html) | "…no dan derecho al subsidio ni el empleador se encuentra obligado a pagar remuneración por tales días." |
| C16 | Los días de una licencia rechazada "pueden tratarse de forma distinta" | UNVERIFIED | — | Sin fuente primaria específica. Solo se verifica que sin licencia autorizada no hay subsidio. |
| C17 | En una reducción de días cuenta la duración autorizada (l. 61) | UNVERIFIED | D.S. 3 art. 16 (solo faculta para reducir) | No se encontró un extracto que lo fije. |
| C18 | Requisitos de cotización (FAQ l. 152-154: omitidos) | **DIVERGENT** (omisión) | D.F.L. 44 art. 4 | "…un mínimo de seis meses de afiliación y de tres meses de cotización dentro de los seis meses anteriores a la fecha inicial de la licencia médica…" |
| C19 | Plazos de presentación (omitidos; wizard: "usualmente 2 días hábiles" en el sector público) | **DIVERGENT** | D.S. 3 art. 11 | "…dos días hábiles, en el caso de trabajadores del sector privado y tres días hábiles, respecto de trabajadores del sector público…" |
| C20 | Wizard: "15 días hábiles para apelar" ante "la COMPIN o tu Isapre" | **DIVERGENT** | ChileAtiende 53052; SUSESO FAQ 19938 | (ver C13) |
| C21 | Wizard: pago "dentro de 30 días corridos" | UNVERIFIED | D.F.L. 44 art. 20 | "Los subsidios se pagarán, por lo menos, con la misma periodicidad que la remuneración, sin que pueda ser, en caso alguno, superior a un mes." |
| C22 | Los enlaces oficiales resuelven | **DIVERGENT** | `evidence/01-env.txt` | `chileatiende.gob.cl/fichas/12528-licencia-medica` devuelve **404** (6 usos en el wizard). |
| C23 | Subsidio mínimo (omitido) | **DIVERGENT** (omisión) | [SUSESO FAQ 19939](https://www.suseso.gob.cl/606/w3-article-19939.html) | "…no puede ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado." |

## 3. Recálculo (R1/R3): extracto de `evidence/03-recalc.txt`

- **Artículo:** (800.000 + 850.000 + 900.000) / 3 = 850.000; 850.000 / 30 = 28.333,33. La aritmética es correcta, pero parte de una base incorrecta.
- **Base neta** (licencia que empieza en diciembre de 2026; meses sep-nov 2026; AFP Uno 10,46% + salud 7% + AFC 0,6% = 18,06%; el impuesto único es $0 en los 3 meses porque la renta líquida imponible queda bajo 13,5 UTM de cada mes):
  - neto mensual: 655.520 / 696.490 / 737.460;
  - promedio: 696.490;
  - subsidio diario: **23.216,33**.
- **Rango según AFP y contrato:**
  - mínimo: 22.936 (ProVida, contrato indefinido);
  - máximo: 23.386 (Uno, plazo fijo);
  - el artículo sobreestima entre $4.947 y $5.397 por día (17,46% a 19,05%, según la salida del script).
- **Licencia de 12 días:** $339.996 según el artículo, frente a $278.592 recalculados.
- **Continuaciones:**
  - 7 + 5 días con brecha de 1 a 15 días: SUSESO las trata como dos licencias, con 6 días de subsidio; la regla del artículo da 12.
  - 7 + 5 días sin brecha: ambos dan 12.
- **Subsidio mínimo (ilustrativo, fuente secundaria):** 356.815 × 50% / 30 = $5.946,92 por día.

## 4. Defectos y redacción corregida propuesta (sin aplicar)

> Las redacciones están en español neutral. Las cifras salen de `evidence/03-recalc.txt`. Al remediar hay que barrer las seis superficies del protocolo (§5): cuerpo, FAQ (que también alimenta FAQPage JSON-LD vía `ArticleJsonLd.astro`), metadatos, `llms-full.txt` (que replica el cuerpo), wizard (`src/config/decisionWizards.ts`) y tests. También hay que agregar una guarda de regresión, porque hoy `tests/integration/decisionWizards.test.ts` valida solo la estructura.

### D1 — alta — Base de cálculo imponible en vez de neta (artículo l. 76-80; wizard l. 46 y 181)

Fuentes: D.F.L. 44 arts. 7, 8, 10 y 16; SUSESO SIL común.

**Artículo, l. 76-80, reemplazar por:**

> El subsidio no equivale a tu sueldo bruto. Se calcula sobre tu remuneración **neta**: la remuneración imponible menos tus cotizaciones previsionales (AFP, salud y seguro de cesantía) y el impuesto único (D.F.L. N° 44 de 1978, arts. 7 y 8).
>
> La fórmula general (para dependientes):
>
> > Subsidio diario = Promedio de la remuneración mensual neta (y de los subsidios, si los hubo) de los tres meses calendario anteriores al mes en que empieza la licencia ÷ 30
>
> No se consideran las remuneraciones ocasionales o que correspondan a períodos mayores a un mes, como gratificaciones, bonificaciones o aguinaldos (art. 10).

**Wizard, l. 46, reemplazar la última oración por:** "El cálculo se basa en el promedio de tu remuneración neta (imponible menos cotizaciones e impuesto) de los tres meses calendario anteriores al inicio de la licencia."

**Wizard, l. 181, reemplazar la última oración por:** "El monto diario es el promedio de tu remuneración neta (imponible menos cotizaciones e impuesto) de los tres meses calendario anteriores al inicio de la licencia, dividido por 30."

### D2 — alta — El ejemplo numérico sobreestima el subsidio en cerca de 18%

Fuentes: `evidence/03-recalc.txt`; SP (comisiones), SII (UTM y tabla del impuesto único), Previred (7% salud y 0,6% AFC, fuente secundaria).

**Artículo, l. 82-88, reemplazar por:**

> **Ejemplo** (licencia que empieza en diciembre de 2026; AFP Uno, Fonasa, contrato indefinido: descuentos de 10,46% + 7% + 0,6% = 18,06%; con estos sueldos no corresponde impuesto único):
>
> - Septiembre: $800.000 imponible → $655.520 neto
> - Octubre: $850.000 imponible → $696.490 neto
> - Noviembre: $900.000 imponible → $737.460 neto
> - Promedio neto: ($655.520 + $696.490 + $737.460) ÷ 3 = $696.490
> - Subsidio diario: $696.490 ÷ 30 = **$23.216 por día** (aproximado)
>
> Con otra AFP u otro tipo de contrato el resultado cambia: con estos mismos sueldos va de unos $22.936 a $23.386 por día. Durante la licencia, la entidad pagadora entera tus cotizaciones de pensión y salud, y descuenta del subsidio tu cotización del seguro de cesantía.

### D3 — alta — Umbral inventado de 15 días para licencias continuadas (l. 96-98)

Fuentes: [SUSESO FAQ 19931](https://www.suseso.gob.cl/606/w3-article-19931.html), [SUSESO FAQ 19932](https://www.suseso.gob.cl/606/w3-article-19932.html), [Dictamen 11882-1992](https://www.suseso.gob.cl/612/w3-article-28803.html).

**Reemplazar l. 96-98 por:**

> Si tu primera licencia es de **10 días o menos** y se otorga otra **inmediatamente a continuación** (sin días intermedios) y **por el mismo diagnóstico**, ambas se consideran una sola licencia. Si juntas suman **más de 10 días**, la entidad debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad ([SUSESO](https://www.suseso.gob.cl/606/w3-article-19931.html); Dictamen 11882-1992).
>
> En términos prácticos: una licencia de 7 días seguida, sin interrupción, de otra de 5 días por el mismo diagnóstico suma 12 días y se paga desde el día 1 (12 días con subsidio en vez de 6). Si entre ambas hay aunque sea un día sin licencia, o el diagnóstico es distinto, se tratan como licencias separadas y cada una de 10 días o menos tiene sus 3 primeros días sin subsidio.

### D4 — alta — Plazo de pronunciamiento de "6 días hábiles" (l. 102)

Fuente: D.S. N° 3 de 1984 (Salud), arts. 24 y 25.

**Reemplazar l. 102 por:**

> **Plazo de la entidad para resolver:** la COMPIN o la Unidad de Licencias Médicas tiene **7 días hábiles** desde que recibe la licencia para pronunciarse. Ese plazo puede ampliarse por otros 7 días hábiles si el caso requiere estudio especial, o hasta 60 días si se piden nuevos exámenes o informes. La Isapre tiene un plazo fatal de **3 días hábiles** desde la recepción. Si vence el plazo sin pronunciamiento, la licencia se entiende autorizada (D.S. N° 3 de 1984, del Ministerio de Salud, arts. 24 y 25). Guarda la fecha exacta de presentación.

### D5 — alta — Vía y plazos de reclamo incorrectos u omitidos (l. 104, 112-113)

Fuentes: [SUSESO FAQ 19938](https://www.suseso.gob.cl/606/w3-article-19938.html), [SUSESO FAQ 19935](https://www.suseso.gob.cl/606/w3-article-19935.html), [ChileAtiende 53052](https://www.chileatiende.gob.cl/fichas/53052), [ChileAtiende 682](https://www.chileatiende.gob.cl/fichas/682), D.S. 3 arts. 40-41, Ley 19.880 art. 59.

**Reemplazar l. 104 por:**

> **Plazos para reclamar un rechazo o una reducción:**
>
> - **Fonasa (COMPIN):** puedes presentar un recurso de reposición ante la COMPIN dentro de **5 días hábiles** desde que recibiste la resolución. Si lo rechazan, puedes reclamar ante la Superintendencia de Seguridad Social (SUSESO).
> - **Isapre:** el reclamo se presenta ante la **COMPIN** que corresponda al domicilio que fijaste en tu contrato de salud (no ante la Isapre), dentro de **15 días hábiles** desde que recibiste el pronunciamiento. Contra lo que resuelva la COMPIN puedes apelar ante la SUSESO.
> - En todo caso, el derecho a cobrar el subsidio prescribe a los **6 meses** desde el término de la licencia (si son licencias continuadas, desde el término de la última).

**Reemplazar los pasos 3 y 4 (l. 112-113) por:**

> 3. **Presenta el reclamo ante el organismo que corresponde y dentro del plazo:** si estás en Fonasa, recurso de reposición ante la COMPIN (5 días hábiles) o reclamo ante la SUSESO; si estás en Isapre, reclamo ante la COMPIN de tu domicilio (15 días hábiles). Pide un comprobante con folio y fecha.
> 4. **Si no prospera, apela ante la SUSESO**, con antecedentes nuevos que justifiquen el reposo.

### D6 — alta — El wizard indica "15 días hábiles para apelar" ante la COMPIN o la Isapre

Fuentes: ChileAtiende 53052, SUSESO FAQ 19938 y D.S. 3 art. 40. Archivo: `src/config/decisionWizards.ts`.

- **l. 50:** "Si rechazan o reducen la licencia: en Fonasa puedes pedir reposición ante la COMPIN dentro de 5 días hábiles; en Isapre, reclamar ante la COMPIN dentro de 15 días hábiles."
- **l. 104:** "Si hay discrepancia en el cálculo, reclama ante la SUSESO (si te paga la COMPIN o una Caja de Compensación) o ante la COMPIN dentro de 15 días hábiles (si te paga la Isapre)."
- **l. 200 (título):** "Plazos para reclamar: 5 días hábiles (Fonasa) o 15 días hábiles (Isapre)"
- **l. 202:** "Si tu licencia fue rechazada o reducida: en Fonasa puedes presentar un recurso de reposición ante la COMPIN dentro de 5 días hábiles desde que recibiste la resolución; en Isapre, el reclamo se presenta ante la COMPIN de tu domicilio dentro de 15 días hábiles. Reúne los antecedentes médicos que respalden tu caso."
- **l. 206:** "Presenta la reposición ante la COMPIN (Fonasa, 5 días hábiles) o el reclamo ante la COMPIN (Isapre, 15 días hábiles)."

### D7 — media — FAQ sobre descuentos del empleador, engañosa y con errata (l. 148-150; FAQPage JSON-LD)

Fuentes: [DT](https://www.dt.gob.cl/portal/1628/w3-article-95277.html), [SUSESO FAQ 19933](https://www.suseso.gob.cl/606/w3-article-19933.html), [SUSESO SIL](https://www.suseso.gob.cl/606/w3-propertyvalue-568.html).

**Reemplazar l. 148-150 por:**

> ### ¿Mi empleador me paga los días de licencia?
>
> No. Durante una licencia autorizada, tu remuneración se reemplaza por el subsidio, que paga la COMPIN, la Caja de Compensación o la Isapre, no el empleador. En una licencia de 10 días o menos, los tres primeros días no generan subsidio y el empleador no está obligado a pagarlos, salvo que lo haya pactado en un contrato individual o colectivo, un convenio colectivo o un fallo arbitral. Si la licencia es rechazada, esos días no dan derecho a subsidio: revisa los plazos para reclamar.

### D8 — media — Tope atribuido a SUSESO (l. 90, 132 y 158)

Fuentes: D.F.L. 44 arts. 7 y 8 (el límite del inciso 2 del art. 8 aplica solo a subsidios maternales), SUSESO SIL (sección MONTO) y [D.L. 3.500 art. 16](https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=7147): "La remuneración y renta mensual tendrán un límite máximo imponible […] será determinado mediante resolución de la Superintendencia de Pensiones."

- **l. 90:** "**Tope:** no existe un tope propio fijado por SUSESO para el subsidio por enfermedad común. Como la base de cálculo parte de tu remuneración imponible, el límite que opera es el tope imponible que fija cada año la Superintendencia de Pensiones (D.L. N° 3.500, art. 16): lo que ganes por sobre ese tope no se considera. Si tu sueldo supera el tope imponible, el subsidio será menor que tu sueldo líquido habitual."
- **l. 132:** "- **Asumir que el subsidio equivale a tu sueldo bruto.** Se calcula sobre la remuneración neta y, si tu sueldo supera el tope imponible, el resultado será menor de lo esperado."
- **l. 158:** "- SUSESO — subsidio por incapacidad laboral, requisitos y cálculo: https://www.suseso.gob.cl/606/w3-propertyvalue-568.html"

### D9 — media — Independientes mal descritos (l. 70 y 72)

Fuente: SUSESO SIL (sección "Personas trabajadoras independientes" y "Entidades administradoras").

- **Fila de la tabla, l. 70:** "| Trabajador independiente (con requisitos de cotización cumplidos) | COMPIN o Caja de Compensación (si estás en Fonasa) o tu Isapre |"
- **l. 72:** "Si emites boletas de honorarios y cotizas a través de la declaración anual de renta, los requisitos de cotización se entienden cumplidos desde el 1 de julio del año en que pagaste las cotizaciones hasta el 30 de junio del año siguiente (Ley N° 21.133). Para los demás independientes se exige, entre otros, tener 12 meses de afiliación a salud, al menos 6 meses de cotizaciones dentro de esos 12 meses y estar al día en el pago (art. 149 del D.F.L. N° 1 de 2005, de Salud). Si tienes dudas sobre tu situación como independiente, revisa la guía de [boletas de honorarios 2026](/posts/boleta-honorarios-2026-retencion-cobertura/)."

### D10 — media — Omisión de requisitos y plazos de presentación

Fuentes: D.F.L. 44 art. 4; SUSESO SIL (requisitos); D.S. 3 arts. 11, 13 y 54; ChileAtiende 53052.

**FAQ l. 154, reemplazar por:**

> Como trabajador dependiente necesitas al menos 6 meses de afiliación previsional antes del mes en que empieza la licencia, 3 meses de cotizaciones (90 días) dentro de los 6 meses anteriores al inicio de la licencia y un contrato de trabajo vigente. Si trabajas por día, por turnos o por jornadas, basta 1 mes de cotizaciones dentro de los 180 días anteriores (D.F.L. N° 44 de 1978, art. 4; SUSESO).

**Agregar en "Plazos que debes conocer":**

> **Plazo para presentar la licencia:** si tu licencia es en papel y eres dependiente del sector privado, tienes **2 días hábiles**, contados desde el día hábil siguiente al inicio del reposo, para entregarla a tu empleador (3 días hábiles en el sector público). Luego, tu empleador tiene 3 días hábiles desde que la recibe para enviarla a la COMPIN, la Caja de Compensación o la Isapre. Si eres independiente, debes presentarla tú en la COMPIN o la Isapre dentro de 2 días hábiles. Si la licencia es electrónica, tu empleador la recibe directamente. Presentarla fuera de plazo permite que la rechacen (D.S. N° 3 de 1984, arts. 11, 13 y 54).

### D11 — media — Plazos y continuación en el wizard

Fuentes: D.S. 3 art. 11, D.F.L. 44 art. 20 y SUSESO FAQ 19931.

- **l. 74:** "Entrega la licencia a tu empleador dentro de 3 días hábiles, contados desde el día hábil siguiente al inicio del reposo, si es en papel."
- **l. 185:** "El subsidio se paga al menos con la misma periodicidad que tu remuneración y nunca con un intervalo superior a un mes."
- **l. 100:** "Cuando una licencia se otorga inmediatamente a continuación de otra por el mismo diagnóstico, ambas se consideran una sola. Si en total superan 10 días, el primer subsidio se reliquida y se paga desde el primer día de la licencia original."

### D12 — media — Enlace roto en el wizard

Fuente: `evidence/01-env.txt`.

- Reemplazar `https://www.chileatiende.gob.cl/fichas/12528-licencia-medica` (404) por `https://www.chileatiende.gob.cl/fichas/53052` (Fonasa) y, en el resultado de apelación, agregar `https://www.chileatiende.gob.cl/fichas/682` (Isapre).
- Cambiar el destino del enlace "SUSESO: apelaciones de licencias", que hoy lleva a la portada, por `https://www.suseso.gob.cl/606/w3-article-19938.html`.

### D13 — baja — Omite el subsidio mínimo y las exclusiones de la base

Fuentes: D.F.L. 44 arts. 10 y 17; SUSESO FAQ 19939.

**Agregar al final de la sección de cálculo:**

> El subsidio diario no puede ser inferior a la trigésima parte del 50% del ingreso mínimo que fija la ley para estos efectos (D.F.L. N° 44 de 1978, art. 17).

La exclusión de gratificaciones ya queda cubierta en la redacción de D1.

### D14 — baja — Redacción y alcance

Fuentes: SUSESO SIL y SUSESO FAQ 19931.

- **l. 67:** "COMPIN (Comisión de Medicina Preventiva e Invalidez) o Caja de Compensación"
- **l. 59, primera oración:** "Esto aplica a los trabajadores dependientes del sector privado y a los independientes, estén en Fonasa o en Isapre."
- **l. 61 (C17 UNVERIFIED):** o se respalda con una fuente primaria, o se reemplaza por: "**¿Y si la resolución reduce días?** Revisa la resolución: el subsidio se paga solo por los días que la COMPIN o tu Isapre autorizó, y esa resolución es la que fija tus días y tu monto."

### Defectos del paquete de auditoría (`audit-package`, no bloquean por sí solos)

- **D15 (baja):** S6 usa `idNorma=6903`, que resuelve al D.L. 2.394/1978 de Defensa. El D.F.L. 44 es `idNorma=4252`.
- **D16 (baja):** la etiqueta de S7 dice "compendio", pero la URL corresponde al Dictamen 671-2022.
- **D17 (baja):** `scope.files` no incluye `src/config/decisionWizards.ts`, `src/pages/llms-full.txt.ts` ni `src/components/ArticleJsonLd.astro`. Además, V10 atribuye al artículo cifras que el artículo no contiene.

## 5. Veredicto

**`FAIL`.** Seis defectos altos afectan directamente el monto y los plazos que el lector usaría para actuar:

- base de cálculo y ejemplo, con un error cercano al 18%;
- regla de continuidad inventada;
- plazo de resolución erróneo;
- vía y plazos de reclamo erróneos, en el artículo y en el wizard.

El `articleLead` (C1, C2) es correcto.

La remediación necesita, en este orden: un cambio separado (R8), un barrido de las seis superficies, una guarda de regresión, una re-auditoría en sesión fresca y la firma humana. Este informe no declara la pieza publicable.
