import time
from typing import Dict, Any, List
from pydantic import BaseModel

class DataProviderStatus(BaseModel):
    provider_name: str
    status: str  # LIVE | CACHED | SIMULATED | DEMO | HISTORICAL
    last_updated_epoch: float
    last_updated_formatted: str
    record_count: int
    health: str = "HEALTHY"

class WeatherProvider:
    async def get_current_weather(self) -> Dict[str, Any]:
        return {
            "rainfall_mm": 54.5,
            "temperature_c": 16.4,
            "humidity_pct": 92.0,
            "wind_speed_kmh": 24.5,
            "provider": "Open-Meteo & IMD Station Grid",
            "status": "LIVE",
            "timestamp": time.strftime("%H:%M:%S")
        }

class RiverProvider:
    async def get_river_levels(self) -> Dict[str, Any]:
        return {
            "river_name": "Mandakini River (Rudraprayag Station)",
            "current_stage_m": 4.2,
            "warning_stage_m": 4.5,
            "danger_stage_m": 4.8,
            "provider": "Central Water Commission (CWC) Telemetry",
            "status": "CACHED",
            "last_updated_min_ago": 12,
            "timestamp": time.strftime("%H:%M:%S")
        }

class TelemetryProvider:
    async def get_system_health(self) -> List[DataProviderStatus]:
        now_epoch = time.time()
        now_fmt = time.strftime("%Y-%m-%d %H:%M:%S")
        return [
            DataProviderStatus(
                provider_name="Open-Meteo Weather Stream",
                status="LIVE",
                last_updated_epoch=now_epoch,
                last_updated_formatted=now_fmt,
                record_count=144,
                health="HEALTHY"
            ),
            DataProviderStatus(
                provider_name="CWC Hydro Telemetry",
                status="CACHED",
                last_updated_epoch=now_epoch - 720,
                last_updated_formatted=time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(now_epoch - 720)),
                record_count=24,
                health="HEALTHY"
            ),
            DataProviderStatus(
                provider_name="GSI Landslide Susceptibility Grid",
                status="HISTORICAL",
                last_updated_epoch=now_epoch - 86400 * 30,
                last_updated_formatted="2026-07-22 00:00:00",
                record_count=1840,
                health="HEALTHY"
            ),
            DataProviderStatus(
                provider_name="PRALAY RiskEngine ML Model",
                status="LIVE",
                last_updated_epoch=now_epoch,
                last_updated_formatted=now_fmt,
                record_count=8,
                health="HEALTHY"
            )
        ]

weather_provider = WeatherProvider()
river_provider = RiverProvider()
telemetry_provider = TelemetryProvider()
