from app.services.evacuation_planner import evacuation_planner

def test_evacuation_planner():
    villages = [
        {"id": 1, "name": "Sonprayag", "latitude": 30.6300, "longitude": 79.0100},
        {"id": 2, "name": "Guptkashi", "latitude": 30.5228, "longitude": 79.0772}
    ]
    roads = [
        {"id": 10, "name": "NH-107 Link", "start_village_id": 1, "end_village_id": 2, "length_km": 18.5, "vulnerability_score": 0.4, "status": "OPERATIONAL"}
    ]
    shelters = [
        {"id": 100, "village_id": 2, "name": "Guptkashi Shelter", "latitude": 30.5240, "longitude": 79.0785, "capacity": 850, "current_occupancy": 100, "status": "AVAILABLE"}
    ]

    res = evacuation_planner.plan_evacuation(
        villages, roads, shelters,
        source_village_id=1
    )

    assert res["success"] is True
    assert res["source_village"] == "Sonprayag"
    assert res["target_shelter"]["name"] == "Guptkashi Shelter"
    assert res["safest_route"]["distance_km"] > 0.0
