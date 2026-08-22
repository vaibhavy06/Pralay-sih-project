from fastapi import APIRouter, Depends
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Sensor
from app.services.telemetry import telemetry_service

router = APIRouter(prefix="/telemetry", tags=["Telemetry"])

@router.get("/sensors")
async def get_sensors(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Sensor))
    sensors = result.scalars().all()
    res = []
    for s in sensors:
        base = 85.0 if s.sensor_type == "SOIL_MOISTURE" else (48.0 if s.sensor_type == "RAIN_GAUGE" else 3.8)
        stream_reading = telemetry_service.generate_sensor_stream(s.sensor_code, base, s.sensor_type)
        res.append({
            "id": s.id,
            "sensor_code": s.sensor_code,
            "sensor_type": s.sensor_type,
            "location_name": s.location_name,
            "latitude": s.latitude,
            "longitude": s.longitude,
            "unit": s.unit,
            "current_value": stream_reading["value"],
            "quality": stream_reading["quality"],
            "mode": s.mode,
            "timestamp": stream_reading["timestamp"]
        })
    return res
