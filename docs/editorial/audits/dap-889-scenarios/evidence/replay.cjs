const fs=require('fs'),{chromium}=require(process.cwd()+'/node_modules/@playwright/test')
;(async()=>{
let b=await chromium.launch()
try{
console.error(b.version())
for(let file of ['artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap/evidence/browser.jsonl','docs/editorial/audits/dap-889-delta/evidence/new.jsonl','extra']){
let p=await b.newPage({locale:'es-CL'})
p.setDefaultTimeout(3500)
await p.route('**/*',r=>{let u=new URL(r.request().url()),path='dist'+u.pathname+(u.pathname.endsWith('/')?'index.html':'');return u.hostname==='localhost'&&fs.existsSync(path)?r.fulfill({path}):r.abort()})
await p.goto('http://localhost/calculadoras/deposito-a-plazo/')
await p.addInitScript(()=>document.addEventListener('calculator:result',e=>window.s=e.detail.summaryText))
await p.evaluate(()=>document.addEventListener('calculator:result',e=>window.s=e.detail.summaryText))
let rows=file==='extra'?[[36500,1,.49],[36500,1,.5],[36500,1,.49],['9007199254740990.6',365,10],[1000000,365,'49.999999999999999'],[1824999,1,.01],[1825000,1,.01],[1825001,1,.01],[9007199254740991,1095,50],[638750,180,1.13]]:fs.readFileSync(file,'utf8').trim().split('\n').map(l=>{let x=JSON.parse(l);return [x.amount,x.days,x.rate]})
async function log(row){console.log(JSON.stringify({row,...await p.evaluate(()=>({summary:window.s,output:document.querySelector('#resultado-contenido').innerText,error:document.querySelector('#calc-error').innerText,inputs:[...document.querySelectorAll('#calculator-form-card input')].map(e=>e.value)}))}))}
for(let row of rows){
await p.evaluate(()=>window.s=null)
for(let [i,v] of row.entries())await p.fill('#'+['monto-dap','plazo-dias','tasa-tir'][i],String(v))
await p.click('#calcBtn');await log(row)
if(file==='extra'&&rows.indexOf(row)>=8){
await p.click('#scenario-save');await p.fill('#scenario-name-input',String(row[0]));await p.press('#scenario-name-input','Enter')
}}
if(file==='extra'){
await p.click('#scenario-compare-toggle');console.error(await p.innerText('#scenario-compare'))
await p.reload()
for(let btn of await p.getByText('Cargar',{exact:true}).all()){await btn.click();await log('restore')}
}
if(file==='extra'){
await p.evaluate(()=>{let k="monedario_scenarios",s=JSON.parse(localStorage[k]),a=s[location.pathname];a[1]=structuredClone(a[0]);a[1].name="Anterior";a[1].summary[1].value="$3.559";localStorage[k]=JSON.stringify(s)})
await p.reload();await p.click("#scenario-compare-toggle");await p.getByText("Cargar",{exact:true}).last().click();console.error((await p.innerText("body")).split("\n").filter(x=>/escenario|Anterior|3.55|3.56|642.3|cargado/i.test(x)))
for(let [field,value] of [['plazo-dias',null],['plazo-dias','1\n0'],['monto-dap','1\r00'],['tasa-tir','4\n9'],['plazo-dias','1.000'],['monto-dap','1.000'],['tasa-tir','1e1']]){
await p.evaluate(([f,v])=>{let k='monedario_scenarios',s=JSON.parse(localStorage[k]),item=s[location.pathname][0];item.inputs={'monto-dap':'638750','plazo-dias':'180','tasa-tir':'1.13'};if(v===null)delete item.inputs[f];else item.inputs[f]=v;localStorage[k]=JSON.stringify(s)},[field,value])
await p.reload()
await p.getByText('Cargar',{exact:true}).last().click()
await p.evaluate(()=>window.s=null)
await p.getByText('Cargar',{exact:true}).first().click()
await log([field,value])
console.error((await p.innerText('body')).split('\n').filter(x=>/rechazado|cargado|plazo debe|tasa anual simple entre|Corrige/.test(x)))
}}
await p.close()
}
}finally{await b.close()}
})()
