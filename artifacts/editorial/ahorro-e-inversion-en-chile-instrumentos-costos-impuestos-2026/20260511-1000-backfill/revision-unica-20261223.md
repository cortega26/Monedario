# Revisión única · PR #937 · fix/ahorro-ejemplo-retorno-neto

- SHA revisado: `8f6f14eb6102e33e5397b00887ede7180b62f3a5` · base: `origin/main` `6ed51479`
- Fecha: 2026-12-23 · Norma: ADR-20261223 (puntos 3 y 4) y NORMA_YMYL.md de `origin/main`
- **Veredicto: PASS.** Sin bloqueos (`defects`: ninguno). No sustituye la firma humana ni la autorización de publicación.

## Método e independencia

Soy un **subagente lanzado por la sesión autora, con instrucciones redactadas por ella**. No recibí su conversación ni su razonamiento (sí las instrucciones y memoria del proyecto y algunos mensajes del usuario a la coordinadora). El propietario debe decidir si esto satisface el punto 1 del ADR. Modelo declarado: claude-sonnet-5-6, misma familia que el autor; consulté el asesor del cliente. Revisé el diff completo y la guía completa en una copia limpia (`/tmp/claude-1000/revision-unica/937`). No modifiqué código, no publiqué nada en GitHub ni marqué compuertas.

## Comandos

```
git diff origin/main...8f6f14eb ; git merge-tree --write-tree origin/main 8f6f14eb
pnpm install --frozen-lockfile --prefer-offline ; pnpm run build ; pnpm run check:ci ; pnpm run check:correcciones
# check:ci se detiene en timeliness; las puertas siguientes se ejecutaron una a una
grep en src/, public/, context/ y dist/ de «5,0 %», «150.000», «6,4»
node /tmp/claude-1000/revision-unica/scripts/smoke.cjs <worktree> <guía> /correcciones/
gh pr checks 937
```

## Hallazgos

| Comprobación | Resultado |
|---|---|
| 6,4 % − 1,0 % = 5,4 %; $3.000.000 × 5,4 % = $162.000 | correcto |
| $3.000.000 × 6,0 % = $180.000; el título «6,4% pierde contra 6,0%» | sigue siendo cierto |
| «en ambos casos para todo el plazo» (8 meses) | resuelve la ambigüedad anual o del período |
| Entrada de corrección: `wrong[]` contra main y `fixed[]` contra el PR | coinciden |
| El mismo ejemplo en otras páginas, llms o JSON-LD | sin repeticiones con las cifras antiguas |
| Impuestos, plazos, tarifas o tasas nuevos | ninguno (ejemplo hipotético calculado) |
| build ; check:correcciones | exit 0 ; 46 entradas válidas |
| Pruebas | 2387 superadas, 1 omitida |
| check:ci local | **exit 1** en `check:editorial-timeliness` (guía de bancos, ajena al PR); falla igual en `origin/main`. Las puertas posteriores pasan una a una |
| CI en GitHub | sin fallos (hay trabajos omitidos) |
| Navegador, 1280 y 390 px | guía sin errores de consola ni desborde |
| Fusión | limpia con main; conflicto con #902 en `correcciones.json` |

## Observaciones (no bloquean)

- `updatedDate` pasa a 2026-12-23, pero la nota «Revisión editorial 2026-10-19», «Revisado el: 2026-10-19» y `validAsOf` no cambian (NORMA §1.1, punto 9). No es un dato falso: la revisión general fue en octubre. Conviene añadir una nota de revisión parcial.
- La opción A dice «costos menores» y da neto igual a bruto (6,0 %): supone costo cero sin declararlo. Es anterior y no invierte la conclusión.
- /correcciones/: Enter recarga y borra el filtro (la CSP bloquea el `onsubmit`) y hay desborde a 390 px. Ambos anteriores. **Para decisión del propietario:** no lo trato como bloqueo porque el PR agrega una entrada al registro, no corrige esa página, y el filtro en vivo funciona; si se considera «página que el PR corrige», afectaría a este PR y a #902.
- NORMA §1.1 punto 9 figura como MUST; la trato como observación por el punto 4 del ADR, que también mantiene la NORMA.
- Integración: si #902 se integra antes, resolver el conflicto de `correcciones.json` conservando ambas entradas. #902 además deja en verde la puerta de timeliness.

## Límites

- No audité las demás afirmaciones ni fuentes de la guía (ajenas al cambio).
- No comprobé producción ni ejecuté las pruebas a11y o de privacidad en local.
- Este informe está en una ruta ignorada por Git.
- El traslado a un `05-math-audit.md` en la carpeta de la ejecución (punto 6 del ADR) queda pendiente.
