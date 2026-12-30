import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

def get_default_db_url():
    if os.environ.get("VERCEL"):
        return "sqlite+aiosqlite:////tmp/pralay.db"
    return "sqlite+aiosqlite:///./pralay.db"

class Settings(BaseSettings):
    PROJECT_NAME: str = "PRALAY - Predictive Resilience & Adaptive Life-saving AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Security
    SECRET_KEY: str = os.environ.get("SECRET_KEY", "dev-only-change-me")
    CORS_ORIGINS: str = os.environ.get("CORS_ORIGINS", "http://localhost:3000")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 # 24 hours
    
    # Database
    DATABASE_URL: str = get_default_db_url()
    
    # External APIs
    WEATHER_PROVIDER: str = "open-meteo" # open-meteo or mock
    WEATHER_API_KEY: Optional[str] = None
    LLM_API_KEY: Optional[str] = None
    
    # Telemetry Simulation Mode
    DEMO_MODE: bool = True
    
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
