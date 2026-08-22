from fastapi import APIRouter
from app.services.weather import weather_service

router = APIRouter(prefix="/weather", tags=["Weather"])

@router.get("/current")
async def get_current_weather(lat: float = 30.4167, lon: float = 79.0833):
    return await weather_service.get_current_weather(lat, lon)
