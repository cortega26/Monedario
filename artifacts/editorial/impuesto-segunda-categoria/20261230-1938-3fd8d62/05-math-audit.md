# Revisión independiente 05 + 06 · IUSC · PR #1004

Producto `3fd8d62fc2dfe88b5d6fdc72367185b804a88ca8`. Sesión nueva OpenAI Codex GPT-6, /root/independent_review, 30 de diciembre de 2026, sin conversación ni razonamiento del autor y sin participación en la implementación. Antes de examinar los datos, `pwd`, `git status --short --branch`, `git rev-parse HEAD` y `git worktree list` acreditaron copia limpia, única y en HEAD separado en `/tmp/mon-review-jM8073`. Solo redacté este informe.

Aplico ADR-20261223 integrado en #936. Revisé con `git show HEAD` y `git diff HEAD~ HEAD -- src/pages` la corrección publicada de presentación, enlaces y registro público. El motor permanece intacto. Revisé las repeticiones con `rg '13,5 UTM|982[.]827|988[.]72|39[.]313|39[.]549' src`.

## Contraste primario y resultados

Consulta directa al SII el 30 de diciembre de 2026. Contrasté la columna UTM y las ocho filas MENSUAL de renta líquida imponible por mes, distinguiendo factor marginal de tasa efectiva y excluyendo tablas de otras periodicidades.

- [Diciembre, UTM](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm) de $72.802, coherente con el snapshot del 1 de diciembre. [IUSC diciembre](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm) muestra «$ 982.827,00 | Exento» y el siguiente tramo desde $982.827,01.
- [Enero, UTM](https://www.sii.cl/valores_y_fechas/utm/utm2027.htm) de $73.239 para la prueba de cambio de año. [IUSC enero](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2027.htm) muestra «$ 988.726,50 | Exento» y el siguiente tramo desde $988.726,51. Redondear a $988.727 incluiría indebidamente ese peso entero en el tramo exento.

Las siete rebajas verificadas, en orden de factores 4%, 8%, 13,5%, 23%, 30,4%, 35% y 40%, en CLP, fueron

| Mes | 4% | 8% | 13,5% | 23% | 30,4% | 35% | 40% |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dic | 39.313,08 | 126.675,48 | 326.880,98 | 811.014,28 | 1.295.875,60 | 1.697.742,64 | 2.826.173,64 |
| Ene | 39.549,06 | 127.435,86 | 328.843,11 | 815.882,46 | 1.303.654,20 | 1.707.933,48 | 2.843.137,98 |

Recalculé por suma del impuesto de cada porción de renta con enteros, sin recurrencia de rebajas. En el inicio de cada tramo resté el impuesto acumulado al producto de la base por el factor. Coincidieron 16 filas con las tablas oficiales y 32 casos del motor en cero, cada corte y un centavo por encima. Verifiqué visualmente en la salida los dos meses, ambos límites exentos y las cuatro URL abiertas arriba. Node 24.19.0 completó sin errores.

```bash
TZ=America/Santiago node --input-type=module <<'JS'
import {buildSecondCategoryTaxBrackets as rows,calculateSecondCategoryTax as tax} from './src/domain/taxation/TaxEngine.ts';
import {formatTaxTableAmount as fmt,secondCategoryPeriod as period} from './src/utils/secondCategoryPresentation.ts';
import assert from 'node:assert/strict';
for(const [date,u] of [['2026-12-01',72802],['2027-01-01',73239]]){
 console.log(period(date));
 const ends=[0,135,300,500,700,900,1200,3100].map(k=>k*u*10), rates=[0,40,80,135,230,304,350,400];
 const due=x=>rates.reduce((s,r,i)=>s+r*Math.max(0,Math.min(x,ends[i+1]??x)-ends[i]),0);
 rows(u).forEach(({upperLimit,deduction,rate},i)=>{
 const cents=(ends[i]*rates[i]-due(ends[i]))/1000;
 assert.equal(rate*1000,rates[i]);
 assert.equal(upperLimit*100,ends[i+1]??Infinity);
 assert.equal(fmt(deduction),'$'+Math.floor(cents/100).toLocaleString('es-CL')+','+String(cents%100).padStart(2,'0'));
 console.log(rate,fmt(upperLimit),fmt(deduction));
 for(const x of [ends[i],ends[i]+1]){
 const a=tax({utm:u,taxableIncome:x/100});
 assert.equal(a.marginalRate*1000,rates[x===ends[i]&&i?i-1:i]);
 assert(Math.abs(a.taxAmount-due(x)/100000)<1e-7);
 }
 });
}
JS
```

## Cumplimiento y hallazgos

El título, descripción, JSON-LD, FAQ, cabecera y tabla usan el período de la UTM. La FAQ y el texto visible comparten el límite. Los enlaces apuntan al ejercicio correcto. La tabla y el resaltado conservan los límites superiores inclusivos. El ejemplo fechado de sueldo-imponible-chile.md mantiene el límite correcto de diciembre. El registro precision-tabla-impuesto-segunda-categoria identifica alcance, referencias y prevención. Sin tasas nuevas ni promesas de resultado individual. La revisión funcional cubrió el motor y formateador ejecutados y el cableado por inspección, sin navegador, build ni CI propios.

Observación fuera de defects según ADR §2–4. La frase previa en impuesto-segunda-categoria.astro L418 sobre la suma de tramos inferiores ya pagados explica mal la rebaja. En el primer tramo afecto no se pagó impuesto anterior y aun así se restan $39.313,08 en diciembre. La rebaja compensa el exceso de aplicar el factor marginal a toda la base. El PR conserva ese texto y la fórmula correcta. Conviene tratarlo en una corrección editorial aparte.

defects: []

Sin bloqueos en el alcance. El dictamen no sustituye CI, firma humana ni autorización de publicación.

Verdict: PASS
