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
        "version": "ind-v2",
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
        "version": "ind-v2",
        "run": data["run"],
        "manifest": "a" * 64,
        "prompt": "b" * 64,
        "pid": 32,
        "session": str(uuid4()),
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
    channel = tmp_path / "control"
    channel.mkdir()
    monkeypatch.setattr(ind, "CHANNEL", channel)
    monkeypatch.setattr(ind, "PRIVATE", tmp_path)
    for file in ("ind.json", "SHA256SUMS", "01-auditor-prompt.md"):
        (tmp_path / file).write_text(file)
    session = str(uuid4())
    r = {
        "version": "ind-v2",
        "run": data["run"],
        "manifest": ind.digest(tmp_path / "SHA256SUMS"),
        "prompt": ind.digest(tmp_path / "01-auditor-prompt.md"),
        "pid": 42,
        "session": session,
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
