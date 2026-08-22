# PRALAY — Technical Architecture Specifications

## System Topology

```text
+-------------------------------------------------------------------+
|                        PRALAY Frontend                            |
| (React 18 + Vite + TS + Tailwind + MapLibre + ReactFlow + 3D)     |
+---------------------------------+---------------------------------+
                                  |
                           REST / WebSocket
                                  |
+---------------------------------v---------------------------------+
|                      FastAPI Backend Server                       |
|   /api/v1/risk  |  /api/v1/simulations  |  /api/v1/evacuation       |
+---------+-----------------------+-----------------------+---------+
          |                       |                       |
+---------v---------+   +---------v---------+   +---------v---------+
|  Risk Engine ML   |   | Spatial Runoff    |   | NetworkX Graph    |
| (Scikit-Learn RF) |   | Simulation Engine |   | Evacuation Solver |
+-------------------+   +-------------------+   +-------------------+
          |                       |                       |
+---------v-----------------------v-----------------------v---------+
|                  PostgreSQL / PostGIS / SQLite DB                 |
+-------------------------------------------------------------------+
```

## Calculation Engines

1. **Risk Engine (`app.services.risk_engine`)**: Physics-informed statistical risk model computing flood & landslide susceptibility, risk classes (LOW, MODERATE, HIGH, CRITICAL), feature contributions, and lead time estimates.
2. **Simulation Engine (`app.services.simulation_engine`)**: Deterministic spatial disaster propagation model computing spatial flood runoff extents, road link closures, baseline vs scenario metrics, and counterfactual rankings.
3. **Evacuation Planner (`app.services.evacuation_planner`)**: NetworkX weighted graph solver computing safest and shortest evacuation corridors.
4. **AI Assistant (`app.services.ai_assistant`)**: Tool-augmented engine executing backend tools to ground LLM answers strictly in DB metrics.
