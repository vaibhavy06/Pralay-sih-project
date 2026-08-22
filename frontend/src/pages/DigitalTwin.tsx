import React from 'react';
import { TopographicCanvas } from '../components/3D/TopographicCanvas';
import { TimeMachineSlider } from '../components/TimeMachineSlider';
import { useStore } from '../stores/useStore';
import { Box, Layers, ShieldCheck } from 'lucide-react';

export const DigitalTwin: React.FC = () => {
  const { timeMachineOffsetMin } = useStore();

  const rainMultiplier = timeMachineOffsetMin > 0 ? 1 + (timeMachineOffsetMin / 60) : 1;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between glass-panel p-4 rounded-xl border-l-4 border-l-cyan-500">
        <div>
          <div className="flex items-center space-x-2">
            <Box className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-extrabold text-white">DIGITAL TWIN REHEARSAL ENVIRONMENT</h1>
          </div>
          <p className="text-xs text-slate-400">3D Topographic twin of Alaknanda & Mandakini River Basin sector with temporal time machine projection.</p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
            Grid Resolution: 30m DEM
          </span>
          <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            Time Offset: {timeMachineOffsetMin >= 0 ? `+${timeMachineOffsetMin}` : timeMachineOffsetMin} min
          </span>
        </div>
      </div>

      {/* Prominent Time Machine Slider */}
      <TimeMachineSlider />

      {/* 3D Terrain Model Viewer */}
      <div className="relative rounded-2xl overflow-hidden glass-panel border border-slate-800 h-[520px]">
        <TopographicCanvas rainIntensity={50 * rainMultiplier} height="100%" />

        <div className="absolute top-4 right-4 p-3 rounded-xl glass-panel text-xs text-slate-300 font-mono space-y-1 z-10">
          <div className="flex items-center justify-between space-x-4">
            <span className="text-slate-400">Simulated Rain Accumulation:</span>
            <span className="text-cyan-400 font-bold">{Math.round(45.0 * rainMultiplier)} mm</span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-slate-400">Modeled Runoff Velocity:</span>
            <span className="text-blue-400 font-bold">{(2.4 * rainMultiplier).toFixed(1)} m/s</span>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <span className="text-slate-400">Pore Pressure Index:</span>
            <span className="text-orange-400 font-bold">{(0.78 * rainMultiplier).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
