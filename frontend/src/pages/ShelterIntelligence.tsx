import React, { useEffect, useState } from 'react';
import { Home, MapPin, Users, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { Shelter } from '../types';

export const ShelterIntelligence: React.FC = () => {
  const [shelters, setShelters] = useState<Shelter[]>([]);

  useEffect(() => {
    api.getShelters().then(setShelters).catch(console.error);
  }, []);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between glass-panel p-4 rounded-xl border-l-4 border-l-cyan-500">
        <div>
          <div className="flex items-center space-x-2">
            <Home className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-extrabold text-white">SHELTER INTELLIGENCE</h1>
          </div>
          <p className="text-xs text-slate-400">Emergency relief centers, bed capacity tracking, amenities, and road accessibility status.</p>
        </div>

        <div className="text-xs font-mono text-cyan-400 font-bold bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/30">
          Total Shelters Monitored: {shelters.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shelters.map((s) => (
          <div key={s.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">{s.name}</h3>
                <p className="text-xs text-slate-400">Sector: {s.village_name} • Elev: {s.elevation_m}m</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                s.status === 'AVAILABLE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                s.status === 'LIMITED' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                'bg-red-500/20 text-red-400 border border-red-500/40'
              }`}>
                {s.status}
              </span>
            </div>

            {/* Occupancy bar */}
            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Occupancy:</span>
                <span className="text-white font-bold">{s.current_occupancy} / {s.capacity} beds</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 rounded-full"
                  style={{ width: `${(s.current_occupancy / s.capacity) * 100}%` }}
                />
              </div>
            </div>

            {/* Amenities Badges */}
            <div className="flex flex-wrap gap-2 text-[10px] font-mono pt-2 border-t border-slate-800/80">
              {s.amenities.medical && <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Medical Kit</span>}
              {s.amenities.water && <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Potable Water</span>}
              {s.amenities.power_backup && <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Generator</span>}
              {s.amenities.helipad_nearby && <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">Helipad Access</span>}
            </div>

            {s.is_estimated && (
              <p className="text-[10px] text-slate-500 font-mono italic">
                * Capacity explicitly marked: Estimated / unverified field observation.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
