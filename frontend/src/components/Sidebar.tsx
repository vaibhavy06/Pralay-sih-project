import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Map, Box, PlaySquare, Network, Route,
  Home, History, BarChart3, Bot, Database, Activity, Settings
} from 'lucide-react';

const navItems = [
  { path: '/command-center', label: 'Command Center', icon: LayoutDashboard },
  { path: '/map', label: 'Live Risk Map', icon: Map },
  { path: '/digital-twin', label: 'Digital Twin', icon: Box },
  { path: '/simulate', label: 'What-If Simulator', icon: PlaySquare, badge: 'REHEARSAL' },
  { path: '/cascade', label: 'Cascade Engine', icon: Network },
  { path: '/evacuation', label: 'Evacuation Planner', icon: Route },
  { path: '/shelters', label: 'Shelters', icon: Home },
  { path: '/incidents', label: 'Incident Explorer', icon: History },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/assistant', label: 'AI Assistant', icon: Bot, badge: 'GROUNDED' },
  { path: '/data-sources', label: 'Data Provenance', icon: Database },
  { path: '/system-health', label: 'System Health', icon: Activity },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-slate-800 bg-[#080c14] flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="p-3 space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
          Operational Core
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-md shadow-cyan-500/5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`
              }
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between">
          <span>SYSTEM STATUS</span>
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>NOMINAL</span>
          </span>
        </div>
        <div className="text-[10px] text-slate-500 mt-1">
          Decisional Support Active • 0 Fatalities Target
        </div>
      </div>
    </aside>
  );
};
