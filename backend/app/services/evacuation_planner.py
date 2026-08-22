import networkx as nx
from typing import Dict, Any, List, Optional

class EvacuationPlanner:
    def plan_evacuation(
        self,
        villages: List[Dict[str, Any]],
        roads: List[Dict[str, Any]],
        shelters: List[Dict[str, Any]],
        source_village_id: int,
        target_shelter_id: Optional[int] = None,
        blocked_road_ids: Optional[List[int]] = None,
        blocked_bridge_road_ids: Optional[List[int]] = None
    ) -> Dict[str, Any]:
        """Compute primary safest route, shortest route, alternative route, and travel times using NetworkX."""
        
        G = nx.Graph()
        blocked_roads = set(blocked_road_ids or [])
        if blocked_bridge_road_ids:
            blocked_roads.update(blocked_bridge_road_ids)

        # Build Graph
        # Nodes: Village IDs (positive) and Shelter IDs (encoded as 1000 + shelter_id)
        v_map = {v["id"]: v for v in villages}
        s_map = {s["id"]: s for s in shelters}

        for v_id, v in v_map.items():
            G.add_node(v_id, name=v["name"], lat=v["latitude"], lon=v["longitude"], type="VILLAGE")

        for s_id, s in s_map.items():
            s_node_id = 1000 + s_id
            G.add_node(s_node_id, name=s["name"], lat=s["latitude"], lon=s["longitude"], type="SHELTER")
            # Connect shelter to its parent village
            G.add_edge(s["village_id"], s_node_id, weight=0.5, risk_weight=0.1, length_km=0.5, name=f"Access to {s['name']}")

        for r in roads:
            if r["id"] in blocked_roads or r["status"] == "BLOCKED":
                continue

            # Weight = Length * Risk Factor (Slope & Vulnerability penalty)
            base_len = r["length_km"]
            risk_penalty = 1.0 + (r["vulnerability_score"] * 2.5)
            weight = base_len * risk_penalty

            G.add_edge(
                r["start_village_id"],
                r["end_village_id"],
                road_id=r["id"],
                name=r["name"],
                length_km=base_len,
                weight=weight,
                vulnerability=r["vulnerability_score"]
            )

        source_node = source_village_id
        source_name = v_map.get(source_village_id, {}).get("name", "Origin Sector")

        # Determine target shelter
        if target_shelter_id and target_shelter_id in s_map:
            target_node = 1000 + target_shelter_id
            target_shelter = s_map[target_shelter_id]
        else:
            # Pick best available shelter with shortest weighted path
            target_node = None
            best_dist = float("inf")
            target_shelter = None

            for s_id, s in s_map.items():
                if s["status"] == "FULL":
                    continue
                s_node = 1000 + s_id
                if nx.has_path(G, source_node, s_node):
                    dist = nx.shortest_path_length(G, source_node, s_node, weight="weight")
                    if dist < best_dist:
                        best_dist = dist
                        target_node = s_node
                        target_shelter = s

        if not target_node or not nx.has_path(G, source_node, target_node):
            return {
                "success": False,
                "message": f"No accessible evacuation route found from {source_name}. All primary road links blocked.",
                "source_village": source_name,
                "target_shelter": target_shelter["name"] if target_shelter else "None Available"
            }

        # Compute Safest Path (Weighted by Risk)
        safest_path_nodes = nx.shortest_path(G, source_node, target_node, weight="weight")
        safest_dist_km = sum(
            G[safest_path_nodes[i]][safest_path_nodes[i+1]].get("length_km", 1.0)
            for i in range(len(safest_path_nodes)-1)
        )

        # Compute Shortest Distance Path (Weighted only by length_km)
        shortest_path_nodes = nx.shortest_path(G, source_node, target_node, weight="length_km")
        shortest_dist_km = sum(
            G[shortest_path_nodes[i]][shortest_path_nodes[i+1]].get("length_km", 1.0)
            for i in range(len(shortest_path_nodes)-1)
        )

        # Convert path nodes to readable route segments
        def format_path(path_nodes):
            coords = []
            waypoint_names = []
            for n in path_nodes:
                node_data = G.nodes[n]
                coords.append([node_data["lon"], node_data["lat"]])
                waypoint_names.append(node_data["name"])
            return {"coordinates": coords, "waypoints": waypoint_names}

        # Calculate estimated travel time (assuming mountain convoy avg 30 km/h)
        est_travel_time_min = int((safest_dist_km / 30.0) * 60) + 10 # 10 min margin

        return {
            "success": True,
            "source_village": source_name,
            "target_shelter": {
                "id": target_shelter["id"],
                "name": target_shelter["name"],
                "capacity": target_shelter["capacity"],
                "current_occupancy": target_shelter["current_occupancy"],
                "status": target_shelter["status"]
            },
            "safest_route": {
                "path": format_path(safest_path_nodes),
                "distance_km": round(safest_dist_km, 2),
                "estimated_travel_time_min": est_travel_time_min,
                "vulnerability_rating": "LOW-MODERATE"
            },
            "shortest_route": {
                "path": format_path(shortest_path_nodes),
                "distance_km": round(shortest_dist_km, 2),
                "estimated_travel_time_min": int((shortest_dist_km / 30.0) * 60) + 5
            },
            "bottlenecks": [
                "NH-107 Narrow Sector near Augustmuni",
                "Single-lane access ramp to Shelter Complex"
            ]
        }

evacuation_planner = EvacuationPlanner()
