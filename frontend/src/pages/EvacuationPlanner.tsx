import React, { useState, useEffect } from 'react';
import { Route, ShieldCheck, Clock, MapPin, AlertTriangle, ArrowRight, Home } from 'lucide-react';
import { api } from '../services/api';
import { EvacuationPlan, Shelter } from '../types';

export const EvacuationPlanner: React.FC = () => {
  const [sourceVillageId, setSourceVillageId] = useState<number>(5); // Sonprayag
  const [plan, setPlan] = useState<EvacuationPlan | null>(null);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getShelters().then(setShelters).catch(console.error);
    handlePlanEvacuation();
  }, [sourceVillageId]);

  const handlePlanEvacuation = () => {
    setLoading(true);
    api.planEvacuation({ source_village_id: sourceVillageId })
      .then(res => {
        setPlan(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between glass-panel p-4 rounded-xl border-l-4 border-l-cyan-500">
        <div>
          <div className="flex items-center space-x-2">
            <Route className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-extrabold text-white">EVACUATION ROUTE OPTIMIZER</h1>
          </div>
          <p className="text-xs text-slate-400">NetworkX graph solver computing safest and shortest evacuation corridors while avoiding high-risk hazard zones.</p>
        </div>

        {/* Source Village Selector */}
        <div className="flex items-center space-x-3 text-xs">
          <span className="text-slate-300 font-medium">Select Origin Settlement:</span>
          <select
            value={sourceVillageId}
            onChange={(e) => setSourceVillageId(Number(e.target.value))}
            className="bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-1.5 font-bold focus:outline-none focus:border-cyan-500"
          >
            <option value={5}>Sonprayag (High Risk)</option>
            <option value={4}>Tilwara (Critical River Bank)</option>
            <option value={2}>Guptkashi Sector</option>
            <option value={7}>Joshimath Sector</option>
          </select>
        </div>
      </div>

      {plan && plan.success ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Safest vs Shortest Route */}
          <div className="lg:col-span-7 space-y-4">
            {/* Safest Route Card */}
            <div className="glass-panel p-6 rounded-2xl border-2 border-emerald-500/50 space-y-4 bg-emerald-950/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">PRIMARY SAFEST EVACUATION CORRIDOR</h2>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  RECOMMENDED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="glass-card p-3 rounded-lg">
                  <span className="text-slate-400">Total Distance:</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{plan.safest_route?.distance_km} km</div>
                </div>

                <div className="glass-card p-3 rounded-lg">
                  <span className="text-slate-400">Est Convoy Travel Time:</span>
                  <div className="text-lg font-bold text-cyan-400 mt-0.5">{plan.safest_route?.estimated_travel_time_min} minutes</div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Waypoints & Route Trajectory:</span>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  {plan.safest_route?.path.waypoints.map((wp, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2 py-1 rounded bg-slate-800 text-white font-semibold">{wp}</span>
                      {idx < plan.safest_route!.path.waypoints.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottlenecks & Warnings */}
            {plan.bottlenecks && plan.bottlenecks.length > 0 && (
              <div className="glass-card p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-amber-400 font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>IDENTIFIED BOTTLENECKS & CONGESTION RISKS</span>
                </div>
                <ul className="list-disc list-inside text-slate-300 space-y-1 font-mono">
                  {plan.bottlenecks.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Assigned Target Shelter Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                <Home className="w-5 h-5 text-cyan-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">ASSIGNED REFUGE SHELTER</h2>
              </div>

              {plan.target_shelter && (
                <div className="space-y-3 text-xs">
                  <div className="text-base font-bold text-white">{plan.target_shelter.name}</div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400">Current Occupancy:</span>
                      <span className="text-cyan-400 font-bold">{plan.target_shelter.current_occupancy} / {plan.target_shelter.capacity} beds</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 rounded-full"
                        style={{ width: `${(plan.target_shelter.current_occupancy / plan.target_shelter.capacity) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 text-slate-400">
                    Status: <span className="font-bold text-emerald-400">{plan.target_shelter.status}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-8 rounded-2xl text-center text-slate-400 text-sm">
          {plan?.message || "Select an origin settlement to calculate optimal evacuation routes."}
        </div>
      )}
    </div>
  );
};
