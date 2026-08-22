import datetime
from typing import Optional, List
from sqlalchemy import String, Float, Integer, Boolean, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(50), default="OPERATOR") # ADMIN, ANALYST, OPERATOR, VIEWER
    created_at: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class Region(Base):
    __tablename__ = "regions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    state: Mapped[str] = mapped_column(String(255), default="Uttarakhand")
    country: Mapped[str] = mapped_column(String(100), default="India")
    center_lat: Mapped[float] = mapped_column(Float, nullable=False)
    center_lon: Mapped[float] = mapped_column(Float, nullable=False)
    zoom_level: Mapped[int] = mapped_column(Integer, default=11)
    description: Mapped[Optional[str]] = mapped_column(Text)

    villages: Mapped[List["Village"]] = relationship("Village", back_populates="region")
    roads: Mapped[List["Road"]] = relationship("Road", back_populates="region")

class Village(Base):
    __tablename__ = "villages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    district: Mapped[str] = mapped_column(String(255), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    elevation_m: Mapped[float] = mapped_column(Float, nullable=False)
    population: Mapped[int] = mapped_column(Integer, nullable=False)
    slope_deg: Mapped[float] = mapped_column(Float, default=24.5)
    drainage_proximity_m: Mapped[float] = mapped_column(Float, default=150.0)
    baseline_vulnerability: Mapped[float] = mapped_column(Float, default=0.5)

    region: Mapped["Region"] = relationship("Region", back_populates="villages")
    shelters: Mapped[List["Shelter"]] = relationship("Shelter", back_populates="village")
    bridges: Mapped[List["Bridge"]] = relationship("Bridge", back_populates="village")
    risk_assessments: Mapped[List["RiskAssessment"]] = relationship("RiskAssessment", back_populates="village")

class Road(Base):
    __tablename__ = "roads"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    road_type: Mapped[str] = mapped_column(String(100), default="NATIONAL_HIGHWAY")
    start_village_id: Mapped[int] = mapped_column(Integer, ForeignKey("villages.id"))
    end_village_id: Mapped[int] = mapped_column(Integer, ForeignKey("villages.id"))
    length_km: Mapped[float] = mapped_column(Float, nullable=False)
    capacity_veh_hr: Mapped[int] = mapped_column(Integer, default=500)
    status: Mapped[str] = mapped_column(String(50), default="OPERATIONAL") # OPERATIONAL, DISRUPTED, BLOCKED, HAZARD_PRONE
    vulnerability_score: Mapped[float] = mapped_column(Float, default=0.2)
    geometry_json: Mapped[Optional[dict]] = mapped_column(JSON)

    region: Mapped["Region"] = relationship("Region", back_populates="roads")

class Bridge(Base):
    __tablename__ = "bridges"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    village_id: Mapped[int] = mapped_column(Integer, ForeignKey("villages.id"))
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    span_m: Mapped[float] = mapped_column(Float, default=45.0)
    max_load_tons: Mapped[float] = mapped_column(Float, default=40.0)
    status: Mapped[str] = mapped_column(String(50), default="OPERATIONAL") # OPERATIONAL, VULNERABLE, CLOSED, DESTROYED
    critical_water_level_m: Mapped[float] = mapped_column(Float, default=4.5)

    village: Mapped["Village"] = relationship("Village", back_populates="bridges")

class River(Base):
    __tablename__ = "rivers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    basin: Mapped[str] = mapped_column(String(255), default="Alaknanda/Mandakini")
    normal_stage_m: Mapped[float] = mapped_column(Float, default=2.1)
    warning_stage_m: Mapped[float] = mapped_column(Float, default=4.0)
    danger_stage_m: Mapped[float] = mapped_column(Float, default=5.5)
    geometry_points_json: Mapped[Optional[dict]] = mapped_column(JSON)

class Shelter(Base):
    __tablename__ = "shelters"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    village_id: Mapped[int] = mapped_column(Integer, ForeignKey("villages.id"))
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    elevation_m: Mapped[float] = mapped_column(Float, nullable=False)
    capacity: Mapped[int] = mapped_column(Integer, nullable=False)
    current_occupancy: Mapped[int] = mapped_column(Integer, default=0)
    status: Mapped[str] = mapped_column(String(50), default="AVAILABLE") # AVAILABLE, LIMITED, FULL, INACCESSIBLE
    amenities_json: Mapped[Optional[dict]] = mapped_column(JSON)
    is_estimated: Mapped[bool] = mapped_column(Boolean, default=False)

    village: Mapped["Village"] = relationship("Village", back_populates="shelters")

class Sensor(Base):
    __tablename__ = "sensors"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    sensor_code: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    sensor_type: Mapped[str] = mapped_column(String(50), nullable=False) # SOIL_MOISTURE, RAIN_GAUGE, WATER_LEVEL
    location_name: Mapped[str] = mapped_column(String(255), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    unit: Mapped[str] = mapped_column(String(50), nullable=False) # %, mm/h, m
    status: Mapped[str] = mapped_column(String(50), default="HEALTHY")
    mode: Mapped[str] = mapped_column(String(50), default="SIMULATED") # LIVE, SIMULATED, HISTORICAL

    readings: Mapped[List["SensorReading"]] = relationship("SensorReading", back_populates="sensor")

class SensorReading(Base):
    __tablename__ = "sensor_readings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    sensor_id: Mapped[int] = mapped_column(Integer, ForeignKey("sensors.id"))
    value: Mapped[float] = mapped_column(Float, nullable=False)
    quality: Mapped[str] = mapped_column(String(50), default="GOOD")
    timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow, index=True)

    sensor: Mapped["Sensor"] = relationship("Sensor", back_populates="readings")

class WeatherObservation(Base):
    __tablename__ = "weather_observations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    temperature_c: Mapped[float] = mapped_column(Float)
    rainfall_mm: Mapped[float] = mapped_column(Float)
    humidity_pct: Mapped[float] = mapped_column(Float)
    wind_speed_kmh: Mapped[float] = mapped_column(Float)
    pressure_hpa: Mapped[float] = mapped_column(Float)
    timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow, index=True)
    provider: Mapped[str] = mapped_column(String(100), default="open-meteo")
    is_mock: Mapped[bool] = mapped_column(Boolean, default=False)

class Incident(Base):
    __tablename__ = "incidents"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    incident_code: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    event_type: Mapped[str] = mapped_column(String(100), nullable=False) # FLOOD, FLASH_FLOOD, LANDSLIDE, CLOUDBURST, DEBRIS_FLOW
    date: Mapped[str] = mapped_column(String(50), nullable=False) # YYYY-MM-DD
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    district: Mapped[str] = mapped_column(String(255), nullable=False)
    severity: Mapped[str] = mapped_column(String(50), default="HIGH") # LOW, MODERATE, HIGH, CRITICAL
    description: Mapped[str] = mapped_column(Text, nullable=False)
    rainfall_mm: Mapped[Optional[float]] = mapped_column(Float)
    casualties: Mapped[Optional[int]] = mapped_column(Integer)
    infrastructure_damage: Mapped[Optional[str]] = mapped_column(Text)
    source_name: Mapped[str] = mapped_column(String(255), nullable=False)
    source_url: Mapped[Optional[str]] = mapped_column(String(500))
    data_confidence: Mapped[str] = mapped_column(String(50), default="VERIFIED") # VERIFIED, HIGH, MEDIUM, LOW

class DataSource(Base):
    __tablename__ = "data_sources"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    provider: Mapped[str] = mapped_column(String(255), nullable=False)
    dataset: Mapped[str] = mapped_column(String(255), nullable=False)
    url: Mapped[str] = mapped_column(String(500), nullable=False)
    license: Mapped[str] = mapped_column(String(255), nullable=False)
    retrieved_at: Mapped[str] = mapped_column(String(100), nullable=False)
    last_updated: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    validation_status: Mapped[str] = mapped_column(String(50), default="VERIFIED")

class RiskAssessment(Base):
    __tablename__ = "risk_assessments"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    village_id: Mapped[int] = mapped_column(Integer, ForeignKey("villages.id"))
    overall_score: Mapped[float] = mapped_column(Float, nullable=False) # 0 to 100
    flood_susceptibility: Mapped[float] = mapped_column(Float, nullable=False) # 0 to 100
    landslide_susceptibility: Mapped[float] = mapped_column(Float, nullable=False) # 0 to 100
    risk_class: Mapped[str] = mapped_column(String(50), nullable=False) # LOW, MODERATE, HIGH, CRITICAL
    estimated_lead_time_min: Mapped[Optional[int]] = mapped_column(Integer)
    feature_contributions_json: Mapped[dict] = mapped_column(JSON, nullable=False)
    timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow, index=True)

    village: Mapped["Village"] = relationship("Village", back_populates="risk_assessments")

class SimulationScenario(Base):
    __tablename__ = "simulation_scenarios"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text)
    rainfall_intensity_mmh: Mapped[float] = mapped_column(Float, default=45.0)
    rainfall_duration_h: Mapped[float] = mapped_column(Float, default=3.0)
    soil_saturation_pct: Mapped[float] = mapped_column(Float, default=85.0)
    river_level_m: Mapped[float] = mapped_column(Float, default=4.8)
    forecast_uncertainty_pct: Mapped[float] = mapped_column(Float, default=15.0)
    bridge_closures_json: Mapped[Optional[dict]] = mapped_column(JSON) # e.g. {"bridge_ids": [2]}
    road_closures_json: Mapped[Optional[dict]] = mapped_column(JSON) # e.g. {"road_ids": [1]}
    interventions_json: Mapped[Optional[dict]] = mapped_column(JSON)
    created_at: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class Alert(Base):
    __tablename__ = "alerts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    region_id: Mapped[int] = mapped_column(Integer, ForeignKey("regions.id"))
    severity: Mapped[str] = mapped_column(String(50), nullable=False) # INFO, WATCH, WARNING, CRITICAL
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    village_name: Mapped[Optional[str]] = mapped_column(String(255))
    evidence_json: Mapped[Optional[dict]] = mapped_column(JSON)
    recommended_action: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)
    expires_at: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)
    acknowledged: Mapped[bool] = mapped_column(Boolean, default=False)

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_email: Mapped[str] = mapped_column(String(255), nullable=False)
    action: Mapped[str] = mapped_column(String(255), nullable=False)
    resource: Mapped[str] = mapped_column(String(255), nullable=False)
    details: Mapped[Optional[dict]] = mapped_column(JSON)
    ip_address: Mapped[Optional[str]] = mapped_column(String(100))
    timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)
