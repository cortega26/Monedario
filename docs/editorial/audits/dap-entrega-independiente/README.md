# Entrega independiente de depósitos

Producto evaluable `12e53545c7cc4fe299d40db904ff5334f5328279`. Expediente histórico inalterado `abca9f52b67d369d1dc27ce9eb4e8282061ea784`.
Gobernanza aplicable `612921e6f2534f0e0fd03efbfbb75e470ef2a704` (ADR-20261213-audit-session-independence aceptado).
La entrega se identifica con DELIVERY.json en el ZIP o `git rev-parse HEAD` en el checkout de entrega.
Verificar desde la raíz. El ZIP incluye los insumos de la auditoría. Desde pnpm install se requiere el repositorio completo.

- Entrada única en artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap/. Contiene 01-brief.yaml, 02-research.md, sources.yaml, 02-dossier.md, 03-outline.md, 04-draft.md, defectos.json, evidence/ y scripts. 07 permanece sin firmas. 05 y 06 deben ser producidos por sus respectivos agentes.
- El árbol de producto contiene el código y pruebas indicados en 00-scope.json. Para trabajar sin acceso al repositorio usar el archivo de entrega o exportar las rutas del inventario. Para reconstruir todo el sitio se necesita el checkout completo y el lockfile.
- Usar 01-auditor-prompt.md (pipeline §8, etapa 05) con los dos archivos íntegros del paquete. Aplicar §2 y AI_AUDIT_PROTOCOL §§1–5. Instancia distinta del redactor (Codex, familia GPT de OpenAI), conversación temporal nueva sin historial, estado ni razonamiento del redactor. Preferir otra familia. Con la misma familia acreditar expresamente aislamiento, reimplementación de cálculos y contraste adversarial de fuentes primarias. Registrar modelo, versión, familia, sesión, SHA del producto, método y evidencias. No inventar metadatos ni editar el producto.
- Aplicar R1–R8 y §5 del protocolo completo. El resultado de etapa 05 debe incluir su tabla y veredicto. Registrar también los campos del esquema de §3, con humanSignoff nulo. Generar los totales a partir del JSON mediante counts.py y conservar los desacuerdos. Ninguna instrucción de este paquete encarga la etapa 06.

## Reproducción

Node 22.24.0, pnpm 11.7.0, Python 3.13 con BeautifulSoup y PyYAML para extracción. replay.py y counts.py solo requieren biblioteca estándar. Chromium de Playwright instalado. Reservar puertos locales 48573 y 48451 libres. Desde la raíz, sin escribir sobre las capturas originales.

```bash
set -eu
P=artifacts/editorial/deposito-a-plazo-uf-vs-pesos/20261213-1345-dap
D=docs/editorial/audits/dap-entrega-independiente
sha256sum -c "$D/SHA256SUMS"
cmp "$P/04-draft.md" src/data/blog/deposito-a-plazo-uf-vs-pesos.md
python3 -I "$P/counts.py"
python3 -I "$P/replay.py" | diff -u "$P/evidence/replay.txt" -
pnpm install --frozen-lockfile
pnpm exec vitest run tests/application/CalculateTermDeposit.test.ts tests/application/TermDepositSurfaces.test.ts tests/static-analysis/dap-no-retention-surfaces.test.ts
export URLCHECK_PORT=48573
pnpm run build
EDITORIAL_ENFORCE=1 EDITORIAL_SCOPE=changed EDITORIAL_DIFF_BASE_REF=main pnpm run check:editorial
for gate in check:rss check:routes check:correcciones check:editorial-guard check:toc-i18n check:indexable-url-freeze check:economic-snapshot-freshness check:urls:ci check:frontmatter check:hero-images check:hero-prompts check:ci; do pnpm run "$gate"; done
OUT=$(mktemp -d)
bash "$P/capture.sh" "$OUT/dap"
diff -u "$P/evidence/replay.txt" "$OUT/dap/replay.txt"
```

Para el resumen de etapa 05 usar `python3 -I "$P/counts.py" "$D/02-result.json"` cuando exista. El auditor debe implementar su propia comprobación independiente y verificar la cobertura, sin depender de los valores de replay.py. Las pruebas de antigüedad del snapshot pueden variar con el reloj. No renovar fechas para reproducirlas. Los hashes de dist se registran por separado y no son un contrato de determinismo. Las variantes de páginas y el RSS se preservan como extractos, no como un despliegue.
