import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, PlaySquare, ShieldAlert, Navigation, BarChart2, Bot, Database, Box } from 'lucide-react';

export const SubNav: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  if (path === '/') return null;

  const tabs = [
    { name: 'Command Overview', path: '/command-center', icon: LayoutDashboard },
    { name: 'Live GIS Map', path: '/map', icon: Map },
    { name: 'Digital Twin', path: '/digital-twin', icon: Box },
    { name: 'Disaster Rehearsal', path: '/simulate', icon: PlaySquare },
    { name: 'Evacuation Planner', path: '/evacuation', icon: Navigation },
    { name: 'Incident Memory', path: '/incidents', icon: ShieldAlert },
    { name: 'Analytics', path: '/analytics', icon: BarChart2 },
    { name: 'PRALAY Copilot', path: '/assistant', icon: Bot },
    { name: 'Data Provenance', path: '/data-sources', icon: Database }
  ];

  return (
    <nav className="h-11 border-b border-[#22363D] bg-[#0C171B] px-4 md:px-6 flex items-center space-x-1 overflow-x-auto text-xs sticky top-16 z-40">
      {tabs.map((t) => {
        const Icon = t.icon;
        return (
          <NavLink
            key={t.path}
            to={t.path}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-xl flex items-center space-x-2 font-medium transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#101E23] text-[#28A6B8] border border-[#28A6B8]/40 font-bold shadow-sm'
                  : 'text-[#9AADB4] hover:text-[#F4F7F8] hover:bg-[#101E23]/60'
              }`
            }
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{t.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
