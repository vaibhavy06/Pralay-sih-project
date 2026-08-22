# PRALAY — Predictive Resilience & Adaptive Life-saving AI

<div align="center">

![PRALAY Logo](frontend/public/logo.svg)

### *Don't just predict the disaster. Rehearse it.*

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-pralay--app.vercel.app-28A6B8?style=for-the-badge&logo=vercel)](https://pralay-app.vercel.app)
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

🌐 **Live Production Deployment:** [https://pralay-app.vercel.app](https://pralay-app.vercel.app)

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

## 🏗️ System Architecture

```mermaid
graph TD
    A[Public Data Feeds<br/>Open-Meteo / NASA SRTM / CWC] -->|REST & GeoJSON| B[Data Provider Layer]
    B --> C[FastAPI Async Server<br/>Python 3.12/3.13]
    
    subgraph Core Engines
        D[Scikit-Learn Risk Engine]
        E[NetworkX Evacuation Solver]
        F[Deterministic Cascade Simulator]
        G[Counterfactual Ranking Engine]
    end
    
    C --> Core Engines
    C --> H[(SQLAlchemy + SQLite / async)]
    
    C -->|REST API / CORS| I[Vite + React 18 + TypeScript]
    
    subgraph Frontend User Interface
        J[Command Center Dashboard]
        K[Live MapLibre GIS Canvas]
        L[Rehearsal Lab & Counterfactuals]
        M[PRALAY Grounded Copilot]
        N[Web Speech Audio Engine]
    end
    
    I --> Frontend User Interface
```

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
