import React from 'react';
import { Settings, Volume2, VolumeX, Moon, Sun, Shield, FileText } from 'lucide-react';
import { useStore } from '../stores/useStore';

export const SettingsPage: React.FC = () => {
  const { soundEnabled, setSoundEnabled, themeMode, toggleThemeMode, userRole, setUserRole } = useStore();

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between glass-panel p-4 rounded-xl border-l-4 border-l-cyan-500">
        <div>
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl font-extrabold text-white">SYSTEM SETTINGS & PREFERENCES</h1>
          </div>
          <p className="text-xs text-slate-400">Configure command center visual preferences, audio alert policies, and access control roles.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Audio Alerts Policy */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Emergency Audio Alerts</h2>
              <p className="text-xs text-slate-400">Disabled by default. Enables subtle audio tones during critical risk escalations.</p>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-colors flex items-center space-x-2 ${
                soundEnabled ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'AUDIO: ON' : 'AUDIO: OFF'}</span>
            </button>
          </div>
        </div>

        {/* Visual Mode */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Interface Visual Theme</h2>
              <p className="text-xs text-slate-400">Dark command-center mode is default. Optional light mode available.</p>
            </div>
            <button
              onClick={toggleThemeMode}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold font-mono text-slate-300 flex items-center space-x-2"
            >
              {themeMode === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
              <span>{themeMode.toUpperCase()} MODE</span>
            </button>
          </div>
        </div>

        {/* User Role Simulation */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Active User Role</h2>
              <p className="text-xs text-slate-400">Demo role switcher for UI preview only — not real access control. Server auth must enforce roles in production.</p>
            </div>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:border-cyan-500"
            >
              <option value="ADMIN">ADMIN (Full Access)</option>
              <option value="ANALYST">ANALYST (Simulations & Analytics)</option>
              <option value="OPERATOR">OPERATOR (Command Center & Alerts)</option>
              <option value="VIEWER">VIEWER (Read Only)</option>
            </select>
          </div>
        </div>

        {/* Model Card Metadata Link */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400">
            <FileText className="w-4 h-4" />
            <span>MODEL CARD & SCIENTIFIC SPECIFICATIONS</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Model: <b>prototype rule-based risk engine</b>. No validated precision/recall/AUC is claimed until evaluated on held-out official data.
          </p>
          <p className="text-[11px] text-slate-400 font-mono italic pt-1">
            * PRALAY is a decision-support prototype and must not be treated as a replacement for official emergency-management warning systems.
          </p>
        </div>
      </div>
    </div>
  );
};
