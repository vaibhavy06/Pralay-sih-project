# PRALAY — Predictive Resilience & Adaptive Life-saving AI

<div align="center">

![PRALAY Logo](frontend/public/logo.svg)

### *Don't just predict the disaster. Rehearse it.*

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-pralay--sih--fixed.vercel.app-28A6B8?style=for-the-badge&logo=vercel)](https://pralay-sih-fixed.vercel.app)
[![FastAPI Backend](https://img.shields.io/badge/FastAPI-v0.110.0-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React Frontend](https://img.shields.io/badge/React-v18.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.2-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Python](https://img.shields.io/badge/Python-v3.12%2F3.13-3776AB?style=for-the-badge&logo=python)](https://www.python.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#license)

</div>

---

## 🏔️ Overview

**PRALAY** (*Predictive Resilience & Adaptive Life-saving AI*) is a disaster decision-support platform and digital twin engineered specifically for steep Himalayan river basins (**Primary Pilot: Uttarakhand, India — Mandakini & Alaknanda River Basin** covering Sonprayag, Guptkashi, Tilwara, Rudraprayag, and Chamoli sectors).

Unlike static warning systems, PRALAY enables emergency managers and NDMA command directors to **rehearse counterfactual disaster scenarios** before real extreme weather strikes. It fuses terrain elevation models (NASA SRTM), synoptic weather streams (Open-Meteo), soil moisture telemetry, river stage gauges (CWC), network topology, and demographic grids to compute optimal evacuation routes and single-intervention rankings.

🌐 **Live Production Deployment:** [https://pralay-sih-fixed.vercel.app](https://pralay-sih-fixed.vercel.app)

---


## 📸 Screenshots

| Command Center | GIS Risk Map | Simulation Lab |
| :---: | :---: | :---: |
| _Screenshot: landing / command-center dashboard_ | _Screenshot: MapLibre risk layers over Uttarakhand_ | _Screenshot: what-if rainfall simulation_ |

> Screenshots coming soon — try the [live demo](https://pralay-sih-fixed.vercel.app) meanwhile.

## ⭐ Support

If PRALAY is useful or interesting to you, please **star this repo** — it helps other students and disaster-tech builders discover it. Feedback and issues are welcome too.

---

## 🌟 Key Platform Capabilities

### 1. 🎭 Digital Disaster Rehearsal Lab
Interactive What-If simulation engine allowing emergency operators to test extreme monsoonal precipitation ($10-150 \text{ mm/h}$), soil moisture saturation limits ($20-100\%$), river gauge stages ($1.0-8.0 \text{ m}$), bridge structural failures, and response interventions.

### 2. ⚡ Grounded Counterfactual Optimization Engine
Evaluates single candidate interventions and ranks them by **modeled exposure reduction percentage**, saved population count, and travel distance saved (e.g., *Opening Augustmuni Relief Shelter reduces exposure by 64.5%*).

### 3. 🕸️ Multi-Hazard Cascade Simulator
Models spatial failure propagation chains:
$$\text{Monsoon Rain} \longrightarrow \text{Soil Saturation} \longrightarrow \text{Slope Failure} \longrightarrow \text{River Obstruction} \longrightarrow \text{Bridge Scour} \longrightarrow \text{Settlement Isolation}$$

### 4. 🗺️ High-Contrast GIS Vector Map & 3D Twin
Interactive MapLibre GL JS vector GIS canvas with 10+ operational layers (Risk Heatmaps, Precipitation, Rivers, Roads, Bridges, Emergency Shelters, Historical Incidents, Flood Extent) and feature-contribution waterfall graphs ("Why?").

### 5. 🚗 NetworkX Dijkstra Evacuation Route Planner
Computes primary safest evacuation paths, alternative bypasses, travel times, bottleneck alerts, and shelter bed allocation algorithms.

### 6. 🤖 Tool-Augmented Grounded AI Copilot
Operational decision assistant powered by verified database tool retrieval with zero hallucinated or raw JSON outputs, featuring Web Audio & Web Speech API Text-to-Speech playback.

---

## 🗄️ Database Schema & Data Model

| Table | Entity Purpose | Key Columns |
| :--- | :--- | :--- |
| `regions` | Pilot Geographic Sector | `id`, `name`, `center_lat`, `center_lon`, `zoom_level` |
| `villages` | Monitored Mountain Settlements | `id`, `name`, `district`, `elevation_m`, `slope_deg`, `population`, `drainage_proximity_m` |
| `roads` | Highway Infrastructure Links | `id`, `name`, `road_type`, `length_km`, `capacity_veh_hr`, `vulnerability_score`, `status` |
| `bridges` | Critical River Crossings | `id`, `name`, `span_m`, `max_load_tons`, `critical_water_level_m`, `status` |
| `shelters` | Emergency Relief Centers | `id`, `name`, `elevation_m`, `capacity`, `current_occupancy`, `status` |
| `sensors` | Telemetry Gauges | `id`, `sensor_code`, `sensor_type`, `unit`, `mode`, `status` |
| `risk_assessments` | Model Evaluation Log | `id`, `village_id`, `overall_score`, `flood_susceptibility`, `landslide_susceptibility`, `risk_class` |
| `incidents` | Historical Disaster Archive | `id`, `event_type`, `date`, `district`, `severity`, `rainfall_mm`, `source_name` |

---

## 📡 REST API Reference (`/api/v1`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/risk/villages` | Returns overall risk scores, severity classes, and feature contributions for all settlements |
| `GET` | `/api/v1/weather/current` | Returns live hydro-meteorological telemetry (Rainfall mm/h, Temp, Soil Moisture, River Stage) |
| `POST` | `/api/v1/simulations/run` | Executes deterministic spatial disaster rehearsal simulation |
| `GET` | `/api/v1/simulations/counterfactuals` | Ranks candidate single interventions by modeled exposure reduction % |
| `GET` | `/api/v1/simulations/cascade` | Returns multi-hazard dependency nodes and propagation timeline |
| `POST` | `/api/v1/evacuation/plan` | Computes optimal NetworkX evacuation route and shelter allocation |
| `POST` | `/api/v1/assistant/query` | Queries PRALAY Grounded Copilot with tool-augmented data retrieval |
| `GET` | `/api/v1/analytics` | Returns historical incident distributions, severity statistics, and rainfall correlations |
| `GET` | `/api/v1/providers/status` | Returns operational health status of Weather, River, Telemetry, and System providers |

---


## 🧰 Tech Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Maps / GIS | MapLibre GL JS, OpenStreetMap tiles |
| Backend | FastAPI, Python, SQLAlchemy |
| Data | Open-Meteo (live weather), NASA SRTM, IMD / CWC public records |
| Routing | NetworkX (Dijkstra evacuation routes) |
| Deployment | Vercel (frontend + Python API), Docker Compose for local |

> **Honest DEMO note:** Live weather comes from Open-Meteo. Risk scores, simulations and shelter data are prototype/demo data for rehearsal — clearly labelled in the UI. PRALAY is not an official warning system; always follow IMD / NDMA / state authority alerts.

---

## 🛠️ Local Development & Quickstart

### Prerequisites
- Python 3.10+
- Node.js 18+ & npm

### 1. Backend Setup
```bash
# Clone the repository
git clone https://github.com/vaibhavy06/Pralay-sih-project.git
cd Pralay-sih-project/backend

# Install dependencies
pip install -r requirements.txt

# Seed SQLite database with Uttarakhand pilot data
python -m app.db.seed

# Launch FastAPI development server on port 8001
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

### 2. Frontend Setup
```bash
# Navigate to frontend directory
cd ../frontend

# Install npm packages
npm install

# Start Vite development server
npx vite --port 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker Container Deployment

```bash
docker compose up --build
```
- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:8001`
- **Swagger Docs**: `http://localhost:8001/docs`

---

## 🧪 Unit & Integration Testing

```bash
# Run backend pytest suite (9 test modules)
$env:PYTHONPATH="backend"; python -m pytest backend/tests

# Run frontend TypeScript & production build verification
cd frontend && npm run build
```

---

## 📄 License & Provenance

PRALAY is distributed under the MIT License. Grounded datasets are compiled from IMD (India Meteorological Department), NASA SRTM 30m DEM, CWC (Central Water Commission), and USDMA (Uttarakhand State Disaster Management Authority) public records.

> **Disclaimer**: *PRALAY is a decision-support prototype built for disaster rehearsal and does not replace official government emergency alerts.*

## Production deployment (fixed build)

- Frontend: React/Vite in `frontend/`; backend: FastAPI in `backend/`, exposed on Vercel via `api/index.py`.
- Local: `cd frontend && npm install && npm run dev` and `cd backend && pip install -r requirements.txt && uvicorn app.main:app --port 8001`.
- Env: copy `.env.example`; set a long random `SECRET_KEY`, `CORS_ORIGINS` to your exact frontend origin(s), optional `DATABASE_URL` (Postgres for persistence; SQLite in /tmp on Vercel resets), `DEMO_MODE`.
- Deploy: import repo root in Vercel (root `vercel.json` builds frontend + Python API), set env vars, deploy. Verify `/health`, `/api/v1/risk/villages`, and main routes.
- Honesty: simulated/demo data is labelled in UI. Not an official warning system.
