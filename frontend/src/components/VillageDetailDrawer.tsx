import React from 'react';
import { X, AlertTriangle, CloudRain, Droplets, Mountain, ArrowUpRight, ShieldCheck, Clock } from 'lucide-react';
import { VillageRiskAssessment } from '../types';

interface VillageDetailDrawerProps {
  village: VillageRiskAssessment | null;
  onClose: () => void;
  onSimulate: (village: VillageRiskAssessment) => void;
}

export const VillageDetailDrawer: React.FC<VillageDetailDrawerProps> = ({ village, onClose, onSimulate }) => {
  if (!village) return null;

  const getRiskBadgeColor = (riskClass: string) => {
    switch (riskClass) {
      case 'CRITICAL': return 'bg-red-500/20 text-red-400 border-red-500/40';
      case 'HIGH': return 'bg-orange-500/20 text-orange-400 border-orange-500/40';
      case 'MODERATE': return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      default: return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-[#0b1329]/95 backdrop-blur-xl border-l border-slate-800 p-6 shadow-2xl z-50 overflow-y-auto space-y-6 animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-white">{village.name}</h2>
            <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${getRiskBadgeColor(village.risk_class)}`}>
              {village.risk_class}
            </span>
          </div>
          <p className="text-xs text-slate-400">District: {village.district} • Elev: {village.elevation_m}m</p>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Overall Risk Score</div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-0.5">{village.overall_score}<span className="text-xs text-slate-500">/100</span></div>
        </div>

        <div className="glass-card p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Risk Window</div>
          <div className="text-xs font-bold font-mono text-amber-300 mt-1 flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{village.potential_critical_window}</span>
          </div>
        </div>

        <div className="glass-card p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Flood Susceptibility</div>
          <div className="text-lg font-bold font-mono text-blue-400 mt-0.5">{village.flood_susceptibility}%</div>
        </div>

        <div className="glass-card p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Landslide Susceptibility</div>
          <div className="text-lg font-bold font-mono text-orange-400 mt-0.5">{village.landslide_susceptibility}%</div>
        </div>
      </div>

      {/* Demographics & Terrain */}
      <div className="glass-panel p-4 rounded-xl space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-400">Exposed Population:</span>
          <span className="font-bold text-white font-mono">{village.population.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Terrain Slope Gradient:</span>
          <span className="font-bold text-slate-200 font-mono">{village.slope_deg}°</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Drainage Channel Proximity:</span>
          <span className="font-bold text-slate-200 font-mono">{village.drainage_proximity_m} meters</span>
        </div>
      </div>

      {/* WHY Section: Feature Contribution Waterfall */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>WHY? (Feature Contribution)</span>
          </h3>
          <span className="text-[10px] text-slate-500 font-mono">Model Feature Weight %</span>
        </div>

        <div className="space-y-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
          {Object.entries(village.feature_contributions || {}).map(([feature, pct]) => (
            <div key={feature} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300">{feature}</span>
                <span className="font-mono text-cyan-300 font-semibold">{pct}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
          <p className="text-[10px] text-slate-500 pt-1 font-mono">
            * Explicitly labeled: Model feature contribution (statistical weight, not direct causation).
          </p>
        </div>
      </div>

      {/* Rehearse / Simulate Action Button */}
      <button
        onClick={() => onSimulate(village)}
        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 transition-transform active:scale-95"
      >
        <span>REHEARSE DISASTER SCENARIO FOR THIS VILLAGE</span>
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
  );
};
