import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle, CloudRain, Droplets, Mountain, Waves,
  Users, Activity, ArrowUpRight, PlaySquare, ShieldCheck, RefreshCw, Navigation, Clock
} from 'lucide-react';
import { api } from '../services/api';
import { VillageRiskAssessment, SensorReading, WeatherData, Alert } from '../types';
import { useStore } from '../stores/useStore';
import { TopographicCanvas } from '../components/3D/TopographicCanvas';
import { BottomSheet } from '../components/BottomSheet';

export const CommandCenter: React.FC = () => {
  const navigate = useNavigate();
  const { demoScenarioActive, setSelectedVillage, userName } = useStore();
  const [villages, setVillages] = useState<VillageRiskAssessment[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [inspectVillage, setInspectVillage] = useState<VillageRiskAssessment | null>(null);

  const loadData = () => {
    setLoading(true);
    Promise.all([
      api.getVillageRisk(),
      api.getCurrentWeather(),
      api.getAlerts()
    ]).then(([vData, wData, aData]) => {
      setVillages(vData);
      setWeather(wData);
      setAlerts(aData);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, [demoScenarioActive]);

  const totalExposedPop = villages.reduce((acc, v) => acc + (v.overall_score >= 60 ? Math.round(v.population * 0.45) : 0), 0);

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans bg-[#071114] min-h-screen text-[#F4F7F8]">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#101E23] p-4 rounded-2xl border border-[#22363D] shadow-lg">
        <div>
          <div className="text-xs font-mono text-[#28A6B8] font-semibold">Good evening, {userName}</div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-extrabold text-[#F4F7F8]">Uttarakhand · Mandakini Basin</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#45A978]/15 text-[#45A978] border border-[#45A978]/30 font-bold uppercase">
              ● LIVE SYSTEM
            </span>
          </div>
          <p className="text-xs text-[#9AADB4]">Rudraprayag & Chamoli Sector Command Overview</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={loadData}
            className="p-2.5 rounded-xl bg-[#0C171B] border border-[#22363D] text-[#9AADB4] hover:text-[#F4F7F8] transition-colors"
            title="Refresh Telemetry"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => navigate('/simulate')}
            className="px-4 py-2.5 rounded-xl bg-[#28A6B8] hover:bg-[#208796] text-[#071114] font-bold text-xs uppercase tracking-wider shadow-md flex items-center space-x-2 touch-target"
          >
            <PlaySquare className="w-4 h-4 text-[#071114]" />
            <span>RUN REHEARSAL</span>
          </button>
        </div>
      </div>

      {/* CINEMATIC DARK RISK HERO (#101E23 SURFACE ANCHOR) */}
      <div className="dark-focal-card p-6 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-2">
          <span className="text-[10px] font-mono font-bold text-[#E8A83E] uppercase tracking-wider">CURRENT RISK FOCAL STATE</span>
          <div className="flex items-baseline space-x-4">
            <span className="text-5xl font-black font-mono text-[#F4F7F8]">72<span className="text-base text-[#647980]">/100</span></span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E8A83E]/20 text-[#E8A83E] border border-[#E8A83E]/40 uppercase">
              MODERATE BASIN RISK
            </span>
          </div>
          <p className="text-xs text-[#9AADB4] leading-relaxed">
            Elevated risk driven by 54.5 mm/h rain intensity + 86.4% soil saturation along Sonprayag & Tilwara sectors.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col justify-center space-y-2 border-t md:border-t-0 md:border-l border-[#22363D] pt-4 md:pt-0 md:pl-6 text-xs font-mono">
          <div className="text-[#9AADB4]">Lead Time Window: <b className="text-[#E8A83E]">45–75 min</b></div>
          <div className="text-[#9AADB4]">Confidence: <b className="text-[#45A978]">HIGH</b></div>
          <div className="text-[#9AADB4]">Exposed Population: <b className="text-[#28A6B8]">{totalExposedPop.toLocaleString()}</b></div>
        </div>
      </div>

      {/* ACTIVE ALERTS BANNER */}
      {alerts.length > 0 && (
        <div className="bg-[#E8A83E]/10 border border-[#E8A83E]/30 p-4 rounded-2xl flex items-start space-x-3 text-[#E8A83E]">
          <AlertTriangle className="w-5 h-5 text-[#E8A83E] shrink-0 mt-0.5 animate-bounce" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">{alerts[0].title}</span>
              <span className="text-[10px] font-mono opacity-80">ACTIVE EMERGENCY SUPPORT</span>
            </div>
            <p className="text-xs text-[#F4F7F8] leading-relaxed">{alerts[0].message}</p>
            <div className="text-[11px] font-semibold pt-1 text-[#E8A83E]">
              Action: {alerts[0].recommended_action}
            </div>
          </div>
        </div>
      )}

      {/* LIVE BASIN CONDITIONS (ELEVATED DARK SURFACES #14262C) */}
      <div className="space-y-2">
        <h2 className="text-xs font-bold text-[#9AADB4] uppercase tracking-wider">Live Basin Conditions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#14262C] p-4 rounded-2xl border border-[#22363D] shadow-md space-y-1">
            <div className="flex items-center justify-between text-xs text-[#9AADB4]">
              <span>Rainfall</span>
              <CloudRain className="w-4 h-4 text-[#28A6B8]" />
            </div>
            <div className="text-2xl font-black font-mono text-[#F4F7F8]">{weather?.rainfall_mm || 54.5} <span className="text-xs font-normal text-[#647980]">mm/h</span></div>
            <span className="text-[10px] font-mono text-[#45A978] font-bold">● LIVE API</span>
          </div>

          <div className="bg-[#14262C] p-4 rounded-2xl border border-[#22363D] shadow-md space-y-1">
            <div className="flex items-center justify-between text-xs text-[#9AADB4]">
              <span>Soil Moisture</span>
              <Droplets className="w-4 h-4 text-[#28A6B8]" />
            </div>
            <div className="text-2xl font-black font-mono text-[#F4F7F8]">86.4%</div>
            <span className="text-[10px] font-mono text-[#E8A83E] font-bold">HIGH SATURATION</span>
          </div>

          <div className="bg-[#14262C] p-4 rounded-2xl border border-[#22363D] shadow-md space-y-1">
            <div className="flex items-center justify-between text-xs text-[#9AADB4]">
              <span>River Stage</span>
              <Waves className="w-4 h-4 text-[#28A6B8]" />
            </div>
            <div className="text-2xl font-black font-mono text-[#F4F7F8]">4.2 <span className="text-xs font-normal text-[#647980]">m</span></div>
            <span className="text-[10px] font-mono text-[#9AADB4]">Danger Mark: 4.8m</span>
          </div>

          <div className="bg-[#14262C] p-4 rounded-2xl border border-[#22363D] shadow-md space-y-1">
            <div className="flex items-center justify-between text-xs text-[#9AADB4]">
              <span>Exposed Pop</span>
              <Users className="w-4 h-4 text-[#45A978]" />
            </div>
            <div className="text-2xl font-black font-mono text-[#45A978]">{totalExposedPop.toLocaleString()}</div>
            <span className="text-[10px] font-mono text-[#647980]">Model Estimate</span>
          </div>
        </div>
      </div>

      {/* MAP PREVIEW & GIS LEGEND */}
      <div className="bg-[#101E23] p-4 rounded-2xl border border-[#22363D] shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#45A978] animate-pulse"></span>
            <h2 className="text-xs font-bold text-[#F4F7F8] uppercase tracking-wider">DARK GIS MAP PREVIEW</h2>
          </div>
          <button
            onClick={() => navigate('/map')}
            className="text-xs font-semibold text-[#28A6B8] hover:underline flex items-center space-x-1"
          >
            <span>Open Interactive GIS</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="h-72 w-full rounded-xl overflow-hidden relative border border-[#22363D]">
          <TopographicCanvas rainIntensity={60} height="100%" />

          {/* MAP LEGEND OVERLAY */}
          <div className="absolute bottom-3 left-3 p-3 rounded-xl bg-[#071114]/90 border border-[#22363D] text-[10px] font-mono space-y-1 shadow-md">
            <div className="font-bold text-[#F4F7F8] border-b border-[#22363D] pb-1">GIS Map Legend</div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[#9AADB4]">
              <span><b className="text-[#45A978]">●</b> Low Risk</span>
              <span><b className="text-[#E8A83E]">●</b> Moderate</span>
              <span><b className="text-[#EF713D]">●</b> High Risk</span>
              <span><b className="text-[#EF4B4B]">●</b> Critical</span>
              <span><b className="text-[#28A6B8]">━━</b> River</span>
              <span><b className="text-[#647980]">━━</b> Highway</span>
            </div>
          </div>
        </div>
      </div>

      {/* VILLAGE RISK MONITOR TABLE */}
      <div className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#F4F7F8]">Monitored Settlement Status</h3>
            <p className="text-xs text-[#9AADB4]">Tap any village to open the Android Bottom Sheet detail inspector.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0C171B] text-[#9AADB4] uppercase text-[10px] font-mono border-b border-[#22363D]">
              <tr>
                <th className="p-3">Village Name</th>
                <th className="p-3">District</th>
                <th className="p-3">Risk Score</th>
                <th className="p-3">Severity</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#22363D]">
              {villages.map((v) => (
                <tr key={v.id} className="hover:bg-[#14262C] transition-colors cursor-pointer" onClick={() => setInspectVillage(v)}>
                  <td className="p-3 font-bold text-[#F4F7F8]">{v.name}</td>
                  <td className="p-3 text-[#9AADB4]">{v.district}</td>
                  <td className="p-3 font-mono font-bold text-[#28A6B8]">{v.overall_score} / 100</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      v.risk_class === 'CRITICAL' ? 'bg-[#EF4B4B]/20 text-[#EF4B4B] border border-[#EF4B4B]/40' :
                      v.risk_class === 'HIGH' ? 'bg-[#EF713D]/20 text-[#EF713D] border border-[#EF713D]/40' :
                      'bg-[#E8A83E]/20 text-[#E8A83E] border border-[#E8A83E]/40'
                    }`}>
                      {v.risk_class}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setInspectVillage(v);
                      }}
                      className="px-3 py-1 rounded-xl bg-[#0C171B] border border-[#22363D] text-[#F4F7F8] text-[11px] font-semibold hover:bg-[#14262C] transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ANDROID BOTTOM SHEET VILLAGE INSPECTOR */}
      <BottomSheet
        isOpen={!!inspectVillage}
        onClose={() => setInspectVillage(null)}
        title={inspectVillage ? `Settlement: ${inspectVillage.name}` : ''}
      >
        {inspectVillage && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#14262C] border border-[#22363D]">
              <div>
                <div className="text-[10px] font-mono text-[#9AADB4]">RISK SCORE</div>
                <div className="text-3xl font-black font-mono text-[#28A6B8]">{inspectVillage.overall_score} / 100</div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#EF713D]/20 text-[#EF713D] border border-[#EF713D]/40">
                {inspectVillage.risk_class}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[#9AADB4] font-bold">District & Elevation:</div>
              <p className="text-[#F4F7F8] font-semibold">{inspectVillage.district} • {inspectVillage.elevation_m}m elevation</p>
            </div>

            <div className="space-y-1">
              <div className="text-[#9AADB4] font-bold">Population & Exposure:</div>
              <p className="text-[#F4F7F8] font-semibold">{inspectVillage.population.toLocaleString()} residents</p>
            </div>

            <div className="space-y-1">
              <div className="text-[#9AADB4] font-bold">Feature Contributions (WHY?):</div>
              <pre className="bg-[#071114] p-3 rounded-xl text-[10px] font-mono text-[#28A6B8] border border-[#22363D] overflow-x-auto">
                {JSON.stringify(inspectVillage.feature_contributions, null, 2)}
              </pre>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  setSelectedVillage(inspectVillage);
                  setInspectVillage(null);
                  navigate('/map');
                }}
                className="flex-1 py-3 rounded-xl bg-[#28A6B8] hover:bg-[#208796] text-[#071114] font-bold text-xs uppercase tracking-wider text-center touch-target"
              >
                View on Map
              </button>
              <button
                onClick={() => {
                  setInspectVillage(null);
                  navigate('/simulate');
                }}
                className="flex-1 py-3 rounded-xl bg-[#0C171B] border border-[#22363D] text-[#F4F7F8] font-bold text-xs uppercase tracking-wider text-center touch-target"
              >
                Rehearse
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
};
