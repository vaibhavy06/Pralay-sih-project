import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.v1.router import api_v1_router
from app.db.database import engine, Base
from app.db.seed import seed_data

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="PRALAY — Predictive Resilience & Adaptive Life-saving AI disaster decision-support platform backend."
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(api_v1_router, prefix=settings.API_V1_STR)

@app.on_event("startup")
async def startup_event():
    print("[PRALAY Backend] Initializing database tables and auto-seeding pilot dataset...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    await seed_data()
    print("[PRALAY Backend] System online.")

@app.get("/health")
async def health():
    return {"status": "ok", "service": "PRALAY Backend", "version": settings.VERSION}

@app.get("/ready")
async def ready():
    return {"status": "ready"}
