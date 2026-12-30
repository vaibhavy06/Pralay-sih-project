import {
  VillageRiskAssessment, SensorReading, WeatherData, Incident,
  Shelter, SimulationResult, CounterfactualIntervention,
  CascadeGraphData, EvacuationPlan, Alert, DataSource, AssistantResponse
} from '../types';

const API_BASE = '/api/v1';

async function fetchJson<T>(endpoint: string, options?: RequestInit, attempt = 0): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, { headers: { 'Content-Type': 'application/json', ...options?.headers }, ...options, signal: ctrl.signal });
  } catch (e) {
    clearTimeout(timer);
    if (attempt < 2 && (!options?.method || options.method === 'GET')) { await new Promise(r => setTimeout(r, 600 * (attempt + 1))); return fetchJson(endpoint, options, attempt + 1); }
    throw new Error('Network error — PRALAY API unreachable. Check connection and retry.');
  }
  clearTimeout(timer);

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`API Error ${res.status}: ${errorText}`);
  }

  return res.json();
}

export const api = {
  getVillageRisk: () => fetchJson<VillageRiskAssessment[]>('/risk/villages'),
  getCurrentWeather: () => fetchJson<WeatherData>('/weather/current'),
  getSensors: () => fetchJson<SensorReading[]>('/telemetry/sensors'),
  getIncidents: (type?: string, severity?: string) => {
    const params = new URLSearchParams();
    if (type) params.append('event_type', type);
    if (severity) params.append('severity', severity);
    return fetchJson<Incident[]>(`/incidents?${params.toString()}`);
  },
  getShelters: () => fetchJson<Shelter[]>('/shelters'),
  getAlerts: () => fetchJson<Alert[]>('/alerts'),
  acknowledgeAlert: (alertId: number) => fetchJson<{ status: string }>(`/alerts/${alertId}/acknowledge`, { method: 'POST' }),
  getDataSources: () => fetchJson<DataSource[]>('/data-sources'),
  getAnalytics: () => fetchJson<any>('/analytics'),
  getSystemHealth: () => fetchJson<any>('/system/health'),

  // Simulations & Rehearsal
  runSimulation: (params: {
    rainfall_intensity_mmh: number;
    rainfall_duration_h: number;
    soil_saturation_pct: number;
    river_level_m: number;
    closed_bridge_ids: number[];
    closed_road_ids: number[];
    active_interventions: string[];
  }) => fetchJson<SimulationResult>('/simulations/run', {
    method: 'POST',
    body: JSON.stringify(params)
  }),

  getCounterfactuals: (rainfall: number = 65, saturation: number = 88, river: number = 4.8) =>
    fetchJson<CounterfactualIntervention[]>(`/simulations/counterfactuals?rainfall_intensity_mmh=${rainfall}&soil_saturation_pct=${saturation}&river_level_m=${river}`),

  getCascadeGraph: (rainfall: number = 55, saturation: number = 85, river: number = 4.2) =>
    fetchJson<CascadeGraphData>(`/simulations/cascade?rainfall_intensity_mmh=${rainfall}&soil_saturation_pct=${saturation}&river_level_m=${river}`),

  // Evacuation Planning
  planEvacuation: (params: {
    source_village_id: number;
    target_shelter_id?: number;
    blocked_road_ids?: number[];
  }) => fetchJson<EvacuationPlan>('/evacuation/plan', {
    method: 'POST',
    body: JSON.stringify(params)
  }),

  // AI Assistant Query
  queryAssistant: (query: string) => fetchJson<AssistantResponse>('/assistant/query', {
    method: 'POST',
    body: JSON.stringify({ query })
  })
};
