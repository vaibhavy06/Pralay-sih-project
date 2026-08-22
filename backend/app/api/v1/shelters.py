from fastapi import APIRouter, Depends
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Shelter, Village

router = APIRouter(prefix="/shelters", tags=["Shelters"])

@router.get("")
async def get_shelters(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Shelter))
    shelters = result.scalars().all()
    out = []
    for s in shelters:
        v_res = await db.execute(select(Village).filter_by(id=s.village_id))
        v = v_res.scalars().first()
        out.append({
            "id": s.id,
            "name": s.name,
            "village_name": v.name if v else "Unknown Sector",
            "latitude": s.latitude,
            "longitude": s.longitude,
            "elevation_m": s.elevation_m,
            "capacity": s.capacity,
            "current_occupancy": s.current_occupancy,
            "available_capacity": max(s.capacity - s.current_occupancy, 0),
            "status": s.status,
            "amenities": s.amenities_json or {},
            "is_estimated": s.is_estimated
        })
    return out
