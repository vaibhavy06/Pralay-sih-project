import React, { useEffect, useState } from 'react';
import { History, ExternalLink, Filter, Search, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { Incident } from '../types';

export const IncidentExplorer: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [filterType, setFilterType] = useState<string>('');
  const [filterSeverity, setFilterSeverity] = useState<string>('');

  useEffect(() => {
    api.getIncidents(filterType || undefined, filterSeverity || undefined)
      .then(setIncidents)
      .catch(console.error);
  }, [filterType, filterSeverity]);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between glass-panel p-4 rounded-xl border-l-4 border-l-cyan-500">
        <div>
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-extrabold text-white">HISTORICAL DISASTER INCIDENT EXPLORER</h1>
          </div>
          <p className="text-xs text-slate-400">Verified historical flash flood, landslide, cloudburst, and avalanche records with strict data provenance.</p>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3 text-xs">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-1.5 font-bold"
          >
            <option value="">All Hazard Types</option>
            <option value="FLASH_FLOOD">Flash Flood</option>
            <option value="LANDSLIDE">Landslide</option>
            <option value="CLOUDBURST">Cloudburst</option>
            <option value="DEBRIS_FLOW">Debris Flow</option>
          </select>

          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-1.5 font-bold"
          >
            <option value="">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      {/* Incident List Grid */}
      <div className="space-y-4">
        {incidents.map((inc) => (
          <div key={inc.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 hover:border-cyan-500/40 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                  {inc.incident_code}
                </span>
                <h3 className="text-sm font-bold text-white">{inc.event_type.replace('_', ' ')} — {inc.district} Sector</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  inc.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-orange-500/20 text-orange-400'
                }`}>
                  {inc.severity}
                </span>
              </div>
              <div className="text-xs font-mono text-slate-400">Date: <b className="text-slate-200">{inc.date}</b></div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{inc.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              <div>Casualties: <b className="text-amber-400">{inc.casualties}</b></div>
              <div>Rainfall Record: <b className="text-cyan-400">{inc.rainfall_mm} mm</b></div>
              <div>Infrastructure Impact: <b className="text-slate-300">{inc.infrastructure_damage}</b></div>
            </div>

            {/* Provenance Metadata Link */}
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
              <span>Source: <b className="text-slate-200">{inc.source_name}</b></span>
              <a
                href={inc.source_url}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
              >
                <span>Verified Provenance Record</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
