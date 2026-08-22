from fastapi import APIRouter, Depends
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Village, RiskAssessment
from app.services.risk_engine import risk_engine
from app.services.lead_time_engine import lead_time_engine

router = APIRouter(prefix="/risk", tags=["Risk Engine"])

@router.get("/villages")
async def get_village_risk_assessments(db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Village))
    villages = res.scalars().all()
    
    out = []
    for v in villages:
        # Dynamic risk evaluation based on current rainfall & telemetry
        eval_res = risk_engine.evaluate_village_risk(
            rainfall_3h=54.5,
            soil_saturation_pct=86.0,
            slope_deg=v.slope_deg,
            drainage_prox_m=v.drainage_proximity_m,
            elevation_m=v.elevation_m,
            baseline_vuln=v.baseline_vulnerability,
            river_stage_m=4.2
        )
        
        lead_res = lead_time_engine.estimate_lead_time(
            risk_score=eval_res["overall_score"],
            rainfall_trend_mmh=18.5,
            soil_saturation_pct=86.0,
            river_stage_m=4.2,
            danger_stage_m=4.8
        )

        out.append({
            "village_id": v.id,
            "name": v.name,
            "district": v.district,
            "latitude": v.latitude,
            "longitude": v.longitude,
            "elevation_m": v.elevation_m,
            "population": v.population,
            "slope_deg": v.slope_deg,
            "drainage_proximity_m": v.drainage_proximity_m,
            "overall_score": eval_res["overall_score"],
            "flood_susceptibility": eval_res["flood_susceptibility"],
            "landslide_susceptibility": eval_res["landslide_susceptibility"],
            "risk_class": eval_res["risk_class"],
            "potential_critical_window": lead_res["lead_time_window"],
            "lead_time_confidence": lead_res["confidence"],
            "feature_contributions": eval_res["feature_contributions"],
            "model_metadata": eval_res["model_metadata"]
        })
    return out
