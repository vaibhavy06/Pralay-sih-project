import math
import time
import datetime
from typing import Dict, Any, List

class TelemetryService:
    def __init__(self):
        self.start_time = time.time()

    def generate_sensor_stream(self, sensor_code: str, base_val: float, sensor_type: str, stress_multiplier: float = 1.0) -> Dict[str, Any]:
        """Generate realistic temporal telemetry stream with deterministic wave function."""
        elapsed = time.time() - self.start_time
        # Add subtle wave oscillation
        oscillation = math.sin(elapsed / 10.0) * 2.5
        val = base_val * stress_multiplier + oscillation

        if sensor_type == "SOIL_MOISTURE":
            val = min(max(val, 10.0), 99.9)
            unit = "%"
        elif sensor_type == "RAIN_GAUGE":
            val = max(val, 0.0)
            unit = "mm/h"
        else: # WATER_LEVEL
            val = min(max(val, 0.5), 12.0)
            unit = "m"

        return {
            "sensor_code": sensor_code,
            "sensor_type": sensor_type,
            "value": round(val, 2),
            "unit": unit,
            "quality": "GOOD",
            "mode": "SIMULATED",
            "timestamp": datetime.datetime.utcnow().isoformat()
        }

telemetry_service = TelemetryService()
