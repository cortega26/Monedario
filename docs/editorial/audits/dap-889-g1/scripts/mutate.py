"""Run from repository root with installed dependencies. Never writes to product."""

import copy
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

stage = sys.argv[1]
assert stage in ("before", "after")
test = Path("tests/static-analysis/dap-no-retention-surfaces.test.ts")
file = Path("src/data/correcciones.json")
entry_id = "fondo-emergencia-chile-intereses-dap-20261214"
base = json.loads(file.read_text())
cases = {"control": None}
for i, s in enumerate(
    [
        "El total debe ser inferior a 20 UTM.",
        "Exactamente 20 UTM queda fuera.",
        "Para la exención, el sueldo y los intereses, sumados, no deben exceder las 20 UTM.",
    ],
    1,
):
    for mode in ("suffix", "extra"):
        cases[f"G1-{i}-{mode}"] = s
cases.update(
    dict.fromkeys(
        [
            "replacement",
            "remove",
            "duplicate",
            "split",
            "missing-fixed",
            "missing-id",
            "duplicate-id",
        ]
    )
)
errors = []
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / file.parent).mkdir(parents=True)
    for path in ["node_modules", "src/pages", "src/config", "src/data/blog"]:
        (root / path).symlink_to(Path(path).resolve())
    shutil.copyfile(test, root / test.name)
    for case, s in cases.items():
        data = copy.deepcopy(base)
        rows = data["corrections"]
        (entry,) = [r for r in rows if r["id"] == entry_id]
        f = entry["fixed"]
        if case.endswith("-suffix"):
            f[0] += " " + s
        elif case.endswith("-extra"):
            f.append(s)
        elif case == "replacement":
            f[0] = "Exactamente 20 UTM queda fuera."
        elif case == "remove":
            f.clear()
        elif case == "duplicate":
            f.extend(f[:])
        elif case == "split":
            entry["fixed"] = f[0].split(" ", 1)
        elif case == "missing-fixed":
            del entry["fixed"]
        elif case == "missing-id":
            entry["id"] = "otro"
        elif case == "duplicate-id":
            rows.append(entry)
        (root / file).write_text(json.dumps(data, ensure_ascii=False))
        p = subprocess.run(
            ["node_modules/.bin/vitest", "run", test.name, "--reporter=json"],
            cwd=root,
            check=False,
            text=True,
            capture_output=True,
        )
        result = json.loads(p.stdout)
        failed = [
            t
            for r in result["testResults"]
            for t in r["assertionResults"]
            if t["status"] == "failed"
        ]
        green = (
            case == "control"
            or stage == "before"
            and (case.startswith("G1-") or case in ("duplicate", "split"))
        )
        ok = (
            (p.returncode == 0 and result["numPassedTests"] >= 5)
            if green
            else (
                p.returncode == 1
                and len(failed) == 1
                and failed[0]["title"].startswith("C8/17: la entrada pública")
            )
        )
        print(
            json.dumps(
                {
                    "case": case,
                    "exit": p.returncode,
                    "passed": result["numPassedTests"],
                    "failed": failed,
                    "expected": ok,
                },
                ensure_ascii=False,
            ),
            flush=True,
        )
        if not ok:
            errors.append(case)
if errors:
    sys.exit(str(errors))
