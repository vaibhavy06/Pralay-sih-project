import asyncio
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from app.config import settings

engine = create_async_engine(
    settings.DATABASE_URL,
    echo=False,
    future=True
)

AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False
)

class Base(DeclarativeBase):
    pass

_db_initialized = False

async def ensure_db_initialized():
    global _db_initialized
    if not _db_initialized:
        try:
            from app.db.seed import seed_data
            await seed_data()
            _db_initialized = True
        except Exception as e:
            print(f"[PRALAY DB Auto-Init Warning] {e}")

async def get_db():
    await ensure_db_initialized()
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
