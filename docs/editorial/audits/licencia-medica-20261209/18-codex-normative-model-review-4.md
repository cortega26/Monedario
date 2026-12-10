## 1. Veredicto del modelo

**`FAIL`** en el commit `7ede45f72cd6765af9e7d3dfdb9779cae6ad8a9a`, bajo `AI_AUDIT_PROTOCOL` v1, R1–R8. La auditoría se realizó en una sesión separada de la implementación. El commit identifica a DeepSeek V4.1 Flash como coautor.

El modelo recoge las decisiones centrales. CC-03 conserva la base de la primera licencia cuando CC-02 reconoce la continuidad. CC-02 distingue recuperar los días de carencia de reliquidar un subsidio que ya se pagó desde el día 1. CC-14 separa las vías Fonasa e Isapre, recoge el evento del art. 47 y permite acudir a la SUSESO tras una resolución negativa. También están presentes el art. 6 de la Ley 19.728, la salida archivada del ejemplo y la constancia del párrafo residual del §8. Los defectos abiertos afectan la aplicación de esas reglas a casos concretos y la evidencia de su vigencia.

## 2. Defectos normativos

Todos los hallazgos de la tabla quedan abiertos y afectan al modelo.

| ID | Severidad | Componente(s) | Descripción | Fuente o evidencia | Corrección sugerida |
|---|---|---|---|---|---|
| M-01 | Alta | CC-08, CC-09, CC-10, CC-11 | El modelo dice que el expediente no acredita la entrada en vigor de la Circular 3.917. La nota 14 del Compendio acredita el **21-07-2026** para la modificación del Libro II. La Circular fija una sola cláusula de vigencia para el instrumento. A la vez, el modelo atribuye a esa Circular reglas de tramitación que su texto no modifica y marca la regla compuesta de CC-10 como probada desde 2006. | [Nota 14 del Compendio](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L2T4-1-4.txt:1), [Circular 3.917, apartados I–III](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/Circular-3917.txt:114), [CC-10.rule](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:2740) | Separar la prescripción legal, las modificaciones de 2026 y las reglas de tramitación preexistentes. Citar la nota 14 como prueba directa para el Libro II y explicitar la inferencia basada en la cláusula única para el Libro III. |
| M-02 | Alta | CC-06 | La relación `CC-06.rel.reposicion` limita la reposición al caso en que COMPIN mantiene el rechazo o la reducción. Su propio componente de destino admite también a la Isapre afectada cuando COMPIN revierte su resolución. | [Relación del modelo](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:1920), [Compendio, Libro II, Título IV, §2](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L2T4-2.txt:1) | Formular la relación en términos de la resolución de COMPIN que afecta a la parte legitimada. Mantener separado el reclamo inicial contra la Isapre. |
| M-03 | Alta | CC-08 | El modelo presenta los antecedentes de la reclamación general como un paquete común. La copia de licencia se exige para soporte papel y los documentos cambian según el reclamante, la afiliación y la causal. Además, la obligación de pago previo corresponde a la institución obligada **cuando ella interpone** la reclamación. El modelo deja abierto si ese requisito afecta también al trabajador. | [Antecedentes y pago previo en el modelo](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:2319), [Compendio, Libro II, Título IV, §4](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L2T4-4.txt:1) | Distinguir los antecedentes por parte, tipo de licencia y causal. Vincular el pago previo a la reclamación presentada por la institución obligada. |
| M-04 | Alta | CC-10, CC-09 | `CC-10.deadline.gestion` reinicia seis meses desde cualquier gestión útil. El §9 acredita la interrupción por gestión oportuna y formula expresamente ese reinicio para el caso de fallas informáticas o administrativas del pagador que impidieron generar el subsidio. CC-09 usa el efecto que la Circular atribuye a la gestión útil para el plazo de reclamación. | [Reinicio en el modelo](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:2823), [Compendio, Libro III, Título I, §9](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L3T1-9.txt:1), [Circular, excepciones a la reclamación](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/Circular-3917.txt:133) | Exigir oportunidad y acreditación de la gestión. Limitar el reinicio al supuesto expresamente respaldado o aportar una fuente general. Conservar por separado los efectos sobre cobro y reclamación. |
| M-05 | Alta | CC-10 | Los cómputos alternativos pierden condiciones que determinan su aplicación. La privación de libertad debe haber impedido cobrar durante el plazo. El cómputo desde el postnatal exige licencias de protección a la maternidad otorgadas sin solución de continuidad antes del descanso, supuesto que el modelo alude sin definir y que su ámbito general excluye. El §9 también contempla licencias posteriores que quedaron sin subsidio por falta de densidad antes de autorizarse la licencia rechazada. | [Condiciones alternativas del modelo](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:2836), [Compendio, Libro III, Título I, §9](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L3T1-9.txt:1) | Asociar cada evento alternativo a sus condiciones. Delimitar el supuesto maternal y cómo convive con la regla de la Circular y el párrafo residual. Incorporar el efecto acreditado sobre las licencias posteriores. |
| M-06 | Alta | CC-04 | El art. 6 está citado, pero `capLegal` enuncia 90 UF como tope y `capCurrent` solo menciona remuneraciones de febrero. La Superintendencia de Pensiones fija **135,2 UF desde el pago de las cotizaciones correspondientes a febrero y por el resto de 2026**. El 1 de febrero identifica el mes de remuneración, mientras que la fecha del instrumento y la del pago son datos diferentes. | [Tope en el modelo](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:1344), [Ley 19.728, art. 6](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/ley19728-arts5-10.txt:51), [Anuncio de la SP](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/sp-topes-2026.txt:3) | Expresar 90 UF como referencia legal reajustable y 135,2 UF como tope operativo para los períodos acreditados. Registrar el período de remuneración, el evento de aplicación y el fin de vigencia. |
| M-07 | Alta | CC-15, CC-03 | CC-15 conserva correctamente la excepción por IPC negativo, pero su condición y su evento se formulan como 12 meses de **serie de licencias**. El art. 18 exige 12 meses de **subsidio devengado ininterrumpidamente**. Una sucesión de licencias con un tramo sin subsidio no satisface por sí sola ese requisito. | [CC-15.condition.continuity](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:3981), [D.F.L. 44, art. 18](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/dfl44-art18.txt:3) | Usar el devengo ininterrumpido como condición y evento anual. Mantener la independencia del diagnóstico para el reajuste y la continuidad reconocida como condición para conservar la primera base. |
| M-08 | Media | CC-01, CC-02, CC-03 | CC-01 y CC-02 incluyen genéricamente a dependientes, mientras que la guía del SIL citada acredita dependientes del sector privado e independientes acogidos a un sistema previsional. CC-03 omite que el período puede incluir otras rentas por las que se cotizó. Para el mínimo con varios empleadores o calidades concurrentes, menciona la suma, pero omite que el derecho al mínimo procede cuando esa suma **no supera** el mínimo. | [Ámbito en la guía SUSESO](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/suseso-sil.txt:7), [Compendio, §3.2](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L3T1-3-excerpt-3.2.txt:1), [Compendio, §5](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L3T1-5.txt:1) | Delimitar el régimen acreditado, incorporar la condición de las rentas cotizadas y expresar el umbral del mínimo para el caso concurrente. |
| M-09 | Media | CC-07 | El evento de los 30 días hábiles coincide con el Compendio, que cuenta desde la presentación de la reposición. La condición adicional afirma que el cómputo comienza al día siguiente de **presentarla**. El art. 25 citado regula el día siguiente a la notificación, publicación o silencio administrativo. Los extractos no acreditan esa extensión a la presentación. | [CC-07.condition.computationStart](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:2122), [Compendio, §2](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/L2T4-2.txt:1), [Ley 19.880, arts. 25 y 59](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/l19880.txt:1) | Mantener la presentación como evento y aportar un anclaje específico si se explicita cómo contar el primer día. |
| M-10 | Media | CC-01–CC-06, CC-12, CC-14, CC-15 | Hay fechas marcadas `proven` con evidencia de otro hecho. Para el art. 47, `2006-03-16` es la fecha de la **versión consultada** del D.S. 3. Para la base de la primera licencia, `2006-05-25` es la fecha del dictamen, que aplica el criterio a subsidios iniciados en 2005. El extracto del art. 18 documenta la publicación de la reforma y una regla transitoria, pero no acredita por sí solo la fecha de inicio de todos sus efectos. El respaldo de la Ley 19.728 tampoco incluye el artículo transitorio que invoca el modelo para acreditar la fecha de vigencia. | [Versión del D.S. 3](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/ds3-art47-version.txt:3), [Dictamen 25245-2006](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/dictamen-25245-2006.txt:1), [Historia del art. 18](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/dfl44-art18-history.txt:3), [Vigencia AFC declarada](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:1266) | Registrar por separado fecha del instrumento o versión, consulta y vigencia de la disposición. Acreditar los inicios declarados o marcarlos como indeterminados sin usar la fecha de consulta como `effectiveFrom`. |
| M-11 | Media | CC-13 | El ejemplo y sus dos resultados son reproducibles a partir de los extractos. La afirmación de que Provida tiene **la comisión más alta** de la tabla vigente excede el extracto, que acredita las tasas de Uno y Provida y califica a Uno como la más baja. La cita que respalda el comando apunta además a un script fuera de los tres directorios autorizados. | [CC-13.command y range](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:3529), [Extracto de comisiones](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/sp-comisiones-2026.txt:3), [Salida archivada](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/recalculate-example.out.txt:1) | Describir dos escenarios de AFP o citar la tabla completa para afirmar el máximo. Para cerrar la trazabilidad dentro del expediente, anclar el comando en la salida autorizada, cuya primera línea lo declara. |
| M-12 | Baja | CC-12 | El plazo del segundo día hábil y su evento coinciden con el art. 19. La regla deja genérica a «la entidad» que recibe y devuelve el formulario. El artículo identifica a la Unidad de Licencias Médicas, la COMPIN o la oficina Isapre correspondiente, y circunscribe el examen a los datos requeridos para resolver. | [CC-12.rule](/tmp/monedario-model-audit4/src/domain/editorial/licenciaMedicaModel.ts:3343), [D.S. 3, art. 19](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/ds3-art19.txt:1) | Identificar los receptores competentes y la condición de que falten datos requeridos que la entidad no pueda completar con sus propios antecedentes. |

## 3. Integridad estructural y reproducción

- **IDs y cobertura.** Verifiqué 15 claims, 143 componentes y 77 aserciones, con IDs únicos. Cada componente aparece en `covers` y las 66 combinaciones declaradas de claim y superficie tienen al menos una aserción. Las 77 mutaciones hicieron fallar su aserción sobre texto sintético construido con los patrones del propio modelo.
- **Plazos y relaciones.** Los 16 `deadline` apuntan a un `startEvent` existente. Las 11 relaciones tienen extremos válidos y el grafo es acíclico. El art. 40 parte de la **recepción del pronunciamiento** de la Isapre. El art. 47 parte de la **fecha del rechazo de cancelación del subsidio o de su pago insuficiente**. La guía administrativa usa otra formulación para este último evento; CC-14 conserva el texto reglamentario. Los defectos de aplicación semántica figuran en la tabla. [Art. 40](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/DS3-art40.txt:1), [art. 47](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/ds3-art47.txt:7), [guía administrativa](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/suseso-ciclo-reclamo.txt:3)
- **Citas.** Todos los componentes y relaciones declaran fuente. De las 42 referencias únicas, 31 citas coincidieron literalmente y 10 coincidieron al normalizar saltos de línea y espacios. La cita del script de CC-13 queda sin verificar por alcance. Las coincidencias acreditan la presencia del texto en los extractos archivados. El respaldo de cada afirmación y de su vigencia se evaluó por separado.
- **Casos de borde.** El recálculo verificó el salto entre 10 y 11 días. En una serie reconocida de `3 + 8` días con los demás requisitos cumplidos, se recuperan los 3 días iniciales que no habían generado pago. En `5 + 5` se mantiene la carencia y en `11 + 1` la primera licencia ya devengó desde el día 1. Ambos vectores de CC-13 coincidieron con la salida archivada. [D.F.L. 44, art. 14](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/dfl44-art14.txt:1), [salida CC-13](/tmp/monedario-model-audit4/docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/recalculate-example.out.txt:5)

<details>
<summary>Comando de reproducción y salida</summary>

Ejecutado desde la raíz del checkout con Node `v24.19.0`.

```bash
node --input-type=module - <<'NODE'
import { readFileSync } from "node:fs";
import { LICENCIA_MEDICA_MODEL as model } from "./src/domain/editorial/licenciaMedicaModel.ts";
const items = key => model.flatMap(c => c[key]);
const [components, relations, assertions] = ["components", "relations", "assertions"].map(items);
const byId = new Map(components.map(c => [c.id, c.kind]));
const ids = [...model, ...components, ...relations, ...assertions].map(x => x.id);
const covered = model.every(c =>
  c.components.every(x => c.assertions.some(a => a.covers.includes(x.id))) &&
  c.surfaces.every(s => c.assertions.some(a => a.surface === s)) &&
  c.assertions.every(a => a.covers.length && c.surfaces.includes(a.surface) &&
    a.covers.every(id => c.components.some(x => x.id === id))));
const mutationFails = a => {
  const base = a.mustInclude.join("\n").toLowerCase();
  const accepts = s => a.mustInclude.every(t => s.includes(t.toLowerCase())) &&
    !(a.mustExclude ?? []).some(t => s.includes(t.toLowerCase()));
  return accepts(base) && !accepts(base.replaceAll(a.mutation.from.toLowerCase(),
    () => a.mutation.to.toLowerCase()));
};
const deadlines = components.filter(c => c.kind === "deadline");
const cycle = (id, path = []) => path.includes(id) ||
  relations.some(r => r.from === id && cycle(r.to, [...path, id]));
const sources = [...new Set([...components, ...relations]
  .flatMap(x => x.sourceRefs.map(r => JSON.stringify(r))))].map(s => JSON.parse(s));
const matches = { literal: 0, normalized: 0, outside: 0, missing: 0 };
const normalize = s => s.normalize("NFC").replace(/\s+/gu, " ").trim();
for (const { file, quote } of sources) {
  if (!/\/remediation[678]\/sources\//.test(file)) { matches.outside++; continue; }
  const source = readFileSync(file, "utf8");
  if (source.includes(quote)) matches.literal++;
  else if (normalize(source).includes(normalize(quote))) matches.normalized++;
  else matches.missing++;
}
process.stdout.write(JSON.stringify({
  ids: new Set(ids).size === ids.length, covered,
  mutations: assertions.filter(mutationFails).length,
  deadlines: deadlines.filter(x => byId.get(x.startEventId) === "startEvent").length,
  relations: relations.filter(r => byId.has(r.from) && byId.has(r.to)).length,
  cycles: components.some(c => cycle(c.id)), matches
}) + "\n");
const gross = [800000, 850000, 900000];
for (const [afp, fee] of [["Uno", 46], ["Provida", 145]]) {
  const net = gross.map(salary => salary * (10000 - 1000 - fee - 700) / 10000);
  const total = net.reduce((a, b) => a + b);
  const roundedDaily = Math.floor((total + 45) / 90);
  process.stdout.write(`${afp} netos ${net} promedio ${total / 3} diario ${total}/90 al_peso ${roundedDaily}\n`);
}
process.stdout.write(`AFC_diaria ${gross[2] * 6 / (1000 * 30)}\n`);
NODE
```

```text
{"ids":true,"covered":true,"mutations":77,"deadlines":16,"relations":11,"cycles":false,"matches":{"literal":31,"normalized":10,"outside":1,"missing":0}}
Uno netos 660320,701590,742860 promedio 701590 diario 2104770/90 al_peso 23386
Provida netos 652400,693175,733950 promedio 693175 diario 2079525/90 al_peso 23106
AFC_diaria 180
```

</details>

## 4. Alcance y estado del checkout

El artículo, `articleLead`, la FAQ, el asistente, su página y `correcciones.json` quedaron fuera de la revisión. Las comprobaciones de cobertura se limitaron a las declaraciones internas del modelo. El `02-result.json` histórico y N4/#860 quedaron fuera del análisis. No modifiqué archivos y confirmé que el árbol de trabajo seguía limpio. El veredicto corresponde a la fase 1. La revisión de las superficies y la firma humana siguen siendo pasos distintos.

