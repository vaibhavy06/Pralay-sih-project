import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Map, PlaySquare, Bell, Menu } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-[#22363D] bg-[#071114] flex items-center justify-around z-50 px-2 text-[10px] font-sans shadow-2xl">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center space-y-1 px-3 py-1.5 rounded-xl transition-all ${
            isActive ? 'text-[#28A6B8] font-bold bg-[#28A6B8]/15 border border-[#28A6B8]/30' : 'text-[#9AADB4] hover:text-[#F4F7F8]'
          }`
        }
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/map"
        className={({ isActive }) =>
          `flex flex-col items-center space-y-1 px-3 py-1.5 rounded-xl transition-all ${
            isActive ? 'text-[#28A6B8] font-bold bg-[#28A6B8]/15 border border-[#28A6B8]/30' : 'text-[#9AADB4] hover:text-[#F4F7F8]'
          }`
        }
      >
        <Map className="w-5 h-5" />
        <span>Map</span>
      </NavLink>

      <NavLink
        to="/simulate"
        className={({ isActive }) =>
          `flex flex-col items-center space-y-1 px-3 py-1.5 rounded-xl transition-all ${
            isActive ? 'text-[#E8A83E] font-bold bg-[#E8A83E]/15 border border-[#E8A83E]/30' : 'text-[#9AADB4] hover:text-[#F4F7F8]'
          }`
        }
      >
        <PlaySquare className="w-5 h-5 text-[#E8A83E]" />
        <span>Rehearse</span>
      </NavLink>

      <NavLink
        to="/command-center"
        className={({ isActive }) =>
          `flex flex-col items-center space-y-1 px-3 py-1.5 rounded-xl transition-all ${
            isActive ? 'text-[#28A6B8] font-bold bg-[#28A6B8]/15 border border-[#28A6B8]/30' : 'text-[#9AADB4] hover:text-[#F4F7F8]'
          }`
        }
      >
        <Bell className="w-5 h-5" />
        <span>Alerts</span>
      </NavLink>

      <NavLink
        to="/assistant"
        className={({ isActive }) =>
          `flex flex-col items-center space-y-1 px-3 py-1.5 rounded-xl transition-all ${
            isActive ? 'text-[#28A6B8] font-bold bg-[#28A6B8]/15 border border-[#28A6B8]/30' : 'text-[#9AADB4] hover:text-[#F4F7F8]'
          }`
        }
      >
        <Menu className="w-5 h-5" />
        <span>More</span>
      </NavLink>
    </div>
  );
};
