import React from 'react';
import { History, Play, FastForward, Clock } from 'lucide-react';
import { useStore } from '../stores/useStore';

const timeSteps = [
  { offset: -120, label: 'T - 120m', mode: 'HISTORICAL' },
  { offset: -90,  label: 'T - 90m',  mode: 'HISTORICAL' },
  { offset: -60,  label: 'T - 60m',  mode: 'HISTORICAL' },
  { offset: -30,  label: 'T - 30m',  mode: 'HISTORICAL' },
  { offset: 0,    label: 'NOW',      mode: 'LIVE' },
  { offset: 30,   label: 'T + 30m',  mode: 'SIMULATION' },
  { offset: 60,   label: 'T + 60m',  mode: 'SIMULATION' },
  { offset: 120,  label: 'T + 120m', mode: 'SIMULATION' },
];

export const TimeMachineSlider: React.FC = () => {
  const { timeMachineOffsetMin, setTimeMachineOffsetMin } = useStore();

  const currentStep = timeSteps.find(s => s.offset === timeMachineOffsetMin) || timeSteps[4];

  return (
    <div className="glass-panel p-4 rounded-xl space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs font-mono">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-300 font-bold uppercase tracking-wider">Digital Twin Time Machine</span>
        </div>

        <div className="flex items-center space-x-2">
          {currentStep.mode === 'HISTORICAL' && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center space-x-1">
              <History className="w-3 h-3" />
              <span>HISTORICAL OBSERVATION</span>
            </span>
          )}
          {currentStep.mode === 'LIVE' && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center space-x-1 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>LIVE SIGNAL (NOW)</span>
            </span>
          )}
          {currentStep.mode === 'SIMULATION' && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center space-x-1">
              <FastForward className="w-3 h-3 text-amber-400" />
              <span>SIMULATED PROJECTION</span>
            </span>
          )}
        </div>
      </div>

      {/* Slider Controls */}
      <div className="relative pt-2 pb-1">
        <input
          type="range"
          min="-120"
          max="120"
          step="30"
          value={timeMachineOffsetMin}
          onChange={(e) => setTimeMachineOffsetMin(Number(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />

        {/* Step ticks */}
        <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-2">
          {timeSteps.map((step) => {
            const isSelected = step.offset === timeMachineOffsetMin;
            return (
              <button
                key={step.offset}
                onClick={() => setTimeMachineOffsetMin(step.offset)}
                className={`transition-all hover:text-cyan-300 ${
                  isSelected
                    ? 'text-cyan-400 font-bold text-xs underline underline-offset-4'
                    : 'text-slate-500'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
