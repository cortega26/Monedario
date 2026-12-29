from unittest.mock import patch

import crawler_health


def test_forbidden():
    groups = [
        {"dimensions": {"edgeResponseStatus": 200}, "count": 25},
        {"dimensions": {"edgeResponseStatus": 403}, "count": 3},
    ]
    with patch.object(crawler_health, "fetch_groups", return_value=groups):
        code, message = crawler_health.check()
    assert code == 1
    assert "3/28" in message


def test_no_traffic_is_distinct_from_success():
    with patch.object(crawler_health, "fetch_groups", return_value=[]):
        assert "Sin solicitudes" in crawler_health.check()[1]
    groups = [{"dimensions": {"edgeResponseStatus": 200}, "count": 25}]
    with patch.object(crawler_health, "fetch_groups", return_value=groups):
        assert crawler_health.check()[0] == 0


def test_errors_do_not_leak_credentials():
    with patch.object(crawler_health, "fetch_groups", side_effect=ValueError("secret")):
        code, message = crawler_health.check()
    assert code == 2
    assert "secret" not in message
