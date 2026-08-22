from fastapi import APIRouter
from typing import List
from app.services.providers import telemetry_provider, DataProviderStatus

router = APIRouter(prefix="/providers", tags=["Data Providers"])

@router.get("/status", response_model=List[DataProviderStatus])
async def get_providers_status():
    return await telemetry_provider.get_system_health()
