set -eu
l=$(dirname "$0")
python3 -m http.server 48451 --bind 127.0.0.1 --directory dist >"$l/server-$1.log" 2>&1 &
srv=$!
trap 'kill "$srv"' EXIT
sleep 1
kill -0 "$srv"
node "$l/ui.mjs" >"$l/$1.jsonl" 2>"$l/$1.scenarios"
python3 "$l/check.py" "$l/$1.jsonl" >"$l/$1.txt"
