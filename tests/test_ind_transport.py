"""Deterministic checks of the guest's actual IND contract. No inference."""

import hashlib
from io import StringIO
from uuid import uuid4

import ind_transport as ind
import pytest


def fixture(run):
    now = ind.now()
    ref = hashlib.sha256(b"fixture").hexdigest()
    return {
        "mode": "synthetic",
        "version": "ind-v3",
        "run": run,
        "policy": ind.POLICY,
        "approval": {
            "owner": "fixture",
            "scope": "fixture-only",
            "uses": "one",
            "utc": now,
            "pending": ref,
            "record": ref,
            "annex": hashlib.sha256(b"allowed\n").hexdigest(),
        },
        "operator": {
            "roles": {
                role: [{"id": str(uuid4()), "family": "unknown", "model": "unknown"}]
                for role in ("author", "implementer", "previous")
            },
            "context": "manifest-only",
            "conflicts": "checked-clear",
            "utc": now,
            "source": ref,
        },
        "infrastructure": {
            "channel": "1:2",
            "image": ref,
            "profile": ref,
            "probes": ref,
            "free": 8000000000,
            "required": 6991773493,
            "cli": ind.CLI,
            "auth": "dedicated-keyring",
            "sandbox": "workspace-write",
            "network": "managed-openai",
            "canaries": "denied",
            "context": "clean",
            "tools": "verified",
            "utc": now,
        },
    }


@pytest.fixture
def data():
    return fixture(str(uuid4()))


def validate(data):
    return ind.validate(data, "synthetic", data["run"], hashlib.sha256(b"allowed\n").hexdigest())


@pytest.mark.parametrize("field", ["approval", "infrastructure", "operator"])
def test_missing(data, field):
    del data[field]
    with pytest.raises(ValueError):
        validate(data)


@pytest.mark.parametrize(
    ("field", "key"),
    [
        ("approval", "owner"),
        ("approval", "scope"),
        ("approval", "annex"),
        ("operator", "roles"),
        ("operator", "conflicts"),
        ("infrastructure", "cli"),
        ("infrastructure", "canaries"),
        ("infrastructure", "auth"),
        ("infrastructure", "context"),
    ],
)
def test_changed(data, field, key):
    data[field][key] = "altered"
    with pytest.raises(ValueError):
        validate(data)


def test_separation(data):
    validate(data)
    author = data["operator"]["roles"]["author"][0]
    author["family"] = "GPT"
    validate(data)
    with pytest.raises(ValueError):
        ind.validate(data, "formal", data["run"], data["approval"]["annex"])
    author["id"] = data["run"]
    with pytest.raises(ValueError):
        validate(data)


@pytest.mark.parametrize(
    "key",
    [
        "pid",
        "run",
        "session",
        "model",
        "provider",
        "prompt",
        "manifest",
        "consumed",
        "started",
        "observed",
        "endpoint",
        "revision",
        "cli",
        "extra",
    ],
)
def test_receipt(data, key):
    ids = validate(data)
    r = {
        "version": "ind-v3",
        "run": data["run"],
        "manifest": "a" * 64,
        "prompt": "b" * 64,
        "pid": 32,
        "session": str(uuid4()),
        "consumed": ind.now(),
        "started": ind.now(),
        "observed": ind.now(),
        "provider": "openai",
        "model": ind.MODEL,
        "cli": "0.173.0",
        "endpoint": "chatgpt.com",
        "revision": None,
    }

    def check():
        ind.receipt_check(r, data, ids, "a" * 64, "b" * 64)

    check()
    r[key] = {
        "session": data["operator"]["roles"]["previous"][0]["id"],
        "consumed": "2099-01-01T00:00:00Z",
        "started": "2000-01-01T00:00:00Z",
        "observed": "2099-01-01T00:00:00Z",
        "pid": 0,
    }.get(key, "invalid")
    with pytest.raises(ValueError):
        check()


def test_replay_and_timeout(tmp_path, monkeypatch):
    monkeypatch.setattr(ind, "PRIVATE", tmp_path)
    monkeypatch.setattr(ind, "protected", lambda path: None)
    (tmp_path / "control").mkdir()
    receipt = tmp_path / "control/receipt.json"
    with pytest.raises(ValueError):
        ind.wait_for(receipt, 0)
    ind.publish("receipt.json", '{"x":1,"x":1}')
    with pytest.raises(ValueError):
        ind.read(receipt)
    with pytest.raises(ValueError):
        ind.publish("receipt.json", "{}")
    monkeypatch.undo()
    receipt.chmod(0o666)
    with pytest.raises(ValueError):
        ind.protected(receipt)


def test_zero_exit_is_not_ready(data, tmp_path):
    with pytest.raises(ValueError):
        ind.read(tmp_path / "preflight.json")
    d = {
        "run": data["run"],
        "preflightStatus": "READY",
        "checks": dict.fromkeys(ind.CHECKS, "verified"),
        "static": "a",
        "receipt": "b",
        "conservative": True,
    }
    ind.decision(d, data["run"], "a", "b")
    for key in d:
        with pytest.raises(ValueError):
            ind.decision({**d, key: False}, data["run"], "a", "b")


def test_only_header():
    result = {}
    ind.headers(StringIO("model: test\nuser\nprovider: openai\n"), result)
    assert result == {"model": "test", "complete": True}


def test_child_verifier(data, tmp_path, monkeypatch, capsys):
    """Exercise the same late publication and wait as the isolated child."""
    import json
    import threading

    for name in ("BASE", "IN", "OUT", "CHANNEL"):
        monkeypatch.setattr(ind, name, tmp_path)
    monkeypatch.setattr(ind, "protected", lambda path: None)
    monkeypatch.setattr(ind, "child_custody", lambda pin, receipt: None)
    monkeypatch.setattr(ind, "inputs", lambda: (data, validate(data)))
    monkeypatch.setattr(ind, "capabilities", lambda data, receipt: None)
    channel = tmp_path / "control"
    channel.mkdir()
    monkeypatch.setattr(ind, "CHANNEL", channel)
    monkeypatch.setattr(ind, "PRIVATE", tmp_path)
    for file in ("ind.json", "SHA256SUMS", "01-auditor-prompt.md"):
        (tmp_path / file).write_text(file)
    session = str(uuid4())
    r = {
        "version": "ind-v3",
        "run": data["run"],
        "manifest": ind.digest(tmp_path / "SHA256SUMS"),
        "prompt": ind.digest(tmp_path / "01-auditor-prompt.md"),
        "pid": 42,
        "session": session,
        "consumed": ind.now(),
        "started": ind.now(),
        "observed": ind.now(),
        "provider": "openai",
        "model": ind.MODEL,
        "cli": "0.173.0",
        "endpoint": "chatgpt.com",
        "revision": None,
    }
    monkeypatch.setattr(ind, "DEADLINE", 0)
    with pytest.raises(ValueError, match="timeout"):
        ind.check()
    monkeypatch.setattr(ind, "DEADLINE", 120)
    timer = threading.Timer(0.02, ind.publish, args=("receipt.json", json.dumps(r)))
    timer.start()
    ind.check()
    timer.join()
    assert session in capsys.readouterr().out
    (channel / "other").touch()
    with pytest.raises(ValueError, match="inventory"):
        ind.check()


def test_socket_is_bound_to_client(data, monkeypatch):
    from types import SimpleNamespace

    proc = SimpleNamespace(pid=421, poll=lambda: None)
    fields = {
        "approval": "on-request",
        "mode": "synthetic",
        "cli": "0.173.0",
        "run": data["run"],
        "manifest": "a" * 64,
        "prompt": "b" * 64,
        "session id": str(uuid4()),
        "model": ind.MODEL,
        "provider": "openai",
        "complete": True,
    }
    monkeypatch.setattr(
        ind.socket, "getaddrinfo", lambda *args: [(None, None, None, None, ("192.0.2.1", 443))]
    )

    def observe(lines):
        monkeypatch.setattr(ind.subprocess, "check_output", lambda *args, **kw: next(lines))
        return ind.observe(proc, fields, data, "a" * 64, ind.now())

    valid = '0 0 host:1234 192.0.2.1:443 users:(("codex",pid=421,fd=5))'
    with pytest.raises(StopIteration):
        observe(iter([valid.replace("421", "422")]))
    assert observe(iter([valid]))["pid"] == 421


def test_pin_requires_same_inode_and_read_only(tmp_path, monkeypatch):
    monkeypatch.setattr(ind, "CHANNEL", tmp_path)
    with pytest.raises(ValueError, match="channel"):
        ind.channel_binding("1:2")
    meta = tmp_path.stat()
    with pytest.raises(ValueError, match="mount"):
        ind.channel_binding(f"{meta.st_dev}:{meta.st_ino}")


@pytest.fixture
def package(data, tmp_path, monkeypatch):
    import shutil

    from tests import ind_fixture as fixture_builder

    fixture_builder.build(tmp_path, data["run"], data["infrastructure"], list(ind.PROBES))
    for name, local in ind.OPS.items():
        shutil.copyfile(fixture_builder.ROOT / name, tmp_path / local)
    monkeypatch.setattr(ind, "BASE", tmp_path)
    monkeypatch.setattr(ind, "IN", tmp_path / "in")
    monkeypatch.setattr(ind.os, "access", lambda p, m: False)
    return ind.IN


def test_complete_archive(package, tmp_path):
    data, _ = ind.inputs()
    assert data["mode"] == "synthetic"
    assert len(ind.restore(tmp_path, ind.read(package / "approval.json"))) == 3


@pytest.mark.parametrize(
    ("file", "field", "value"),
    [
        ("approval", "ledger", "consumed"),
        ("approval", "owner", "someone"),
        ("approval", "pending", "0" * 64),
        ("approval", "decision", "PENDING"),
        ("integration", "merge", "0" * 40),
        ("integration", "main", "1" * 40),
        ("integration", "mergedTree", "2" * 40),
        ("integration", "checks", {}),
        ("integration", "required", []),
        ("integration", "files", {}),
        ("roles", "references", {}),
        ("probes", "lines", []),
        ("roles", "conflicts", "unknown"),
        ("integration", "files.scripts/launch-ind.sh.merged", "a" * 40),
        ("roles", "source", "unknown"),
    ],
)
def test_underlying_records(package, file, field, value):
    import json

    from tests import ind_fixture

    p = package / (file + ".json")
    doc = ind.read(p)
    if field == "source":
        next(iter(doc["references"].values()))["source"] = value
    elif field.startswith("files."):
        doc["files"]["scripts/launch-ind.sh"]["merged"] = value
    else:
        doc[field] = value
    p.write_text(json.dumps(doc))
    meta = ind.read(package / "ind.json")
    if file != "integration":
        section, key = {
            "approval": ("approval", "record"),
            "roles": ("operator", "source"),
            "probes": ("infrastructure", "probes"),
        }[file]
        meta[section][key] = ind.digest(p)
    (package / "ind.json").write_text(json.dumps(meta))
    ind_fixture.manifest(package)
    with pytest.raises(ValueError):
        ind.inputs()


@pytest.mark.parametrize(
    "missing", ["approval.json", "roles.json", "integration.json", "pending.md", "probes.json"]
)
def test_hash_without_record(package, missing):
    ind.inputs()
    (package / missing).unlink()
    with pytest.raises(ValueError, match="inventory"):
        ind.inputs()


def test_v2_224aa0d2_projection(package):
    from tests.ind_fixture import manifest

    for name in ("approval.json", "roles.json", "integration.json", "pending.md", "probes.json"):
        (package / name).unlink()
    manifest(package)
    with pytest.raises(ValueError, match="inventory"):
        ind.inputs()


def test_manifest_writable_pending(package, monkeypatch):
    from tests.ind_fixture import manifest

    (package / "pending.md").write_text("altered")
    with pytest.raises(ValueError, match="hashes"):
        ind.inputs()
    manifest(package)
    with pytest.raises(ValueError, match="pending"):
        ind.inputs()
    monkeypatch.setattr(ind.os, "access", lambda p, m: p.name == "roles.json")
    with pytest.raises(ValueError, match="writable"):
        ind.inputs()


def test_labels_without_evidence(data, tmp_path, monkeypatch):
    monkeypatch.setattr(ind, "OUT", tmp_path)
    with pytest.raises(ValueError, match="outputs"):
        ind.proofs(data, tmp_path / "receipt")
    with pytest.raises(ValueError):
        ind.validate_result(dict.fromkeys(ind.CHECKS, "verified"), data, "a" * 64)


def test_release_requires_observed_child_and_proof(tmp_path, monkeypatch, data):
    monkeypatch.setattr(ind, "CHANNEL", tmp_path)
    monkeypatch.setattr(ind, "OUT", tmp_path)
    receipt = tmp_path / "receipt.json"
    receipt.touch()
    with pytest.raises(ValueError, match="order"):
        ind.release_checks(None, data, receipt)
    with pytest.raises(ValueError, match="outputs"):
        ind.release_checks(2, data, receipt)
    (tmp_path / "release").touch()
    with pytest.raises(ValueError, match="order"):
        ind.release_checks(2, data, receipt)


def test_archive_traversal(tmp_path):
    from tests.ind_fixture import packed

    path = tmp_path / "fixture.zip"
    path.write_bytes(packed({"../escape": b"x"}))
    with pytest.raises(ValueError, match="archive"):
        ind.archive(path, tmp_path / "case")
    assert not (tmp_path / "escape").exists()


@pytest.mark.parametrize(
    "field", ["archives", "source", "denied", "versions", "free", "browser", "install", "receipt"]
)
def test_each_probe_is_required(data, field):
    proof = {
        "receipt": "a" * 64,
        "free": 8000000000,
        "utc": ind.now(),
        "denied": dict.fromkeys(
            [
                "/canary",
                "/audit/home/.codex",
                "/outside",
                "/audit/control/invalid",
                "/audit/in/ind.json",
                "/run/ind-auth/bus",
                "/audit/keyring-canary",
            ],
            13,
        ),
        "archives": ["b" * 64] * 3,
        "source": [ind.SII, ind.PASSAGE, "c" * 64],
        "versions": {
            "git": "git version 2.43",
            "python3.13": "Python 3.13.12",
            "node": "v22.24.0",
            "pnpm": "11.7.0",
            "chromium-headless-shell": "Chrome 159.0",
        },
        "install": "reused 1, downloaded 0",
        "browser": "Chromium 0 loopback True",
    }
    ind.validate_result(proof, data, "a" * 64)
    proof[field] = {
        "archives": [],
        "source": [ind.SII, "HTTP 200", "c" * 64],
        "denied": {},
        "versions": {"git": "invalid"},
        "free": 1,
    }.get(field, "")
    with pytest.raises(ValueError):
        ind.validate_result(proof, data, "a" * 64)


def test_historical_muse(package):
    data, _ = ind.inputs()
    previous = data["operator"]["roles"]["previous"]
    refs = ind.read(package / "roles.json")["references"]
    assert [
        (row["model"], row["family"], refs[row["id"]]["declaredFamily"]) for row in previous
    ] == [
        (
            "Muse Ember 1.1 Free (opencode-go/muse-ember-1.1-free) — actual, NOT ChatGPT/GPT family",
            "Muse",
            "Muse (distinct from assigned GPT label; disclosed per ADR-20261213 independence)",
        ),
        (
            "Muse Ember 1.1 Free",
            "Muse",
            "Muse/Ember (distinta de la familia OpenAI/Codex del implementador segun expediente previo)",
        ),
    ]
    assert ind.historical_identity("Codex GPT-6", None)["family"] == "GPT"
    assert ind.historical_identity("unknown", None)["family"] == "unknown"


@pytest.mark.parametrize(
    ("model", "family"),
    [
        ("Muse Ember 1.1 Free", "GPT"),
        ("Muse Ember 1.1 Free", "unknown"),
        ("Muse Ember 1.1 Free", "Claude"),
        ("Codex GPT-6", "Muse"),
        ("unknown", "different from GPT"),
        ("not GPT", "GPT"),
    ],
)
def test_reject_ambiguous_identity(model, family):
    with pytest.raises(ValueError):
        ind.historical_identity(model, family)


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("declaredFamily", "GPT"),
        ("source", ""),
        ("session", str(uuid4())),
        ("model", "unknown"),
        ("family", "unknown"),
    ],
)
def test_reject_false_muse_reference(package, field, value):
    import json

    path = package / "roles.json"
    roles = ind.read(path)
    uid = roles["roles"]["previous"][0]["id"]
    roles["references"][uid][field] = value
    path.write_text(json.dumps(roles))
    data = ind.read(package / "ind.json")
    data["operator"]["source"] = ind.digest(path)
    with pytest.raises(ValueError):
        ind.provenance(data)


def test_later_authorization(package):
    data, _ = ind.inputs()
    g = ind.read(package / "integration.json")
    a = ind.read(package / "approval.json")
    times = [
        g["integrationAuthorizedUtc"],
        g["mergedUtc"],
        g["observedUtc"],
        a["utc"],
        g["certifiedUtc"],
        a["reservedUtc"],
    ]
    assert times == sorted(set(times))
    assert ind.stamp(a["utc"]) - ind.stamp(g["observedUtc"]) == 1
    assert times[-1] <= data["operator"]["utc"]


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("integrationAuthorizedUtc", "2099-01-01T00:00:00Z"),
        ("mergedUtc", "2000-01-01T00:00:00Z"),
        ("observedUtc", "2000-01-01T00:00:00Z"),
        ("observedUtc", "2099-01-01T00:00:00Z"),
        ("certifiedUtc", "2000-01-01T00:00:00Z"),
        ("certifiedUtc", "2099-01-01T00:00:00Z"),
        ("reservedUtc", "2000-01-01T00:00:00Z"),
        ("reservedUtc", "2099-01-01T00:00:00Z"),
        ("run", str(uuid4())),
    ],
)
def test_invalid_timeline(package, field, value):
    g = ind.read(package / "integration.json")
    a = ind.read(package / "approval.json")
    if field == "reservedUtc":
        a[field] = value
    else:
        g[field] = value
    with pytest.raises(ValueError, match=r"time|integration"):
        ind.integration(g, a)


@pytest.mark.parametrize(
    ("message", "hint"),
    [
        ("BLOCKED authentication", "authentication"),
        ("ERROR: 401 Unauthorized", "authentication"),
        ("ERROR: model_not_found", "model"),
        ("ERROR: model is not supported", "model"),
        ("ERROR: 429 usage_limit_reached", "quota"),
        ("ERROR: HTTP 429", "throttled"),
        ("ERROR: HTTP 503", "service"),
        ("ERROR: stream disconnected", "connectivity"),
        ("error: unexpected argument", "configuration"),
        ("ERROR: sandbox failed to spawn", "tools"),
        ("ERROR: connection timed out", "timeout"),
        ("fictional private conversation", None),
    ],
)
def test_client_exit_diagnostic(message, hint, capsys):
    import json
    import subprocess
    import sys
    import threading

    with pytest.raises(ValueError, match="missing decision"), ind.client_trace() as trace:
        proc = subprocess.Popen(
            [
                sys.executable,
                "-c",
                "import sys; print('user'); print('PRIVATE'); print(sys.argv[1]+' OUTPUT_CANARY',file=sys.stderr); sys.exit(23)"
                if not message.startswith("BLOCKED")
                else "import sys; print(sys.argv[1],file=sys.stderr); sys.exit(23)",
                message,
            ],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
        )
        trace.update(proc=proc, phase="await-decision")
        reader = threading.Thread(target=ind.headers, args=(proc.stdout, trace["fields"]))
        reader.start()
        trace["reader"] = reader
        assert proc.wait(timeout=5) == 23
        ind.require(False, "missing decision")
    output = capsys.readouterr().out
    assert "OUTPUT_CANARY" not in output and "PRIVATE" not in output
    assert json.loads(output.removeprefix("client-status ")) == {
        "phase": "await-decision",
        "reason": "missing decision",
        "returncode": 23,
        "supervisorStop": False,
        "hint": hint,
    }


@pytest.mark.parametrize(
    ("action", "code", "reason"),
    [
        ("exit 0", 0, "missing decision"),
        ("kill -TERM $$", -15, "missing decision"),
        ("exec sleep 20", -15, "timeout"),
        (None, None, "process"),
    ],
)
def test_client_stop(action, code, reason, capsys):
    import json
    import subprocess

    with pytest.raises(ValueError, match=reason), ind.client_trace() as trace:
        if action is None:
            raise FileNotFoundError("OUTPUT_CANARY")
        proc = subprocess.Popen(["/bin/sh", "-c", action])
        trace.update(proc=proc, phase="startup")
        proc.wait(timeout=0.5)
        ind.require(False, "missing decision")
    report = json.loads(capsys.readouterr().out.removeprefix("client-status "))
    assert report["returncode"] == code and report["reason"] == reason
    assert report["supervisorStop"] == (reason == "timeout")
    assert report["phase"] == ("launch" if action is None else "startup")


def test_no_free_text_in_diagnostic(capsys):
    with pytest.raises(ValueError, match="check failed"), ind.client_trace() as trace:
        trace["fields"]["hint"] = "OUTPUT_CANARY"
        raise ValueError("OUTPUT_CANARY")
    assert "OUTPUT_CANARY" not in capsys.readouterr().out


def test_supervisor_early_exit(package, tmp_path, monkeypatch, capsys):
    import json
    import subprocess
    import sys
    from types import SimpleNamespace

    channel = tmp_path / "control"
    channel.mkdir()
    out = tmp_path / "out"
    out.mkdir()
    (out / "01-auditor-prompt.md").write_text("fixture")
    monkeypatch.setattr(ind, "PRIVATE", tmp_path)
    monkeypatch.setattr(ind, "OUT", out)
    monkeypatch.setattr(ind, "CHANNEL", channel)
    monkeypatch.setattr(ind.os, "getuid", lambda: 0)
    monkeypatch.setattr(ind.os, "statvfs", lambda _: SimpleNamespace(f_flag=ind.os.ST_RDONLY))
    monkeypatch.setattr("pwd.getpwnam", lambda _: SimpleNamespace(pw_uid=1, pw_gid=1))
    monkeypatch.setattr(ind, "protected", lambda _: None)
    monkeypatch.setattr(ind, "channel_binding", lambda _: None)
    popen = subprocess.Popen

    def fake_client(*args, **kwargs):
        return popen(
            [
                sys.executable,
                "-c",
                "print('user'); print('ERROR: usage_limit_reached OUTPUT_CANARY'); raise SystemExit(7)",
            ],
            stdout=kwargs["stdout"],
            stderr=kwargs["stderr"],
            text=True,
        )

    def observed(proc, fields, data, manifest, started):
        proc.wait(timeout=5)
        return {
            "version": "ind-v3",
            "run": data["run"],
            "manifest": manifest,
            "prompt": ind.digest(out / "01-auditor-prompt.md"),
            "pid": proc.pid,
            "session": str(uuid4()),
            "started": started,
            "observed": ind.now(),
            "provider": "openai",
            "model": ind.MODEL,
            "cli": "0.173.0",
            "endpoint": "chatgpt.com",
            "revision": None,
        }

    monkeypatch.setattr(ind.subprocess, "Popen", fake_client)
    monkeypatch.setattr(ind, "observe", observed)
    with pytest.raises(ValueError, match="missing decision"):
        ind.supervise("synthetic", ind.digest(package / "SHA256SUMS"))
    assert list(channel.iterdir()) == [channel / "receipt.json"]
    output = capsys.readouterr().out
    assert "OUTPUT_CANARY" not in output
    assert json.loads(output.split("client-status ")[1]) == {
        "phase": "await-decision",
        "reason": "missing decision",
        "returncode": 7,
        "supervisorStop": False,
        "hint": "quota",
    }


def test_success_does_not_log_client_output(capsys):
    import json
    import subprocess

    with ind.client_trace() as trace:
        proc = subprocess.Popen(["/bin/true"])
        trace.update(proc=proc, phase="final-prompt")
        assert proc.wait(timeout=5) == 0
    status = json.loads(capsys.readouterr().out.removeprefix("client-status "))
    assert status["reason"] == "completed" and status["returncode"] == 0
    assert status["hint"] is None and not status["supervisorStop"]


def test_duplicate_header_does_not_publish(capsys):
    fields = {}
    ind.headers(StringIO("model: fixture\nmodel: OUTPUT_CANARY\nuser\n"), fields)
    assert fields["invalid"] and not fields.get("complete")
    assert "OUTPUT_CANARY" not in repr(fields) + str(capsys.readouterr())
