from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import Alert

router = APIRouter(prefix="/alerts", tags=["Alerts"])

@router.get("")
async def get_alerts(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Alert).order_by(Alert.created_at.desc()))
    alerts = result.scalars().all()
    return [{
        "id": a.id,
        "severity": a.severity,
        "title": a.title,
        "message": a.message,
        "village_name": a.village_name,
        "evidence": a.evidence_json or {},
        "recommended_action": a.recommended_action,
        "created_at": a.created_at.isoformat(),
        "expires_at": a.expires_at.isoformat(),
        "acknowledged": a.acknowledged
    } for a in alerts]

@router.post("/{alert_id}/acknowledge")
async def acknowledge_alert(alert_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Alert).filter_by(id=alert_id))
    alert = result.scalars().first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert.acknowledged = True
    await db.commit()
    return {"status": "success", "alert_id": alert_id, "acknowledged": True}
