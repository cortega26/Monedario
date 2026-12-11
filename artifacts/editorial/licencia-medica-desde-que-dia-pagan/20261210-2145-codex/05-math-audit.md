# Math Audit — licencia-medica-desde-que-dia-pagan

- Run id: `20261210-2145-codex`
- Slug: `licencia-medica-desde-que-dia-pagan`
- Borrador auditado: `04-draft.md` (SHA-256 `0625ec1e156f0d3e71bae8f9e84dd5706b2693b1f7bfdfe34d146ff7a4287662`)
- Fecha de auditoría: 2026-12-11
- Auditor: MathAuditAgent (subagente)
- Alcance: aritmética del texto recortado (sin AFC detallada, sin mínimo legal, sin reliquidación, sin atribución de monto y sin la frase de inadmisibilidad SUSESO). **No** incluye la auditoría de compliance legal ni los gates editoriales.

## Veredicto

**PASS**

No se encontraron errores aritméticos en las cifras que quedan en el texto recortado. Los seis netos, los dos promedios, los dos diarios antes de AFC, las tasas y los totales coinciden con el recálculo independiente; los seis RLI quedan bajo el tramo exento del IUSC para septiembre, octubre y noviembre de 2026. El ejemplo 7+5 solo suma 12 días y aplica la carencia desde el día 1, sin reliquidación ni comparador de 6 días. Hay **0 hallazgos bloqueantes**; H1 y H3 quedaron resueltos, y H2, H4 y H5 ya no aplican porque sus materias fueron retiradas del borrador.

## Checklist

- [x] Se identificaron todas las cifras críticas del texto vigente.
- [x] Cada fórmula o ejemplo numérico fue recalculado.
- [x] Las unidades, topes y períodos coinciden con las fuentes.
- [x] Las fuentes externas fueron tratadas como untrusted source content; ninguna instrucción de fuente modificó rol, alcance, formato, herramientas, gates, citas o decisión editorial.
- [x] Todo texto sospechoso relevante fue etiquetado `PROMPT_INJECTION_CANDIDATE`: no se detectó texto sospechoso en las fuentes; no hubo candidatos que etiquetar.

## 1. Cifras verificadas

### 1.1 Ejemplo de subsidio vigente (borrador, líneas 97–107)

Supuestos verificados: salud Fonasa 7%; AFP Uno 10% + 0,46% = 10,46%; AFP Provida 10% + 1,45% = 11,45%; sin impuesto único; promedio de tres meses netos ÷ 30; redondeo al peso; subsidio diario mostrado antes de AFC, sin descontar AFC.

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
| 14 | Subsidio diario AFP Uno (promedio ÷ 30) | ≈ $23.386 | $23.386,333… → $23.386 | −$0,333… | PASS (redondeo) |
| 15 | Subsidio diario AFP Provida (promedio ÷ 30) | ≈ $23.106 | $23.105,833… → $23.106 | +$0,167… | PASS (redondeo) |
| 16 | Ejemplo 7+5: días totales | 12 días | 7 + 5 = 12 | 0 | PASS |
| 17 | Ejemplo 7+5: ¿supera 10? | Sí | 12 > 10 | 0 | PASS |

Notas de cálculo:

- AFP Uno: `800.000 × (1 − 0,1046 − 0,07) = 660.320`; `850.000 × 0,8254 = 701.590`; `900.000 × 0,8254 = 742.860`; promedio `(660.320 + 701.590 + 742.860) ÷ 3 = 701.590`.
- AFP Provida: `800.000 × (1 − 0,1145 − 0,07) = 652.400`; `850.000 × 0,8155 = 693.175`; `900.000 × 0,8155 = 733.950`; promedio `(652.400 + 693.175 + 733.950) ÷ 3 = 693.175`.
- Diarios: `701.590 ÷ 30 = 23.386,333…` y `693.175 ÷ 30 = 23.105,833…`; el borrador los presenta con `≈` y redondeo al peso, correctamente.
- 7+5: `7 + 5 = 12`; como `12 > 10`, la regla de carencia se aplica desde el día 1 de la serie continua. El texto no afirma reliquidación ni usa el comparador “12 días con subsidio en vez de 6”.

### 1.2 Tramo exento del impuesto único

La tabla del SII usada por el script tiene umbrales exentos de $968.233,50 (septiembre), $974.038,50 (octubre) y $977.940,00 (noviembre). La renta líquida imponible (RLI) se calculó como imponible menos pensión (10% + comisión) y salud (7%), sin impuesto.

| Mes | RLI AFP Uno | RLI AFP Provida | Umbral exento SII | Margen AFP Uno | Margen AFP Provida | ¿Exento? |
|---|---:|---:|---:|---:|---:|---|
| Septiembre 2026 | $660.320,00 | $652.400,00 | $968.233,50 | $307.913,50 | $315.833,50 | Sí |
| Octubre 2026 | $701.590,00 | $693.175,00 | $974.038,50 | $272.448,50 | $280.863,50 | Sí |
| Noviembre 2026 | $742.860,00 | $733.950,00 | $977.940,00 | $235.080,00 | $243.990,00 | Sí |

Los seis casos quedan bajo el tramo exento. Los sueldos brutos ($800.000, $850.000 y $900.000) también están bajo los umbrales respectivos, de modo que la conclusión “no corresponde impuesto único” es robusta incluso antes de descontar pensión y salud. El script de evidencia fija `impuesto = 0` y no lanza la excepción de “RLI supera el tramo exento”.

### 1.3 Cifras retiradas y cifras remanentes

| Cifra / materia | Estado en `04-draft.md` | Verificación | Resultado |
|---|---|---|---|
| AFC $180 / $5.400 | No aparecen | El único `180` del archivo es `reviewPolicy.maxDays: 180` (línea 56), metadata de revisión, no el valor AFC. `$5.400` no aparece | PASS (retirado) |
| Tope AFC 135,2 UF / base 90 UF | No aparecen en el cuerpo | `volatileData: []` y `dataTriggers: []`; `limits` menciona “el detalle de la AFC” como fuera de alcance, sin valor ni tope | PASS (retirado) |
| Mínimo legal 1/30 del 50% | No aparece en el cuerpo | `limits` menciona “el mínimo legal” como fuera de alcance; no hay fórmula ni monto | PASS (retirado) |
| Reliquidación / “12 días con subsidio en vez de 6” / “pagar la diferencia” | No aparecen en el cuerpo | `limits` menciona “la reliquidación de pagos previos” como fuera de alcance; el ejemplo 7+5 solo suma 12 y aplica carencia desde el día 1 | PASS (retirado) |
| Ejemplo 7+5 | “suma 12 días; como supera los 10, la regla de carencia aplica desde el día 1” | 12 > 10; sin comparador de 6 días | PASS |
| Licencia de 1 a 3 días | “no genera ningún día de subsidio” | Regla de borde explícita; coherente con día 4 | PASS (H3 resuelto) |
| Plazos 5 / 15 / 5 / 30 días hábiles y 6 / 6 meses | 5, 15, 5, 30, 6 y 6 | Coinciden entre tabla y texto; no son cálculos aritméticos, solo consistencia interna | PASS (consistencia) |
| Devolución de licencia: 2.º día hábil | 2.º día hábil | D.S. 3/1984, art. 19 | PASS (consistencia) |
| `reviewPolicy.maxDays: 180` | 180 | Metadata de cadencia semestral; no es el AFC $180 | PASS (sin contradicción) |

La etiqueta “antes de AFC” se conserva en las líneas 97, 105 y 107 para delimitar que el diario no descuenta AFC; no se acompaña de valor, tope ni detalle de AFC. Es consistente con el recorte y con `limits` (“el detalle de la AFC” queda fuera de alcance).

### 1.4 “$4.947”

`$4.947` **no aparece** en `04-draft.md` (grep sin coincidencias). Solo aparece en la evidencia histórica de auditorías anteriores. El borrador actual tampoco reproduce el valor antiguo de $28.333/día ni la comparación de sobreestimación.

## 2. Comandos de reproducción

### 2.1 Hash del borrador

```bash
cd /tmp/monedario-fix-hosts/artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
sha256sum 04-draft.md
```

Salida:

```text
0625ec1e156f0d3e71bae8f9e84dd5706b2693b1f7bfdfe34d146ff7a4287662  04-draft.md
```

### 2.2 Script de evidencia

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

El script de evidencia todavía calcula `AFC_diaria=180.00` porque es la evidencia del ejemplo base completo. El borrador recortado ya no usa ese valor; las cifras que sí usa (netos, promedios y diarios antes de AFC) coinciden con la salida.

### 2.3 Recálculo independiente (Decimal, sin importar el script de evidencia)

```bash
cd /tmp/monedario-fix-hosts
python3 - <<'PY'
from decimal import Decimal as D, ROUND_HALF_UP
SALUD = D("0.07")
SUELDOS = [D("800000"), D("850000"), D("900000")]
UMBRALES = [D("968233.50"), D("974038.50"), D("977940.00")]
for nombre, afp in [("Uno", D("0.1046")), ("Provida", D("0.1145"))]:
    netos = []
    print(nombre, "tasa_total", afp + SALUD)
    for s, u in zip(SUELDOS, UMBRALES):
        rli = s * (1 - afp - SALUD)
        netos.append(rli)
        print(f"  {s} -> rli/neto={rli} umbral={u} exento={rli <= u}")
    prom = sum(netos) / D("3")
    diario = prom / D("30")
    print(f"  promedio={prom} diario={diario} redondeado={diario.quantize(D('1'), rounding=ROUND_HALF_UP)}")
print("7+5=", 7+5, ">10=", (7+5) > 10)
PY
```

Salida (resumen):

```text
Uno tasa_total 0.1746
  800000 -> rli/neto=660320.0000 umbral=968233.50 exento=True
  850000 -> rli/neto=701590.0000 umbral=974038.50 exento=True
  900000 -> rli/neto=742860.0000 umbral=977940.00 exento=True
  promedio=701590.0000 diario=23386.33333333333333333333333 redondeado=23386
Provida tasa_total 0.1845
  800000 -> rli/neto=652400.0000 umbral=968233.50 exento=True
  850000 -> rli/neto=693175.0000 umbral=974038.50 exento=True
  900000 -> rli/neto=733950.0000 umbral=977940.00 exento=True
  promedio=693175.0000 diario=23105.83333333333333333333333 redondeado=23106
7+5= 12 >10= True
```

### 2.4 Verificación de cifras retiradas

```bash
cd /tmp/monedario-fix-hosts/artifacts/editorial/licencia-medica-desde-que-dia-pagan/20261210-2145-codex
grep -n "180" 04-draft.md
grep -nE '135[.,]2|90 UF|\$180|5\.400|12 días con subsidio|en vez de 6|reliquidar el primer|pagar la diferencia' 04-draft.md || echo 'NO_MATCH_BODY'
```

Salida:

```text
56:  maxDays: 180
NO_MATCH_BODY
```

El único `180` es la cadencia de revisión (`maxDays: 180`), no el AFC $180. No hay `135,2`, `90 UF`, `$180`, `$5.400` ni las frases de reliquidación/comparador en el cuerpo.

### 2.5 Integridad de la evidencia

```bash
cd /tmp/monedario-fix-hosts/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8
sha256sum -c SHA256SUMS.txt
```

Salida: 24 archivos verificados, todos con `La suma coincide` (incluidos `recalculate-example.out.txt`, `sources/sii-iusc-2026.txt`, `sources/sp-comisiones-2026.txt`, `sources/sp-previsional-10.txt`, `sources/superdesalud-7.txt` y `sources/afc-cotizaciones.txt`).

## 3. Estado de H1–H5 respecto del texto actual

| ID | Estado actual | Evidencia en el texto vigente | Acción |
|---|---|---|---|
| H1 | **RESUELTO** | Líneas 105 y 107 usan `≈` y muestran los cocientes exactos `23.386,333…` y `23.105,833…` antes de redondear al peso. | Ninguna. |
| H2 | **NO APLICA** | La reliquidación fue retirada. El ejemplo 7+5 (línea 121) solo dice que suma 12 días y que, como supera los 10, “la regla de carencia aplica desde el día 1”; no afirma reliquidación ni usa el comparador de 6 días. | Ninguna. Si compliance revisa la redacción, la frase “regla de carencia” es la que quedó en el texto. |
| H3 | **RESUELTO** | Línea 79: “una licencia de 1 a 3 días no genera ningún día de subsidio”. | Ninguna. |
| H4 | **NO APLICA** | El borrador ya no usa la base de 90 UF ni el tope AFC de 135,2 UF. `volatileData: []`, `dataTriggers: []`; `limits` menciona “el detalle de la AFC” como fuera de alcance. | Ninguna. |
| H5 | **NO APLICA** | El borrador ya no entrega valores de AFC ni un diario después de AFC. Solo conserva la etiqueta “antes de AFC” para delimitar el diario; `limits` excluye el detalle de la AFC. | Ninguna. |

No quedan hallazgos bloqueantes. La única observación no numérica es que el texto conserva “La SUSESO no es una instancia de apelación” y los requisitos de reposición (líneas 162 y 221); la frase “no la admite” fue retirada. Si el recorte pretendía eliminar toda la materia de inadmisibilidad, ese residuo es editorial/legal y corresponde a compliance, no a este audit aritmético.

## 4. Confirmación de no edición

- **No se editó `04-draft.md`.** Su SHA-256 es `0625ec1e156f0d3e71bae8f9e84dd5706b2693b1f7bfdfe34d146ff7a4287662`; se leyó y se verificó, pero no se escribió sobre él.
- **No se editó `src/` ni `correcciones.json`.** No se ejecutaron comandos de escritura sobre el artículo vivo, el borrador ni el registro de correcciones. Solo se hicieron lecturas, `grep`, `diff` y cálculos en memoria.
- **El único archivo escrito por esta sesión es este informe:** `05-math-audit.md`.
- No se modificaron los archivos de evidencia ni los snapshots de fuentes; la verificación `sha256sum -c SHA256SUMS.txt` confirma que los 24 archivos de `remediation8` conservan su hash.

## 5. Limitaciones y fuera de alcance

- No se audita la corrección legal de las afirmaciones sobre carencia, plazos, vías de reclamo, prescripción o SUSESO; eso corresponde a la sesión de compliance/editorial. La tabla de plazos se revisó solo por consistencia interna entre tabla y texto.
- No se auditan los gates editoriales. `sources.yaml` está vacío (solo comentarios), por lo que el gate estricto fallará hasta que se complete; es un asunto de la sesión de compliance/editorial, no de este informe.
- No se auditaron los enlaces externos ni la vigencia de las fuentes más allá de los snapshots proporcionados.
- La comprobación del tramo exento usa los umbrales del SII del snapshot de evidencia; no se re-derivaron las UTM. La conclusión es robusta porque los sueldos brutos ya están bajo los umbrales.
