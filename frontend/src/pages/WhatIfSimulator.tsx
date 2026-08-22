import React, { useState, useEffect } from 'react';
import { PlaySquare, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Cpu, Sliders, RefreshCw, BarChart2, Check } from 'lucide-react';
import { api } from '../services/api';
import { SimulationResult, CounterfactualIntervention } from '../types';

const simulationStages = [
  'Analyzing terrain elevation & slope angles',
  'Accumulating precipitation & runoff volume',
  'Evaluating soil moisture saturation limits',
  'Calculating spatial hazard propagation extents',
  'Testing road link & bridge pier integrity',
  'Evaluating evacuation network bottleneck delays',
  'Ranking counterfactual intervention strategies'
];

export const WhatIfSimulator: React.FC = () => {
  // Sliders
  const [rainfallIntensity, setRainfallIntensity] = useState<number>(65);
  const [rainfallDuration, setRainfallDuration] = useState<number>(3);
  const [soilSaturation, setSoilSaturation] = useState<number>(88);
  const [riverLevel, setRiverLevel] = useState<number>(4.8);

  // Toggles
  const [closedBridgeIds, setClosedBridgeIds] = useState<number[]>([]);
  const [activeInterventions, setActiveInterventions] = useState<string[]>([]);

  // Simulation state
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [counterfactuals, setCounterfactuals] = useState<CounterfactualIntervention[]>([]);
  const [rehearsalRunning, setRehearsalRunning] = useState<boolean>(false);
  const [completedStageIdx, setCompletedStageIdx] = useState<number>(-1);

  const handleRunSimulation = async () => {
    setRehearsalRunning(true);
    setCompletedStageIdx(-1);

    for (let i = 0; i < simulationStages.length; i++) {
      setCompletedStageIdx(i);
      await new Promise(r => setTimeout(r, 180));
    }

    try {
      const res = await api.runSimulation({
        rainfall_intensity_mmh: rainfallIntensity,
        rainfall_duration_h: rainfallDuration,
        soil_saturation_pct: soilSaturation,
        river_level_m: riverLevel,
        closed_bridge_ids: closedBridgeIds,
        closed_road_ids: [],
        active_interventions: activeInterventions
      });
      setResult(res);

      const cands = await api.getCounterfactuals(rainfallIntensity, soilSaturation, riverLevel);
      setCounterfactuals(cands);
    } catch (err) {
      console.error(err);
    } finally {
      setRehearsalRunning(false);
    }
  };

  useEffect(() => {
    handleRunSimulation();
  }, []);

  const toggleBridge = (id: number) => {
    setClosedBridgeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleIntervention = (action: string) => {
    setActiveInterventions(prev => prev.includes(action) ? prev.filter(x => x !== action) : [...prev, action]);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans bg-[#071114] min-h-screen text-[#F4F7F8]">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#101E23] p-4 rounded-2xl border border-[#22363D] shadow-lg">
        <div>
          <div className="flex items-center space-x-2">
            <PlaySquare className="w-5 h-5 text-[#E8A83E]" />
            <h1 className="text-lg font-extrabold text-[#F4F7F8]">DISASTER REHEARSAL LAB</h1>
          </div>
          <p className="text-xs text-[#9AADB4]">Test decisions before reality does. Rehearse extreme rainfall, bridge closures, and evacuation responses.</p>
        </div>

        <button
          onClick={handleRunSimulation}
          disabled={rehearsalRunning}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#28A6B8] hover:bg-[#208796] text-[#071114] font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center space-x-2 touch-target-lg disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${rehearsalRunning ? 'animate-spin' : ''}`} />
          <span>RUN REHEARSAL</span>
        </button>
      </div>

      {/* REHEARSAL STAGE PROGRESS SEQUENCE */}
      {rehearsalRunning && (
        <div className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] space-y-3 font-mono text-xs shadow-lg">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#28A6B8] uppercase tracking-wider flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#28A6B8]" />
              <span>REHEARSAL EXECUTION IN PROGRESS...</span>
            </span>
            <span className="text-[#9AADB4]">Stage {completedStageIdx + 1} / {simulationStages.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 pt-2">
            {simulationStages.map((stage, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border text-[11px] flex items-center justify-between ${
                  idx <= completedStageIdx
                    ? 'bg-[#45A978]/15 border-[#45A978]/40 text-[#45A978]'
                    : 'bg-[#071114] border-[#22363D] text-[#647980]'
                }`}
              >
                <span className="truncate">{stage}</span>
                {idx <= completedStageIdx ? (
                  <Check className="w-3.5 h-3.5 text-[#45A978] shrink-0 ml-1" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[#22363D] shrink-0 ml-1"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTROLS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Section 1: Environment */}
        <div className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#22363D] pb-3">
            <Sliders className="w-4 h-4 text-[#28A6B8]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F4F7F8]">01 Environment Parameters</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[#F4F7F8] font-medium">
                <span>Rainfall Intensity:</span>
                <span className="text-[#28A6B8] font-mono font-bold">{rainfallIntensity} mm/h</span>
              </div>
              <input
                type="range" min="10" max="150" value={rainfallIntensity}
                onChange={e => setRainfallIntensity(Number(e.target.value))}
                className="w-full accent-[#28A6B8]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[#F4F7F8] font-medium">
                <span>Soil Moisture Saturation:</span>
                <span className="text-[#E8A83E] font-mono font-bold">{soilSaturation}%</span>
              </div>
              <input
                type="range" min="20" max="100" value={soilSaturation}
                onChange={e => setSoilSaturation(Number(e.target.value))}
                className="w-full accent-[#E8A83E]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[#F4F7F8] font-medium">
                <span>River Stage Height:</span>
                <span className="text-[#28A6B8] font-mono font-bold">{riverLevel} meters</span>
              </div>
              <input
                type="range" min="1.0" max="8.0" step="0.1" value={riverLevel}
                onChange={e => setRiverLevel(Number(e.target.value))}
                className="w-full accent-[#28A6B8]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Infrastructure */}
        <div className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#22363D] pb-3">
            <Cpu className="w-4 h-4 text-[#E8A83E]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F4F7F8]">02 Infrastructure Toggles</h2>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0C171B] border border-[#22363D] cursor-pointer">
              <span className="text-[#F4F7F8]">Tilwara Mandakini Bridge</span>
              <input
                type="checkbox"
                checked={closedBridgeIds.includes(1)}
                onChange={() => toggleBridge(1)}
                className="accent-[#E8A83E] w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0C171B] border border-[#22363D] cursor-pointer">
              <span className="text-[#F4F7F8]">Sonprayag Mandakini Bridge</span>
              <input
                type="checkbox"
                checked={closedBridgeIds.includes(3)}
                onChange={() => toggleBridge(3)}
                className="accent-[#E8A83E] w-4 h-4"
              />
            </label>
          </div>
        </div>

        {/* Section 3: Response */}
        <div className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#22363D] pb-3">
            <ShieldCheck className="w-4 h-4 text-[#45A978]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F4F7F8]">03 Interventions</h2>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0C171B] border border-[#22363D] cursor-pointer">
              <span className="text-[#F4F7F8]">Evacuate Sonprayag Ward 3</span>
              <input
                type="checkbox"
                checked={activeInterventions.includes('EVACUATE_SONPRAYAG')}
                onChange={() => toggleIntervention('EVACUATE_SONPRAYAG')}
                className="accent-[#45A978] w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0C171B] border border-[#22363D] cursor-pointer">
              <span className="text-[#F4F7F8]">Open Augustmuni Stadium Shelter</span>
              <input
                type="checkbox"
                checked={activeInterventions.includes('EVACUATE_AUGUSTMUNI')}
                onChange={() => toggleIntervention('EVACUATE_AUGUSTMUNI')}
                className="accent-[#45A978] w-4 h-4"
              />
            </label>
          </div>
        </div>
      </div>

      {/* DARK FOCAL SIMULATION RESULT REPORT */}
      {result && !rehearsalRunning && (
        <div className="dark-focal-card p-6 rounded-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-[#22363D] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#F4F7F8]">SIMULATION RESULT REPORT</h2>
              <p className="text-xs text-[#9AADB4]">{result.disclaimer}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#28A6B8] text-[#071114] font-mono text-xs font-bold">
              COMPLETED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="bg-[#0C171B] p-4 rounded-xl space-y-1 border border-[#22363D]">
              <div className="text-[#9AADB4]">Baseline Exposed Pop</div>
              <div className="text-2xl font-black font-mono text-[#F4F7F8]">{result.summary.baseline_exposed_pop.toLocaleString()}</div>
            </div>

            <div className="bg-[#0C171B] p-4 rounded-xl space-y-1 border border-[#22363D]">
              <div className="text-[#9AADB4]">Simulated Exposed Pop</div>
              <div className="text-2xl font-black font-mono text-[#E8A83E]">{result.summary.simulated_exposed_pop.toLocaleString()}</div>
            </div>

            <div className="bg-[#0C171B] p-4 rounded-xl space-y-1 border border-[#22363D]">
              <div className="text-[#9AADB4]">Modeled Exposure Reduction</div>
              <div className="text-2xl font-black font-mono text-[#45A978]">{result.summary.exposure_reduction_pct}%</div>
            </div>

            <div className="bg-[#0C171B] p-4 rounded-xl space-y-1 border border-[#22363D]">
              <div className="text-[#9AADB4]">Critical Risk Zones</div>
              <div className="text-2xl font-black font-mono text-[#EF4B4B]">{result.summary.critical_zones_count}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
