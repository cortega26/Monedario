import {createRequire} from 'node:module'
const {chromium}=createRequire(process.cwd()+'/package.json')('./node_modules/.pnpm/playwright@1.65.1/node_modules/playwright')
const browser=await chromium.launch()
try{
const p=await browser.newPage({locale:'es-CL'})
await p.route('**/*',r=>new URL(r.request().url()).origin==='http://127.0.0.1:48451'?r.continue():r.abort())
await p.goto('http://127.0.0.1:48451/calculadoras/deposito-a-plazo/')
await p.evaluate(()=>document.addEventListener('calculator:result',e=>window.s=e.detail.summaryText))
for(const [amount,days,rate] of [[638750,180,1.13],[2555000,393,44.05],[1,1,.01],[9007199254740991,1095,50],[9007199254740992,90,5],[100000,-1,5],[100000,90,-1],[100000,90,4.5],[100000,90,0],[1825000,1,0.21],[638750,180,1.13],[638750,180,1.13]]){
await p.evaluate(()=>window.s=null)
for(const [i,x] of [amount,days,rate].entries())await p.locator('#'+['monto-dap','plazo-dias','tasa-tir'][i]).fill(String(x))
await p.click('#calcBtn')
console.log(JSON.stringify({amount,days,rate,...await p.evaluate(()=>({summary:window.s,output:document.querySelector('#resultado-contenido').innerText,error:document.querySelector('#calc-error').innerText}))}))
}
if(await p.locator('#scenario-save').count()){
for (const value of ['638750','2555000']){
 for (const [id,v] of Object.entries({'monto-dap':value,'plazo-dias':value==='638750'?'180':'393','tasa-tir':value==='638750'?'1.13':'44.05'}))await p.locator('#'+id).fill(v)
 await p.click('#calcBtn')
 await p.click('#scenario-save',{timeout:2500})
 await p.locator('#scenario-name-input').fill(value)
 await p.locator('#scenario-name-input').press('Enter')
}
await p.click('#scenario-compare-toggle',{timeout:2500})
console.error(await p.locator('#scenario-compare').innerText())
}
}finally{await browser.close()}
