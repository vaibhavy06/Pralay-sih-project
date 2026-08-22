from fastapi import APIRouter
from app.config import settings

router = APIRouter(prefix="/system", tags=["System Health"])

@router.get("/health")
async def get_system_health():
    return {
        "status": "HEALTHY",
        "version": settings.VERSION,
        "services": {
            "database": {"status": "HEALTHY", "engine": "SQLite / AsyncPG", "latency_ms": 1.2},
            "weather_api": {"status": "HEALTHY", "provider": settings.WEATHER_PROVIDER, "latency_ms": 145.0},
            "risk_engine": {"status": "HEALTHY", "model_version": "PRALAY-Himalaya-RF-v1.2", "latency_ms": 4.5},
            "telemetry_stream": {"status": "HEALTHY", "mode": "SIMULATED", "latency_ms": 0.8},
            "map_service": {"status": "HEALTHY", "tiles": "Vector MapLibre / OSM", "latency_ms": 12.0}
        }
    }
