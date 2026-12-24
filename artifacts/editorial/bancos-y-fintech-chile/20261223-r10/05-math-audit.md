# Revisión única · PR #902 · fix/bancos-vigencia-20261217

- SHA revisado: `3e6f48ef54f424d054abe0c43adc67b2c8a1fe8f` · base: `origin/main` `6ed51479` · última 05: `fe429287` (FAIL, R11)
- Fecha: 2026-12-23 · Norma: ADR-20261223 (puntos 3 y 4) y NORMA_YMYL.md de `origin/main` (incluye §2.5)
- **Veredicto: PASS.** Sin bloqueos (`defects`: ninguno). No sustituye la firma humana ni la autorización de publicación.

## Método e independencia

- Soy un **subagente lanzado por la sesión autora, con instrucciones redactadas por ella**. El ADR pide una sesión nueva sin la conversación ni el razonamiento del autor: recibí el encargo, las instrucciones y la memoria del proyecto y algunos mensajes del usuario a la sesión coordinadora, no la conversación ni el razonamiento del autor. Corresponde al propietario decidir si esto satisface el punto 1.
- Modelo declarado por el cliente: claude-sonnet-5-6 (misma familia que el autor). Consulté el asesor del cliente (un modelo revisor) para planificar y cerrar.
- Copias limpias en `/tmp/claude-1000/revision-unica/{902,937,main}`. No modifiqué código, no hice commit, push, fusiones ni comentarios, y no marqué compuertas.
- Parto de R11 (fe429287) para los archivos sin cambios: **no repetí sus 128 afirmaciones**. Revisé el diff `fe429287..3e6f48ef` completo, el diff de contenido contra `origin/main` y una muestra de fuentes propia.

## Comandos

```
git fetch origin; git diff fe429287..3e6f48ef; git diff origin/main...3e6f48ef
git merge-tree --write-tree origin/main 3e6f48ef        # y 3e6f48ef contra 8f6f14eb
pnpm install --frozen-lockfile --prefer-offline
pnpm run build ; pnpm run check:ci ; pnpm run check:correcciones ; node scripts/check-postbuild.mjs <copia de dist>
curl -sS -L <fuente>   (agente por defecto) ; pdftotext
node /tmp/claude-1000/revision-unica/scripts/smoke.cjs <worktree> <rutas>   # Chromium, 1280 y 390 px, CSP de dist/_headers
python3 -I /tmp/claude-1000/revision-unica/sweep.py     # barrido de dist (HTML, txt, md)
gh pr checks 902
```

## Resultados

| Comprobación | Resultado |
|---|---|
| build | exit 0 |
| check:ci | exit 0; 2438 pruebas superadas, 1 omitida |
| check:correcciones | 57 entradas válidas |
| CI en GitHub | sin fallos (hay trabajos omitidos) |
| Fusión con main | limpia. **Con #937: conflicto en `src/data/correcciones.json`** |
| Rutas y slugs | sin cambios de rutas; sin cambios en `src/domain` ni `src/application` |
| Compuertas 07 | el diff no marca ningún `[x]`; el 07 de R10 sigue `BLOCKED` |
| Navegador, 11 páginas | sin errores de consola salvo /correcciones/ (ver O5) |
| Cuestionario | ausente en main (0 controles); presente en el PR; 32 combinaciones con resultado |

## Correcciones posteriores a fe429287 (hallazgos de R11 con los puntos 3 y 4)

| ID R11 | ¿Bloquea según ADR 3 y 4? | Estado y comprobación |
|---|---|---|
| D46 | No: omitir un registro no es dato falso, cálculo, atribución, función ni tarifa sin fuente | Además corregido. Entradas `renta-fija-fondos-de-deuda` y `ahorro-emergencia-afirmaciones-sin-respaldo`: `wrong[]` coincide con main y `fixed[]` con 3e6f48ef. CMF 518 respalda la «rentabilidad fija y conocida» de instrumentos de deuda mantenidos al vencimiento |
| D47 | No: es una orientación, no un impuesto, plazo, tarifa ni tasa | Además corregido: «el reparto depende de cada caso» y «No es obligatoria», sin atribución (§2.5) |
| D45 | No: es cobertura de pruebas; el cuestionario funciona | Además mejorado: `no-unresolved-islands` falla (rc=1) con el marcador sin resolver en una copia de `dist` y pasa sobre `dist` original. No cubre otros modos de rotura |
| D2 | No | Límite: BCN respondió 401 a la página y, en un segundo intento, al servicio XML de leychile.cl |
| D9 | No | Comprobación en producción, posterior a la publicación |
| D15 | No | Límite de custodia: UF 0,05 + IVA, Metro y reajuste anual solo constan en captura del operador |
| D48 | No (ajeno al contenido) | Una búsqueda mía con `grep -rl` sobre `902-r11/05` recorrió la entrega-06 y devolvió `c.html` como coincidencia. No leí el archivo ni lo uso como evidencia |

## Control de cumplimiento contra origin/main

**Impuestos, plazos, tarifas y tasas agregados o modificados.** Todos tienen fuente primaria enlazada en la página (los párrafos de cajeros, compras internacionales y cartola no llevan enlace propio; la página de BancoEstado está enlazada en otras secciones):

| Dato | Fuente citada | Contraste propio |
|---|---|---|
| Aviso de 30 días corridos; retiro hasta 30 UF; 6 giros sin perder intereses y 4 sin perder reajuste | CMF Educa 27325 | descargada, coincide |
| Intereses de DAP afectos a IGC con montos exentos | SII 001.140.2738 | descargada, coincide |
| NCG 502 desde 03-02-2024; NCG 514 del 03-07-2024 | PDF de la CMF | descargados, coinciden |
| 36 meses (dos referencias); 5-18 y 20-30 meses | NCG 569 | descargada, coincide |
| Finanzas abiertas previstas para julio de 2027 | comunicado CMF | descargado, coincide |
| $300 y $100; 1,9 % con mínimo US$0,5; $1.000; $4.900; gratuidad de transferencias desde 15-04-2026 | BancoEstado y ChileAtiende | ChileAtiende descargada ($300, $100, $1.000, $4.900, 1,9 %, US$0,5); BancoEstado, copias del propietario de R11 |
| Duplicado de cartola: UF 0,05 + IVA; reposición en Centros de Tarjetas del Metro; reajuste de tarifas | BancoEstado, CuentaRUT | leídos por mí en `902-r11/05/control/entrega-04/BE02x3.png`: preguntas frecuentes de la página CuentaRUT (encabezado y pie de BancoEstado; la imagen no muestra la URL). Custodia del operador, no del propietario (D15) |
| Registro y autorización de asesoría; bancos y aseguradoras sin inscripción | CMF Educa 48194, trámite CMF | descargadas, coinciden |
| Ley 21.521: fechas y arts. 5, 7 y 23 | BCN | **no contrastada por mí (401)**; descansa en la extracción heredada que R11 declara |

- Orientaciones (3 a 6 meses, tres o más, 5-10 %, 50/30/20, horizonte del cuestionario): presentadas como referencia que depende del caso, sin atribución a una institución (§2.5).
- Reforma y calendario: la guía separa aprobado, vigencia e implementación y advierte que julio de 2027 es una previsión.
- Repeticiones: el barrido del texto visible y de los 801 bloques JSON-LD de `dist` (excluida /correcciones/) no encontró los hechos retirados en otras superficies.

## Observaciones (no bloquean)

- **O5, para decisión explícita del propietario.** En /correcciones/, el `onsubmit="return false;"` queda bloqueado por la CSP: el filtro en vivo funciona, pero al pulsar Enter la página recarga y se pierde el filtro (conteo vuelve a 57). Ocurre igual en main (45). Lo considero fuera del punto 3 porque el PR agrega entradas al registro y no corrige esa página, y la búsqueda sigue operativa. Si el propietario entiende que /correcciones/ es «una página que el PR corrige», sería un bloqueo; el arreglo es pequeño.
- Desborde a 390 px: /correcciones/ (581 px) y la tabla de la guía de inversión (437 px). Igual en main; el contenido sigue accesible con desplazamiento.
- O3: la entrada tributaria dice que la respuesta publicada iba «sin citar una fuente»; mencionaba el art. 59 LIR, sin enlace. Imprecisión de redacción: conviene «sin enlazar una fuente».
- NORMA §5.4 («debe») y §1.1 punto 9 (MUST) siguen vigentes según el ADR; trato sus incumplimientos menores como observaciones por el punto 4.
- Sin entrada de corrección: «puede valer 20% menos» pasó a «puede valer bastante menos», y se quitó que el DAP rinde algo más que la cuenta vista (NORMA §5.4).
- La respuesta «¿Puedo rescatar un DAP antes del vencimiento?» ya no contesta la pregunta; solo remite al contrato.
- O4: las cajas de vigencia (fondo, inversión) conservan fechas anteriores; las notas de revisión parcial lo matizan.
- O1: el cálculo erróneo de la guía de instrumentos, enlazada desde el cuestionario, lo corrige #937, no este PR.
- O2 (calculadora DAP), O6 (riesgo de renta fija antes del vencimiento) y O7 (arriendo 40-50 %): ajenas al cambio; O2 sin verificar.
- Vigencia: el 07 de R10 indica que la cadencia de la guía de bancos vence el 2026-12-28. En main, `check:editorial-timeliness` ya falla por esa guía (vencimiento 2026-12-14); con este PR pasa.
- Orden de integración: el segundo de #902 y #937 deberá resolver `correcciones.json` (conservar ambas entradas, orden descendente por fecha).

## Límites

- No rehíce R11 ni la verificación del texto de la ley. No intenté descargar BancoEstado ni imité navegadores.
- No ejecuté las pruebas a11y o de privacidad de Playwright en local, ni comprobé producción, ni normas CMF posteriores.
- No vi capturas de pantalla: la superficie visual se midió por DOM.
- Los informes están en una ruta ignorada por Git (`.gitignore:20`): no quedan versionados hasta trasladarlos.
- El ADR pide registrar un `05-math-audit.md` en la carpeta de la ejecución; el encargo pidió este archivo. Ese traslado queda pendiente.
