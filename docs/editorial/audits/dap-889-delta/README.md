# DAP 889 · Remediación para etapa 05

Estado Draft. El dictamen histórico FAIL permanece vigente. Sin firma ni dictamen nuevo. Quien realizó la remediación en esta conversación no puede intervenir como auditor del nuevo SHA. Se requiere una instancia nueva y aislada con evidencia conforme al ADR de independencia.

Producto anterior `12e53545c7cc4fe299d40db904ff5334f5328279`. Entrega anterior `8c13e5c7de2abb6df242e10e94ca6292dd5d7427`. Producto corregido `99f6b6a19f1f0f37c1994f5d6173b5a8fce180c9`. Gobernanza `612921e6f2534f0e0fd03efbfbb75e470ef2a704`. ZIP de MathAudit original SHA-256 `fa3f67d2ca82be3c5218fd10bc4e730bceb326ae766a63426aaab681e0771161`. No se sobrescribe el expediente 20261213-1345-dap ni se renuevan sus fechas.

## Control de cambios

| Hallazgo | Causa | Cambio | Prueba y evidencia |
|---|---|---|---|
| D1 · E1 | Producto binario deja 3559,5 bajo el empate | Numerador BigInt, redondeo positivo al final | 638750 / 180 / 1,13 → $3.560, saldo $642.310. Filas 1, 11, 12 de old.txt y new.txt |
| D1 · E2 | El mismo residuo afecta el saldo y el resumen | Mismas unidades exactas para todos los destinos | 2555000 / 393 / 44,05 → $1.211.816 y $3.766.816. Fila 2 y archivos .scenarios |
| D1 · coordinador | 10,499999999999998 en vez de 21/2 | Misma solución, sin nuevo defecto | 1825000 / 1 / 0,21 → $11 y $1.825.011. Fila 10 |
| D2 · E4 | Entero seguro de entrada con salida fuera de precisión | Saldo y resta en fracciones, presentación es-CL sin pasar por Number | Filas 4 y 8. Saldo $22.517.998.136.852.478 y delta absoluto $22.517.998.136.751.368 |
| D3 · M | Índice estático anterior a la edición | Solo ruta del simulador, 13 de diciembre | TermDepositSurfaces, WebApplication y sitemap en dates.txt |
| D4 · TEA | Anualización lineal devolvía la entrada | Equivalencia compuesta por log1p y expm1. Tasa simple en annualRatePercent | B1 8,1622504695…%, inversión del factor y control 365 días en CalculateTermDeposit.test.ts |
| A1 documental | El registro N-D3 no identifica expresamente la ubicación | Se conserva el original y se aclara aquí | La pregunta literal está en el artículo. Ambas FAQ actuales tratan reinversión |

Los archivos de resultados se encuentran en evidence/. El test rojo incluye llamadas al nuevo contrato ausente en el producto anterior. La reproducción numérica previa independiente del contrato está en old.jsonl y old.txt. El campo numérico legado finalAmount no representa todos los pesos de E4. Los consumidores monetarios deben usar depositUnits y formatDepositCLP según ADR-20261213-dap-precision. Los campos Number continúan siendo aproximaciones. No comparar el extremo convirtiendo BigInt a Number. El formateador general y shared/financialConstants no ofrecen aritmética racional. La diferencia conserva su base sin redondear. El cambio compartido solo extrae el constructor visual de la insignia.

## Cobertura y reauditoría solicitada

Revisión diferencial como orden de trabajo bajo AI_AUDIT_PROTOCOL §§1–5 y pipeline §9, sin exención de ninguna comprobación obligatoria. Ejecutar íntegramente 01-auditor-prompt.md con el borrador y la investigación originales. Registrar el resultado en un expediente nuevo. El dictamen previo solo identifica hipótesis. Si no se acredita independencia, cobertura o equivalencia, ampliar al alcance íntegro de la etapa 05.

- 31 filas editoriales sin cambio de texto o supuestos. IDs 1, 2, 3, 14, 15, 16, 16b, 17, 18, 22–25, S5a, 4–12, 13a, 13b, 20, 21, X7, NOM, REAL, FISC. Revalidar vigencia de fuentes, cálculos y correspondencia del ejemplo con B1.
- 25 vectores previamente verificados expuestos al motor o la UI. B1–B19, E3, E5–E9. Repetir también E8 tras E4 por propagación. El criterio de validez de interfaz es más estricto que el de la función pura.
- Cinco controles transversales X1, X2, X5, X6 y X8 a repetir. El texto del artículo, RSS/LLMS y las 19 capturas originales coinciden byte a byte. La única diferencia del extracto de calculadora es dateModified. Se revisaron cuerpo, metadatos, datos estructurados y FAQ, catálogo y LLM, guía y relacionados, motor y tests. No se evalúan otras piezas.
- Recalcular por separado E1, E2, E4, M y TEA, y agregar el vector del coordinador. Los IDs de claims-impact.json proceden del JSON original. No trasladar estados de aprobación.

## Reproducción desde la raíz

Usar Node 22.24.0, pnpm 11.7.0, Chromium de Playwright y Python 3.13 con BeautifulSoup y PyYAML. Copiar esta carpeta a un directorio temporal para evitar modificar las evidencias. El ejemplo usa el checkout de entrega con src, tests y fechas idénticos al producto.

```bash
set -eu
D=$(mktemp -d)
cp docs/editorial/audits/dap-889-delta/{run.sh,ui.mjs,check.py} "$D/"
P=artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap
pnpm install --frozen-lockfile
pnpm run check:ci
URLCHECK_PORT=48573 pnpm run build
bash "$D/run.sh" new
bash "$P/capture.sh" "$D/candidate"
python3 "$D/check.py" "$D/candidate/browser.jsonl"
git diff 12e53545c7cc4fe299d40db904ff5334f5328279 99f6b6a19f1f0f37c1994f5d6173b5a8fce180c9 -- src tests context/page-lastmod-index.json
```

Repetir run.sh con argumento old en el build del producto anterior para observar las discrepancias. En el ZIP de entrega se incluyen ambos diffs, el original de auditoría y capturas. Para rollback revertir el commit de producto en una rama aislada y mantener el bloqueo. Sin publicación ni cambio de puertas.
