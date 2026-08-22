import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Navigation, PlaySquare, ShieldAlert, Map, Database, Bot, Moon, Download, X, HelpCircle, Activity } from 'lucide-react';
import { useStore } from '../stores/useStore';

export const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { toggleThemeMode } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!open) return null;

  const actions = [
    { label: 'Open Command Center', path: '/command-center', icon: Activity, category: 'Navigation' },
    { label: 'Open Live GIS Risk Map', path: '/map', icon: Map, category: 'Navigation' },
    { label: 'Run Disaster Rehearsal Simulator', path: '/simulate', icon: PlaySquare, category: 'Rehearsal' },
    { label: 'Explore 3D Digital Twin', path: '/digital-twin', icon: Database, category: 'Navigation' },
    { label: 'View Evacuation Planner', path: '/evacuation', icon: Navigation, category: 'Operations' },
    { label: 'Inspect Historical Incidents', path: '/incidents', icon: ShieldAlert, category: 'Intelligence' },
    { label: 'Ask PRALAY Copilot', path: '/assistant', icon: Bot, category: 'AI Assistant' },
    { label: 'Toggle Dark / Light Theme', action: toggleThemeMode, icon: Moon, category: 'Preferences' }
  ];

  const filteredActions = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (act: typeof actions[0]) => {
    setOpen(false);
    setQuery('');
    if (act.path) {
      navigate(act.path);
    } else if (act.action) {
      act.action();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-start justify-center pt-24 px-4">
      <div className="w-full max-w-2xl glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800/80 bg-slate-900/60">
          <Search className="w-5 h-5 text-cyan-400 shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. Sonprayag, Rehearsal, Map)..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-sans"
            autoFocus
          />
          <button onClick={() => setOpen(false)} className="p-1 text-slate-500 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filteredActions.length > 0 ? (
            filteredActions.map((act, idx) => {
              const Icon = act.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(act)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 transition-colors text-left group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40 text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{act.label}</div>
                      <div className="text-[10px] font-mono text-slate-400">{act.category}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">Jump ↵</span>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-400 font-mono">
              No matching commands or settlements found for "{query}".
            </div>
          )}
        </div>

        {/* Keyboard Shortcuts Footer */}
        <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-3">
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">↵</kbd> Select</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">ESC</kbd> Close</span>
          </div>
          <span className="text-cyan-400 font-bold">PRALAY Palette</span>
        </div>
      </div>
    </div>
  );
};
