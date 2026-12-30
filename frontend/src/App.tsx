import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { SubNav } from './components/SubNav';
import { CommandPalette } from './components/CommandPalette';
import { MobileBottomNav } from './components/MobileBottomNav';

const LandingPage = React.lazy(() => import('./pages/LandingPage').then(m => ({ default: m.LandingPage })));
const CommandCenter = React.lazy(() => import('./pages/CommandCenter').then(m => ({ default: m.CommandCenter })));
const LiveRiskMap = React.lazy(() => import('./pages/LiveRiskMap').then(m => ({ default: m.LiveRiskMap })));
const DigitalTwin = React.lazy(() => import('./pages/DigitalTwin').then(m => ({ default: m.DigitalTwin })));
const WhatIfSimulator = React.lazy(() => import('./pages/WhatIfSimulator').then(m => ({ default: m.WhatIfSimulator })));
const CascadeSimulator = React.lazy(() => import('./pages/CascadeSimulator').then(m => ({ default: m.CascadeSimulator })));
const EvacuationPlanner = React.lazy(() => import('./pages/EvacuationPlanner').then(m => ({ default: m.EvacuationPlanner })));
const ShelterIntelligence = React.lazy(() => import('./pages/ShelterIntelligence').then(m => ({ default: m.ShelterIntelligence })));
const IncidentExplorer = React.lazy(() => import('./pages/IncidentExplorer').then(m => ({ default: m.IncidentExplorer })));
const HistoricalAnalytics = React.lazy(() => import('./pages/HistoricalAnalytics').then(m => ({ default: m.HistoricalAnalytics })));
const AIAssistantPage = React.lazy(() => import('./pages/AIAssistantPage').then(m => ({ default: m.AIAssistantPage })));
const DataSourcesPage = React.lazy(() => import('./pages/DataSourcesPage').then(m => ({ default: m.DataSourcesPage })));
const SystemHealthPage = React.lazy(() => import('./pages/SystemHealthPage').then(m => ({ default: m.SystemHealthPage })));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 2, staleTime: 30000 } } });
class ErrorBoundary extends React.Component<{children:React.ReactNode},{err:Error|null}> { state={err:null}; static getDerivedStateFromError(err:Error){return{err}} render(){ return this.state.err ? <div role='alert' className='p-8 text-center'><h1 className='text-xl font-bold'>Something went wrong</h1><p className='text-sm opacity-80 my-3'>PRALAY could not load this view. Check your connection and retry.</p><button className='px-4 py-2 rounded bg-cyan-600' onClick={()=>location.reload()}>Reload</button></div> : this.props.children; } }
const Fallback=()=><div role='status' aria-live='polite' className='p-10 text-center text-sm opacity-80'>Loading PRALAY…</div>;

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      <CommandPalette />
      <Navbar />
      <SubNav />
      <div role='note' className='bg-amber-500/15 border-b border-amber-400/40 text-amber-200 text-xs text-center px-4 py-2'>DEMO / SIMULATED DATA — prototype decision-support only. Not an official warning system; verify with IMD, NDMA and local authorities.</div><main className="flex-1 pb-16 md:pb-6 overflow-y-auto bg-slate-950/20">
        <React.Suspense fallback={<Fallback/>}>{children}</React.Suspense>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary><BrowserRouter>
        <Routes>
          <Route path="/" element={<><div role="note" className="bg-amber-500/15 border-b border-amber-400/40 text-amber-200 text-xs text-center px-4 py-2">DEMO / SIMULATED DATA — prototype only, not an official warning system.</div><React.Suspense fallback={<Fallback/>}><LandingPage /></React.Suspense></>} />
          <Route path="/command-center" element={<MainLayout><CommandCenter /></MainLayout>} />
          <Route path="/map" element={<MainLayout><LiveRiskMap /></MainLayout>} />
          <Route path="/digital-twin" element={<MainLayout><DigitalTwin /></MainLayout>} />
          <Route path="/simulate" element={<MainLayout><WhatIfSimulator /></MainLayout>} />
          <Route path="/cascade" element={<MainLayout><CascadeSimulator /></MainLayout>} />
          <Route path="/evacuation" element={<MainLayout><EvacuationPlanner /></MainLayout>} />
          <Route path="/shelters" element={<MainLayout><ShelterIntelligence /></MainLayout>} />
          <Route path="/incidents" element={<MainLayout><IncidentExplorer /></MainLayout>} />
          <Route path="/analytics" element={<MainLayout><HistoricalAnalytics /></MainLayout>} />
          <Route path="/assistant" element={<MainLayout><AIAssistantPage /></MainLayout>} />
          <Route path="/data-sources" element={<MainLayout><DataSourcesPage /></MainLayout>} />
          <Route path="/system-health" element={<MainLayout><SystemHealthPage /></MainLayout>} />
          <Route path="/settings" element={<MainLayout><SettingsPage /></MainLayout>} />
          <Route path="*" element={<Navigate to="/command-center" replace />} />
        </Routes>
      </BrowserRouter></ErrorBoundary>
    </QueryClientProvider>
  );
};

export default App;
