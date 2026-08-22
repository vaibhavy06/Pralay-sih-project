import pytest
from app.services.risk_engine import risk_engine
from app.services.lead_time_engine import lead_time_engine

def test_risk_engine_evaluation():
    res = risk_engine.evaluate_village_risk(
        rainfall_3h=85.0,
        soil_saturation_pct=92.0,
        slope_deg=35.0,
        drainage_prox_m=50.0,
        elevation_m=1200.0,
        baseline_vuln=0.75,
        river_stage_m=4.8
    )

    assert "overall_score" in res
    assert 0.0 <= res["overall_score"] <= 100.0
    assert res["risk_class"] in ["LOW", "MODERATE", "HIGH", "CRITICAL"]
    assert "Rainfall Intensity & Accumulation" in res["feature_contributions"]
    assert res["model_metadata"]["version"] == "PRALAY-Himalaya-RF-v1.2"

def test_lead_time_estimation():
    res = lead_time_engine.estimate_lead_time(
        risk_score=82.0,
        rainfall_trend_mmh=25.0,
        soil_saturation_pct=88.0,
        river_stage_m=4.5,
        danger_stage_m=4.8
    )

    assert "lead_time_window" in res
    assert res["confidence"] in ["HIGH", "MEDIUM", "LOW"]
