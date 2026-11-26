from app.routes.health import health


def test_health_returns_expected_contract():
    result = health()
    assert result.status == "ok"
    assert result.service == "api"
    assert result.version == "0.1.0"
