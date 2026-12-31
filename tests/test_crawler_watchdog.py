import json
import subprocess
from datetime import UTC, datetime, timedelta
from unittest.mock import patch

import crawler_watchdog as watchdog
import pytest

NOW = datetime(2026, 12, 31, 16, tzinfo=UTC)


def item(minutes, status="completed"):
    return {"created_at": (NOW - timedelta(minutes=minutes)).isoformat(), "status": status}


def test_fresh_cursor_including_boundary():
    with patch.object(
        watchdog, "gh", return_value=json.dumps({"actions_caches": [item(75)]})
    ) as gh:
        assert "reciente" in watchdog.check(NOW)
        gh.assert_called_once()
        assert "ref=refs/heads/main&key=crawler-v1-" in gh.call_args.args[1]


@pytest.mark.parametrize("cursor", [[], [item(76)]])
def test_dispatch_only_main_when_overdue(cursor):
    with patch.object(
        watchdog,
        "gh",
        side_effect=[
            json.dumps({"actions_caches": cursor}),
            json.dumps({"workflow_runs": [item(90)]}),
            "",
        ],
    ) as gh:
        assert "solicitada" in watchdog.check(NOW)
        assert gh.call_count == 3
        assert gh.call_args.args == (
            "workflow",
            "run",
            "crawler-health.yml",
            "--repo",
            "cortega26/Monedario",
            "--ref",
            "main",
        )


@pytest.mark.parametrize("run", [item(2), item(15, "queued"), item(30, "in_progress")])
def test_no_duplicate_run(run):
    with (
        patch.object(watchdog, "latest", side_effect=[None, run]),
        patch.object(watchdog, "gh") as gh,
    ):
        watchdog.check(NOW)
        gh.assert_not_called()


def test_stuck_run_alerts_without_dispatch():
    with (
        patch.object(
            watchdog,
            "latest",
            side_effect=[None, {"created_at": "2000-01-01T00:00:00Z", "status": "queued"}],
        ),
        patch.object(watchdog, "gh") as gh,
        patch.object(subprocess, "run") as notify,
    ):
        assert watchdog.main() == 1
        gh.assert_not_called()
        assert "pendiente" in notify.call_args.args[0][-1]


@pytest.mark.parametrize("payload", ["{}", '{"actions_caches":null}', "invalid"])
def test_bad_api_response_never_dispatches(payload):
    with patch.object(watchdog, "gh", return_value=payload) as gh, patch.object(subprocess, "run"):
        assert watchdog.main() == 1
        gh.assert_called_once()


def test_dispatch_failure_does_not_expose_output(capsys):
    with (
        patch.object(watchdog, "latest", side_effect=[None, None]),
        patch.object(watchdog, "gh", side_effect=subprocess.CalledProcessError(1, "private")),
        patch.object(subprocess, "run") as notify,
    ):
        assert watchdog.main() == 1
        assert "private" not in capsys.readouterr().err
        assert "private" not in str(notify.call_args)


def test_missing_cursor_after_run_alerts_during_cooldown():
    with (
        patch.object(watchdog, "latest", side_effect=[None, item(15)]),
        patch.object(watchdog, "gh") as gh,
    ):
        with pytest.raises(RuntimeError, match="sin guardar"):
            watchdog.check(NOW)
        gh.assert_not_called()


def test_future_cursor_does_not_suppress_monitor_silently():
    with (
        patch.object(watchdog, "latest", return_value=item(-5)),
        pytest.raises(ValueError, match="clock"),
    ):
        watchdog.check(NOW)
