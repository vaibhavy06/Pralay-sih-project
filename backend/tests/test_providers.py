import pytest
from app.services.providers import telemetry_provider

@pytest.mark.asyncio
async def test_telemetry_provider_status():
    status_list = await telemetry_provider.get_system_health()
    assert isinstance(status_list, list)
    assert len(status_list) >= 4
    names = [s.provider_name for s in status_list]
    assert "Open-Meteo Weather Stream" in names
    assert "CWC Hydro Telemetry" in names
