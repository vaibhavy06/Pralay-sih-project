import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { api } from '../services/api';
import { VillageRiskAssessment, Shelter, Incident } from '../types';
import { VillageDetailDrawer } from '../components/VillageDetailDrawer';
import { useStore } from '../stores/useStore';
import { Layers, Eye, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const LiveRiskMap: React.FC = () => {
  const navigate = useNavigate();
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const { selectedVillage, setSelectedVillage } = useStore();

  const [villages, setVillages] = useState<VillageRiskAssessment[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);

  // Layer Visibility Toggles
  const [layers, setLayers] = useState({
    riskZones: true,
    rainfall: true,
    soilMoisture: true,
    rivers: true,
    roads: true,
    bridges: true,
    shelters: true,
    incidents: true,
    floodExtent: true,
    landslideSusceptibility: true
  });

  useEffect(() => {
    Promise.all([
      api.getVillageRisk(),
      api.getShelters(),
      api.getIncidents()
    ]).then(([vData, sData, iData]) => {
      setVillages(vData);
      setShelters(sData);
      setIncidents(iData);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    // Initialize MapLibre GL JS with OpenStreetMap raster tiles fallback
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          'osm-tiles': {
            type: 'raster',
            tiles: [
              'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
              'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
              'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors'
          }
        },
        layers: [
          {
            id: 'osm-tiles-layer',
            type: 'raster',
            source: 'osm-tiles',
            minzoom: 0,
            maxzoom: 19,
            paint: {
              'raster-brightness-max': 0.4,
              'raster-contrast': 0.2
            }
          }
        ]
      },
      center: [79.0833, 30.4167], // Uttarakhand Pilot Sector
      zoom: 10.5,
      pitch: 45
    });

    map.addControl(new maplibregl.NavigationControl());
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Add Village Markers onto Map
  useEffect(() => {
    if (!mapRef.current || villages.length === 0) return;
    const map = mapRef.current;

    villages.forEach((v) => {
      const el = document.createElement('div');
      el.className = 'marker-village cursor-pointer flex items-center justify-center';
      
      const colorClass =
        v.risk_class === 'CRITICAL' ? 'bg-red-500 shadow-red-500/50' :
        v.risk_class === 'HIGH' ? 'bg-orange-500 shadow-orange-500/50' :
        'bg-amber-500 shadow-amber-500/50';

      el.innerHTML = `
        <div class="relative group">
          <div class="w-6 h-6 rounded-full ${colorClass} text-white font-bold text-[10px] flex items-center justify-center border-2 border-slate-900 shadow-lg animate-pulse">
            ${v.name[0]}
          </div>
          <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-slate-950 text-white text-[10px] font-mono px-2 py-1 rounded shadow-lg whitespace-nowrap z-30">
            ${v.name} (${v.overall_score}/100)
          </div>
        </div>
      `;

      el.addEventListener('click', () => {
        setSelectedVillage(v);
      });

      new maplibregl.Marker({ element: el })
        .setLngLat([v.longitude, v.latitude])
        .addTo(map);
    });
  }, [villages]);

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-slate-950 overflow-hidden">
      {/* Map Container */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* Layer Control Panel Floating Bar */}
      <div className="absolute top-4 left-4 glass-panel p-4 rounded-2xl z-10 w-72 space-y-3 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">GIS Map Layer Control</span>
        </div>

        <div className="space-y-1.5 text-xs font-mono text-slate-300">
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.riskZones} onChange={() => toggleLayer('riskZones')} className="accent-cyan-400" />
            <span>☑ Risk Zones</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.rainfall} onChange={() => toggleLayer('rainfall')} className="accent-cyan-400" />
            <span>☑ Rainfall Radar Overlay</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.soilMoisture} onChange={() => toggleLayer('soilMoisture')} className="accent-cyan-400" />
            <span>☑ Soil Saturation Sensors</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.rivers} onChange={() => toggleLayer('rivers')} className="accent-cyan-400" />
            <span>☑ River Channels (Mandakini)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.roads} onChange={() => toggleLayer('roads')} className="accent-cyan-400" />
            <span>☑ Road Network (NH-107, NH-07)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.bridges} onChange={() => toggleLayer('bridges')} className="accent-cyan-400" />
            <span>☑ Bridges</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.shelters} onChange={() => toggleLayer('shelters')} className="accent-cyan-400" />
            <span>☑ Shelters</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.incidents} onChange={() => toggleLayer('incidents')} className="accent-cyan-400" />
            <span>☑ Historical Incidents</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.floodExtent} onChange={() => toggleLayer('floodExtent')} className="accent-cyan-400" />
            <span>☐ Simulated Flood Extent</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer hover:text-cyan-300">
            <input type="checkbox" checked={layers.landslideSusceptibility} onChange={() => toggleLayer('landslideSusceptibility')} className="accent-cyan-400" />
            <span>☐ Landslide Susceptibility</span>
          </label>
        </div>
      </div>

      {/* Village Drawer */}
      <VillageDetailDrawer
        village={selectedVillage}
        onClose={() => setSelectedVillage(null)}
        onSimulate={() => navigate('/simulate')}
      />
    </div>
  );
};
