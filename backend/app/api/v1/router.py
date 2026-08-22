from fastapi import APIRouter
from app.api.v1.auth import router as auth_router
from app.api.v1.regions import router as regions_router
from app.api.v1.weather import router as weather_router
from app.api.v1.telemetry import router as telemetry_router
from app.api.v1.incidents import router as incidents_router
from app.api.v1.risk import router as risk_router
from app.api.v1.simulations import router as simulations_router
from app.api.v1.evacuation import router as evacuation_router
from app.api.v1.shelters import router as shelters_router
from app.api.v1.alerts import router as alerts_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.data_sources import router as data_sources_router
from app.api.v1.assistant import router as assistant_router
from app.api.v1.system import router as system_router
from app.api.v1.stream import router as stream_router
from app.api.v1.providers import router as providers_router

api_v1_router = APIRouter()

api_v1_router.include_router(auth_router)
api_v1_router.include_router(regions_router)
api_v1_router.include_router(weather_router)
api_v1_router.include_router(telemetry_router)
api_v1_router.include_router(incidents_router)
api_v1_router.include_router(risk_router)
api_v1_router.include_router(simulations_router)
api_v1_router.include_router(evacuation_router)
api_v1_router.include_router(shelters_router)
api_v1_router.include_router(alerts_router)
api_v1_router.include_router(analytics_router)
api_v1_router.include_router(data_sources_router)
api_v1_router.include_router(assistant_router)
api_v1_router.include_router(system_router)
api_v1_router.include_router(stream_router)
api_v1_router.include_router(providers_router)
