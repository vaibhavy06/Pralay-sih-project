import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Volume2, VolumeX, Moon, Sun, CloudRain, ChevronDown, User, Shield, LogOut, Search, Bell } from 'lucide-react';
import { useStore } from '../stores/useStore';
import { api } from '../services/api';
import { WeatherData } from '../types';

export const Navbar: React.FC = () => {
  const { soundEnabled, setSoundEnabled, themeMode, toggleThemeMode, demoScenarioActive, setDemoScenarioActive, userName, userRole } = useStore();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.getCurrentWeather()
      .then(setWeather)
      .catch(() => {});

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 border-b border-[#22363D] bg-[#071114] px-4 md:px-6 flex items-center justify-between sticky top-0 z-50 shadow-lg font-sans">
      {/* Brand & Vector Logo */}
      <div className="flex items-center space-x-4">
        <NavLink to="/" className="flex items-center space-x-2 group">
          <img
            src="/logo.svg"
            alt="PRALAY Logo"
            className="h-8 md:h-9 w-auto group-hover:scale-105 transition-transform duration-300"
          />
        </NavLink>

        {/* Pilot Region Badge */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0C171B] border border-[#22363D] text-xs">
          <span className="w-2 h-2 rounded-full bg-[#45A978] animate-pulse"></span>
          <span className="text-[#9AADB4] font-medium">Pilot Region:</span>
          <span className="text-[#F4F7F8] font-semibold">Uttarakhand (Mandakini Basin)</span>
        </div>
      </div>

      {/* Center Operational Status & Weather */}
      <div className="hidden md:flex items-center space-x-3">
        {/* Command Palette Trigger */}
        <button
          onClick={() => {
            const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true });
            window.dispatchEvent(event);
          }}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#0C171B] border border-[#22363D] text-xs text-[#9AADB4] hover:text-[#F4F7F8] transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-[#28A6B8]" />
          <span>Quick Search...</span>
          <kbd className="px-1.5 py-0.5 rounded bg-[#101E23] border border-[#22363D] text-[10px] font-mono text-[#28A6B8]">Ctrl+K</kbd>
        </button>

        {weather && (
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#0C171B] border border-[#22363D] text-xs text-[#F4F7F8]">
            <CloudRain className="w-4 h-4 text-[#28A6B8]" />
            <span>Rainfall: <b className="text-[#28A6B8]">{weather.rainfall_mm} mm/h</b></span>
            <span className="text-[#647980]">|</span>
            <span>Temp: <b>{weather.temperature_c}°C</b></span>
          </div>
        )}
      </div>

      {/* Right Controls & User Profile */}
      <div className="flex items-center space-x-2.5">
        {/* Sound Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-xl bg-[#0C171B] border border-[#22363D] text-[#9AADB4] hover:text-[#F4F7F8] transition-colors"
          title={soundEnabled ? "Mute emergency sound" : "Unmute emergency sound"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#28A6B8]" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleThemeMode}
          className="p-2 rounded-xl bg-[#0C171B] border border-[#22363D] text-[#9AADB4] hover:text-[#F4F7F8] transition-colors"
          title="Toggle theme mode"
        >
          {themeMode === 'dark' ? <Sun className="w-4 h-4 text-[#E8A83E]" /> : <Moon className="w-4 h-4 text-[#28A6B8]" />}
        </button>

        {/* User Profile Dropdown for Vaibhav */}
        <div className="relative border-l border-[#22363D] pl-2.5" ref={dropdownRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-[#0C171B] transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#126782] to-[#28A6B8] text-white flex items-center justify-center font-extrabold text-xs shadow-md">
              V
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold text-[#F4F7F8] leading-tight">Welcome, {userName}</div>
              <div className="text-[10px] font-mono text-[#28A6B8]">{userRole}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#647980] hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#101E23] border border-[#22363D] p-3 shadow-2xl space-y-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-[#22363D]">
                <div className="text-xs font-bold text-[#F4F7F8]">{userName} Yadav</div>
                <div className="text-[10px] font-mono text-[#9AADB4]">vaibhav@pralay.gov.in</div>
                <div className="mt-1 inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-[#28A6B8]/15 text-[#28A6B8] text-[9px] font-mono font-bold">
                  <Shield className="w-3 h-3" />
                  <span>NDMA Command Director</span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-[#F4F7F8]">
                <NavLink
                  to="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-[#14262C] transition-colors"
                >
                  <User className="w-4 h-4 text-[#28A6B8]" />
                  <span>Account Preferences</span>
                </NavLink>
              </div>

              <div className="pt-2 border-t border-[#22363D] text-xs">
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-[#9AADB4] hover:text-[#EF4B4B] hover:bg-[#EF4B4B]/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
