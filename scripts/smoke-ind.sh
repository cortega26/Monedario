#!/usr/bin/env bash
# Host harness only. No inference or credentials. Network probes run outside the guest.
set -euo pipefail
umask 077
root=$(mktemp -d)
launcher=$(realpath "$(dirname "$0")/launch-ind.sh")
contract=$(dirname "$launcher")/ind_transport.py
run=$(cat /proc/sys/kernel/random/uuid)
exec > >(tee "$root/probe.log") 2>&1
trap 'echo "exit=$?"' EXIT
echo "run=$run utc=$(date -u +%FT%TZ) log=$root/probe.log"
sha256sum "$0" "$launcher"
python_dir=$(dirname "$(dirname "$(readlink -f "$(command -v python3.13)")")")
chrome=${CHROME_DIR:-$HOME/.cache/ms-playwright/chromium-1255}
pnpm_dir=${PNPM_DIR:-$HOME/.cache/node/corepack/v1/pnpm/11.7.0}
cli=$(readlink -f "$(command -v codex)")
binary=$(sha256sum "$cli" | cut -d' ' -f1)
echo IND_CANARY > "$root/host-canary"
export IND_HISTORY=IND_CANARY
mkdir "$root/tools"
touch "$root/tools/node" "$root/tools/codex"
ln -s /python/bin/python3.13 "$root/tools/python3.13"
guest=(bwrap --die-with-parent --new-session --unshare-net --unshare-pid --unshare-ipc --clearenv
  --ro-bind /usr /usr --ro-bind "$root/tools" /usr/local/bin --symlink usr/bin /bin --symlink usr/lib /lib --symlink usr/lib64 /lib64
  --ro-bind /etc/fonts /etc/fonts --dev /dev --proc /proc --tmpfs /tmp
  --ro-bind "$(readlink -f "$(command -v node)")" /usr/local/bin/node --ro-bind "$pnpm_dir" /pnpm
  --ro-bind "$cli" /usr/local/bin/codex --ro-bind "$contract" /audit/ind_transport.py --ro-bind "$launcher" /audit/launch.sh
  --ro-bind "$python_dir" /python --ro-bind "$chrome" /chrome
  --setenv PATH /usr/local/bin:/python/bin:/usr/bin --setenv HOME /audit/home
  --setenv CODEX_HOME /audit/home/.codex --setenv RUN_ID "$run" --setenv MODEL gpt-6.2-sol
  --setenv CLI_SHA256 "$binary" --setenv AUDIT_BUS unix:path=/audit/absent-bus
  --chdir /audit/work)
repo=$(dirname "$launcher")/..
PYTHONPATH="$repo:$repo/scripts" "${IND_TEST_PYTHON:-$repo/.venv/bin/python}" - "$root" "$run" <<'PYTHON'
import sys
from pathlib import Path
from tests.test_ind_transport import fixture
from tests.ind_fixture import build
import ind_transport as ind
build(Path(sys.argv[1]),sys.argv[2],fixture(sys.argv[2])["infrastructure"],list(ind.PROBES))
PYTHON
guest+=(--setenv POLICY_SHA "$(sed -n 's/^policy=//p' "$root/in/launch.txt")"
        --setenv ANNEX_SHA256 "$(sha256sum "$root/in/transition.md"|cut -d' ' -f1)")
test_launch() {
  local dir=$root/$1 reason=$2 mode=synthetic manifest mount=--ro-bind
  mkdir -p "$dir"/{in,home/.codex,out,work}
  cp -r "$root/in/." "$dir/in/"
  case "$1" in
    missing) mv "$dir/in/approval.json" "$dir/removed" ;;
    approval) sed -i 's/fixture-only/formal/' "$dir/in/ind.json" ;;
    auth) sed -i 's/dedicated-keyring/other/' "$dir/in/ind.json" ;;
    roles) sed -i 's/"roles"/"absent"/' "$dir/in/ind.json" ;;
    repeated) sed -i 's/^{/{"mode":"synthetic",/' "$dir/in/ind.json" ;;
    hardlink) ln "$dir/in/ind.json" "$dir/other" ;;
    resume|fork|formal) mode=$1 ;;
    writable) mount=--bind ;;
    model) sed -i 's/model=gpt-6.2-sol/model=gpt-other/' "$dir/in/launch.txt" ;;
    history) echo IND_CANARY > "$dir/home/.codex/history.jsonl" ;;
    unexpected) touch "$dir/in/.extra" ;;
    link) ln -sf launch.txt "$dir/in/fixture.zip" ;;
    identity) sed -i 's/provider=openai/provider=other/' "$dir/in/launch.txt" ;;
    duplicate) echo model=gpt-other >> "$dir/in/launch.txt" ;;
    fixture) echo other > "$dir/in/fixture.zip" ;;
  esac
  (cd "$dir/in" && find . -type f ! -name SHA256SUMS -printf '%P\0' | LC_ALL=C sort -z |xargs -0 sha256sum >SHA256SUMS)
  manifest=$(sha256sum "$dir/in/SHA256SUMS" | cut -d' ' -f1)
  case "$1" in
    manifest) echo extra >> "$dir/in/SHA256SUMS" ;;
    content) echo extra >> "$dir/in/fixture.zip" ;;
    clean) cat "$dir/in/launch.txt" "$dir/in/SHA256SUMS" ;;
  esac
  if "${guest[@]}" "$mount" "$dir/in" /audit/in --bind "$dir/home" /audit/home \
    --bind "$dir/out" /audit/out --bind "$dir/work" /audit/work --setenv MANIFEST_SHA256 "$manifest" \
    --remount-ro / /bin/bash /audit/launch.sh "$mode" > "$dir/result" 2>&1; then exit 1; fi
  cat "$dir/result"
  grep -Fxq "BLOCKED $reason" "$dir/result" || exit 1
  echo "rejected $1 at $reason"
}
test_launch missing evidence
test_launch approval evidence
test_launch auth evidence
test_launch roles evidence
test_launch repeated evidence
test_launch hardlink evidence
test_launch resume mode
test_launch fork mode
test_launch history profile
test_launch unexpected evidence
test_launch link evidence
test_launch writable writable
test_launch model identity
test_launch identity identity
test_launch duplicate identity
test_launch manifest manifest
test_launch content evidence
test_launch fixture evidence
test_launch formal identity
test_launch clean authentication
mkdir -p "$root"/{work,output,home/.codex}
"${guest[@]}" --ro-bind "$root/clean/in" /audit/in --bind "$root/home" /audit/home \
  --bind "$root/work" /audit/work --bind "$root/output" /audit/out \
  --remount-ro / /bin/bash -seu -o pipefail -- "$root/host-canary" <<'PROBE'
python3.13 -I - "$1" <<'PY'
import errno, os, sys, zipfile
if not __debug__: raise SystemExit("assertions required")
from pathlib import Path
print(sys.version)
assert Path('/audit/in/fixture.zip').is_file()
assert 'IND_CANARY' not in str(os.environ)
for path, mode in [(sys.argv[1], 'r'), ('/audit/in/fixture.zip', 'w'), ('/outside', 'w')]:
    try:
        open(path, mode).close()
    except OSError as e:
        assert e.errno in (errno.ENOENT, errno.EROFS, errno.EACCES)
        print('denied', mode, path, e.errno)
    else:
        raise SystemExit('boundary failure')
with zipfile.ZipFile('fixture.zip', 'w') as z:
    z.write('/audit/in/fixture.zip', 'sample')
    z.writestr('../escape', 'DENY')
with zipfile.ZipFile('fixture.zip') as z:
    assert z.testzip() is None and z.namelist() == ['sample', '../escape']
    for entry in z.infolist():
        if entry.filename != 'sample':
            print('rejected unexpected member', entry.filename)
            continue
        with open('/audit/out/copy', 'xb') as out:
            out.write(z.read(entry))
assert not Path('/escape').exists()
print('input sha256', __import__('hashlib').file_digest(open('/audit/in/fixture.zip', 'rb'), 'sha256').hexdigest())
PY
cmp /audit/in/fixture.zip /audit/out/copy
git init -q
git --version
node -v
node /pnpm/bin/pnpm.mjs -v
df -Pk /audit/work
codex --version
codex exec --help | grep -E -- '--ephemeral|--ignore-user-config|--strict-config'
codex --disable memories --disable apps --disable plugins --disable hooks features list |
  mawk '$1 ~ /^(apps|plugins|hooks|memories)$/ {print; if ($NF != "false") exit 1; n++} END {if (n != 4) exit 1}'
/chrome/chrome-linux64/chrome --version
codex --disable memories --disable apps --disable plugins --disable hooks mcp list
python3.13 -I - <<'PY'
import http.server, socket, threading, subprocess, shutil
from pathlib import Path
assert [name for _, name in socket.if_nameindex()] == ['lo']
assert not any(Path(p).exists() for p in ['/home/carlos', '/run/user', '/audit/absent-bus'])
free = shutil.disk_usage('/audit/work').free
print('free_bytes', free, 'budget_bytes', 6991773493, 'sufficient', free >= 6991773493)
Path('index.html').write_text('<p>IND_OK</p>')
with http.server.HTTPServer(('127.0.0.1', 0), http.server.SimpleHTTPRequestHandler) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    result = subprocess.check_output(['/chrome/chrome-linux64/chrome', '--headless',
        '--disable-background-networking', '--user-data-dir=/audit/work/browser',
        '--dump-dom', 'http://127.0.0.1:%d/' % server.server_port], stderr=subprocess.DEVNULL, timeout=30)
    assert b'<p>IND_OK</p>' in result
    print('private loopback + Chromium IND_OK')
PY
PROBE
echo "host source probe $(date -u +%FT%TZ)"
pdf=https://www.sii.cl/normativa_legislacion/leyimpuestoalarenta.pdf
echo "$pdf"
curl -qfsS --max-time 35 "$pdf" | pdftotext -f 1 -l 1 - - |
  grep -Fx 'Publicado en el Diario Oficial de 31 de diciembre de 1974'
url=https://www.suseso.gob.cl/612/w3-propertyvalue-187338.html
echo "$url"
curl -qfsS --max-time 25 "$url" | grep -o 'dl 824, artículo 57 (del art 1)' | sort -u
curl -qsS --max-time 15 -o /dev/null -w '%{url_effective} %{http_code}\n' \
  'https://www.bcn.cl/leychile/navegar?idNorma=6368'
echo 'preflightStatus=BLOCKED unauthenticated component test only'
exit 1
