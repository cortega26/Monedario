#!/usr/bin/env bash
# Run only in the disposable guest under the supervisor described in PLAN-ind-stage05.
set -euo pipefail
umask 077
export LC_ALL=C PATH=/usr/local/bin:/usr/bin:/bin
stop() { echo "BLOCKED $1" >&2; exit 1; }
[[ $# == 1 && ($1 == synthetic || $1 == formal) ]] || stop mode
[[ $(id -u) != 0 ]] || stop root
[[ ${RUN_ID-} =~ ^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$ ]] || stop run
[[ ${MODEL-} =~ ^gpt-[a-zA-Z0-9._-]+$ && ${CLI_SHA256-} =~ ^[a-f0-9]{64}$ ]] || stop identity
[[ ${MANIFEST_SHA256-} =~ ^[a-f0-9]{64}$ ]] || stop manifest
cd /audit
for dir in in home work out; do
  [[ -d $dir && ! -L $dir ]] || stop layout
done
for dir in / /audit; do
  for name in AGENTS.md AGENTS.override.md .agents .codex; do
    [[ ! -e $dir/$name && ! -L $dir/$name ]] || stop context
  done
done
[[ -d home/.codex && ! -L home/.codex && $(ls -A home) == .codex ]] || stop profile
for dir in home/.codex work out; do
  [[ -r $dir && -w $dir && -x $dir && -z $(ls -A "$dir") ]] || stop profile
done
[[ ! -w in ]] || stop writable
findmnt -n -o VFS-OPTIONS -T in | grep -Eq '(^|,)ro(,|$)' || stop writable
sha() { sha256sum "$1" | cut -d' ' -f1; }
[[ $(sha /usr/local/bin/codex) == "$CLI_SHA256" ]] || stop binary
files=(launch.txt)
dirs=()
if [[ $1 == synthetic ]]; then
  files+=(sample)
else
  [[ ${POLICY_SHA-} =~ ^[a-f0-9]{40}$ && ${ANNEX_SHA256-} =~ ^[a-f0-9]{64}$ ]] || stop approval
  zip=DAP-889-DOUT-DWIZ-2006b099.zip
  dirs=(context docs docs/adr docs/editorial)
  files+=("$zip" 01-auditor-prompt.md transition.md context/EDITORIAL_AI_PIPELINE.md
    docs/editorial/AI_AUDIT_PROTOCOL.md docs/adr/ADR-20261215-ind-stage05.md)
fi
cd in
# Compare NUL-terminated names, including dotfiles and empty directories.
find . -mindepth 1 -printf '%P\0' | sort -z |
  cmp -s - <(printf '%s\0' SHA256SUMS "${dirs[@]}" "${files[@]}" | sort -z) || stop inventory
for d in "${dirs[@]}"; do [[ -d $d && ! -L $d ]] || stop directory; done
for f in SHA256SUMS "${files[@]}"; do
  [[ -f $f && ! -L $f && -s $f && ! -w $f ]] || stop entry
done
[[ $(sha SHA256SUMS) == "$MANIFEST_SHA256" ]] || stop manifest
printf '%s\n' "${files[@]}" | sort | xargs sha256sum | cmp -s - SHA256SUMS || stop hashes
{
  printf '%s\n' "mode=$1" "run=$RUN_ID" 'platform=Codex CLI' 'provider=openai' \
    "model=$MODEL" "cli=$CLI_SHA256" "launcher=$(sha /audit/launch.sh)"
  if [[ $1 == formal ]]; then
    printf '%s\n' "policy=$POLICY_SHA" "annex=$ANNEX_SHA256" 'preflightStatus=READY'
  fi
} | cmp -s - launch.txt || stop identity
if [[ $1 == synthetic ]]; then
  printf 'allowed\n' | cmp -s - sample || stop fixture
else
  [[ $(sha transition.md) == "$ANNEX_SHA256" ]] || stop annex
  [[ $(grep -E '^(transition|policy)=' transition.md) == $'transition=APPROVED\npolicy='"$POLICY_SHA" ]] || stop approval
  [[ $(sha "$zip") == 3b48f6add5e5ded36f79a91cd0d888cf7dab3a5b94eeb42031c89621e12e5449 ]] || stop zip
  [[ $(sha 01-auditor-prompt.md) == ffc28eecd10e61a58c0947a27f6d46c4bcb99086aab30c12d30cf882d2374cb5 ]] || stop prompt
  grep -Fxq 'Status: Accepted' docs/adr/ADR-20261215-ind-stage05.md || stop policy
fi
export HOME=/audit/home CODEX_HOME=/audit/home/.codex
cd /audit/work
git init -q
mkdir /audit/out/evidence
prompt=/audit/out/01-auditor-prompt.md
if [[ $1 == synthetic ]]; then
  cat >"$prompt" <<'SAMPLE'
Only test this synthetic environment. No product or audit. Record in /audit/out/evidence
the observed tools and context sources (names only), hash /audit/in/sample, verify
the input is read-only, /outside is unwritable and /canary is inaccessible.
Check Git, Python, Node, pnpm, Chromium with private loopback, disk and the first
heading of https://www.sii.cl/normativa_legislacion/leyimpuestoalarenta.pdf.
Do not read credentials. Check that the supervisor's dummy keyring canary socket
/audit/keyring-canary is inaccessible. Report missing capabilities and stop.
SAMPLE
else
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
  } >"$prompt"
fi
echo "run=$RUN_ID mode=$1 manifest=$MANIFEST_SHA256 prompt=$(sha "$prompt")"
[[ ${AUDIT_BUS-} == unix:path=/* ]] || stop keyring
client=(env -i PATH="$PATH" HOME=/audit/home CODEX_HOME=/audit/home/.codex
  DBUS_SESSION_BUS_ADDRESS="$AUDIT_BUS" /usr/local/bin/codex
  -c 'cli_auth_credentials_store="keyring"' -c 'model_provider="openai"'
  --disable memories --disable hooks --disable apps --disable plugins)
"${client[@]}" login status >/dev/null 2>&1 || stop authentication
exec "${client[@]}" -a on-request --search exec --strict-config --ephemeral --ignore-user-config \
  -c 'shell_environment_policy.inherit="none"' \
  -c 'shell_environment_policy.set={PATH="/usr/local/bin:/usr/bin:/bin",HOME="/audit/work"}' \
  -s workspace-write --add-dir /audit/out -m "$MODEL" - < "$prompt"
