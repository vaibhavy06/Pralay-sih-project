import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { SubNav } from './components/SubNav';
import { CommandPalette } from './components/CommandPalette';
import { MobileBottomNav } from './components/MobileBottomNav';
import { LandingPage } from './pages/LandingPage';
import { CommandCenter } from './pages/CommandCenter';
import { LiveRiskMap } from './pages/LiveRiskMap';
import { DigitalTwin } from './pages/DigitalTwin';
import { WhatIfSimulator } from './pages/WhatIfSimulator';
import { CascadeSimulator } from './pages/CascadeSimulator';
import { EvacuationPlanner } from './pages/EvacuationPlanner';
import { ShelterIntelligence } from './pages/ShelterIntelligence';
import { IncidentExplorer } from './pages/IncidentExplorer';
import { HistoricalAnalytics } from './pages/HistoricalAnalytics';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { DataSourcesPage } from './pages/DataSourcesPage';
import { SystemHealthPage } from './pages/SystemHealthPage';
import { SettingsPage } from './pages/SettingsPage';

const queryClient = new QueryClient();

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      <CommandPalette />
      <Navbar />
      <SubNav />
      <main className="flex-1 pb-16 md:pb-6 overflow-y-auto bg-slate-950/20">
        {children}
      </main>
      <MobileBottomNav />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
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
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
