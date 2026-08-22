export type RiskClass = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
export type IncidentSeverity = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
export type ShelterStatus = 'AVAILABLE' | 'LIMITED' | 'FULL' | 'INACCESSIBLE';
export type RoadStatus = 'OPERATIONAL' | 'DISRUPTED' | 'BLOCKED' | 'HAZARD_PRONE';

export interface Village {
  id: number;
  name: string;
  district: string;
  latitude: number;
  longitude: number;
  elevation_m: number;
  population: number;
  slope_deg: number;
  drainage_proximity_m: number;
  baseline_vulnerability?: number;
}

export interface VillageRiskAssessment extends Village {
  overall_score: number;
  flood_susceptibility: number;
  landslide_susceptibility: number;
  risk_class: RiskClass;
  potential_critical_window: string;
  lead_time_confidence: string;
  feature_contributions: Record<string, number>;
  model_metadata?: {
    version: string;
    training_dataset: string;
    metrics: Record<string, number>;
  };
}

export interface SensorReading {
  id: number;
  sensor_code: string;
  sensor_type: string;
  location_name: string;
  latitude: number;
  longitude: number;
  unit: string;
  current_value: number;
  quality: string;
  mode: string;
  timestamp: string;
}

export interface WeatherData {
  temperature_c: number;
  rainfall_mm: number;
  humidity_pct: number;
  wind_speed_kmh: number;
  pressure_hpa: number;
  timestamp: string;
  provider: string;
  is_mock: boolean;
}

export interface Incident {
  id: number;
  incident_code: string;
  event_type: string;
  date: string;
  latitude: number;
  longitude: number;
  district: string;
  severity: IncidentSeverity;
  description: string;
  rainfall_mm: number | string;
  casualties: number | string;
  infrastructure_damage: string;
  source_name: string;
  source_url: string;
  data_confidence: string;
}

export interface Shelter {
  id: number;
  name: string;
  village_name: string;
  latitude: number;
  longitude: number;
  elevation_m: number;
  capacity: number;
  current_occupancy: number;
  available_capacity: number;
  status: ShelterStatus;
  amenities: Record<string, boolean>;
  is_estimated: boolean;
}

export interface CounterfactualIntervention {
  id: string;
  name: string;
  description: string;
  estimated_exposure_reduction_pct: number;
  population_saved: number;
  travel_distance_reduction_km: number;
  reasoning: string;
}

export interface SimulationResult {
  disclaimer: string;
  params: {
    rainfall_intensity_mmh: number;
    rainfall_duration_h: number;
    soil_saturation_pct: number;
    river_level_m: number;
    total_rain_accum_mm: number;
  };
  summary: {
    total_population: number;
    baseline_exposed_pop: number;
    simulated_exposed_pop: number;
    exposure_reduction_pct: number;
    critical_zones_count: number;
    disrupted_roads_count: number;
    closed_bridges_count: number;
  };
  critical_villages: Array<{
    village_id: number;
    name: string;
    risk_score: number;
    risk_class: RiskClass;
    exposed_pop: number;
  }>;
  disrupted_roads: Array<{
    road_id: number;
    name: string;
    status: string;
    length_km: number;
  }>;
  bridge_statuses: Array<{
    bridge_id: number;
    name: string;
    status: string;
    reason: string;
  }>;
  village_results: Array<{
    village_id: number;
    name: string;
    baseline_risk: number;
    simulated_risk: number;
    risk_class: RiskClass;
    exposed_pop: number;
    feature_contributions: Record<string, number>;
  }>;
}

export interface CascadeNode {
  id: string;
  label: string;
  category: string;
  status: string;
  probability: number;
  evidence: string;
  affected_entity: string;
}

export interface CascadeEdge {
  source: string;
  target: string;
  weight: number;
  label: string;
}

export interface CascadeGraphData {
  nodes: CascadeNode[];
  edges: CascadeEdge[];
  summary: {
    active_cascade_nodes: number;
    highest_risk_node: string;
  };
}

export interface EvacuationPlan {
  success: boolean;
  message?: string;
  source_village: string;
  target_shelter?: {
    id: number;
    name: string;
    capacity: number;
    current_occupancy: number;
    status: string;
  };
  safest_route?: {
    path: {
      coordinates: number[][];
      waypoints: string[];
    };
    distance_km: number;
    estimated_travel_time_min: number;
    vulnerability_rating: string;
  };
  shortest_route?: {
    path: {
      coordinates: number[][];
      waypoints: string[];
    };
    distance_km: number;
    estimated_travel_time_min: number;
  };
  bottlenecks?: string[];
}

export interface Alert {
  id: number;
  severity: RiskClass;
  title: string;
  message: string;
  village_name?: string;
  evidence?: Record<string, string>;
  recommended_action: string;
  created_at: string;
  expires_at: string;
  acknowledged: boolean;
}

export interface SourceReference {
  name: string;
  status: string;
}

export interface AssistantResponse {
  answer: string;
  sources: SourceReference[];
  confidence?: string;
  data_status?: string;
}

export interface DataSource {
  id: number;
  name: string;
  provider: string;
  dataset: string;
  url: string;
  license: string;
  retrieved_at: string;
  last_updated: string;
  description: string;
  validation_status: string;
}
