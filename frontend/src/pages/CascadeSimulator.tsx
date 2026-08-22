import React, { useState, useEffect } from 'react';
import { Layers, ArrowDown, Activity, AlertTriangle, ShieldCheck, Info } from 'lucide-react';
import { api } from '../services/api';
import { CascadeGraphData } from '../types';
import { BottomSheet } from '../components/BottomSheet';

const verticalCascadeNodes = [
  { id: 'n-rain', label: '01. Heavy Monsoonal Rainfall', type: 'hazard', desc: 'Precipitation intensity > 54.5 mm/h over upper catchments', status: 'ACTIVE', source: 'Open-Meteo Telemetry' },
  { id: 'n-soil', label: '02. Soil Moisture Saturation', type: 'hazard', desc: 'Slope soil moisture reaches 86.4% pore water threshold', status: 'CRITICAL', source: 'Sensor S-101 Guptkashi' },
  { id: 'n-slope', label: '03. Shear Slope Instability', type: 'hazard', desc: 'Factor of safety drops below 1.0 along NH-107 escarpment', status: 'HIGH', source: 'GSI Slope Stability Model' },
  { id: 'n-slide', label: '04. Mass Escarpment Landslide', type: 'disaster', desc: 'Debris flow detachment along Sonprayag gorge corridor', status: 'MODELLED', source: 'RiskEngine ML' },
  { id: 'n-river', label: '05. River Stage Surge & Obstruction', type: 'impact', desc: 'Mandakini river level rises to 4.2m near Tilwara abutment', status: 'WARNING', source: 'CWC Telemetry' },
  { id: 'n-bridge', label: '06. Tilwara Bridge Severance', type: 'impact', desc: 'Primary highway bridge structural scour / bypass forced', status: 'SIMULATED', source: 'Infrastructure DB' },
  { id: 'n-iso', label: '07. Sonprayag Settlement Isolation', type: 'impact', desc: '1,840 residents isolated; evacuation rerouted to SH-42', status: 'CRITICAL', source: 'NetworkX Solver' }
];

export const CascadeSimulator: React.FC = () => {
  const [cascade, setCascade] = useState<CascadeGraphData | null>(null);
  const [selectedNode, setSelectedNode] = useState<typeof verticalCascadeNodes[0] | null>(null);

  useEffect(() => {
    api.getCascadeGraph()
      .then(setCascade)
      .catch(console.error);
  }, []);

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto font-sans bg-white min-h-screen">
      <div className="flex items-center justify-between bg-[#F7F8FA] p-4 rounded-2xl border border-[#E6EAED]">
        <div>
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-[#176B87]" />
            <h1 className="text-lg font-extrabold text-[#172026]">DISASTER CASCADE GRAPH</h1>
          </div>
          <p className="text-xs text-[#5F6B73]">Himalayan hazard propagation sequence. Tap any node to inspect operational details.</p>
        </div>
      </div>

      {/* MOBILE VERTICAL CASCADE TIMELINE */}
      <div className="bg-[#F7F8FA] p-6 rounded-2xl border border-[#E6EAED] space-y-4">
        <h2 className="text-xs font-bold text-[#5F6B73] uppercase tracking-wider">Sequential Hazard Cascade Flow</h2>

        <div className="space-y-3 relative">
          {verticalCascadeNodes.map((node, idx) => (
            <React.Fragment key={node.id}>
              <div
                onClick={() => setSelectedNode(node)}
                className="bg-white p-4 rounded-2xl border border-[#E6EAED] shadow-sm flex items-center justify-between cursor-pointer hover:border-[#176B87] transition-all touch-target"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#172026]">{node.label}</div>
                  <p className="text-[11px] text-[#5F6B73]">{node.desc}</p>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold shrink-0 ml-3 ${
                  node.status === 'CRITICAL' ? 'bg-red-100 text-red-700' :
                  node.status === 'HIGH' || node.status === 'WARNING' ? 'bg-orange-100 text-orange-700' :
                  'bg-cyan-100 text-[#176B87]'
                }`}>
                  {node.status}
                </span>
              </div>

              {idx < verticalCascadeNodes.length - 1 && (
                <div className="flex justify-center my-1">
                  <ArrowDown className="w-4 h-4 text-[#8A959D] animate-bounce" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ANDROID BOTTOM SHEET NODE INSPECTOR */}
      <BottomSheet
        isOpen={!!selectedNode}
        onClose={() => setSelectedNode(null)}
        title={selectedNode ? selectedNode.label : ''}
      >
        {selectedNode && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F7F8FA] border border-[#E6EAED]">
              <span className="font-bold text-[#5F6B73]">CASCADE STAGE STATUS</span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#176B87]/10 text-[#176B87]">
                {selectedNode.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[#5F6B73] font-bold">Impact Description:</div>
              <p className="text-[#172026]">{selectedNode.desc}</p>
            </div>

            <div className="space-y-1">
              <div className="text-[#5F6B73] font-bold">Data Provenance Source:</div>
              <p className="text-[#176B87] font-mono font-bold">{selectedNode.source}</p>
            </div>

            <button
              onClick={() => setSelectedNode(null)}
              className="w-full py-3 rounded-xl bg-[#176B87] text-white font-bold text-xs uppercase tracking-wider text-center touch-target"
            >
              Close Inspector
            </button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
};
