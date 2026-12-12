import {it,expect} from "vitest";
import {execFileSync} from "node:child_process";
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {resolve} from "node:path";

it("checks producer bytes on hits and repairs only known build tokens on misses",()=>{
const cwd=mkdtempSync(tmpdir()+"/handoff-");
try{
const env={...process.env,GIT_DIR:execFileSync("git",["rev-parse","--absolute-git-dir"],{encoding:"utf8"}).trim(),GITHUB_SHA:execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),GITHUB_RUN_ID:"1",GITHUB_RUN_ATTEMPT:"1",DIST_PROOF:""};
function run(mode:string){
return execFileSync(process.execPath,[resolve("scripts/ci-dist-handoff.mjs"),mode],{cwd,env,encoding:"utf8",stdio:"pipe"});
}
for(const path of ["dist/api","dist/uf-hoy","dist/.well-known","src/infrastructure/economic"])mkdirSync(resolve(cwd,path),{recursive:true});
const put=(file:string,value:string)=>writeFileSync(resolve(cwd,file),value);
for(const path of ["pnpm-lock.yaml","astro.config.ts","src/infrastructure/economic/economic-parameters.snapshot.json","dist/.well-known/api-catalog"])put(path,"original");
put("dist/sw.js",'const CACHE = "monedario-abc"');
put("dist/api/indicadores-hoy.json",'{"generatedAt":"2026-01-01"}');
put("dist/uf-hoy/index.html",'<linearGradient id="ufgabc"/>');
env.DIST_PROOF=run("produce");
run("verify");
put("dist/sw.js",'const CACHE = "monedario-xyz"');
expect(()=>run("verify")).toThrow();
run("recover");
run("verify");
env.GITHUB_RUN_ATTEMPT="2";
expect(()=>run("recover")).toThrow();
env.GITHUB_RUN_ATTEMPT="1";
put("dist/.well-known/api-catalog","changed");
expect(()=>run("recover")).toThrow();
}finally{rmSync(cwd,{recursive:true,force:true})}
});
