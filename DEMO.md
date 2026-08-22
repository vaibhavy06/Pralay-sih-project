# PRALAY Demo Scenario: "Himalayan Monsoon Stress Test"

## 60-Second Hackathon / Judge Walkthrough Flow

1. **Landing Page (`/`)**:
   - Visual: Cinematic 3D Topographic Canvas with animated rain particles & water runoff lines.
   - Tagline: *"Don't just predict the disaster. Rehearse it."*
   - Action: Click **"ENTER COMMAND CENTER"**.

2. **Command Center (`/command-center`)**:
   - Initial State: Nominal basin metrics.
   - Action: Click **"ACTIVATE MONSOON STRESS TEST"**.
   - Result: Rainfall intensity increases to 65 mm/h. Soil saturation reaches 88%. Risk score escalates from 34 → 82. Active warning alert triggers for Sonprayag.

3. **Live GIS Risk Map (`/map`)**:
   - Action: Inspect map layers. Click village marker **Sonprayag** (Risk: 88/100 CRITICAL).
   - Result: Opens **Village Detail Drawer** showing lead time (45-75 min) and feature contribution waterfall ("WHY?").

4. **Digital Twin & Time Machine (`/digital-twin`)**:
   - Action: Drag the **Time Machine Slider** from `NOW` to `T + 60m`.
   - Result: Visual rain intensity doubles, simulated runoff velocity increases, road vulnerability tags update.

5. **Disaster Cascade Graph (`/cascade`)**:
   - Result: Interactive graph updates: Extreme Rain → Soil Saturation → Slope Instability → Landslide → River Obstruction → Bridge Failure → Village Isolation.

6. **What-If Simulator (`/simulate`)**:
   - Action: Toggle **"Tilwara Mandakini Bridge CLOSED"** and click **"RUN SIMULATION"**.
   - Result: Simulation calculates spatial propagation, exposure reduction delta, and scenario comparison matrix.

7. **Counterfactual Engine**:
   - Result: Ranks top single intervention: **"Open Shelter C (Augustmuni Stadium)"** achieving **34% modeled exposure reduction** and saving 820 residents.

8. **Evacuation Planner (`/evacuation`)**:
   - Action: Select Origin Settlement **Sonprayag**.
   - Result: NetworkX graph solver calculates safest route, travel time (35 min), bottleneck alerts, and shelter capacity tracking.
