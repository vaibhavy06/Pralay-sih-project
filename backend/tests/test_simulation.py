from app.services.simulation_engine import simulation_engine

def test_simulation_run():
    villages = [
        {"id": 1, "name": "Sonprayag", "population": 1840, "slope_deg": 38.0, "drainage_proximity_m": 25.0, "elevation_m": 1820.0, "baseline_vulnerability": 0.88},
        {"id": 2, "name": "Guptkashi", "population": 4250, "slope_deg": 28.2, "drainage_proximity_m": 120.0, "elevation_m": 1319.0, "baseline_vulnerability": 0.72}
    ]
    roads = [
        {"id": 101, "name": "NH-107", "length_km": 18.5, "vulnerability_score": 0.85, "status": "OPERATIONAL"}
    ]
    bridges = [
        {"id": 201, "name": "Sonprayag Bridge", "status": "OPERATIONAL", "critical_water_level_m": 3.8}
    ]
    shelters = [
        {"id": 301, "name": "Guptkashi Center", "capacity": 850, "status": "AVAILABLE"}
    ]

    sim_res = simulation_engine.run_simulation(
        villages, roads, bridges, shelters,
        rainfall_intensity_mmh=75.0,
        rainfall_duration_h=3.0,
        soil_saturation_pct=90.0,
        river_level_m=4.5,
        closed_bridge_ids=[201],
        closed_road_ids=[],
        active_interventions=["EVACUATE_SONPRAYAG"]
    )

    assert "summary" in sim_res
    assert sim_res["summary"]["simulated_exposed_pop"] >= 0
    assert len(sim_res["bridge_statuses"]) == 1
    assert sim_res["bridge_statuses"][0]["status"] == "CLOSED"
