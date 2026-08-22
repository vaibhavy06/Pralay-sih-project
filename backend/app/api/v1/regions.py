from fastapi import APIRouter, Depends
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Region

router = APIRouter(prefix="/regions", tags=["Regions"])

@router.get("")
async def get_regions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Region))
    regions = result.scalars().all()
    return [{
        "id": r.id,
        "name": r.name,
        "state": r.state,
        "country": r.country,
        "center_lat": r.center_lat,
        "center_lon": r.center_lon,
        "zoom_level": r.zoom_level,
        "description": r.description
    } for r in regions]
