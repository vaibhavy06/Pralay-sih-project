from typing import Dict, Any, List, Optional
from app.services.risk_engine import risk_engine

class SimulationEngine:
    def __init__(self):
        self.disclaimer = "Prototype spatial simulation model — simplified proxy for hydrodynamic & slope stability rehearsal."

    def run_simulation(
        self,
        villages: List[Dict[str, Any]],
        roads: List[Dict[str, Any]],
        bridges: List[Dict[str, Any]],
        shelters: List[Dict[str, Any]],
        rainfall_intensity_mmh: float,
        rainfall_duration_h: float,
        soil_saturation_pct: float,
        river_level_m: float,
        closed_bridge_ids: List[int],
        closed_road_ids: List[int],
        active_interventions: List[str] # e.g. ["EVACUATE_SONPRAYAG", "OPEN_SHELTER_C", "REROUTE_TRAFFIC"]
    ) -> Dict[str, Any]:
        """Run deterministic spatial disaster propagation simulation."""
        
        tot_baseline_pop = sum(v["population"] for v in villages)
        simulated_exposed_pop = 0
        baseline_exposed_pop = 0
        critical_villages = []
        disrupted_roads = []
        bridge_statuses = []

        total_rain_accum_mm = rainfall_intensity_mmh * rainfall_duration_h

        # Evaluate each village under baseline vs simulated conditions
        village_sim_results = []
        for v in villages:
            # Baseline evaluation
            b_eval = risk_engine.evaluate_village_risk(
                rainfall_3h=45.0,
                soil_saturation_pct=75.0,
                slope_deg=v["slope_deg"],
                drainage_prox_m=v["drainage_proximity_m"],
                elevation_m=v["elevation_m"],
                baseline_vuln=v["baseline_vulnerability"],
                river_stage_m=3.2
            )
            if b_eval["overall_score"] >= 65.0:
                baseline_exposed_pop += int(v["population"] * 0.45)

            # Simulated evaluation
            s_eval = risk_engine.evaluate_village_risk(
                rainfall_3h=total_rain_accum_mm,
                soil_saturation_pct=soil_saturation_pct,
                slope_deg=v["slope_deg"],
                drainage_prox_m=v["drainage_proximity_m"],
                elevation_m=v["elevation_m"],
                baseline_vuln=v["baseline_vulnerability"],
                river_stage_m=river_level_m
            )

            # Account for interventions
            effective_risk = s_eval["overall_score"]
            if f"EVACUATE_{v['name'].upper()}" in active_interventions or "EVACUATE_WARD_3" in active_interventions:
                # Evacuation reduces exposed population in this village
                exposed_fraction = 0.12 # 88% evacuated
            elif effective_risk >= 75.0:
                exposed_fraction = 0.75
            elif effective_risk >= 60.0:
                exposed_fraction = 0.45
            elif effective_risk >= 35.0:
                exposed_fraction = 0.15
            else:
                exposed_fraction = 0.05

            exp_pop = int(v["population"] * exposed_fraction)
            simulated_exposed_pop += exp_pop

            if s_eval["risk_class"] in ["HIGH", "CRITICAL"]:
                critical_villages.append({
                    "village_id": v["id"],
                    "name": v["name"],
                    "risk_score": s_eval["overall_score"],
                    "risk_class": s_eval["risk_class"],
                    "exposed_pop": exp_pop
                })

            village_sim_results.append({
                "village_id": v["id"],
                "name": v["name"],
                "baseline_risk": b_eval["overall_score"],
                "simulated_risk": s_eval["overall_score"],
                "risk_class": s_eval["risk_class"],
                "exposed_pop": exp_pop,
                "feature_contributions": s_eval["feature_contributions"]
            })

        # Infrastructure impacts
        for b in bridges:
            is_closed = b["id"] in closed_bridge_ids or river_level_m >= b["critical_water_level_m"]
            bridge_statuses.append({
                "bridge_id": b["id"],
                "name": b["name"],
                "status": "CLOSED" if is_closed else b["status"],
                "reason": "Manual Intervention Closure" if b["id"] in closed_bridge_ids else ("River stage exceedance" if river_level_m >= b["critical_water_level_m"] else "Operational")
            })

        for r in roads:
            is_blocked = r["id"] in closed_road_ids or (r["vulnerability_score"] * (total_rain_accum_mm / 80.0) > 0.75)
            if is_blocked:
                disrupted_roads.append({
                    "road_id": r["id"],
                    "name": r["name"],
                    "status": "BLOCKED",
                    "length_km": r["length_km"]
                })

        exposure_reduction_pct = round(
            ((baseline_exposed_pop - simulated_exposed_pop) / max(baseline_exposed_pop, 1)) * 100.0, 1
        ) if baseline_exposed_pop > simulated_exposed_pop else round(
            ((simulated_exposed_pop - baseline_exposed_pop) / max(simulated_exposed_pop, 1)) * -100.0, 1
        )

        return {
            "disclaimer": self.disclaimer,
            "params": {
                "rainfall_intensity_mmh": rainfall_intensity_mmh,
                "rainfall_duration_h": rainfall_duration_h,
                "soil_saturation_pct": soil_saturation_pct,
                "river_level_m": river_level_m,
                "total_rain_accum_mm": round(total_rain_accum_mm, 1)
            },
            "summary": {
                "total_population": tot_baseline_pop,
                "baseline_exposed_pop": baseline_exposed_pop,
                "simulated_exposed_pop": simulated_exposed_pop,
                "exposure_reduction_pct": exposure_reduction_pct,
                "critical_zones_count": len(critical_villages),
                "disrupted_roads_count": len(disrupted_roads),
                "closed_bridges_count": len([b for b in bridge_statuses if b["status"] == "CLOSED"])
            },
            "critical_villages": critical_villages,
            "disrupted_roads": disrupted_roads,
            "bridge_statuses": bridge_statuses,
            "village_results": village_sim_results
        }

    def compute_counterfactual_interventions(
        self,
        villages: List[Dict[str, Any]],
        roads: List[Dict[str, Any]],
        bridges: List[Dict[str, Any]],
        shelters: List[Dict[str, Any]],
        rainfall_intensity_mmh: float = 65.0,
        soil_saturation_pct: float = 88.0,
        river_level_m: float = 4.8
    ) -> List[Dict[str, Any]]:
        """Evaluate candidate single interventions and rank by modeled exposure reduction %."""
        
        candidate_interventions = [
            {
                "id": "INT-01",
                "name": "Open Shelter C (Augustmuni Sports Complex)",
                "action": "OPEN_SHELTER_AUGUSTMUNI",
                "interventions": ["EVACUATE_AUGUSTMUNI"],
                "description": "Establish Augustmuni high-capacity stadium relief center and clear access road."
            },
            {
                "id": "INT-02",
                "name": "Prioritize Evacuation of Sonprayag Ward 3",
                "action": "EVACUATE_SONPRAYAG",
                "interventions": ["EVACUATE_SONPRAYAG"],
                "description": "Deploy transport buses to evacuate Sonprayag high-slope settlement prior to peak runoff."
            },
            {
                "id": "INT-03",
                "name": "Restrict Heavy Traffic on Tilwara Mandakini Bridge",
                "action": "RESTRICT_TILWARA_BRIDGE",
                "interventions": ["RESTRICT_TILWARA"],
                "description": "Divert heavy convoy load to prevent structural overload during river surge."
            }
        ]

        # Run baseline simulation without intervention
        base_sim = self.run_simulation(
            villages, roads, bridges, shelters,
            rainfall_intensity_mmh=rainfall_intensity_mmh,
            rainfall_duration_h=3.0,
            soil_saturation_pct=soil_saturation_pct,
            river_level_m=river_level_m,
            closed_bridge_ids=[],
            closed_road_ids=[],
            active_interventions=[]
        )
        base_exposed = base_sim["summary"]["simulated_exposed_pop"]

        ranked = []
        for cand in candidate_interventions:
            int_sim = self.run_simulation(
                villages, roads, bridges, shelters,
                rainfall_intensity_mmh=rainfall_intensity_mmh,
                rainfall_duration_h=3.0,
                soil_saturation_pct=soil_saturation_pct,
                river_level_m=river_level_m,
                closed_bridge_ids=[],
                closed_road_ids=[],
                active_interventions=cand["interventions"]
            )
            int_exposed = int_sim["summary"]["simulated_exposed_pop"]
            saved_pop = base_exposed - int_exposed
            reduction_pct = round((saved_pop / max(base_exposed, 1)) * 100.0, 1)

            ranked.append({
                "id": cand["id"],
                "name": cand["name"],
                "description": cand["description"],
                "estimated_exposure_reduction_pct": reduction_pct,
                "population_saved": saved_pop,
                "travel_distance_reduction_km": 1.4 if "SHELTER" in cand["action"] else 0.8,
                "reasoning": f"{cand['name']} reduces exposed population by modeled {reduction_pct}% under the 3-hour storm scenario."
            })

        # Sort by highest reduction
        ranked.sort(key=lambda x: x["estimated_exposure_reduction_pct"], reverse=True)
        return ranked

simulation_engine = SimulationEngine()
