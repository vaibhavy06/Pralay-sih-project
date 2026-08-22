from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Village, Road, Bridge, Shelter
from app.services.simulation_engine import simulation_engine
from app.services.cascade_engine import cascade_engine

router = APIRouter(prefix="/simulations", tags=["Simulations"])

class SimulationRequest(BaseModel):
    rainfall_intensity_mmh: float = 65.0
    rainfall_duration_h: float = 3.0
    soil_saturation_pct: float = 88.0
    river_level_m: float = 4.8
    closed_bridge_ids: List[int] = []
    closed_road_ids: List[int] = []
    active_interventions: List[str] = []

@router.post("/run")
async def run_simulation(req: SimulationRequest, db: AsyncSession = Depends(get_db)):
    v_res = await db.execute(select(Village))
    villages = [{"id": v.id, "name": v.name, "population": v.population, "slope_deg": v.slope_deg, "drainage_proximity_m": v.drainage_proximity_m, "elevation_m": v.elevation_m, "baseline_vulnerability": v.baseline_vulnerability} for v in v_res.scalars().all()]
    
    r_res = await db.execute(select(Road))
    roads = [{"id": r.id, "name": r.name, "length_km": r.length_km, "vulnerability_score": r.vulnerability_score, "status": r.status} for r in r_res.scalars().all()]
    
    b_res = await db.execute(select(Bridge))
    bridges = [{"id": b.id, "name": b.name, "status": b.status, "critical_water_level_m": b.critical_water_level_m} for b in b_res.scalars().all()]

    s_res = await db.execute(select(Shelter))
    shelters = [{"id": s.id, "name": s.name, "capacity": s.capacity, "status": s.status} for s in s_res.scalars().all()]

    return simulation_engine.run_simulation(
        villages=villages,
        roads=roads,
        bridges=bridges,
        shelters=shelters,
        rainfall_intensity_mmh=req.rainfall_intensity_mmh,
        rainfall_duration_h=req.rainfall_duration_h,
        soil_saturation_pct=req.soil_saturation_pct,
        river_level_m=req.river_level_m,
        closed_bridge_ids=req.closed_bridge_ids,
        closed_road_ids=req.closed_road_ids,
        active_interventions=req.active_interventions
    )

@router.get("/counterfactuals")
async def get_counterfactuals(
    rainfall_intensity_mmh: float = 65.0,
    soil_saturation_pct: float = 88.0,
    river_level_m: float = 4.8,
    db: AsyncSession = Depends(get_db)
):
    v_res = await db.execute(select(Village))
    villages = [{"id": v.id, "name": v.name, "population": v.population, "slope_deg": v.slope_deg, "drainage_proximity_m": v.drainage_proximity_m, "elevation_m": v.elevation_m, "baseline_vulnerability": v.baseline_vulnerability} for v in v_res.scalars().all()]
    r_res = await db.execute(select(Road))
    roads = [{"id": r.id, "name": r.name, "length_km": r.length_km, "vulnerability_score": r.vulnerability_score, "status": r.status} for r in r_res.scalars().all()]
    b_res = await db.execute(select(Bridge))
    bridges = [{"id": b.id, "name": b.name, "status": b.status, "critical_water_level_m": b.critical_water_level_m} for b in b_res.scalars().all()]
    s_res = await db.execute(select(Shelter))
    shelters = [{"id": s.id, "name": s.name, "capacity": s.capacity, "status": s.status} for s in s_res.scalars().all()]

    return simulation_engine.compute_counterfactual_interventions(
        villages, roads, bridges, shelters,
        rainfall_intensity_mmh=rainfall_intensity_mmh,
        soil_saturation_pct=soil_saturation_pct,
        river_level_m=river_level_m
    )

@router.get("/cascade")
async def get_cascade_graph(
    rainfall_intensity_mmh: float = 55.0,
    soil_saturation_pct: float = 85.0,
    river_level_m: float = 4.2
):
    return cascade_engine.get_cascade_graph(
        rainfall_intensity_mmh=rainfall_intensity_mmh,
        soil_saturation_pct=soil_saturation_pct,
        river_level_m=river_level_m
    )
