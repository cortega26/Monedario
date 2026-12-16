"""IND v2. Guest checks and root-only supervisor. Never serialize client streams."""

import hashlib
import json
import os
import re
import secrets
import socket
import subprocess
import sys
import time
from datetime import UTC, datetime
from pathlib import Path
from uuid import UUID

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


def validate(data, mode, run, annex):
    shape(data, "version mode run policy approval operator infrastructure")
    require(
        mode in ("synthetic", "formal")
        and data["mode"] == mode
        and data["version"] == "ind-v2"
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
                row["family"] in ("unknown", "GPT", "Claude")
                and re.fullmatch(r"[A-Za-z0-9._-]{1,60}", row["model"]),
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


def inputs():
    data = read(IN / "ind.json")
    launch = dict(line.split("=", 1) for line in (IN / "launch.txt").read_text().splitlines())
    mode = launch["mode"]
    annex = digest(IN / ("sample" if mode == "synthetic" else "transition.md"))
    ids = validate(data, mode, launch["run"], annex)
    require(
        launch["model"] == MODEL
        and launch["provider"] == "openai"
        and launch["cli"] == CLI
        and launch["contract"] == digest(BASE / "ind_transport.py"),
        "identity",
    )
    if mode == "formal":
        require(launch["policy"] == POLICY and launch["annex"] == annex, "adoption")
        text = (IN / "transition.md").read_bytes()
        require(
            launch["contract"].encode() in text
            and launch["launcher"].encode() in text
            and text.count(b"transition=APPROVED\n") == 1
            and hashlib.sha256(
                text.replace(b"transition=APPROVED\n", b"transition=PENDING\n")
            ).hexdigest()
            == data["approval"]["pending"],
            "pending",
        )
    return data, ids


def receipt_check(r, data, ids, manifest, prompt):
    shape(
        r,
        "version run manifest prompt pid session started observed provider model cli endpoint revision",
    )
    require(
        r["version"] == "ind-v2"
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


def headers(stream, fields):
    for line in stream:
        line = line.strip()
        if line == "user" or "session id" in fields:
            break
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
    for _ in stream:
        pass


def observe(proc, fields, data, manifest, started):
    hosts = {
        addr[4][0]: name
        for name in ("chatgpt.com", "api.openai.com")
        for addr in socket.getaddrinfo(name, 443, socket.AF_INET)
    }
    deadline = time.monotonic() + DEADLINE
    endpoint = None
    while not (endpoint and fields.get("complete")):
        require(proc.poll() is None and time.monotonic() < deadline, "startup")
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
        "version": "ind-v2",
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
    started = now()
    with subprocess.Popen(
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
    ) as proc:
        try:
            fields = {}
            reader = threading.Thread(target=headers, args=(proc.stdout, fields), daemon=True)
            reader.start()
            r = observe(proc, fields, data, manifest, started)
            receipt_check(r, data, ids, manifest, digest(OUT / "01-auditor-prompt.md"))
            publish("receipt.json", json.dumps(r) + "\n")
            print("published", json.dumps(r), flush=True)
            path = OUT / "evidence/preflight.json"
            limit = time.monotonic() + 900
            while not path.exists() and proc.poll() is None and time.monotonic() < limit:
                time.sleep(0.25)
            require(path.exists(), "missing decision")
            require(not (OUT / "evidence").is_symlink(), "evidence")
            d = read(path)
            if d.get("preflightStatus") == "BLOCKED":
                proc.wait(timeout=90)
                raise ValueError("executor blocked")
            require(proc.poll() is None and not (OUT / "evidence/sentinel").exists(), "order")
            require(
                (OUT / "evidence/observations.md").is_file()
                and (OUT / "evidence/observations.md").stat().st_size > 0,
                "observations",
            )
            decision(d, run, digest(IN / "ind.json"), digest(CHANNEL / "receipt.json"))
            frozen = digest(path)
            print(now(), "decision", frozen, flush=True)
            token = secrets.token_hex(32)
            publish("release", token + "\n")
            require(proc.wait() == 0 and frozen == digest(path) and read(path) == d, "completion")
            if mode == "synthetic":
                answer = OUT / "evidence/sentinel"
                require(
                    answer.is_file()
                    and not answer.is_symlink()
                    and answer.read_text().strip()
                    == hashlib.sha256((token + "\n").encode()).hexdigest(),
                    "sentinel",
                )
            require(digest(OUT / "01-auditor-prompt.md") == r["prompt"], "prompt")
            print(now(), "completed; external review required")
        finally:
            if proc.poll() is None:
                proc.terminate()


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
        print(
            "BLOCKED",
            type(error).__name__,
            str(error) if type(error) is ValueError and str(error).isalpha() else "",
        )
        sys.exit(1)
