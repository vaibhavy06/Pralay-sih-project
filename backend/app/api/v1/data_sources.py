from fastapi import APIRouter, Depends
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.db.models import DataSource

router = APIRouter(prefix="/data-sources", tags=["Data Sources"])

@router.get("")
async def get_data_sources(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(DataSource))
    sources = result.scalars().all()
    return [{
        "id": ds.id,
        "name": ds.name,
        "provider": ds.provider,
        "dataset": ds.dataset,
        "url": ds.url,
        "license": ds.license,
        "retrieved_at": ds.retrieved_at,
        "last_updated": ds.last_updated,
        "description": ds.description,
        "validation_status": ds.validation_status
    } for ds in sources]
