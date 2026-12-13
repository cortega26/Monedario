#!/usr/bin/env bash
set -euo pipefail
P=$(dirname "$0")
: "${1:?Directorio nuevo de salida}"
mkdir "$1"
python3 "$P/surfaces.py" "$1"
python3 -m http.server 48451 --bind 127.0.0.1 --directory dist >"$1/server.log" 2>&1 &
srv=$!
trap 'kill "$srv"' EXIT
sleep 1
kill -0 "$srv"
node "$P/browser.mjs" >"$1/browser.jsonl"
for slug in deposito-a-plazo-uf-vs-pesos deposito-a-plazo; do
  node "$P/contrast.mjs" "$slug" >"$1/$slug.jsonl"
done
python3 -I "$P/replay.py" "$1" >"$1/replay.txt"
