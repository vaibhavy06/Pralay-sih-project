import React, { useEffect, useState } from 'react';
import { Database, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { DataSource } from '../types';

export const DataSourcesPage: React.FC = () => {
  const [sources, setSources] = useState<DataSource[]>([]);

  useEffect(() => {
    api.getDataSources().then(setSources).catch(console.error);
  }, []);

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans bg-[#071114] min-h-screen text-[#F4F7F8]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#101E23] p-4 rounded-2xl border border-[#22363D] shadow-lg">
        <div>
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-[#28A6B8]" />
            <h1 className="text-lg font-extrabold text-[#F4F7F8]">DATA PROVENANCE & INTEGRITY REGISTRY</h1>
          </div>
          <p className="text-xs text-[#9AADB4]">Traceability audit for all live observations, vector geometries, digital elevation grids, and disaster incident archives.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sources.map(ds => (
          <div key={ds.id} className="bg-[#101E23] p-5 rounded-2xl border border-[#22363D] shadow-lg space-y-3">
            <div className="flex items-start justify-between border-b border-[#22363D] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[#F4F7F8]">{ds.name}</h3>
                <p className="text-xs text-[#9AADB4]">Provider: {ds.provider}</p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#45A978]/15 text-[#45A978] border border-[#45A978]/30 font-bold">
                {ds.validation_status}
              </span>
            </div>

            <p className="text-xs text-[#9AADB4] leading-relaxed">{ds.description}</p>

            <div className="space-y-1 text-xs font-mono text-[#9AADB4] bg-[#0C171B] p-3 rounded-xl border border-[#22363D]">
              <div>Dataset: <b className="text-[#F4F7F8]">{ds.dataset}</b></div>
              <div>License: <b className="text-[#28A6B8]">{ds.license}</b></div>
              <div>Retrieved: <b className="text-[#F4F7F8]">{ds.retrieved_at}</b></div>
            </div>

            <div className="pt-2 flex justify-end text-xs">
              <a
                href={ds.url}
                target="_blank"
                rel="noreferrer"
                className="text-[#28A6B8] hover:underline font-mono text-[11px] flex items-center space-x-1"
              >
                <span>View Source Registry</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
