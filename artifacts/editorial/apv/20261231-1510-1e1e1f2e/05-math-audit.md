# APV · Revisión única 05 y 06 · PASS

Sesión independiente Codex /root/revision_apv, 2026-12-31, sin conversación del autor. Copia /tmp/apv-31-RAd6d6, rama fix/apv-validacion-formulario, limpia al inicio según git status --short --branch. SHA 1e1e1f2e3aeecd4cfb3cad94aa12a5a1bb15e78d frente al padre 816fb0396f1adfbf216fcb80b4b8e787909b21a0.

Apliqué ADR-20261223 al diff completo de cuatro archivos. Revisé el formulario, la lectura de montos y decimales, la llamada al caso de uso, el registro, el plan y las pruebas. El padre comparaba el imponible con cero al faltar el bruto y trasladaba el porcentaje oculto sin aplicar el máximo. El cambio da prioridad al bruto, limita Isapre al intervalo inclusivo preexistente del control y envía cero en Fonasa. El límite es de interfaz. No cambian fórmulas, tasas legales, fuentes ni hechos fiscales repetidos. La búsqueda en src de los textos modificados solo identificó el registro y APV.

## Evidencia

- git rev-parse HEAD HEAD^, git diff HEAD^ HEAD y git diff --check HEAD^ HEAD. Sin errores de espacios.
- pnpm run check:correcciones pasó con 105 entradas.
- CI=1 pnpm exec playwright test calculator-states.test.ts -g APV --reporter=line quedó bloqueado por SQLite y luego por el puerto 4321 ocupado. Faltaba Chromium 1259. Usé el dist disponible sin reconstruir y Chromium 1260 con los cuerpos de las tres pruebas y su preparación. Pasaron 3/3 con contexto nuevo por caso. Verifiqué prioridad del bruto, recuperación, foco, estados de error y resultado, límites, separadores y equivalencia de Fonasa. Al reutilizar una sola pestaña, la última prueba había comenzado en Isapre tras la anterior y comparaba sistemas distintos. El aislamiento normal eliminó esa interferencia.

Comando alternativo ejecutado desde la raíz de la copia

```bash
python3 -m http.server 17659 -b 127.0.0.1 -d dist >/dev/null 2>&1 & server=$!
trap 'kill "$server"' EXIT
node <<'NODE'
const {chromium,expect}=require('@playwright/test');
(async()=>{const b=await chromium.launch({executablePath:process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell'});try{
const newPage=()=> b.newPage({baseURL:"http://127.0.0.1:17659"});
const ts=require("typescript");const tests=[];let setup;const test=(name,f)=>tests.push([name,f]);test.describe=(name,f)=>f(); test.beforeEach=f=>setup=f;
eval(ts.transpile(require('fs').readFileSync('tests/accessibility/calculator-states.test.ts','utf8').split('\n').slice(547).join('\n'),{target:ts.ScriptTarget.ES2022}));
for(const [name,f] of tests){const page=await newPage();page.setDefaultTimeout(4000);await setup({page});await f({page});console.log(name,'OK')}
}finally{await b.close()}})()
NODE
```

## Hallazgos

defects: []

Veredicto PASS para la corrección según el ADR. La evidencia local no acredita CI, despliegue ni firma humana.
