import React, { useEffect, useState } from 'react';
import { Activity, CheckCircle2, Server, Database, CloudRain, Cpu, Radio, Map } from 'lucide-react';
import { api } from '../services/api';

export const SystemHealthPage: React.FC = () => {
  const [health, setHealth] = useState<any>(null);

  useEffect(() => {
    api.getSystemHealth().then(setHealth).catch(console.error);
  }, []);

  if (!health) {
    return (
      <div className="p-8 text-center text-[#9AADB4] font-mono text-xs space-y-2 bg-[#071114] min-h-screen">
        <span className="w-3 h-3 rounded-full bg-[#28A6B8] animate-ping inline-block"></span>
        <div>Checking system telemetry & service health...</div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans bg-[#071114] min-h-screen text-[#F4F7F8]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#101E23] p-4 rounded-2xl border border-[#22363D] shadow-lg">
        <div>
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-[#45A978]" />
            <h1 className="text-lg font-extrabold text-[#F4F7F8]">SYSTEM HEALTH & LATENCY DASHBOARD</h1>
          </div>
          <p className="text-xs text-[#9AADB4]">Real-time status monitor for database engines, weather providers, ML models, and telemetry streams.</p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="w-2.5 h-2.5 rounded-full bg-[#45A978] animate-ping"></span>
          <span className="text-[#45A978] font-bold uppercase">{health.status}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(health.services || {}).map(([key, svc]: [string, any]) => (
          <div key={key} className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-3">
            <div className="flex items-center justify-between border-b border-[#22363D] pb-2">
              <span className="text-xs font-bold font-mono text-[#F4F7F8] uppercase">{key.replace('_', ' ')}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#45A978]/15 text-[#45A978] border border-[#45A978]/30 font-bold">
                ● {svc.status}
              </span>
            </div>

            <div className="space-y-1 text-xs font-mono text-[#9AADB4] bg-[#0C171B] p-3 rounded-xl border border-[#22363D]">
              <div className="flex justify-between">
                <span>Latency:</span>
                <span className="text-[#28A6B8] font-bold">{svc.latency_ms} ms</span>
              </div>
              {svc.engine && <div>Engine: <b className="text-[#F4F7F8]">{svc.engine}</b></div>}
              {svc.provider && <div>Provider: <b className="text-[#F4F7F8]">{svc.provider}</b></div>}
              {svc.model_version && <div>Model: <b className="text-[#F4F7F8]">{svc.model_version}</b></div>}
              {svc.mode && <div>Mode: <b className="text-[#28A6B8]">{svc.mode}</b></div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
