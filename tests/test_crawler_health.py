from datetime import UTC, datetime, timedelta
from unittest.mock import patch

import crawler_health


def sample_with(groups):
    return {
        "httpRequestsAdaptiveGroups": groups,
        "recent": [{"count": 4}] if groups else [],
        "googlebot": [{"count": 4}],
        "bingbot": [{"count": 9}],
    }


def test_forbidden():
    groups = [
        {"dimensions": {"edgeResponseStatus": 200}, "count": 25},
        {"dimensions": {"edgeResponseStatus": 403}, "count": 3},
    ]
    with patch.object(crawler_health, "fetch_groups", return_value=sample_with(groups)):
        code, message = crawler_health.check()
    assert code == 1
    assert "3/28" in message


def test_no_traffic_is_distinct_from_success():
    with patch.object(crawler_health, "fetch_groups", return_value=sample_with([])):
        assert crawler_health.check()[0] == 1
        assert "Sin solicitudes" in crawler_health.check()[1]
    groups = [{"dimensions": {"edgeResponseStatus": 200}, "count": 25}]
    with patch.object(crawler_health, "fetch_groups", return_value=sample_with(groups)):
        assert crawler_health.check()[0] == 0


def test_errors_do_not_leak_credentials():
    with patch.object(crawler_health, "fetch_groups", side_effect=ValueError("secret")):
        code, message = crawler_health.check()
    assert code == 2
    assert "secret" not in message


def test_http_alerts():
    for status in (403, 429, 500, 503, 599):
        with patch.object(
            crawler_health,
            "fetch_groups",
            return_value=sample_with([{"count": 2, "dimensions": {"edgeResponseStatus": status}}]),
        ):
            code, message = crawler_health.check()
            assert code == 1
            assert str(status) in message


def test_malformed_sample_is_not_healthy():
    for count in (-1, True, "1"):
        with patch.object(
            crawler_health,
            "fetch_groups",
            return_value=sample_with([{"count": count, "dimensions": {"edgeResponseStatus": 200}}]),
        ):
            assert crawler_health.check()[0] == 2


def test_gap_after_resume(tmp_path):
    state = tmp_path / "last"
    end = datetime(2026, 12, 30, 10, tzinfo=UTC)
    previous = end - timedelta(hours=8)
    crawler_health.record_sample(state, previous)
    incident = sample_with([{"count": 1, "dimensions": {"edgeResponseStatus": 403}}])
    healthy = sample_with([])
    healthy["recent"] = [{"count": 2}]
    with patch.object(
        crawler_health, "fetch_groups", side_effect=[TimeoutError(), incident, healthy]
    ) as fetch:
        assert crawler_health.check_interval(end, state)[0] == 2
        assert int(state.read_text()) == previous.timestamp()
        assert crawler_health.check_interval(end, state)[0] == 1
        fetch.assert_called_with(previous, end)
        later = end + timedelta(minutes=15)
        assert crawler_health.check_interval(later, state)[0] == 0
        fetch.assert_called_with(end, later)


def test_bootstrap_and_truncated_gap(tmp_path):
    state = tmp_path / "last"
    end = datetime(2026, 12, 30, 10, tzinfo=UTC)
    healthy = sample_with([{"count": 2, "dimensions": {"edgeResponseStatus": 200}}])
    with patch.object(crawler_health, "fetch_groups", return_value=healthy) as fetch:
        assert crawler_health.check_interval(end, state)[0] == 0
        fetch.assert_called_with(end - timedelta(hours=2), end)
        later = end + timedelta(hours=30)
        code, message = crawler_health.check_interval(later, state)
        assert code == 1 and "incompleto" in message
        fetch.assert_called_with(later - timedelta(hours=24), later)


def test_public_signals():
    site = crawler_health.SITE
    pages = crawler_health.PAGES
    responses = {
        "/robots.txt": (f"User-agent: *\nAllow: /\nSitemap: {site}/sitemap-index.xml", []),
        "/sitemap-index.xml": (
            f"<sitemapindex><sitemap><loc>{site}/sitemap-0.xml</loc></sitemap></sitemapindex>",
            [],
        ),
        "/sitemap-0.xml": (
            "<urlset>" + "".join(f"<url><loc>{site}{p}</loc></url>" for p in pages) + "</urlset>",
            [],
        ),
        **{p: (f'<link rel="canonical" href="{site}{p}">', []) for p in pages},
    }
    with patch.object(crawler_health, "read_public", side_effect=responses.__getitem__):
        assert crawler_health.public_issues() == []
        responses["/robots.txt"] = ("User-agent: Googlebot\nDisallow: /", [])
        responses["/sitemap-0.xml"] = ("<urlset/>", [])
        responses["/"] = ('<meta name="robots" content="NOINDEX, follow">', [])
        responses[pages[1]] = (responses[pages[1]][0], ["bingbot: noindex"])
        issues = crawler_health.public_issues()
        assert "robots.txt bloquea Googlebot en /" in issues
        assert "Canonical incorrecta en /" in issues
        assert "Falta en sitemap: /" in issues
        for p in pages:
            assert f"Exclusión de índice en {p}" in issues


def test_failed_fetch_does_not_reset_coverage(tmp_path, monkeypatch):
    monkeypatch.setenv("STATE_DIRECTORY", str(tmp_path))
    with (
        patch.object(crawler_health, "fetch_groups", side_effect=TimeoutError("secret")),
        patch.object(crawler_health, "public_issues", return_value=["alerta"]),
    ):
        code, message = crawler_health.monitor()
    assert code == 2
    assert "alerta" in message and "secret" not in message
    assert not (tmp_path / "last").exists()


def test_public_error_preserves_http_alert(monkeypatch):
    monkeypatch.delenv("STATE_DIRECTORY", raising=False)
    with (
        patch.object(crawler_health, "check", return_value=(1, "HTTP 429")),
        patch.object(crawler_health, "read_public", side_effect=TimeoutError("secret")),
    ):
        code, message = crawler_health.monitor()
    assert code == 1
    assert "/robots.txt" in message and "/calculadoras/conversor-utm/" in message
    assert "429" in message and "secret" not in message


def test_independent_silence():
    for silent, active in [("googlebot", "bingbot"), ("bingbot", "googlebot")]:
        sample = {
            "recent": [{"count": 1}],
            "httpRequestsAdaptiveGroups": [
                {"count": 25, "dimensions": {"edgeResponseStatus": 200}}
            ],
            silent: [],
            active: [{"count": 8}],
        }
        with patch.object(crawler_health, "fetch_groups", return_value=sample):
            code, message = crawler_health.check()
        assert code == 1
        assert silent in message.lower()
        assert active not in message.lower()


def test_missing_provider_field_is_not_silence():
    with patch.object(
        crawler_health,
        "fetch_groups",
        return_value={"httpRequestsAdaptiveGroups": [], "googlebot": []},
    ):
        assert crawler_health.check()[0] == 2


def test_remote_mode_never_notifies_desktop():
    with (
        patch.object(crawler_health, "monitor", return_value=(1, "alerta")),
        patch.object(crawler_health.subprocess, "run") as notify,
    ):
        assert crawler_health.main(remote=True) == 1
        notify.assert_not_called()


def test_silence_does_not_hide_throttling():
    sample = sample_with([{"count": 3, "dimensions": {"edgeResponseStatus": 429}}])
    sample["bingbot"] = [{"count": 0}]
    with patch.object(crawler_health, "fetch_groups", return_value=sample):
        code, message = crawler_health.check()
    assert code == 1
    assert "bingbot" in message and "429" in message


def test_invalid_bot_data():
    for value in (None, {}, [{"count": "1"}]):
        sample = sample_with([])
        sample["googlebot"] = value
        with patch.object(crawler_health, "fetch_groups", return_value=sample):
            assert crawler_health.check()[0] == 2


def test_old_traffic_does_not_mask_recent_silence():
    sample = sample_with([{"count": 10, "dimensions": {"edgeResponseStatus": 200}}])
    sample["recent"] = []
    with patch.object(crawler_health, "fetch_groups", return_value=sample):
        code, message = crawler_health.check()
    assert code == 1 and "Sin solicitudes" in message
