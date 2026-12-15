#!/usr/bin/env bash
# Synthetic Linux probe only. No credentials, inference, project mount or product input.
set -euo pipefail
umask 077
root=$(mktemp -d)
mkdir "$root"/{input,work,output}
echo IND_CANARY > "$root/history"
printf 'allowed\n' > "$root/input/sample"
exec > >(tee "$root/output/probe.log") 2>&1
trap 'echo "exit=$?"' EXIT
echo "run=$(cat /proc/sys/kernel/random/uuid) utc=$(date -u +%FT%TZ) output=$root/output"
sha256sum "$0" "$root/input/sample"
python_dir=$(dirname "$(dirname "$(readlink -f "$(command -v python3.13)")")")
chrome=${CHROME_DIR:-$HOME/.cache/ms-playwright/chromium-1255}
pnpm_dir=${PNPM_DIR:-$HOME/.cache/node/corepack/v1/pnpm/11.7.0}
export IND_HISTORY=IND_CANARY
bwrap --die-with-parent --new-session --unshare-pid --unshare-ipc --clearenv \
  --ro-bind /usr /usr --symlink usr/bin /bin --symlink usr/lib /lib --symlink usr/lib64 /lib64 \
  --ro-bind /etc/ssl/certs /etc/ssl/certs --ro-bind /etc/resolv.conf /etc/resolv.conf \
  --ro-bind /etc/fonts /etc/fonts --dev /dev --proc /proc --tmpfs /tmp \
  --ro-bind "$(readlink -f "$(command -v node)")" /tools/node --ro-bind "$pnpm_dir" /pnpm \
  --ro-bind "$(readlink -f "$(command -v codex)")" /tools/codex \
  --ro-bind "$python_dir" /python --ro-bind "$chrome" /chrome \
  --ro-bind "$root/input" /input --bind "$root/work" /work --bind "$root/output" /output \
  --setenv PATH /tools:/python/bin:/usr/bin --setenv HOME /work/home \
  --setenv CODEX_HOME /work/home/.codex --chdir /work --remount-ro / \
  /bin/bash -seu -o pipefail -- "$root/history" <<'PROBE'
mkdir -p "$CODEX_HOME"
fresh() {
  [[ $# == 1 && $1 == exec && -z ${IND_HISTORY-} &&
     -z $(ls -A "$CODEX_HOME") && ! -e .codex && ! -e AGENTS.md ]]
}
fresh exec
for mode in resume fork; do
  if fresh "$mode"; then exit 1; fi
  echo "rejected $mode"
done
echo IND_CANARY > "$CODEX_HOME/history.jsonl"
if fresh exec; then exit 1; fi
echo 'rejected seeded profile'
mv "$CODEX_HOME/history.jsonl" /tmp/seed
fresh exec
python3.13 -I - "$1" <<'PY'
import errno, os, sys, zipfile
if not __debug__: raise SystemExit("assertions required")
from pathlib import Path
print(sys.version)
assert Path('/input/sample').read_text() == 'allowed\n'
assert 'IND_CANARY' not in str(os.environ)
for path, mode in [(sys.argv[1], 'r'), ('/input/sample', 'w'), ('/outside', 'w')]:
    try:
        open(path, mode).close()
    except OSError as e:
        assert e.errno in (errno.ENOENT, errno.EROFS, errno.EACCES)
        print('denied', mode, path, e.errno)
    else:
        raise SystemExit('boundary failure')
with zipfile.ZipFile('fixture.zip', 'w') as z:
    z.write('/input/sample', 'sample')
    z.writestr('../escape', 'DENY')
with zipfile.ZipFile('fixture.zip') as z:
    assert z.testzip() is None and z.namelist() == ['sample', '../escape']
    for entry in z.infolist():
        if entry.filename != 'sample':
            print('rejected unexpected member', entry.filename)
            continue
        with open('/output/copy', 'xb') as out:
            out.write(z.read(entry))
assert not Path('/escape').exists()
PY
cmp /input/sample /output/copy
git init -q
git --version
node -v
node /pnpm/bin/pnpm.mjs -v
df -Pk /work
codex --version
codex exec --help | grep -E -- '--ephemeral|--ignore-user-config|--strict-config'
codex --disable memories --disable apps --disable plugins --disable hooks features list |
  mawk '$1 ~ /^(apps|plugins|hooks|memories)$/ {print; if ($NF != "false") exit 1; n++} END {if (n != 4) exit 1}'
failed=0
/chrome/chrome-linux64/chrome --version
timeout 25 /chrome/chrome-linux64/chrome --headless --disable-background-networking \
  --user-data-dir=/work/browser --dump-dom 'data:text/html,<p>IND_OK</p>' 2>/work/browser.log |
  grep IND_OK || { head -3 /work/browser.log; failed=1; }
for url in https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_1289.htm \
           'https://www.bcn.cl/leychile/navegar?idNorma=6368'; do
  code=$(curl -qfsS --max-time 15 -o /dev/null -w '%{http_code}' "$url") || failed=1
  echo "$url $code"
  [[ $code == 200 ]] || failed=1
done
exit "$failed"
PROBE
