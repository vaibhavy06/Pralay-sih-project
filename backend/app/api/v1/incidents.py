from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Incident

router = APIRouter(prefix="/incidents", tags=["Incidents"])

@router.get("")
async def get_incidents(
    event_type: Optional[str] = Query(None),
    severity: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    query = select(Incident)
    if event_type:
        query = query.filter_by(event_type=event_type)
    if severity:
        query = query.filter_by(severity=severity)
        
    result = await db.execute(query)
    incidents = result.scalars().all()
    return [{
        "id": inc.id,
        "incident_code": inc.incident_code,
        "event_type": inc.event_type,
        "date": inc.date,
        "latitude": inc.latitude,
        "longitude": inc.longitude,
        "district": inc.district,
        "severity": inc.severity,
        "description": inc.description,
        "rainfall_mm": inc.rainfall_mm if inc.rainfall_mm is not None else "Unknown",
        "casualties": inc.casualties if inc.casualties is not None else "Unknown",
        "infrastructure_damage": inc.infrastructure_damage or "Unknown",
        "source_name": inc.source_name,
        "source_url": inc.source_url or "#",
        "data_confidence": inc.data_confidence
    } for inc in incidents]
