from typing import Optional, List
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Village, Road, Shelter
from app.services.evacuation_planner import evacuation_planner

router = APIRouter(prefix="/evacuation", tags=["Evacuation"])

class EvacuationPlanRequest(BaseModel):
    source_village_id: int = 5 # Sonprayag default
    target_shelter_id: Optional[int] = None
    blocked_road_ids: List[int] = []

@router.post("/plan")
async def plan_evacuation_route(req: EvacuationPlanRequest, db: AsyncSession = Depends(get_db)):
    v_res = await db.execute(select(Village))
    villages = [{"id": v.id, "name": v.name, "latitude": v.latitude, "longitude": v.longitude} for v in v_res.scalars().all()]

    r_res = await db.execute(select(Road))
    roads = [{"id": r.id, "name": r.name, "start_village_id": r.start_village_id, "end_village_id": r.end_village_id, "length_km": r.length_km, "vulnerability_score": r.vulnerability_score, "status": r.status} for r in r_res.scalars().all()]

    s_res = await db.execute(select(Shelter))
    shelters = [{"id": s.id, "village_id": s.village_id, "name": s.name, "latitude": s.latitude, "longitude": s.longitude, "capacity": s.capacity, "current_occupancy": s.current_occupancy, "status": s.status} for s in s_res.scalars().all()]

    return evacuation_planner.plan_evacuation(
        villages=villages,
        roads=roads,
        shelters=shelters,
        source_village_id=req.source_village_id,
        target_shelter_id=req.target_shelter_id,
        blocked_road_ids=req.blocked_road_ids
    )
