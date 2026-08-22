from typing import Dict, Any, List

class CascadeEngine:
    def get_cascade_graph(
        self,
        rainfall_intensity_mmh: float = 55.0,
        soil_saturation_pct: float = 85.0,
        river_level_m: float = 4.2
    ) -> Dict[str, Any]:
        """Dynamically computes node state and edge transition probabilities for the Disaster Cascade Graph."""

        # Calculate node state probabilities based on environmental inputs
        p_rain = min(rainfall_intensity_mmh / 80.0, 1.0)
        p_sat = min(soil_saturation_pct / 100.0, 1.0)
        p_slope = round(p_rain * 0.45 + p_sat * 0.55, 2)
        p_landslide = round(p_slope * 0.88, 2)
        p_river_obs = round(p_landslide * 0.72, 2)
        p_river_rise = round(min(river_level_m / 6.0, 1.0) * 0.60 + p_river_obs * 0.40, 2)
        p_bridge_fail = round(p_river_rise * 0.82, 2)
        p_isolation = round(p_bridge_fail * 0.90, 2)
        p_evac_diff = round(p_isolation * 0.95, 2)

        nodes = [
            {
                "id": "node-1",
                "label": "Extreme Monsoon Rainfall",
                "category": "ATMOSPHERIC",
                "status": "ACTIVE" if p_rain > 0.6 else "NOMINAL",
                "probability": p_rain,
                "evidence": f"Precipitation intensity {round(rainfall_intensity_mmh, 1)} mm/h",
                "affected_entity": "Mandakini Watershed Sector 1"
            },
            {
                "id": "node-2",
                "label": "Soil Moisture Saturation",
                "category": "GEOTECHNICAL",
                "status": "ACTIVE" if p_sat > 0.75 else "NOMINAL",
                "probability": p_sat,
                "evidence": f"Soil saturation gauge reading {round(soil_saturation_pct, 1)}%",
                "affected_entity": "Guptkashi Slope Station S-101"
            },
            {
                "id": "node-3",
                "label": "Slope Instability & Pore Pressure",
                "category": "GEOTECHNICAL",
                "status": "CRITICAL" if p_slope > 0.7 else "WATCH",
                "probability": p_slope,
                "evidence": f"Estimated slope stress factor {p_slope}",
                "affected_entity": "NH-107 Guptkashi-Sonprayag Escarpment"
            },
            {
                "id": "node-4",
                "label": "Debris Slide / Landslide",
                "category": "HAZARD_EVENT",
                "status": "CRITICAL" if p_landslide > 0.65 else "WATCH",
                "probability": p_landslide,
                "evidence": f"Model slide susceptibility probability {p_landslide}",
                "affected_entity": "Sonprayag Sector (Lat 30.6300, Lon 79.0100)"
            },
            {
                "id": "node-5",
                "label": "River Channel Obstruction",
                "category": "HYDROLOGICAL",
                "status": "CRITICAL" if p_river_obs > 0.5 else "WATCH",
                "probability": p_river_obs,
                "evidence": f"Debris damming risk {p_river_obs}",
                "affected_entity": "Mandakini River Narrow Gorge"
            },
            {
                "id": "node-6",
                "label": "Downstream Water Level Rise",
                "category": "HYDROLOGICAL",
                "status": "CRITICAL" if p_river_rise > 0.6 else "WATCH",
                "probability": p_river_rise,
                "evidence": f"River gauge stage {round(river_level_m, 1)} m (Danger threshold 4.8m)",
                "affected_entity": "Tilwara Mandakini Gauge WL-201"
            },
            {
                "id": "node-7",
                "label": "Road & Bridge Structural Failure",
                "category": "INFRASTRUCTURE",
                "status": "CRITICAL" if p_bridge_fail > 0.6 else "WATCH",
                "probability": p_bridge_fail,
                "evidence": "Scour risk on bridge piers & road subgrade collapse",
                "affected_entity": "Tilwara Mandakini Bridge & NH-107 Link"
            },
            {
                "id": "node-8",
                "label": "Settlement Isolation",
                "category": "EXPOSURE",
                "status": "CRITICAL" if p_isolation > 0.6 else "WATCH",
                "probability": p_isolation,
                "evidence": "Primary road access severed; secondary bypass congested",
                "affected_entity": "Sonprayag & Guptkashi Upper Wards"
            },
            {
                "id": "node-9",
                "label": "Evacuation Impairment",
                "category": "RESPONSE",
                "status": "CRITICAL" if p_evac_diff > 0.6 else "WATCH",
                "probability": p_evac_diff,
                "evidence": "Evacuation travel time increased by estimated 35-50 min",
                "affected_entity": "Rudraprayag Emergency Response Sector"
            }
        ]

        edges = [
            {"source": "node-1", "target": "node-2", "weight": 0.95, "label": "Percolation"},
            {"source": "node-2", "target": "node-3", "weight": 0.90, "label": "Pore Pressure Increase"},
            {"source": "node-3", "target": "node-4", "weight": 0.88, "label": "Shear Failure"},
            {"source": "node-4", "target": "node-5", "weight": 0.72, "label": "Debris Damming"},
            {"source": "node-5", "target": "node-6", "weight": 0.85, "label": "Stage Rise"},
            {"source": "node-6", "target": "node-7", "weight": 0.82, "label": "Hydrodynamic Scour"},
            {"source": "node-7", "target": "node-8", "weight": 0.90, "label": "Access Cutoff"},
            {"source": "node-8", "target": "node-9", "weight": 0.95, "label": "Bottleneck Delay"}
        ]

        return {
            "nodes": nodes,
            "edges": edges,
            "summary": {
                "active_cascade_nodes": len([n for n in nodes if n["status"] in ["ACTIVE", "CRITICAL"]]),
                "highest_risk_node": max(nodes, key=lambda x: x["probability"])["label"]
            }
        }

cascade_engine = CascadeEngine()
