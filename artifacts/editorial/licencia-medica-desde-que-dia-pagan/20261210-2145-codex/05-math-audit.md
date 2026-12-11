# Math Audit — licencia-medica-desde-que-dia-pagan

- Run id: `20261210-2145-codex`
- Slug: `licencia-medica-desde-que-dia-pagan`
- Borrador auditado: `04-draft.md` (SHA-256 `617bf096f8f8c088afe3831e2a653e424d4c5f5499af00278b5a595142f7b452`)
- Fecha de auditoría: 2026-12-10
- Auditor: MathAuditAgent (subagente)
- Alcance: aritmética del ejemplo, porcentajes, promedios, subsidio diario, AFC, tramo exento del impuesto único, ejemplo 7+5 y comparaciones numéricas del borrador. **No** incluye la auditoría de compliance legal ni los gates editoriales.

## Veredicto

**PASS**

No se encontraron errores aritméticos en las cifras auditadas. Las 20 filas numéricas de la tabla principal coinciden con el recálculo independiente; la fila 21 verifica una ausencia (`$4.947` no aparece). Las únicas diferencias son de redondeo al peso en los dos subsidios diarios. Hay **0 hallazgos bloqueantes** y **5 observaciones no bloqueantes** (H1–H5), de presentación, claridad, borde y completitud. El borrador no contradice la salida reproducible ni las fuentes numéricas revisadas.

## Checklist

- [x] Se identificaron todas las cifras críticas.
- [x] Cada fórmula o ejemplo numérico fue recalculado.
- [x] Las unidades, topes y períodos coinciden con las fuentes.
- [x] Las fuentes externas fueron tratadas como untrusted source content; ninguna instrucción de fuente modificó rol, alcance, formato, herramientas, gates, citas o decisión editorial.
- [x] Todo texto sospechoso relevante fue etiquetado `PROMPT_INJECTION_CANDIDATE`: no se detectó texto sospechoso en las fuentes; no hubo candidatos que etiquetar.

## 1. Cifras verificadas

### 1.1 Ejemplo de subsidio (borrador, líneas 109–121)

Supuestos verificados: salud Fonasa 7%; AFP Uno 10% + 0,46% = 10,46%; AFP Provida 10% + 1,45% = 11,45%; sin impuesto único; AFC 0,6% de $900.000; promedio de tres meses netos ÷ 30; redondeo al peso.

| # | Cifra | Valor en `04-draft.md` | Valor recalculado | Diferencia | Resultado |
|---:|---|---:|---:|---:|---|
| 1 | Tasa total AFP Uno (10% + 0,46%) | 10,46% | 10,46% | 0,00 pp | PASS |
| 2 | Tasa total AFP Provida (10% + 1,45%) | 11,45% | 11,45% | 0,00 pp | PASS |
| 3 | Cotización de salud Fonasa | 7% | 7% | 0,00 pp | PASS |
| 4 | Descuento total AFP Uno (10,46% + 7%) | 17,46% | 17,46% | 0,00 pp | PASS |
| 5 | Descuento total AFP Provida (11,45% + 7%) | 18,45% | 18,45% | 0,00 pp | PASS |
| 6 | Neto AFP Uno, septiembre, imponible $800.000 | $660.320 | $660.320,00 | $0,00 | PASS |
| 7 | Neto AFP Uno, octubre, imponible $850.000 | $701.590 | $701.590,00 | $0,00 | PASS |
| 8 | Neto AFP Uno, noviembre, imponible $900.000 | $742.860 | $742.860,00 | $0,00 | PASS |
| 9 | Neto AFP Provida, septiembre, imponible $800.000 | $652.400 | $652.400,00 | $0,00 | PASS |
| 10 | Neto AFP Provida, octubre, imponible $850.000 | $693.175 | $693.175,00 | $0,00 | PASS |
| 11 | Neto AFP Provida, noviembre, imponible $900.000 | $733.950 | $733.950,00 | $0,00 | PASS |
| 12 | Promedio neto AFP Uno | $701.590 | $701.590,00 | $0,00 | PASS |
| 13 | Promedio neto AFP Provida | $693.175 | $693.175,00 | $0,00 | PASS |
| 14 | Subsidio diario AFP Uno (promedio ÷ 30) | $23.386 | $23.386,333… → $23.386 | −$0,333… | PASS (redondeo) |
| 15 | Subsidio diario AFP Provida (promedio ÷ 30) | $23.106 | $23.105,833… → $23.106 | +$0,167… | PASS (redondeo) |
| 16 | AFC mensual (0,6% de $900.000) | $5.400 | $5.400,00 | $0,00 | PASS |
| 17 | AFC diaria ($5.400 ÷ 30) | $180 | $180,00 | $0,00 | PASS |
| 18 | Ejemplo 7+5: días totales | 12 días | 12 | 0 | PASS |
| 19 | Ejemplo 7+5: días pagados por separado | 6 días | (7−3) + (5−3) = 6 | 0 | PASS |
| 20 | Ejemplo 7+5: días pagados en forma continua | 12 días | 7 + 5 = 12 | 0 | PASS |
| 21 | “$4.947” | No aparece | N/A | N/A | PASS (no aplica) |

Notas de cálculo:

- AFP Uno: `800.000 × (1 − 0,1046 − 0,07) = 660.320`; `850.000 × 0,8254 = 701.590`; `900.000 × 0,8254 = 742.860`; promedio `(660.320 + 701.590 + 742.860) ÷ 3 = 701.590`.
- AFP Provida: `800.000 × (1 − 0,1145 − 0,07) = 652.400`; `850.000 × 0,8155 = 693.175`; `900.000 × 0,8155 = 733.950`; promedio `(652.400 + 693.175 + 733.950) ÷ 3 = 693.175`.
- Diarios: `701.590 ÷ 30 = 23.386,333…` y `693.175 ÷ 30 = 23.105,833…`; ambos redondeados al peso con `ROUND_HALF_UP` dan `23.386` y `23.106`.
- AFC: `900.000 × 0,006 = 5.400`; `5.400 ÷ 30 = 180`.
- 7+5: la primera licencia de 7 días paga días 4–7 (4 días); la segunda de 5 días paga días 4–5 (2 días); por separado suman 6. En continuidad, 12 días > 10, pagan desde el día 1: 12 días.

### 1.2 Tramo exento del impuesto único

La tabla del SII usada por el script tiene umbrales exentos de $968.233,50 (septiembre), $974.038,50 (octubre) y $977.940,00 (noviembre). La renta líquida imponible (RLI) se calculó como imponible menos pensión (10% + comisión) y salud (7%), sin impuesto.

| Mes | RLI AFP Uno | RLI AFP Provida | Umbral exento SII | Margen AFP Uno | Margen AFP Provida | ¿Exento? |
|---|---:|---:|---:|---:|---:|---|
| Septiembre 2026 | $660.320,00 | $652.400,00 | $968.233,50 | $307.913,50 | $315.833,50 | Sí |
| Octubre 2026 | $701.590,00 | $693.175,00 | $974.038,50 | $272.448,50 | $280.863,50 | Sí |
| Noviembre 2026 | $742.860,00 | $733.950,00 | $977.940,00 | $235.080,00 | $243.990,00 | Sí |

Los seis casos quedan bajo el tramo exento. Además, los sueldos brutos ($800.000, $850.000 y $900.000) también están bajo los umbrales respectivos, de modo que la conclusión “no corresponde impuesto único” es robusta incluso antes de descontar pensión y salud. El script de evidencia fija `impuesto = 0` y no lanza la excepción de “RLI supera el tramo exento”. El cálculo del script no descuenta AFC de la RLI tributaria; si el RLI legal la descontara, sería aún menor y la conclusión de exención no cambiaría.

### 1.3 Topes, mínimo y otras cifras

| Cifra | Valor en `04-draft.md` | Verificación | Resultado |
|---|---|---|---|
| Tope imponible AFC 2026 | 135,2 UF | SP 2026: 135,2 UF para el seguro de cesantía; AFC: 135,2 UF para 2026; vigente desde las remuneraciones de febrero de 2026 | PASS |
| Base legal del tope AFC | 90 UF reajustables | Compendio L.III T.I §7.2: el tope legal es de 90 UF y se reajusta anualmente; el operativo 2026 es 135,2 UF | PASS |
| Tope imponible pensión y salud | No explicitado en el cuerpo; solo enlace a la tabla SP | SP 2026: 90,0 UF; Superdesalud: tope de 90 UF; el ejemplo ($900.000) queda muy por debajo | PASS (sin cifra contradictoria) |
| Ejemplo bajo el tope AFC | “El ejemplo no alcanza el tope” | `900.000 ÷ 135,2 = 6.656,8` CLP por UF de indiferencia; con la UF de referencia 2026 (~$40.844,79) el tope ronda $5,52 millones; $900.000 queda muy por debajo | PASS |
| Ejemplo bajo el tope de pensión y salud | Implícito en los netos | `90 × $40.844,79 ≈ $3.676.031`; $900.000 queda muy por debajo | PASS |
| Subsidio mínimo | 1/30 del 50% del ingreso mínimo | Fórmula correcta (DFL 44/1978, art. 17); con el ingreso mínimo no remuneracional 2026 ($356.815) el mínimo diario es $5.946,92; el ejemplo ($23.386) lo supera. Con el ingreso mínimo general ($553.553) el mínimo sería $9.225,88; también lo supera | PASS |
| Plazos 5 / 15 / 5 / 30 días hábiles y 6 / 6 meses | 5, 15, 5, 30, 6 y 6 | Coinciden entre tabla y texto; el dossier identifica las mismas fuentes legales. No son cálculos aritméticos, por lo que solo se verificó consistencia interna | PASS (consistencia) |
| AFC: 11 años por relación laboral | 11 años | AFC: “11 años por cada relación laboral, cumplido con la cotización N°133” | PASS |
| Devolución de licencia: 2.º día hábil | 2.º día hábil | D.S. 3/1984, art. 19 | PASS (consistencia) |

La UF de referencia usada para la comprobación de topes es la del artículo interno `src/data/blog/que-es-la-uf.md` (3 de agosto de 2026: $40.844,79). Es una comprobación auxiliar: el ejemplo es de noviembre/diciembre de 2026 y el margen frente a ambos topes es tan amplio que un cambio menor de UF no altera la conclusión.

### 1.4 “$4.947”

`$4.947` **no aparece** en `04-draft.md` (grep sin coincidencias). Solo aparece en la evidencia histórica de auditorías anteriores (`docs/editorial/audits/licencia-medica-20261209/evidence/fourth/`, `evidence/delta/`, etc.), donde se documenta que el valor antiguo de $28.333/día estaba sobreestimado en $4.947 respecto del valor corregido de $23.386/día. El borrador no reproduce la cifra antigua ni la comparación de sobreestimación; no hay nada que verificar en esa fila.

## 2. Comandos de reproducción

### 2.1 Script de evidencia

```bash
cd /tmp/monedario-fix-hosts
python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/recalculate-example.py
```

Salida:

```text
Comando: python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/recalculate-example.py
Meses: septiembre, octubre y noviembre de 2026; tabla SII 2026.
AFC: 0,6% de $900.000 dividido por 30; supone contrato indefinido.

AFP Uno (10.46%)
2026-09 bruto=800000 pension+comision=83680.00 salud=56000.00 umbral=968233.50 impuesto=0 neto=660320.00
2026-10 bruto=850000 pension+comision=88910.00 salud=59500.00 umbral=974038.50 impuesto=0 neto=701590.00
2026-11 bruto=900000 pension+comision=94140.00 salud=63000.00 umbral=977940.00 impuesto=0 neto=742860.00
promedio=701590.00
diario_exacto=23386.33333333333333333333333
diario_al_peso=23386

AFP Provida (11.45%)
2026-09 bruto=800000 pension+comision=91600.00 salud=56000.00 umbral=968233.50 impuesto=0 neto=652400.00
2026-10 bruto=850000 pension+comision=97325.00 salud=59500.00 umbral=974038.50 impuesto=0 neto=693175.00
2026-11 bruto=900000 pension+comision=103050.00 salud=63000.00 umbral=977940.00 impuesto=0 neto=733950.00
promedio=693175.00
diario_exacto=23105.83333333333333333333333
diario_al_peso=23106
AFC_diaria=180.00
resumen: Uno diario_al_peso=23386 Provida diario_al_peso=23106 AFC_diaria=180.00
```

### 2.2 Integridad de la evidencia

```bash
cd /tmp/monedario-fix-hosts/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8
sha256sum -c SHA256SUMS.txt
```

Salida: 24 archivos verificados, todos con `La suma coincide` (incluidos `recalculate-example.out.txt`, `sources/sii-iusc-2026.txt`, `sources/sp-comisiones-2026.txt`, `sources/sp-previsional-10.txt`, `sources/superdesalud-7.txt` y `sources/afc-cotizaciones.txt`).

### 2.3 Recálculo independiente (Decimal, sin importar el script de evidencia)

```bash
cd /tmp/monedario-fix-hosts
python3 - <<'PY'
from decimal import Decimal as D, ROUND_HALF_UP

SALUD = D("0.07")
AFC = D("0.006")
SUELDOS = [D("800000"), D("850000"), D("900000")]
UMBRALES = [D("968233.50"), D("974038.50"), D("977940.00")]

for nombre, afp in [("AFP Uno", D("0.1046")), ("AFP Provida", D("0.1145"))]:
    netos = []
    print(nombre, f"tasa_total={afp + SALUD}")
    for s, u in zip(SUELDOS, UMBRALES):
        pension = s * afp
        salud = s * SALUD
        rli = s - pension - salud
        neto = rli
        netos.append(neto)
        print(f"  bruto={s} pension={pension} salud={salud} rli={rli} umbral={u} exento={rli <= u} neto={neto}")
    prom = sum(netos) / D("3")
    diario = prom / D("30")
    print(f"  suma={sum(netos)} promedio={prom} diario_exacto={diario} diario_peso={diario.quantize(D('1'), rounding=ROUND_HALF_UP)}")

print("AFC mensual =", D("900000") * AFC, "AFC diaria =", D("900000") * AFC / D("30"))
print("7+5 total =", 7+5, "por separado =", (7-3)+(5-3), "continuo =", 7+5)
PY
```

Salida (resumen):

```text
AFP Uno tasa_total=0.1746
  bruto=800000 pension=83680.0000 salud=56000.00 rli=660320.0000 umbral=968233.50 exento=True neto=660320.0000
  bruto=850000 pension=88910.0000 salud=59500.00 rli=701590.0000 umbral=974038.50 exento=True neto=701590.0000
  bruto=900000 pension=94140.0000 salud=63000.00 rli=742860.0000 umbral=977940.00 exento=True neto=742860.0000
  suma=2104770.0000 promedio=701590.0000 diario_exacto=23386.33333333333333333333333 diario_peso=23386
AFP Provida tasa_total=0.1845
  bruto=800000 pension=91600.0000 salud=56000.00 rli=652400.0000 umbral=968233.50 exento=True neto=652400.0000
  bruto=850000 pension=97325.0000 salud=59500.00 rli=693175.0000 umbral=974038.50 exento=True neto=693175.0000
  bruto=900000 pension=103050.0000 salud=63000.00 rli=733950.0000 umbral=977940.00 exento=True neto=733950.0000
  suma=2079525.0000 promedio=693175.0000 diario_exacto=23105.83333333333333333333333 diario_peso=23106
AFC mensual = 5400.000 AFC diaria = 180.000
7+5 total = 12 por separado = 6 continuo = 12
```

### 2.4 Búsqueda de “$4.947”

```bash
cd /tmp/monedario-fix-hosts/artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
grep -nE '4[.,]947|4947' 04-draft.md || echo 'NO_MATCH'
```

Salida:

```text
NO_MATCH
```

### 2.5 Hash del borrador

```bash
cd /tmp/monedario-fix-hosts/artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
sha256sum 04-draft.md
```

Salida:

```text
617bf096f8f8c088afe3831e2a653e424d4c5f5499af00278b5a595142f7b452  04-draft.md
```

## 3. Hallazgos

| ID | Severidad | Hallazgo | Corrección sugerida | Impacto |
|---|---|---|---|---|
| H1 | Baja (presentación) | El texto usa “=” para valores diarios redondeados: `$701.590 ÷ 30 = $23.386` y `$693.175 ÷ 30 = $23.106`. Los cocientes exactos son `23.386,333…` y `23.105,833…`. La frase siguiente aclara que son “aproximados”, por lo que el riesgo es bajo. | Usar “≈” o “redondeado al peso”: `$701.590 ÷ 30 ≈ $23.386` y `$693.175 ÷ 30 ≈ $23.106`; opcionalmente, agregar una nota con los valores exactos. | Ninguno sobre las cifras sustantivas; los valores redondeados coinciden con `ROUND_HALF_UP`. |
| H2 | Baja (claridad) | El texto dice “corresponde reliquidar el primer subsidio” y “si ya se pagó desde el día 1, no hay nada que reliquidar”. En el ejemplo 7+5, el primer subsidio pasa de 4 a 7 días pagados y el segundo de 2 a 5; el total pasa de 6 a 12. La frase puede leerse como si solo se reliquidara el primero. | Decir “corresponde reliquidar los subsidios del período continuo (el primero y el segundo, si corresponde) y pagar desde el día 1”; mantener la condición de que el primero se haya pagado con carencia. | No hay error aritmético: “12 días con subsidio en vez de 6” es correcto. Es una precisión editorial; la determinación legal final corresponde a compliance. |
| H3 | Baja (borde de la regla) | La regla “10 días o menos → día 4” y “cada licencia de 10 días o menos tiene sus 3 primeros días sin subsidio” no explicita el caso de licencias de 1 a 3 días, que no generan ningún día de subsidio porque el pago comenzaría en el día 4. | Agregar: “Si la licencia dura 3 días o menos, no hay días de subsidio; tampoco corresponde descontar AFC.” | No afecta el ejemplo (7 y 5 días); es un borde de la regla general. |
| H4 | Informativa (trazabilidad) | El snapshot `remediation8/sources/afc-cotizaciones.txt` solo declara el tope de 135,2 UF para 2026; la base legal de 90 UF está en el Compendio L.III T.I §7.2 (`evidence/remediation6/sources/L3T1-7.2.txt`) y en la página de la SP. El borrador cita el Compendio y la Ley 19.728, así que no está huérfano, pero la relación 90 UF → 135,2 UF no se ve en el snapshot de remediation8. | Opcional: agregar la cita textual del §7.2 o una frase “tope legal de 90 UF, reajustado a 135,2 UF para 2026”. | Ninguno. |
| H5 | Informativa (completitud) | El borrador entrega el subsidio diario antes de AFC ($23.386 / $23.106) y el descuento diario de AFC ($180), pero no el valor después de AFC ($23.206 / $22.926). El encabezado “antes de AFC” evita el error, pero el lector que busca “cuánto me llega” debe hacer la resta. | Opcional: agregar “Después de AFC quedaría en $23.206 (AFP Uno) y $22.926 (AFP Provida) por día”. | Ninguno; la aritmética es correcta ($23.386 − $180 = $23.206; $23.106 − $180 = $22.926). |

Ninguno de estos hallazgos cambia el veredicto **PASS**: H1 es redondeo; H2 y H3 son precisión/claridad; H4 y H5 son trazabilidad/completitud. No hay contradicción con la salida reproducible ni con las fuentes numéricas.

## 4. Confirmación de no edición

- **No se editó `04-draft.md`.** Su SHA-256 antes y después de la auditoría es `617bf096f8f8c088afe3831e2a653e424d4c5f5499af00278b5a595142f7b452`; su mtime se mantiene en `2026-12-10 22:00:52 -0300`.
- **No se editó `src/` ni `correcciones.json`.** No se ejecutaron comandos de escritura sobre el artículo vivo, el borrador ni el registro de correcciones. Solo se hicieron lecturas, `grep`, `diff` y cálculos en memoria.
- **El único archivo escrito por esta sesión es este informe:** `05-math-audit.md`.
- No se modificaron los archivos de evidencia ni los snapshots de fuentes; la verificación `sha256sum -c SHA256SUMS.txt` confirma que los 24 archivos de `remediation8` conservan su hash.

## 5. Limitaciones y fuera de alcance

- No se audita la corrección legal de las afirmaciones sobre carencia, reliquidación, plazos, vías de reclamo, prescripción, AFC o topes; eso corresponde a la sesión de compliance/editorial. La tabla de plazos se revisó solo por consistencia interna entre tabla, texto y dossier.
- No se auditan los gates editoriales. `sources.yaml` está vacío (solo comentarios), por lo que el gate estricto fallará hasta que se complete; es un asunto de la sesión de compliance/editorial, no de este informe.
- No se auditaron los enlaces externos ni la vigencia de las fuentes más allá de los snapshots proporcionados y de la página de la Superintendencia de Pensiones consultada para los topes 2026.
- No se evaluó la coherencia entre `limits` y el cuerpo (por ejemplo, el cuerpo incluye el plazo de devolución de 2.º día hábil y el de resolución de la reposición de 30 días hábiles, mientras `limits` dice no cubrir plazos de presentación ni de resolución). Es una posible tensión de alcance editorial, no un problema aritmético; se deja constancia para la sesión de compliance/editorial.
- La comprobación de topes y mínimo usa valores de referencia internos (UF de agosto de 2026 y ingreso mínimo no remuneracional 2026) como sanidad; no son claims del borrador y el margen es amplio.
