import httpx
import datetime
from typing import Dict, Any, Optional
from app.config import settings

class WeatherService:
    def __init__(self):
        self.provider = settings.WEATHER_PROVIDER
        self.cached_weather: Optional[Dict[str, Any]] = None

    async def get_current_weather(self, lat: float = 30.4167, lon: float = 79.0833) -> Dict[str, Any]:
        """Fetch current weather from Open-Meteo or fallback to cached/mock."""
        if self.provider == "open-meteo":
            try:
                url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,precipitation,rain,surface_pressure,wind_speed_10m&hourly=precipitation"
                async with httpx.AsyncClient(timeout=4.0) as client:
                    response = await client.get(url)
                    if response.status_code == 200:
                        data = response.json()
                        current = data.get("current", {})
                        res = {
                            "temperature_c": current.get("temperature_2m", 18.2),
                            "rainfall_mm": current.get("precipitation", 45.0) or current.get("rain", 45.0),
                            "humidity_pct": current.get("relative_humidity_2m", 88.0),
                            "wind_speed_kmh": current.get("wind_speed_10m", 14.2),
                            "pressure_hpa": current.get("surface_pressure", 1008.0),
                            "timestamp": datetime.datetime.utcnow().isoformat(),
                            "provider": "Open-Meteo API",
                            "is_mock": False
                        }
                        self.cached_weather = res
                        return res
            except Exception as e:
                print(f"[WeatherService] Open-Meteo API unavailable ({str(e)}). Falling back to cached/mock.")

        if self.cached_weather:
            self.cached_weather["provider"] = "Cached Weather (Open-Meteo)"
            return self.cached_weather

        # Deterministic Mock Fallback
        return {
            "temperature_c": 17.5,
            "rainfall_mm": 52.4,
            "humidity_pct": 91.0,
            "wind_speed_kmh": 22.0,
            "pressure_hpa": 1004.5,
            "timestamp": datetime.datetime.utcnow().isoformat(),
            "provider": "Mock Weather Engine (Fallback)",
            "is_mock": True
        }

weather_service = WeatherService()
