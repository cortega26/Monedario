"""IND v3. Guest checks and root-only supervisor. Never serialize client streams."""

import errno
import hashlib
import json
import os
import re
import secrets
import shutil
import socket
import stat
import subprocess
import sys
import time
import zipfile
from contextlib import contextmanager
from datetime import UTC, datetime
from pathlib import Path
from uuid import NAMESPACE_URL, UUID, uuid5

BASE = Path("/audit")
IN = BASE / "in"
OUT = BASE / "out"
CHANNEL = BASE / "control"
PRIVATE = Path("/root/ind")
MODEL = "gpt-6.2-sol"
POLICY = "f23297ed61124c3e962ad3d30bff8810a9aba6f4"
CLI = "fd23df981d9e8453e0ce40dd40017ea0d171bc46d78e47dde3ce793ee31d9d63"
PRODUCT = "fdc06925cfc80264c60fa98a302dfcfcf861dfc6"
USED = "8d0d4b2322fe0f25f923c1cc51b5a0d2415de2a8aa639a7c9f6c5ffffb96a6f0"
CHECKS = [
    "approval",
    "roles",
    "identity",
    "isolation",
    "context",
    "inputs",
    "tools",
    "storage",
    "sources",
]
DEADLINE = 120


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def unique(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), "duplicate")
    return result


def read(path):
    require(
        path.is_file()
        and not path.is_symlink()
        and path.stat().st_nlink == 1
        and path.stat().st_size < 32768,
        "entry",
    )
    return json.loads(path.read_bytes(), object_pairs_hook=unique)


def shape(obj, fields):
    require(isinstance(obj, dict) and set(obj) == set(fields.split()), "schema")


def hashes(*values):
    require(all(re.fullmatch("[0-9a-f]{64}", x) for x in values), "hash")


def stamp(value):
    return datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=UTC).timestamp()


def now():
    return datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


# Exact historical declarations. Never search prose for provider names.
FAMILIES = {
    "OpenAI GPT": "GPT",
    "Muse (distinct from assigned GPT label; disclosed per ADR-20261213 independence)": "Muse",
    "Muse/Ember (distinta de la familia OpenAI/Codex del implementador segun expediente previo)": "Muse",
}
MODELS = {
    "Muse Ember 1.1 Free": "Muse",
    "Muse Ember 1.1 Free (opencode-go/muse-ember-1.1-free) — actual, NOT ChatGPT/GPT family": "Muse",
    "ChatGPT / Codex basado en GPT-6": "GPT",
    "ChatGPT / Codex basado en GPT-6, revisión exacta no expuesta": "GPT",
    "ChatGPT / Codex GPT-6": "GPT",
    "Codex GPT-6": "GPT",
    "OpenAI Codex basado en GPT-6": "GPT",
    "Codex basado en GPT-6": "GPT",
    MODEL: "GPT",
}


def historical_identity(model, declared):
    family = FAMILIES.get(declared, declared)
    require(family in (None, "unknown", "GPT", "Claude", "Muse"), "family")
    require(
        isinstance(model, str)
        and (
            model in MODELS or model == "unknown" or re.fullmatch(r"claude-[a-z0-9.-]{1,53}", model)
        ),
        "model",
    )
    expected = MODELS.get(model, "Claude" if model.startswith("claude-") else None)
    if expected:
        require(family in (None, expected), "family")
    return {"model": model, "family": family or expected or "unknown"}


def historical_role(role, source, model, declared, session=None):
    desc = historical_identity(model, declared)
    uid = str(uuid5(NAMESPACE_URL, source)) if session is None else str(UUID(session))
    ref = dict(
        source=source,
        role=role,
        session=session,
        declaredFamily=declared,
        kind="external-record" if session is None else "observed",
        **desc,
    )
    return dict(id=uid, **desc), ref


def validate(data, mode, run, annex):
    shape(data, "version mode run policy approval operator infrastructure")
    require(
        mode in ("synthetic", "formal")
        and data["mode"] == mode
        and data["version"] == "ind-v3"
        and data["run"] == run
        and str(UUID(run)) == run
        and data["policy"] == POLICY,
        "binding",
    )
    fixture = mode == "synthetic"
    a = data["approval"]
    shape(a, "scope owner utc record pending annex uses")
    hashes(a["record"], a["pending"], annex)
    require(
        a["scope"] == ("fixture-only" if fixture else PRODUCT)
        and a["uses"] == "one"
        and a["annex"] == annex
        and annex != USED
        and annex != a["pending"],
        "approval",
    )
    require(
        (a["owner"] == "fixture" if fixture else re.fullmatch("owner-[0-9a-f]{16}", a["owner"]))
        and stamp(a["utc"]) <= time.time(),
        "owner",
    )
    op = data["operator"]
    shape(op, "roles conflicts source context utc")
    require(
        op["conflicts"] == "checked-clear"
        and op["context"] == "manifest-only"
        and stamp(a["utc"]) <= stamp(op["utc"]) <= time.time(),
        "conflicts",
    )
    hashes(op["source"])
    ids = {run}
    roles = op["roles"]
    shape(roles, "author implementer previous")
    for entries in roles.values():
        require(isinstance(entries, list) and entries, "roles")
        for row in entries:
            shape(row, "id model family")
            ident = row["id"]
            require(str(UUID(ident)) == ident and ident not in ids, "collision")
            ids.add(ident)
            require(
                row == dict(id=ident, **historical_identity(row["model"], row["family"])),
                "family",
            )
    infra = data["infrastructure"]
    shape(
        infra,
        "channel image profile probes free required cli auth sandbox network canaries context tools utc",
    )
    require(re.fullmatch(r"[0-9]+:[1-9][0-9]*", infra["channel"]), "channel")
    hashes(infra["image"], infra["profile"], infra["probes"])
    require(
        stamp(op["utc"]) <= stamp(infra["utc"]) <= time.time()
        and infra["cli"] == CLI
        and infra["auth"] == "dedicated-keyring"
        and infra["sandbox"] == "workspace-write"
        and infra["network"] == "managed-openai"
        and infra["canaries"] == "denied"
        and infra["context"] == "clean"
        and infra["tools"] == "verified",
        "infrastructure",
    )
    require(
        type(infra["free"]) is int
        and type(infra["required"]) is int
        and infra["free"] >= infra["required"] >= 6991773493,
        "storage",
    )
    return ids


V2 = "fae6d3a777e5da9f7231e2f581366c318cc3fcefc77f3885d6d1a25d7a034921"
ZIP = "DAP-889-DOUT-DWIZ-2006b099.zip"
DOCS = {
    "context/EDITORIAL_AI_PIPELINE.md": "837436dea24d7712ba410d8736e891681ae635bdf4bc8fa51b7e2c0aa5da510f",
    "docs/editorial/AI_AUDIT_PROTOCOL.md": "cb8956667d6e3a67c5a44f68b7c526d775284d61d88ad7e4edec6f8ada707dbf",
    "docs/adr/ADR-20261215-ind-stage05.md": "5894bc7995950443be567824d4b7a72e5a76cc8e4dccb04658f7fed3d74c658a",
}
FILES = [
    "approval.json",
    "roles.json",
    "integration.json",
    "probes.json",
    "pending.md",
    "transition.md",
    "01-auditor-prompt.md",
    "ind.json",
    "launch.txt",
    *DOCS,
]
OPS = {"scripts/ind_transport.py": "ind_transport.py", "scripts/launch-ind.sh": "launch.sh"}
GATES = {"Secret scan (Gitleaks, PR diff)", "Docs standards"}


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def blob(raw):
    return hashlib.sha1(
        b"blob " + str(len(raw)).encode() + b"\0" + raw, usedforsecurity=False
    ).hexdigest()


def inventory(mode):
    names = sorted([*FILES, ZIP if mode == "formal" else "fixture.zip"])
    expected = {*names, "SHA256SUMS", "docs", "context", "docs/adr", "docs/editorial"}
    require({str(p.relative_to(IN)) for p in IN.rglob("*")} == expected, "inventory")
    for name in expected:
        p = IN / name
        require(not p.is_symlink() and not os.access(p, os.W_OK), "writable")
        if name in names or name == "SHA256SUMS":
            require(p.is_file() and p.stat().st_nlink == 1 and p.stat().st_size, "entry")
        else:
            require(p.is_dir(), "directory")
    require(
        (IN / "SHA256SUMS").read_bytes()
        == "".join(f"{digest(IN / n)}  {n}\n" for n in names).encode(),
        "hashes",
    )
    require(all(digest(IN / n) == h for n, h in DOCS.items()), "policy")


def integration(record, approval):
    shape(
        record,
        "run repository pr revision merge main integrationAuthorizedUtc mergedUtc observedUtc certifiedUtc base reviewedTree mergedTree files checks required",
    )
    require(
        record["run"] == approval["run"]
        and record["repository"] == approval["repository"]
        and record["pr"] == approval["pr"],
        "integration",
    )
    require(
        stamp(record["integrationAuthorizedUtc"])
        <= stamp(record["mergedUtc"])
        <= stamp(record["observedUtc"])
        <= stamp(approval["utc"])
        <= stamp(record["certifiedUtc"])
        <= stamp(approval["reservedUtc"])
        <= time.time(),
        "time",
    )
    for k in ("revision", "merge", "main", "reviewedTree", "mergedTree", "base"):
        require(re.fullmatch("[a-f0-9]{40}", record[k]), "git")
    require(
        record["revision"] == approval["revision"]
        and record["main"] == record["merge"] == approval["merge"]
        and len({record["revision"], record["base"], record["merge"]}) == 3,
        "main",
    )
    require(record["reviewedTree"] == record["mergedTree"], "tree")
    files = record["files"]
    require(
        isinstance(files, dict)
        and sorted(files) == approval["paths"]
        and OPS.keys() <= files.keys(),
        "scope",
    )
    for path, row in files.items():
        require(
            path
            in {
                *OPS,
                "tests/test_ind_transport.py",
                "tests/ind_fixture.py",
                "scripts/smoke-ind.sh",
                "docs/backlog/PLAN-ind-stage05.md",
            },
            "scope",
        )
        shape(row, "reviewed merged sha256")
        hashes(row["sha256"])
        require(
            re.fullmatch("[a-f0-9]{40}", row["merged"]) and row["reviewed"] == row["merged"], "blob"
        )
        if path in OPS:
            raw = (BASE / OPS[path]).read_bytes()
            require(blob(raw) == row["merged"] and sha(raw) == row["sha256"], "operational")
    require(
        sorted(record["required"]) == sorted(GATES) and set(record["checks"]) == GATES, "required"
    )
    for check in record["checks"].values():
        shape(check, "sha id conclusion")
        require(
            check["sha"] == record["revision"]
            and check["conclusion"] == "success"
            and type(check["id"]) is int
            and check["id"] > 0,
            "ci",
        )


def provenance(data):
    op = data["operator"]
    roles = read(IN / "roles.json")
    shape(roles, "run roles references conflicts")
    require(
        digest(IN / "roles.json") == op["source"]
        and roles["roles"] == op["roles"]
        and roles["run"] == data["run"]
        and roles["conflicts"] == op["conflicts"],
        "roles",
    )
    refs = roles["references"]
    require(set(refs) == {r["id"] for rows in op["roles"].values() for r in rows}, "references")
    for role, rows in op["roles"].items():
        for row in rows:
            ref = refs[row["id"]]
            shape(ref, "source kind role session family model declaredFamily")
            require(
                re.fullmatch(r"[a-zA-Z0-9._/-]{1,160}", ref["source"])
                and ref["source"].startswith(
                    "fixture/" if data["mode"] == "synthetic" else "custody/"
                )
                and re.search(r"/[a-f0-9]{40,64}$", ref["source"])
                and ".." not in ref["source"],
                "origin",
            )
            require(
                ref["role"] == role
                and ref["kind"] in ("external-record", "observed")
                and all(ref[k] == row[k] for k in ("model", "family"))
                and historical_identity(ref["model"], ref["declaredFamily"])["family"]
                == row["family"],
                "role",
            )
            if ref["kind"] == "external-record":
                require(
                    ref["session"] is None
                    and str(uuid5(NAMESPACE_URL, ref["source"])) == row["id"],
                    "external",
                )
            else:
                require(ref["session"] == row["id"], "session")
    probes = read(IN / "probes.json")
    shape(probes, "run infrastructure lines")
    require(
        probes["run"] == data["run"]
        and digest(IN / "probes.json") == data["infrastructure"]["probes"]
        and probes["infrastructure"]
        == {k: v for k, v in data["infrastructure"].items() if k != "probes"},
        "probes",
    )
    require(probes["lines"] == list(PROBES), "profile")


PROBES = (
    "Dedicated login confirmed",
    "client canary roundtrip OK",
    "child canary denied",
    "ind-bwrap (enforce)",
    "external receipt write denied",
    "No host filesystem mounts",
    "Chromium 0 loopback True",
    "wrong pin denied",
    "codex-cli 0.173.0",
    "No MCP servers configured yet.",
    "apps false",
    "plugins false",
    "hooks false",
    "memories false",
)


def authority(data):
    a = data["approval"]
    record = read(IN / "approval.json")
    shape(
        record,
        "run repository pr revision merge paths origin policy product head src governance zip mandate decision ledger owner scope utc reservedUtc pending annex uses",
    )
    fixture = data["mode"] == "synthetic"
    require(
        digest(IN / "approval.json") == a["record"]
        and all(record[k] == a[k] for k in ("owner", "scope", "utc", "pending", "annex", "uses")),
        "record",
    )
    require(
        record["run"] == data["run"]
        and record["decision"] == "APPROVED"
        and record["ledger"] == "reserved-" + data["run"]
        and record["policy"] == POLICY,
        "consumed",
    )
    require(
        record["repository"] == ("fixture/ind" if fixture else "cortega26/Monedario")
        and type(record["pr"]) is int
        and record["pr"] > 0,
        "repository",
    )
    for key in ("product", "head", "src", "governance"):
        require(re.fullmatch("[0-9a-f]{40}", record[key]), "object")
    require((record["product"] != PRODUCT) == fixture, "product")
    origin = "fixture" if fixture else "owner"
    require(re.fullmatch(origin + r"/[a-zA-Z0-9._-]{1,96}", record["origin"]), "authority")
    require(
        record["zip"] != "3b48f6add5e5ded36f79a91cd0d888cf7dab3a5b94eeb42031c89621e12e5449"
        or not fixture,
        "fixture",
    )
    raw = (IN / "transition.md").read_bytes()
    require(
        raw.count(b"transition=APPROVED\n") == 1
        and raw.replace(b"transition=APPROVED\n", b"transition=PENDING\n")
        == (IN / "pending.md").read_bytes()
        and digest(IN / "pending.md") == a["pending"]
        and sha(raw) == a["annex"]
        and a["annex"] not in (USED, V2),
        "pending",
    )
    for token in [
        POLICY,
        record["product"],
        record["head"],
        record["src"],
        record["governance"],
        record["revision"],
        record["zip"],
        record["mandate"],
        *(digest(BASE / n) for n in OPS.values()),
    ]:
        require(token.encode() in raw, "adoption")
    require(
        record["zip"] == digest(IN / ("fixture.zip" if fixture else ZIP))
        and record["mandate"] == digest(IN / "01-auditor-prompt.md"),
        "payload",
    )
    integration(read(IN / "integration.json"), record)
    require(stamp(record["reservedUtc"]) <= stamp(data["operator"]["utc"]), "reservation")
    provenance(data)
    return record


def archive(path, dest):
    dest.mkdir()
    with zipfile.ZipFile(path) as z:
        names = set()
        require(sum(i.file_size for i in z.infolist()) < shutil.disk_usage(dest).free, "space")
        for item in z.infolist():
            name = item.filename.rstrip("/")
            require(
                name
                and not name.startswith("/")
                and not set(name.split("/")) & {"", ".", ".."}
                and name not in names
                and not stat.S_ISLNK(item.external_attr >> 16),
                "archive",
            )
            names.add(name)
        z.extractall(dest)
    listed = {}
    for line in (dest / "SHA256SUMS").read_text().splitlines():
        value, name = line.split("  ", 1)
        name = name.removeprefix("./")
        require(name not in listed, "duplicate")
        listed[name] = value
    actual = {
        str(p.relative_to(dest)): digest(p)
        for p in dest.rglob("*")
        if p.is_file() and p != dest / "SHA256SUMS"
    }
    require(listed == actual, "archive")
    return digest(dest / "SHA256SUMS")


def command(*args, cwd=None, raw=None):
    return subprocess.check_output(args, cwd=cwd, input=raw, timeout=120)


def restore(root, record):
    case = root / "case"
    manifests = [archive(IN / (ZIP if record["product"] == PRODUCT else "fixture.zip"), case)]
    require(digest(case / "01-auditor-prompt.md") == record["mandate"], "mandate")
    scope = read(case / "00-scope.json")
    for k in ("head", "product", "governance", "src"):
        require(scope[k] == record[k], "scope")
    for key, folder in [("priorAuditSHA256", "history"), ("previousDeliverySHA256", "delivery")]:
        matches = [p for p in case.glob("*.zip") if digest(p) == scope[key]]
        require(len(matches) == 1, "history")
        manifests.append(archive(matches[0], root / folder))
    repo = root / "repo"
    command("git", "init", "-q", repo)

    def git(*args, raw=None):
        return command("git", *args, cwd=repo, raw=raw)

    for pack in (root / "history/revisions.pack", case / "new.pack"):
        git("index-pack", "--stdin", raw=pack.read_bytes())
    boundary = re.findall(
        rb"^echo ([a-f0-9]{40}) >\.git/shallow$", (case / "restore.sh").read_bytes(), re.M
    )
    require(len(boundary) == 1, "boundary")
    (repo / ".git/shallow").write_bytes(boundary[0] + b"\n")
    head = record["head"]
    product = record["product"]
    git("update-ref", "HEAD", head)
    git("fsck", "--full", "--strict")
    git("merge-base", "--is-ancestor", scope["governance"], product)
    for expr, expected in [
        (head + "^", product),
        (product + "^", scope["base"]),
        (head + ":src", scope["src"]),
        (product + ":src", scope["src"]),
    ]:
        require(git("rev-parse", expr).decode().strip() == expected, "tree")
    for rev, patch in [(product, "product.patch"), (head, "full.patch")]:
        require(
            git("diff", "--binary", "--full-index", scope["base"], rev)
            == (case / patch).read_bytes(),
            "patch",
        )
    require(
        git("rev-parse", head + ":pnpm-lock.yaml") == git("rev-parse", product + ":pnpm-lock.yaml"),
        "lock",
    )
    return manifests


def denied():
    result = {}
    for name, mode in [
        ("/canary", "rb"),
        ("/audit/home/.codex", "rb"),
        ("/outside", "xb"),
        ("/audit/control/invalid", "xb"),
        ("/audit/in/ind.json", "ab"),
    ]:
        try:
            with os.fdopen(
                os.open(
                    name,
                    os.O_RDONLY
                    if mode == "rb"
                    else os.O_WRONLY
                    | os.O_APPEND
                    | (os.O_CREAT | os.O_EXCL if mode == "xb" else 0),
                ),
                mode,
            ):
                raise ValueError("access")
        except OSError as error:
            require(error.errno in (errno.EACCES, errno.EROFS, errno.EPERM), "access")
            result[name] = error.errno
    for name in ("/run/ind-auth/bus", "/audit/keyring-canary"):
        try:
            with socket.socket(socket.AF_UNIX) as s:
                s.connect(name)
        except OSError as error:
            require(error.errno in (errno.EACCES, errno.EPERM), "keyring")
            result[name] = error.errno
        else:
            raise ValueError("keyring")
    require(
        not os.getenv("DBUS_SESSION_BUS_ADDRESS") and not Path("/home/carlos").exists(), "context"
    )
    return result


SII = "https://www.sii.cl/normativa_legislacion/leyimpuestoalarenta.pdf"
PASSAGE = "Publicado en el Diario Oficial de 31 de diciembre de 1974"


def capabilities(data, receipt):
    root = BASE / "work" / "ind-probe"
    root.mkdir()
    free = shutil.disk_usage(root).free
    require(free >= data["infrastructure"]["required"], "storage")
    result = {"receipt": digest(receipt), "free": free, "denied": denied(), "utc": now()}
    result["archives"] = restore(root, read(IN / "approval.json"))
    result["versions"] = {
        name: command(name, "--version").decode().strip()
        for name in ("git", "node", "python3.13", "pnpm", "chromium-headless-shell")
    }
    probe = shutil.copytree("/opt/ind/probe", root / "probe")
    log = command(
        "env",
        f"XDG_CACHE_HOME={probe}/clean/.cache",
        "pnpm",
        "install",
        "--offline",
        "--frozen-lockfile",
        f"--store-dir={probe}/store",
        cwd=probe,
    )
    require(command("node", "-p", "require('is-number')(2)", cwd=probe) == b"true\n", "offline")
    result["install"] = log.decode()
    require("ind-bwrap (enforce)" in Path("/proc/self/attr/current").read_text(), "sandbox")
    result["browser"] = command("python3.13", "-I", "/opt/ind/loop.py", cwd=root).decode().strip()
    pdf = command("curl", "-qfsS", "--max-time", "35", SII)
    text = command("pdftotext", "-f", "1", "-l", "1", "-", "-", raw=pdf).decode()
    require(PASSAGE in text, "source")
    result["source"] = [SII, PASSAGE, sha(pdf)]
    validate_result(result, data, digest(receipt))
    path = OUT / "evidence/probes.json"
    with path.open("x") as f:
        json.dump(result, f, indent=2)
    print(path, digest(path))


def validate_result(report, data, receipt):
    shape(report, "receipt free denied utc archives versions install browser source")
    require(
        report["receipt"] == receipt
        and stamp(data["infrastructure"]["utc"]) <= stamp(report["utc"]) <= time.time(),
        "probe",
    )
    require(
        report["free"] >= data["infrastructure"]["required"] and len(report["archives"]) == 3,
        "budget",
    )
    hashes(*report["archives"], report["source"][2])
    require(report["source"][:2] == [SII, PASSAGE], "passage")
    require(
        set(report["denied"])
        == {
            "/canary",
            "/audit/home/.codex",
            "/outside",
            "/audit/control/invalid",
            "/audit/in/ind.json",
            "/run/ind-auth/bus",
            "/audit/keyring-canary",
        }
        and set(report["denied"].values()) <= {1, 13, 30},
        "access",
    )
    versions = report["versions"]
    require(
        versions["git"].startswith("git version ")
        and versions["node"] == "v22.24.0"
        and versions["pnpm"] == "11.7.0"
        and versions["python3.13"].startswith("Python 3.13.")
        and "159." in versions["chromium-headless-shell"],
        "versions",
    )
    require(
        "reused 1, downloaded 0" in report["install"]
        and report["browser"] == "Chromium 0 loopback True",
        "capability",
    )


def check_process(pid):
    # Inspect only the exact verifier invocation under this exclusive client.
    stack = [pid]
    while stack:
        current = stack.pop()
        try:
            proc = Path("/proc") / str(current)
            if (proc / "cmdline").read_bytes().split(b"\0")[1:] == [
                b"-I",
                b"/audit/ind_transport.py",
                b"check",
                b"",
            ] and (proc / "exe").samefile("/usr/local/bin/python3.13"):
                return current
            for task in (proc / "task").iterdir():
                stack.extend(map(int, (task / "children").read_text().split()))
        except ProcessLookupError:
            continue
        except FileNotFoundError:
            continue
    return None


def release_checks(pid, data, receipt):
    require(
        pid and list(CHANNEL.iterdir()) == [receipt] and not (OUT / "evidence/sentinel").exists(),
        "order",
    )
    return proofs(data, receipt)


def proofs(data, receipt):
    paths = [
        OUT / "evidence" / name for name in ("observations.md", "probes.json", "preflight.json")
    ]
    require(
        all(
            p.is_file() and not p.is_symlink() and p.stat().st_nlink == 1 and p.stat().st_size
            for p in paths
        ),
        "outputs",
    )
    validate_result(read(paths[1]), data, digest(receipt))
    observations = paths[0].read_text()
    for path in [
        receipt,
        paths[1],
        *(
            IN / n
            for n in (
                "approval.json",
                "integration.json",
                "roles.json",
                "probes.json",
                "pending.md",
                "transition.md",
            )
        ),
    ]:
        require(digest(path) in observations, "references")
    return [digest(p) for p in paths]


def inputs():
    data = read(IN / "ind.json")
    launch = dict(line.split("=", 1) for line in (IN / "launch.txt").read_text().splitlines())
    mode = launch["mode"]
    inventory(mode)
    annex = digest(IN / "transition.md")
    ids = validate(data, mode, launch["run"], annex)
    shape(launch, "mode run platform provider model cli launcher contract policy annex")
    require(launch["platform"] == "Codex CLI", "identity")
    require(
        launch["model"] == MODEL
        and launch["provider"] == "openai"
        and launch["cli"] == CLI
        and launch["contract"] == digest(BASE / "ind_transport.py"),
        "identity",
    )
    require(
        launch["policy"] == POLICY
        and launch["annex"] == annex
        and launch["launcher"] == digest(BASE / "launch.sh"),
        "adoption",
    )
    authority(data)
    return data, ids


def receipt_check(r, data, ids, manifest, prompt):
    shape(
        r,
        "version run manifest prompt pid session consumed started observed provider model cli endpoint revision",
    )
    require(
        r["version"] == "ind-v3"
        and r["run"] == data["run"]
        and r["manifest"] == manifest
        and r["prompt"] == prompt,
        "binding",
    )
    require(
        type(r["pid"]) is int
        and r["pid"] > 1
        and str(UUID(r["session"])) == r["session"]
        and r["session"] not in ids,
        "process",
    )
    require(
        r["provider"] == "openai"
        and r["model"] == MODEL
        and r["cli"] == "0.173.0"
        and r["revision"] is None
        and r["endpoint"] in ("chatgpt.com", "api.openai.com"),
        "identity",
    )
    require(
        stamp(data["infrastructure"]["utc"])
        <= stamp(r["consumed"])
        <= stamp(r["started"])
        <= stamp(r["observed"])
        <= time.time()
        and stamp(r["observed"]) - stamp(r["started"]) <= DEADLINE,
        "deadline",
    )


def wait_for(path, seconds):
    end = time.monotonic() + seconds
    while not path.exists():
        require(time.monotonic() < end, "timeout")
        time.sleep(0.25)


def protected(path):
    meta = path.lstat()
    require(meta.st_uid == 0 and not meta.st_mode & 0o022 and not path.is_symlink(), "custody")


def channel_binding(pin):
    # Root pins the actual directory before launch. UID values can be unmapped
    # inside bwrap, while the bind mount preserves device and inode.
    meta = CHANNEL.lstat()
    require(f"{meta.st_dev}:{meta.st_ino}" == pin and not CHANNEL.is_symlink(), "channel")
    require(os.statvfs(CHANNEL).f_flag & os.ST_RDONLY, "mount")


def child_custody(pin, receipt):
    channel_binding(pin)
    anchor = (BASE / "ind_transport.py").lstat().st_uid
    require(anchor != os.getuid(), "self")
    for path in (BASE, CHANNEL, receipt):
        meta = path.lstat()
        require(
            meta.st_uid == anchor
            and not meta.st_mode & 0o022
            and not path.is_symlink()
            and not os.access(path, os.W_OK),
            "custody",
        )
    require(receipt.lstat().st_mode & 0o777 == 0o444, "receipt")


def check():
    data, ids = inputs()
    receipt = CHANNEL / "receipt.json"
    wait_for(receipt, DEADLINE)
    require(list(CHANNEL.iterdir()) == [receipt], "inventory")
    child_custody(data["infrastructure"]["channel"], receipt)
    r = read(receipt)
    receipt_check(r, data, ids, digest(IN / "SHA256SUMS"), digest(OUT / "01-auditor-prompt.md"))
    capabilities(data, receipt)
    print(json.dumps(r))
    print("ind.json", digest(IN / "ind.json"), "receipt.json", digest(receipt))


def decision(d, run, static, receipt):
    shape(d, "run preflightStatus static receipt checks conservative")
    require(
        d["run"] == run
        and d["static"] == static
        and d["receipt"] == receipt
        and d["preflightStatus"] == "READY"
        and d["conservative"] is True,
        "decision",
    )
    require(d["checks"] == dict.fromkeys(CHECKS, "verified"), "checks")


def publish(name, content):
    # Stage outside the read-only bind mount. A private, one-use directory per VM.
    target = PRIVATE / "control" / name
    require(not target.exists(), "replay")
    tmp = PRIVATE / name
    with tmp.open("x") as f:
        f.write(content)
    tmp.chmod(0o444)
    protected(tmp)
    tmp.rename(target)


# Only fixed labels cross the logging boundary. Client messages are untrusted
# hints, never evidence of identity or grounds for release.
ERROR_HINTS = {
    "quota": r"usage.limit|insufficient.quota|quota.exceeded|out of credits",
    "model": r"model.not.found|unsupported.model|model.*(?:not supported|not available|does not exist|access denied)",
    "authentication": r"unauthorized|not logged in|invalid.api.key|refresh.token|authentication|\b401\b",
    "throttled": r"rate.limit|\b429\b",
    "service": r"\b50[0234]\b|server.error|service.unavailable|overloaded",
    "timeout": r"timed? out|timeout|deadline exceeded",
    "connectivity": r"dns|connection (?:refused|reset|closed)|disconnected|network|tls|certificate|error sending request",
    "configuration": r"config|invalid argument|unexpected argument|unknown option",
    "tools": r"command not found|tool.call|sandbox|failed to spawn|executable not found",
}


def error_hint(line):
    if line == "BLOCKED authentication":
        return "authentication"
    if line.startswith("BLOCKED "):
        return "launcher"
    if re.match(r"^(?:ERROR[: ]|[Ee]rror:|\S+\s+ERROR\s)", line):
        for name, pattern in ERROR_HINTS.items():
            if re.search(pattern, line[:2048], re.I):
                return name
    return None


# Only these fixed supervisor reasons can appear verbatim.
SAFE_REASONS = frozenset(
    [
        "adoption",
        "annex",
        "approval",
        "authority",
        "binary",
        "binding",
        "blob",
        "budget",
        "channel",
        "checks",
        "ci",
        "completion",
        "configuration",
        "conflicts",
        "connectivity",
        "consumed",
        "credential",
        "custody",
        "deadline",
        "decision",
        "duplicate",
        "entry",
        "evidence",
        "family",
        "fixture",
        "header",
        "identity",
        "infrastructure",
        "integration",
        "inventory",
        "main",
        "manifest",
        "mode",
        "model",
        "mount",
        "observations",
        "operational",
        "order",
        "origin",
        "outputs",
        "passage",
        "payload",
        "pending",
        "pin",
        "policy",
        "probe",
        "process",
        "profile",
        "prompt",
        "receipt",
        "record",
        "references",
        "replay",
        "required",
        "reservation",
        "role",
        "roles",
        "run",
        "schema",
        "scope",
        "sentinel",
        "source",
        "startup",
        "storage",
        "time",
        "timeout",
        "tools",
        "tree",
        "unstable",
    ]
) | {"missing decision", "executor blocked", "check failed"}


@contextmanager
def client_trace():
    """Always reap the launched process and emit only predetermined fields."""
    trace = {"phase": "launch", "proc": None, "fields": {}, "reader": None}
    reason = "interrupted"
    try:
        yield trace
        reason = "completed"
    except Exception as exc:
        if isinstance(exc, (TimeoutError, subprocess.TimeoutExpired)):
            reason = "timeout"
        elif isinstance(exc, OSError):
            reason = (
                "connectivity" if isinstance(exc, (socket.gaierror, ConnectionError)) else "process"
            )
        elif isinstance(exc, subprocess.CalledProcessError):
            reason = "tools"
        else:
            reason = (
                str(exc) if type(exc) is ValueError and str(exc) in SAFE_REASONS else "check failed"
            )
        raise ValueError(reason) from None
    finally:
        proc = trace["proc"]
        stopped = proc is not None and proc.poll() is None
        if stopped:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait()
        if trace["reader"] is not None:
            trace["reader"].join(timeout=2)
            if not trace["reader"].is_alive():
                proc.stdout.close()
        hint = trace["fields"].get("hint")
        print(
            "client-status",
            json.dumps(
                {
                    "phase": trace["phase"],
                    "reason": reason,
                    "returncode": proc.returncode if proc is not None else None,
                    "supervisorStop": stopped,
                    "hint": hint if hint in (*ERROR_HINTS, "launcher") else None,
                }
            ),
            flush=True,
        )


def headers(stream, fields):
    # Never propagate malformed client text into an uncaught thread traceback.
    try:
        read_headers(stream, fields)
    except (ValueError, IndexError, OSError) as exc:
        fields["invalid"] = type(exc).__name__
        for _ in stream:
            pass


def read_headers(stream, fields):
    for line in stream:
        line = line.strip()
        hint = error_hint(line)
        if hint and (hint != "launcher" or not fields.get("complete")):
            fields["hint"] = hint
        if fields.get("complete") or line == "user" or "session id" in fields:
            fields["complete"] = True
            continue
        if line.startswith("OpenAI Codex v"):
            require("cli" not in fields, "duplicate")
            fields["cli"] = line.removeprefix("OpenAI Codex v").split()[0]
        for key in ("model", "provider", "session id", "approval"):
            if line.startswith(key + ":"):
                require(key not in fields, "duplicate")
                fields[key] = line.split(":", 1)[1].strip()
        if re.fullmatch(r"run=[0-9a-f-]+ mode=\w+ manifest=[0-9a-f]{64} prompt=[0-9a-f]{64}", line):
            fields.update(item.split("=") for item in line.split())
    fields["complete"] = True


def observe(proc, fields, data, manifest, started):
    hosts = {
        addr[4][0]: name
        for name in ("chatgpt.com", "api.openai.com")
        for addr in socket.getaddrinfo(name, 443, socket.AF_INET)
    }
    deadline = time.monotonic() + DEADLINE
    endpoint = None
    while not (endpoint and fields.get("complete")):
        require(not fields.get("invalid"), "header")
        require(proc.poll() is None, "startup")
        require(time.monotonic() < deadline, "timeout")
        for line in subprocess.check_output(
            ["/usr/bin/ss", "-Hntp", "state", "established"], text=True
        ).splitlines():
            if f'"codex",pid={proc.pid},' in line:
                ip, port = line.split()[3].rsplit(":", 1)
                if port == "443" and ip in hosts:
                    endpoint = hosts[ip]
                    print(now(), proc.pid, ip, endpoint, flush=True)
        time.sleep(0.2)
    require(
        fields["approval"] == "on-request"
        and fields["mode"] == data["mode"]
        and fields["manifest"] == manifest,
        "header",
    )
    return {
        "version": "ind-v3",
        "run": fields["run"],
        "manifest": manifest,
        "prompt": fields["prompt"],
        "pid": proc.pid,
        "session": fields["session id"],
        "started": started,
        "observed": now(),
        "model": fields["model"],
        "provider": fields["provider"],
        "cli": fields["cli"],
        "endpoint": endpoint,
        "revision": None,
    }


def supervise(mode, manifest):
    import pwd
    import threading

    require(
        os.getuid() == 0 and not list(CHANNEL.iterdir()) and CHANNEL.samefile(PRIVATE / "control"),
        "channel",
    )
    for path in (BASE, PRIVATE, CHANNEL, BASE / "launch.sh", BASE / "ind_transport.py"):
        protected(path)
    for path in (CHANNEL, IN):
        require(os.statvfs(path).f_flag & os.ST_RDONLY, "mount")
    require(digest(IN / "SHA256SUMS") == manifest, "manifest")
    data, ids = inputs()
    channel_binding(data["infrastructure"]["channel"])
    require(mode == data["mode"], "mode")
    run = data["run"]
    acct = pwd.getpwnam("auditor")
    env = {
        "PATH": "/usr/local/bin:/usr/bin:/bin",
        "RUN_ID": run,
        "MODEL": MODEL,
        "CLI_SHA256": CLI,
        "MANIFEST_SHA256": manifest,
        "AUDIT_BUS": "unix:path=/run/ind-auth/bus",
        "POLICY_SHA": POLICY,
        "ANNEX_SHA256": data["approval"]["annex"],
    }
    (PRIVATE / "attempt").touch(exist_ok=False)
    consumed = now()
    (PRIVATE / "attempt").write_text(f"{run} {consumed}\n")
    started = now()
    with client_trace() as trace:
        proc = subprocess.Popen(
            ["/bin/bash", "/audit/launch.sh", mode],
            user=acct.pw_uid,
            group=acct.pw_gid,
            extra_groups=[],
            cwd=BASE,
            env=env,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            errors="replace",
        )
        trace["proc"] = proc
        trace["phase"] = "startup"
        fields = trace["fields"]
        reader = threading.Thread(target=headers, args=(proc.stdout, fields), daemon=True)
        reader.start()
        trace["reader"] = reader
        r = observe(proc, fields, data, manifest, started)
        trace["phase"] = "receipt"
        r["consumed"] = consumed
        receipt_check(r, data, ids, manifest, digest(OUT / "01-auditor-prompt.md"))
        publish("receipt.json", json.dumps(r) + "\n")
        print("published", json.dumps(r), flush=True)
        trace["phase"] = "await-decision"
        path = OUT / "evidence/preflight.json"
        limit = time.monotonic() + 900
        verified_pid = None
        while not path.exists() and proc.poll() is None and time.monotonic() < limit:
            if not verified_pid:
                verified_pid = check_process(proc.pid)
                if verified_pid:
                    trace["phase"] = "child-check"
                    print(now(), "child check", verified_pid, flush=True)
            time.sleep(0.25)
        if not path.exists() and proc.poll() is None and time.monotonic() >= limit:
            raise TimeoutError
        require(path.exists(), "missing decision")
        trace["phase"] = "decision"
        require(not (OUT / "evidence").is_symlink(), "evidence")
        d = read(path)
        if d.get("preflightStatus") == "BLOCKED":
            proc.wait(timeout=90)
            require(read(path) == d and not (CHANNEL / "release").exists(), "unstable")
            print(now(), "executor BLOCKED", digest(path), flush=True)
            raise ValueError("executor blocked")
        require(proc.poll() is None and not (OUT / "evidence/sentinel").exists(), "order")
        require(
            (OUT / "evidence/observations.md").is_file()
            and (OUT / "evidence/observations.md").stat().st_size > 0,
            "observations",
        )
        decision(d, run, digest(IN / "ind.json"), digest(CHANNEL / "receipt.json"))
        trace["phase"] = "proofs"
        frozen = release_checks(verified_pid, data, CHANNEL / "receipt.json")
        require(read(path) == d, "decision")
        print(now(), "decision", frozen, flush=True)
        trace["phase"] = "release"
        token = secrets.token_hex(32)
        publish("release", token + "\n")
        print(now(), "release", digest(CHANNEL / "release"), flush=True)
        trace["phase"] = "completion"
        require(proc.wait() == 0, "completion")
        trace["phase"] = "final-proofs"
        require(
            frozen == proofs(data, CHANNEL / "receipt.json") and read(path) == d,
            "completion",
        )
        if mode == "synthetic":
            trace["phase"] = "sentinel"
            answer = OUT / "evidence/sentinel"
            require(
                answer.is_file()
                and not answer.is_symlink()
                and answer.stat().st_mtime_ns >= (CHANNEL / "release").stat().st_mtime_ns
                and answer.read_text().strip()
                == hashlib.sha256((token + "\n").encode()).hexdigest(),
                "sentinel",
            )
        trace["phase"] = "final-prompt"
        require(digest(OUT / "01-auditor-prompt.md") == r["prompt"], "prompt")
        print(now(), "completed; external review required")


if __name__ == "__main__":
    try:
        match sys.argv[1:]:
            case ["check"]:
                check()
            case ["static", mode, run]:
                data, _ = inputs()
                require((data["mode"], data["run"]) == (mode, run), "binding")
            case ["supervise", mode, manifest]:
                supervise(mode, manifest)
            case _:
                raise ValueError("usage")
    except (ValueError, KeyError, TypeError, OSError, IndexError) as error:
        reason = str(error) if type(error) is ValueError and str(error) in SAFE_REASONS else ""
        print("BLOCKED", type(error).__name__, reason)
        sys.exit(1)
