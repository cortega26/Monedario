# Verificación independiente del registro cerrado de licencia médica

**FAIL** para la fase 1 (A2+) de `AI_AUDIT_PROTOCOL v1`. P1 y P2 pasan. P3 y P4 tienen 32 y 26 defectos abiertos, respectivamente. El [resultado JSON](24-codex-closed-model-verification.json) fija el veredicto. La fase 2 queda bloqueada hasta resolver y volver a verificar estos defectos.

Commit auditado `c6e56cf5430da075bd90b6fcf2f22c84dd3e80ba` · 2026-12-10 · Codex (GPT-6, OpenAI) · sesión `01a26272-73f4-7e91-91f5-20cd70f9c0ed`. La revisión cubrió el registro, el snapshot y la firma, la matriz generada y los extractos locales citados. La fase 2 y la firma humana de publicación quedan fuera de este alcance.

## Resultados por condición

| Condición | Resultado | Evidencia |
| --- | --- | --- |
| P1 · Igualdad de conjuntos | pass | 37 IDs únicos y los mismos estados. Coincide también el contenido íntegro de `claims[]`. La huella del snapshot coincide con `signedHash` y `registrySha256`. |
| P2 · Cita verificable | pass | 50/50 citas de 32 claims encontradas en sus archivos declarados, 24 extractos únicos. |
| P3 · Fechas completas | fail | 32 claims afectados. Hay 11 fechas de instrumento y 13 de versión en `null`, fechas precisas sin respaldo y extractos sin constancia de consulta. |
| P4 · Entailment | fail | 26 claims afectados. Hay reglas más amplias que las citas, datos y condiciones fuera del tramo citado y apoyos adscritos al claim equivocado. |

La [matriz generada](22-closed-claims-matrix.md) coincide con las 37 filas del [snapshot](21-closed-claims.json) en los siete campos mostrados, con las citas recortadas a 220 caracteres. Su SHA-256 es `9a602bcf3f3b5474b15498c0b4bcabc9a4820159626c7576d4ea834730bfac6e`. La [firma de alcance](23-phase1-scope-signoff.json) registra `APROBADO` y las mismas cantidades. C-34 y C-35 conservan `not_proven`. C-06, C-36 y C-37 conservan `out_of_scope`.

Para P3, `indeterminate` se aceptó sin defecto. `null` deja el campo sin fecha y sin el marcador explícito pedido. Se buscó evidencia de consulta por extracto, incluida la nota de captura cuando existe. La fecha declarada en el registro y repetida en el snapshot es el dato sometido a comprobación. Para P4, se comparó cada parte del enunciado con sus citas declaradas. El texto circundante permitió localizar contexto y distinguir las citas incompletas de las ampliaciones de significado.

## Revisión de los 32 claims con estado `proven`

P2 muestra citas encontradas sobre citas declaradas. El JSON incluye un defecto por claim y condición afectada y conserva la ruta de cada evidencia.

| Claim | P2 | P3 · Fechas | P4 · Enunciado y citas |
| --- | --- | --- | --- |
| C-01 | 1/1 | `D-P3-01`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). Sin constancia del 2026-12-10 para la consulta de dfl44-art14.txt. | El enunciado queda cubierto por la cita. [`dfl44-art14.txt`](evidence/remediation7/sources/dfl44-art14.txt) |
| C-02 | 1/1 | `D-P3-02`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-5.txt. | El enunciado queda cubierto por la cita. [`L3T1-5.txt`](evidence/remediation6/sources/L3T1-5.txt) |
| C-03 | 1/1 | `D-P3-03`. La fecha de versión está en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de Dictamen-34891-2016.txt. | `D-P4-03`. La cita ordena reliquidar las licencias de una interesada. No enuncia el umbral de más de 10 días ni lo convierte en una regla general de reliquidación. [`Dictamen-34891-2016.txt`](evidence/remediation6/sources/Dictamen-34891-2016.txt) |
| C-04 | 1/1 | `D-P3-04`. La fecha de versión está en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de Dictamen-34891-2016.txt. | `D-P4-04`. La cita constata que los diagnósticos de ese caso pertenecen al mismo cuadro. El texto citado no identifica diagnósticos distintos ni atribuye la determinación a SUSESO. [`Dictamen-34891-2016.txt`](evidence/remediation6/sources/Dictamen-34891-2016.txt) |
| C-05 | 1/1 | `D-P3-05`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-5.txt. | `D-P4-05`. La cita prescribe sumar bajo continuidad y mismo cuadro. No establece expresamente la regla inversa de evaluar por separado ante un día de interrupción o cuadros distintos. [`L3T1-5.txt`](evidence/remediation6/sources/L3T1-5.txt) |
| C-07 | 3/3 | `D-P3-07`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. | `D-P4-07`. Para Fonasa, el enunciado presenta dos pagadores como lista completa. La cita incluye a la Unidad de Licencias Médicas y condiciona la asignación a la afiliación a CCAF. El extracto distingue además la centralización del pago por la Subsecretaría. [`suseso-sil-payers-requirements.txt`](evidence/remediation8/sources/suseso-sil-payers-requirements.txt) |
| C-08 | 3/3 | `D-P3-08`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. | `D-P4-08`. Las dos primeras citas no contienen el requisito de estar al día. La tercera ata el período al año en que se pagaron las cotizaciones. El enunciado concede el cumplimiento a quienes emiten boletas en general y omite la restricción a quienes tienen obligación de cotizar. [`dfl1-2005-art149.txt`](evidence/remediation8/sources/dfl1-2005-art149.txt), [`suseso-sil-payers-requirements.txt`](evidence/remediation8/sources/suseso-sil-payers-requirements.txt) |
| C-09 | 2/2 | `D-P3-09`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). | `D-P4-09`. Las citas respaldan los requisitos generales y el contrato vigente. Ninguna contiene la excepción de un mes dentro de seis. El inciso contiguo limita la excepción a dependientes contratados diariamente por turnos o jornadas y conserva el mínimo de afiliación. [`dfl44-arts-4-15-17.txt`](evidence/remediation8/sources/dfl44-arts-4-15-17.txt), [`suseso-sil-payers-requirements.txt`](evidence/remediation8/sources/suseso-sil-payers-requirements.txt) |
| C-10 | 1/1 | `D-P3-10`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. | El enunciado queda cubierto por la cita. [`suseso-sil-payers-requirements.txt`](evidence/remediation8/sources/suseso-sil-payers-requirements.txt) |
| C-11 | 1/1 | `D-P3-11`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-7.2.txt. | `D-P4-11`. La cita especifica cotización personal e impuestos correspondientes a la remuneración. No identifica pensión, salud ni impuesto único como los conceptos precisos del enunciado. [`L3T1-7.2.txt`](evidence/remediation6/sources/L3T1-7.2.txt) |
| C-12 | 1/1 | `D-P3-12`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-3-excerpt-3.2.txt. | `D-P4-12`. La cita define el promedio para la base y no contiene el divisor 30. La cita sobre la trigésima parte está adscrita a C-15 y no a C-12. [`L3T1-3-excerpt-3.2.txt`](evidence/remediation6/sources/L3T1-3-excerpt-3.2.txt), [`suseso-sil.txt`](evidence/remediation8/sources/suseso-sil.txt) |
| C-13 | 1/1 | `D-P3-13`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-3-excerpt-3.2.txt. | `D-P4-13`. La cita solo fija el máximo de seis meses. Falta en ella el supuesto de meses sin remuneración o subsidio y la regla sobre meses parciales. La cita sobre meses parciales está adscrita a C-16. [`L3T1-3-excerpt-3.2.txt`](evidence/remediation6/sources/L3T1-3-excerpt-3.2.txt) |
| C-14 | 1/1 | `D-P3-14`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). Sin constancia del 2026-12-10 para la consulta de dfl44-art10.txt. | El enunciado queda cubierto por la cita. [`dfl44-art10.txt`](evidence/remediation7/sources/dfl44-art10.txt) |
| C-15 | 2/2 | `D-P3-15`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). Sin constancia del 2026-12-10 para la consulta de dfl44-art8.txt. | `D-P4-15`. La primera cita sostiene la exclusión del subsidio de cesantía. La segunda respalda el divisor 30, un fragmento ajeno a C-15 y formulado en C-12. [`dfl44-art8.txt`](evidence/remediation7/sources/dfl44-art8.txt), [`suseso-sil.txt`](evidence/remediation8/sources/suseso-sil.txt) |
| C-16 | 2/2 | `D-P3-16`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. Sin constancia del 2026-12-10 para la consulta de L3T1-7.2.txt, L3T1-3-excerpt-3.2.txt. | `D-P4-16`. La primera cita respalda excluir la cotización de la base. El descuento del subsidio queda sin anclaje. La segunda cita respalda conservar meses parciales, un fragmento ajeno a C-16 que corresponde a C-13. [`L3T1-7.2.txt`](evidence/remediation6/sources/L3T1-7.2.txt), [`L3T1-3-excerpt-3.2.txt`](evidence/remediation6/sources/L3T1-3-excerpt-3.2.txt) |
| C-17 | 1/1 | `D-P3-17`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). | `D-P4-17`. La fórmula se refiere al ingreso mínimo del sector privado. La concurrencia se limita a las calidades de dependiente e independiente. El enunciado omite ambos límites y deja indeterminada la base y qué concurrencias cubre. [`dfl44-arts-4-15-17.txt`](evidence/remediation8/sources/dfl44-arts-4-15-17.txt) |
| C-18 | 3/3 | `D-P3-18`. No consta 2001-05-14 para la ley ni 2002-10-01 para la versión y vigencia de los textos citados. Sin constancia del 2026-12-10 para la consulta de ley19728-arts5-10.txt, L3T1-7.2.txt. | `D-P4-18`. Las citas dan la tasa sobre remuneraciones imponibles y las categorías laborales, pero ninguna cita ordena descontar del subsidio. La cita de once años empieza en mitad de la regla, sin identificar a qué cotizaciones se aplica, y se atribuye al art. 5 cuando está en el art. 9. [`ley19728-arts5-10.txt`](evidence/remediation7/sources/ley19728-arts5-10.txt), [`L3T1-7.2.txt`](evidence/remediation6/sources/L3T1-7.2.txt) |
| C-19 | 2/2 | `D-P3-19`. No consta 2001-05-14 para la ley. La SP acredita la aplicación a remuneraciones de febrero de 2026, sin acreditar el 2026-02-01 como fecha exacta de versión y vigencia. Sin constancia del 2026-12-10 para la consulta de ley19728-arts5-10.txt. | `D-P4-19`. La cita legal termina en 90 UF y no dice que se reajuste. La cita de la SP es solo el importe 135,2 UF y no indica que corresponde a cesantía ni su aplicación a remuneraciones de febrero de 2026. Ambos textos tienen contexto pertinente fuera de las citas. [`ley19728-arts5-10.txt`](evidence/remediation7/sources/ley19728-arts5-10.txt), [`sp-topes-2026.txt`](evidence/remediation7/sources/sp-topes-2026.txt) |
| C-20 | 1/1 | `D-P3-20`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. | `D-P4-20`. La cita termina en sesenta UF. No sostiene la parte «reajustable» del fragmento atribuido, ni que la Superintendencia de Pensiones determine el tope. Ambos puntos figuran después del corte. [`dl3500-art16.txt`](evidence/remediation8/sources/dl3500-art16.txt) |
| C-21 | 1/1 | `D-P3-21`. La fecha de instrumento y la de versión están en `null`, sin marca `indeterminate`. | El enunciado queda cubierto por la cita. [`suseso-sil-payers-requirements.txt`](evidence/remediation8/sources/suseso-sil-payers-requirements.txt) |
| C-22 | 1/1 | `D-P3-22`. La salida identifica los meses usados en el ejemplo y no fecha el instrumento, la versión ni la vigencia el 2026-12-10. Los tres campos repiten el valor de consulta sin evidencia de que represente esas otras fechas. Sin constancia del 2026-12-10 para la consulta de recalculate-example.out.txt. | `D-P4-22`. El resumen literal contiene los tres resultados y omite los sueldos y los supuestos del cálculo. La AFC de $180 depende del contrato indefinido, la base de $900.000 y el divisor 30, que aparecen fuera de la cita. [`recalculate-example.out.txt`](evidence/remediation8/sources/recalculate-example.out.txt) |
| C-23 | 1/1 | `D-P3-23`. El extracto acredita la promulgación el 2003-05-22. Carece de respaldo para versión y vigencia el 2003-05-29. Sin constancia del 2026-12-10 para la consulta de l19880.txt. | `D-P4-23`. La cita contiene cinco días y el mismo órgano. No acredita los días hábiles, el evento de notificación ni que sea la COMPIN en Fonasa. El art. 25 del extracto contiene la regla de cómputo y no está citado por el claim. [`l19880.txt`](evidence/remediation6/sources/l19880.txt) |
| C-24 | 1/1 | `D-P3-24`. Los extractos del D.S. 3 carecen de respaldo para instrumento (1984-01-04), versión y vigencia (ambas 1984-05-28). Sin constancia del 2026-12-10 para la consulta de DS3-art40.txt. | `D-P4-24`. La cita sostiene el plazo y su inicio. La competencia de la COMPIN del domicilio fijado en el contrato está en la oración anterior del art. 40, fuera de la cita. [`DS3-art40.txt`](evidence/remediation6/sources/DS3-art40.txt) |
| C-25 | 1/1 | `D-P3-25`. Los extractos del D.S. 3 carecen de respaldo para instrumento (1984-01-04), versión y vigencia (ambas 1984-05-28). | `D-P4-25`. La cita condiciona el recurso del trabajador o sus cargas al rechazo o modificación por una Isapre, y el del empleador a una licencia autorizada por una Isapre. Leído como claim autónomo, el enunciado extiende la facultad más allá de esos actos. [`ds3-arts-11-13-24-25-39.txt`](evidence/remediation8/sources/ds3-arts-11-13-24-25-39.txt) |
| C-26 | 1/1 | `D-P3-26`. El extracto acredita la promulgación el 2003-05-22. Carece de respaldo para versión y vigencia el 2003-05-29. Sin constancia del 2026-12-10 para la consulta de l19880.txt. | `D-P4-26`. La cita general de reposición no contiene el supuesto de que la COMPIN mantenga total o parcialmente un rechazo o reducción. Tampoco cita el cómputo de días hábiles ni la notificación como inicio. [`l19880.txt`](evidence/remediation6/sources/l19880.txt) |
| C-27 | 1/1 | `D-P3-27`. El extracto acredita la promulgación el 2003-05-22. Carece de respaldo para versión y vigencia el 2003-05-29. Sin constancia del 2026-12-10 para la consulta de l19880.txt. | `D-P4-27`. La cita fija un máximo de 30 días para la autoridad llamada a resolver. No identifica a la COMPIN, no califica los días como hábiles y no señala la presentación como evento inicial. [`l19880.txt`](evidence/remediation6/sources/l19880.txt) |
| C-28 | 2/2 | `D-P3-28`. Sin constancia del 2026-12-10 para la consulta de L2T4-4.txt, Circular-3917.txt. | `D-P4-28`. La primera cita sostiene el agotamiento y la resolución de los recursos. La de seis meses se refiere a licencias rechazadas o reducidas por COMPIN en la población indicada. El enunciado extiende ese plazo a la reclamación general sin delimitar los actos cubiertos. [`L2T4-4.txt`](evidence/remediation6/sources/L2T4-4.txt), [`Circular-3917.txt`](evidence/remediation6/sources/Circular-3917.txt) |
| C-29 | 3/3 | `D-P3-29`. El art. 155 identifica un D.F.L. de 2005 publicado en 2006. No acredita el 2006-01-01 como fecha del instrumento. Sin constancia del 2026-12-10 para la consulta de L3T1-9.txt. | `D-P4-29`. Las tres citas respaldan el plazo, las continuadas y la interrupción por gestiones útiles. Ninguna contiene la regla de caso fortuito o fuerza mayor. Esta figura en el Compendio después del tramo citado. [`dfl1-2006-art155.txt`](evidence/remediation8/sources/dfl1-2006-art155.txt), [`compendio-l3t1-8-circular.txt`](evidence/remediation7/sources/compendio-l3t1-8-circular.txt), [`L3T1-9.txt`](evidence/remediation6/sources/L3T1-9.txt) |
| C-30 | 3/3 | `D-P3-30`. Los extractos del D.S. 3 carecen de respaldo para instrumento (1984-01-04), versión y vigencia (ambas 1984-05-28). | `D-P4-30`. Ninguna cita incluye los dos días hábiles del independiente. El art. 11 sí lo dice en una oración posterior a la citada. Tampoco se ancla en las citas la calificación del soporte como papel. [`ds3-arts-11-13-24-25-39.txt`](evidence/remediation8/sources/ds3-arts-11-13-24-25-39.txt) |
| C-31 | 4/4 | `D-P3-31`. Los extractos del D.S. 3 carecen de respaldo para instrumento (1984-01-04), versión y vigencia (ambas 1984-05-28). | `D-P4-31`. El fragmento atribuye la extensión a exámenes y el plazo de tres días a la Isapre. Sus respectivas citas empiezan después de esos antecedentes. El enunciado también omite el estudio especial que condiciona la ampliación por otros siete días. [`ds3-arts-11-13-24-25-39.txt`](evidence/remediation8/sources/ds3-arts-11-13-24-25-39.txt) |
| C-32 | 1/1 | `D-P3-32`. Los extractos del D.S. 3 carecen de respaldo para instrumento (1984-01-04), versión y vigencia (ambas 1984-05-28). Sin constancia del 2026-12-10 para la consulta de ds3-art19.txt. | `D-P4-32`. La cita obliga al empleador o al trabajador independiente a completar el formulario. «Quien la tramitó» amplía el sujeto de esa obligación. El plazo y el reinicio del cómputo sí están citados. [`ds3-art19.txt`](evidence/remediation7/sources/ds3-art19.txt) |
| C-33 | 1/1 | `D-P3-33`. Los extractos del D.F.L. 44 carecen de respaldo para instrumento (1978-06-01), versión y vigencia (ambas 1978-07-24). | El enunciado queda cubierto por la cita. [`dfl44-arts-4-15-17.txt`](evidence/remediation8/sources/dfl44-arts-4-15-17.txt) |

## Reproducción desde la raíz del checkout

Se usaron Node v24.19.0 y Python 3.13.12.

```bash
node --experimental-strip-types --input-type=module - <<'NODE'
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const hash = path => createHash("sha256").update(readFileSync(path)).digest("hex");
const registry = JSON.parse(readFileSync("src/domain/editorial/licenciaMedicaClosedClaims.json", "utf8"));
const signed = JSON.parse(readFileSync("docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json", "utf8"));
console.log(JSON.stringify({
  registry: hash("src/domain/editorial/licenciaMedicaClosedClaims.json"),
  signed: hash("docs/editorial/audits/licencia-medica-20261209/21-closed-claims.json"),
  signoff: hash("docs/editorial/audits/licencia-medica-20261209/23-phase1-scope-signoff.json"),
  sameClaims: JSON.stringify(registry.claims) === JSON.stringify(signed.claims),
  counts: registry.claims.reduce((acc, c) => (acc[c.status] = (acc[c.status] || 0) + 1, acc), {}),
}, null, 2));
NODE
```

#### Salida registrada

```json
{
  "registry": "a7be1329cc99a3275a4a361fb818315e7896c9aee9f7ae1d263b6d0d3a81829b",
  "signed": "728f37a0e0a702d416199af5cc6b6f07e58ffa805a2dc7e734644b4a3d123a40",
  "signoff": "1a5673f5f921e5ac56fa4eee23f7a35d728e4b56a1de39bb09b48bea6714cda5",
  "sameClaims": true,
  "counts": {
    "proven": 32,
    "out_of_scope": 3,
    "not_proven": 2
  }
}
```

La comprobación adicional verifica unicidad, igualdad de estados, el enlace de la firma al snapshot y coincidencia literal tras decodificar entidades HTML y colapsar espacios y saltos de línea. También imprime los campos en `null` y la ausencia de nota de consulta para orientar la revisión de fechas. Las fechas normativas exactas y el entailment se revisan sobre los extractos.

```bash
python3 - <<'PYTHON'
from collections import Counter
from hashlib import sha256
from html import unescape
import json
from pathlib import Path

root = Path("docs/editorial/audits/licencia-medica-20261209")
p = Path("src/domain/editorial/licenciaMedicaClosedClaims.json")
registry = json.loads(p.read_text())
snapshot = root / "21-closed-claims.json"
signed = json.loads(snapshot.read_text())
signoff = json.loads((root / "23-phase1-scope-signoff.json").read_text())
hash_snapshot = sha256(snapshot.read_bytes()).hexdigest()
assert registry["signedSnapshot"] == signoff["registry"] == str(snapshot)
assert registry["signedHash"] == signoff["registrySha256"] == hash_snapshot
assert signoff["decision"] == "APROBADO"
left, right = [
    {c["id"]: c["status"] for c in obj["claims"]} for obj in (registry, signed)
]
assert len(registry["claims"]) == len(signed["claims"]) == len(left) == len(right) == 37
assert left == right
counts = Counter(left.values())
assert (counts["proven"], counts["not_proven"], counts["out_of_scope"]) == (
    signoff["proven"], signoff["notProven"], signoff["outOfScope"]
)
normalize = lambda value: " ".join(unescape(value).split())
total = 0
files = set()
nulls = Counter()
missing_notes = []
for c in registry["claims"]:
    if c["status"] != "proven":
        continue
    assert c["sources"], c["id"]
    for field in ("instrumentDate", "versionDate", "validityDate", "consultedAt"):
        assert field in c, (c["id"], field)
        if c[field] is None:
            nulls[field] += 1
    lacks_note = False
    for source in c["sources"]:
        path = Path(source["file"])
        excerpt = path.read_text()
        quote = normalize(source["quote"])
        assert quote and quote in normalize(excerpt), (c["id"], str(path))
        lacks_note |= f'consultado el {c["consultedAt"]}' not in excerpt
        files.add(path)
        total += 1
    if lacks_note:
        missing_notes.append(c["id"])
    print(f'{c["id"]} {len(c["sources"])}/{len(c["sources"])}')
print(f"citas={total} archivos={len(files)}")
print(f"instrumento_null={nulls['instrumentDate']} version_null={nulls['versionDate']}")
print(f"claims_con_algun_extracto_sin_nota_de_consulta={len(missing_notes)}")
PYTHON
```

Salida agregada, con los resultados por claim en la tabla anterior.

```text
citas=50 archivos=24
instrumento_null=11 version_null=13
claims_con_algun_extracto_sin_nota_de_consulta=21
```

### Recálculo independiente de C-22

Se recalcularon los netos y el promedio con `Decimal` usando las remuneraciones, tasas de AFP, umbrales y supuesto de contrato del extracto. Se aplicó salud al 7 %, que reproduce las tres deducciones del extracto, y se verificó que cada neto queda bajo su umbral. Se redondeó al peso al final. El recálculo se circunscribe a los parámetros del ejemplo.

```bash
python3 - <<'PYTHON'
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
import re

p = Path("docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources")
text = (p / "recalculate-example.out.txt").read_text()
amounts = tuple(map(Decimal, re.findall(r"bruto=(\d+)", text.split("AFP Provida")[0])))
thresholds = tuple(map(Decimal, re.findall(r"umbral=([\d.]+)", text.split("AFP Provida")[0])))
pension_rates = [(name, Decimal(rate) / 100) for name, rate in re.findall(r"AFP (\w+) \((\d+\.\d+)%\)", text)]
for name, rate in pension_rates:
    nets = tuple(amount * (1 - rate - Decimal("0.07")) for amount in amounts)
    assert all(net < threshold for net, threshold in zip(nets, thresholds))
    average = sum(nets) / len(nets)
    daily = average / 30
    rounded = daily.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    assert f"{name} diario_al_peso={rounded}" in text.splitlines()[-1]
    print(name, "netos=", ",".join(map(str, nets)), "promedio=", average, "diario=", daily, "al_peso=", rounded)
afc = amounts[-1] * Decimal("0.006") / 30
assert f"AFC_diaria={afc:.2f}" in text.splitlines()[-1]
print(f"AFC_diaria={afc:.2f}")
PYTHON
```

#### Salida registrada

```text
Uno netos= 660320.0000,701590.0000,742860.0000 promedio= 701590.0000 diario= 23386.33333333333333333333333 al_peso= 23386
Provida netos= 652400.0000,693175.0000,733950.0000 promedio= 693175.0000 diario= 23105.83333333333333333333333 al_peso= 23106
AFC_diaria=180.00
```
