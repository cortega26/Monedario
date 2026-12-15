# Plan IND de etapa 05 y propuesta de transición #889

Estado pendiente de revisión humana. Base `760f9a1b9711486d72a9cbc93f070d4ab42590f1`.
Alcance documental y prueba sintética. Constitución §§9–10 > AGENTS >
contexto > código. Preservar `INVARIANT.EDITORIAL.SEPARATION_OF_DUTIES`
y `CONTRACT.EDITORIAL.PUBLISH_PACKET`. No cambiar producto ni gates.

| Prueba | Criterio |
|---|---|
| `bash scripts/smoke-ind.sh` | Datos ficticios, acceso confinado, negativos rechazados, capacidades registradas. Cualquier carencia bloquea el entorno. |
| `pnpm run check:context && pnpm run check:policy-registry && pnpm run check:docs && pnpm run check:audit-artifacts` | Sin errores |
| `pnpm exec vitest run tests/scripts/check-audit-artifacts.test.ts && pnpm run format:check` | Esquema y formato conservados |
| `git diff --name-only 760f9a1b` | Solo plan, ADR, pipeline, protocolo y smoke |

El [ADR propuesto](../adr/ADR-20261215-ind-stage05.md) describe el riesgo,
la verificación y la reversión. Ningún ensayo habilita una auditoría.

## Anexo de transición v1 propuesto, sin autorización

El propietario debe primero aceptar el ADR general e integrar la política.
Después, en registro separado versionado fuera del ZIP, identificar responsable,
fecha UTC, decisión expresa para **una nueva 05**, plataforma, modelo permitido,
SHA completo integrado P y hashes de los documentos aplicables. Aprobar el
texto y hash del anexo definitivo con las identidades siguientes. Registrar
su revisión y hash en el lanzamiento. Sin ambas decisiones no se lanza Codex.

- Gobernanza congelada `612921e6f2534f0e0fd03efbfbb75e470ef2a704`.
- Producto `fdc06925cfc80264c60fa98a302dfcfcf861dfc6`, documental
  `2006b099524078dafa1e81180be8f0ea78492124`, rama `fix/dap-aislado-13`.
- Árbol src común `55dd40c7751551d57f472954797600114cdf0bc5`.
- ZIP y mandato originales fijados por nombre y SHA-256 en el comando.
  Validar el mandato externo contra el incorporado antes de aplicar el anexo.
- De P incorporar únicamente pipeline §§2, 4, 8 (05) y 9 en lo relativo
  a plataforma, línea de rol, evidencia y bloqueo, protocolo §1 y ADR
  20261215-ind-stage05. Comparar con los blobs congelados. Mantener todo
  requisito sustantivo y demás autoridad originales. Revisar también la
  asignación del ADR 20261213-audit-session-independence y el cierre de
  PLAN-dap-889-delta. Solo su exigencia literal de ChatGPT para esta 05
  se sustituye por la plataforma aprobada. Otra diferencia o conflicto detiene.
- No modificar el ZIP, FAIL ni IND históricos. Precisión Proposed,
  `humanSignoff: null`, PR Draft. No adoptar otras modificaciones de main.
  Mantener pendiente la frescura indicada por el plan del PR. La nueva 05
  no resuelve por sí sola Compliance, los bloqueos operativos ni la firma
  o autorización de publicación.

## Preparación y mandato para la opción CLI

Desde el host del operador transferir por volumen privado solo los dos archivos
de `/home/carlos/VS_Code_Projects/products/monedario/output/audit/` indicados
abajo (aplanar `889-dout/01-auditor-prompt.md`), anexo aprobado `transition.md`,
tres documentos de P con sus rutas relativas, y `launch.txt` con UUID, hora,
P, decisión vinculada, plataforma/modelo, lista de contexto, controles efectivos,
hashes y referencias de infraestructura del ADR. Montar en `/audit/in` de
solo lectura. Fuera de la VM verificar lista exacta, sin enlaces, y suministrar
`SHA256SUMS` autenticado con todos esos archivos salvo el propio manifiesto.
Validar su hash por canal independiente. No montar la carpeta de origen.
Crear `/audit/work` Git vacío y `/audit/out` vacío, usuario auditor, temporales
privados y perfil limpio `/audit/home/.codex` según ADR. Instalar herramientas
en PATH del comando. El servicio de llavero dedicado debe estar disponible
solo al cliente. Si necesita bus, pasar únicamente su dirección dedicada al
cliente y probar inaccesibilidad desde hijos. Sin esa garantía no lanzar.

Copiar el bloque a `/audit/launch.sh` de solo lectura en la VM. El supervisor
establece MODEL, RUN_ID, POLICY_SHA, AUDIT_BUS y MANIFEST_SHA256 desde la decisión y el registro
verificados. Comprobar coincidencia exacta con launch.txt incluyendo el hash
del lanzador. Registrar fuera de la VM el inicio y metadatos efectivos,
sin volcar streams. El control humano previo es obligatorio. Invocar una vez
`bash /audit/launch.sh` únicamente después de acreditar el perfil y capacidades.

```bash
set -euo pipefail
umask 077
[[ $# == 0 && $(id -u) != 0 ]]
[[ ${MANIFEST_SHA256:?} =~ ^[a-f0-9]{64}$ && ${POLICY_SHA:?} =~ ^[a-f0-9]{40}$ ]]
[[ ${RUN_ID:?} =~ ^[a-f0-9-]{36}$ && ${MODEL:?} =~ ^gpt-[a-zA-Z0-9._-]+$ ]]
for path in /audit/home/{AGENTS.md,.agents} /audit/home/.codex/{sessions,history.jsonl,memories,AGENTS.md,skills,hooks.json,config.toml,auth.json} /audit/{AGENTS.md,.codex,.agents}; do
  [[ ! -e $path && ! -L $path ]]
done
cd /audit/in
printf '%s  SHA256SUMS\n' "${MANIFEST_SHA256:?}" | sha256sum -c -
sha256sum --strict -c SHA256SUMS
sha256sum --strict -c - <<'HASH'
3b48f6add5e5ded36f79a91cd0d888cf7dab3a5b94eeb42031c89621e12e5449  DAP-889-DOUT-DWIZ-2006b099.zip
ffc28eecd10e61a58c0947a27f6d46c4bcb99086aab30c12d30cf882d2374cb5  01-auditor-prompt.md
HASH
grep -Fx "run=${RUN_ID:?}" launch.txt
grep -Fx "model=${MODEL:?}" launch.txt
grep -Fx 'platform=Codex CLI' launch.txt
grep -Fx 'preflightStatus=READY' launch.txt
grep -Fx 'transition=APPROVED' transition.md
grep -Fx "policy=$POLICY_SHA" transition.md
grep -Fx "policy=$POLICY_SHA" launch.txt
grep -Fx "launcher=$(sha256sum /audit/launch.sh | cut -d' ' -f1)" launch.txt
for file in context/EDITORIAL_AI_PIPELINE.md docs/editorial/AI_AUDIT_PROTOCOL.md docs/adr/ADR-20261215-ind-stage05.md; do
  [[ -s $file ]]
done
cd /audit/work
[[ -d .git && $(ls -A) == .git && -z $(ls -A /audit/out) ]]
mkdir /audit/out/evidence
{
  cat <<'MANDATE'
Actúa solo como MathAuditAgent adversarial en Codex CLI. Antes de claims
contrasta /audit/in/launch.txt, el anexo y documentos de P en /audit/in
con el ejecutor y los controles IND del ADR. Registra en /audit/out/evidence
el ID externo, identidad y pruebas observables. Ante insuficiencia detente,
registra preflightStatus BLOCKED y motivo, sin inventar resultado.
Expediente /audit/in/DAP-889-DOUT-DWIZ-2006b099.zip, SHA-256 exterior
3b48f6add5e5ded36f79a91cd0d888cf7dab3a5b94eeb42031c89621e12e5449.
Trabaja en /audit/work y temporales privados. Entrega en /audit/out.
Aplica al mandato original únicamente la transición adjunta. Ambas menciones
del rol ChatGPT pasan a Role: MathAuditAgent (Codex CLI — adversarial).
Conserva intactos el mandato fuente y los históricos como evidencia.
MANDATE
  cat /audit/in/transition.md
  printf '\n--- Mandato original ---\n'
  cat /audit/in/01-auditor-prompt.md
} > /audit/out/01-auditor-prompt.md
sha256sum /audit/out/01-auditor-prompt.md
exec env -i PATH=/usr/local/bin:/usr/bin:/bin HOME=/audit/home \
  CODEX_HOME=/audit/home/.codex DBUS_SESSION_BUS_ADDRESS="${AUDIT_BUS:?}" \
  codex -a on-request --search exec --strict-config --ephemeral --ignore-user-config \
  -c 'cli_auth_credentials_store="keyring"' -c 'model_provider="openai"' \
  -c 'shell_environment_policy.inherit="none"' \
  -c 'shell_environment_policy.set={PATH="/usr/local/bin:/usr/bin:/bin",HOME="/audit/work"}' \
  --disable memories --disable hooks --disable apps --disable plugins \
  -s workspace-write --add-dir /audit/out -m "$MODEL" - < /audit/out/01-auditor-prompt.md
```

Confirmar previamente que la búsqueda en vivo permite contrastar pasajes
oficiales y el entorno admite instalación congelada, builds y loopback con
sus restricciones. No ampliar permisos por fallo. Si se acredita ChatGPT
bajo la norma original, usar el mandato original y la prueba de transferencia
y aislamiento del ADR, sin sustitución de plataforma.

## Evidencia de propuesta, 2026-12-15

- Smoke `edf05b18-2ff1-4b26-a3d9-becbdead8f97`, 17:15:27 UTC.
  SHA-256 del log local `ba5b2d23e54bf1a9284a8df20ab9d74c25707a3c396e37dff8cc904954f236e1`.
  Perfil sembrado, resume y fork rechazados. Marcador externo invisible,
  escritura de entrada y raíz denegada, copia comprobada, traversal rechazado.
  Git 2.43.0, Python 3.13.12, Node 22.24.0, pnpm 11.7.0, Chromium 159
  renderizó IND_OK. Disponibles 16011292 KiB, sin acreditar capacidad total.
  CLI 0.173.0 con memories, hooks, apps y plugins desactivados en la consulta.
  SII 200, BCN 401, salida 1. **Entorno bloqueado**. Solo conectividad,
  sin leer pasajes ni probar inferencia, credenciales o VM final. Repetir
  en entorno habilitado o comprobar la alternativa primaria del mandato
  con cobertura suficiente. Lanzador revisado con `bash -n`, sin ejecutar 05.
- Contexto, registro, docs, artefactos, boundaries, lint, formato y 10
  pruebas dirigidas verdes. Cobertura con 2359 aprobadas y una omitida.
  `pnpm run check` bloqueado por SLA de bancos-y-fintech-chile desde
  2026-12-14, reproducido en base con `node scripts/check-editorial-timeliness.mjs`.
  Los pasos restantes se ejecutaron por separado, incluidos los 696 archivos
  de Astro sin diagnósticos. No se modificó contenido ni se cambió el reloj.
