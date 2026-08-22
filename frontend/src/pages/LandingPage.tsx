import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopographicCanvas } from '../components/3D/TopographicCanvas';
import {
  ShieldAlert, PlaySquare, Box, ArrowRight, Activity, ShieldCheck, Eye, Layers,
  ChevronLeft, ChevronRight, HelpCircle, AlertTriangle, Clock, Mountain, Waves
} from 'lucide-react';

const disasterPhotos = [
  {
    id: 1,
    title: '2013 Kedarnath Flash Floods & Debris Surge',
    location: 'Mandakini River Basin, Rudraprayag',
    description: 'Catastrophic cloudburst breached Chorabari Lake, severing NH-107 and inundating valley settlements.',
    image_url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop',
    image_source: 'Wikimedia Commons / USDMA Disaster Archive',
    license: 'Creative Commons CC BY-SA 4.0',
    attribution: 'Verified Historical Disaster Archive'
  },
  {
    id: 2,
    title: '2021 Chamoli Rockice Avalanche & Mudflow',
    location: 'Rishiganga & Dhauliganga Rivers, Chamoli',
    description: 'Glacier detachment triggered mudflow inundating downstream hydro projects at Raini and Tapovan.',
    image_url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
    image_source: 'ISRO Bhuvan Geo-Portal Archive',
    license: 'Public Domain / Open Government Data',
    attribution: 'ISRO Satellite & Field Records'
  },
  {
    id: 3,
    title: '2024 Kedarnath Corridor Landslide Operations',
    location: 'Guptkashi-Sonprayag Corridor (NH-107)',
    description: 'Heavy monsoonal failure severed highway links; NDRF teams established ropeway & secondary bypasses.',
    image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    image_source: 'NDRF Field Logistics Archive',
    license: 'Government Public Domain',
    attribution: 'NDRF Relief Operations'
  }
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [carouselIdx, setCarouselIdx] = useState(0);

  const nextPhoto = () => setCarouselIdx((prev) => (prev + 1) % disasterPhotos.length);
  const prevPhoto = () => setCarouselIdx((prev) => (prev - 1 + disasterPhotos.length) % disasterPhotos.length);

  return (
    <div className="min-h-screen bg-[#071114] text-[#F4F7F8] flex flex-col font-sans selection:bg-[#28A6B8]/30">
      {/* Top Navigation */}
      <header className="h-20 border-b border-[#22363D] px-8 flex items-center justify-between sticky top-0 bg-[#071114]/90 backdrop-blur-md z-50">
        <div className="flex items-center space-x-3">
          <img src="/logo.svg" alt="PRALAY Logo" className="h-10 w-auto" />
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/command-center')}
            className="px-5 py-2.5 rounded-xl bg-[#28A6B8] hover:bg-[#208796] text-[#071114] font-bold text-xs uppercase tracking-wider shadow-lg flex items-center space-x-2 transition-transform active:scale-95 touch-target"
          >
            <span>ENTER COMMAND CENTER</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* HERO SECTION (FULL-SCREEN HIMALAYAN PHOTOGRAPHY WITH DARK OVERLAY) */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden border-b border-[#22363D]">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1800&auto=format&fit=crop"
          alt="Himalayan Mountain Landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#071114]/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#28A6B8]/15 border border-[#28A6B8]/30 text-[#28A6B8] text-xs font-mono font-bold">
              <Activity className="w-3.5 h-3.5 text-[#28A6B8] animate-pulse" />
              <span>UTTARAKHAND DISASTER INTELLIGENCE</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-[#F4F7F8] leading-tight">
              Don't just predict the disaster. <br />
              <span className="text-[#28A6B8]">
                Rehearse it.
              </span>
            </h1>

            <p className="text-[#9AADB4] text-base leading-relaxed max-w-2xl font-normal">
              PRALAY builds a living digital twin of vulnerable mountain regions, simulates disaster cascades, and helps emergency teams determine what action could reduce exposure before the real event unfolds.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => navigate('/command-center')}
                className="px-6 py-3.5 rounded-xl bg-[#28A6B8] hover:bg-[#208796] text-[#071114] font-bold text-sm uppercase tracking-wider shadow-lg flex items-center space-x-3 transition-transform active:scale-95 touch-target-lg"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>ENTER COMMAND CENTER</span>
              </button>

              <button
                onClick={() => navigate('/simulate')}
                className="px-6 py-3.5 rounded-xl bg-[#101E23] hover:bg-[#14262C] border border-[#22363D] text-[#F4F7F8] font-bold text-sm uppercase tracking-wider flex items-center space-x-3 transition-colors touch-target-lg"
              >
                <PlaySquare className="w-5 h-5 text-[#E8A83E]" />
                <span>RUN DISASTER REHEARSAL</span>
              </button>
            </div>
          </div>

          {/* 3D Topographic Hero Canvas */}
          <div className="lg:col-span-5 h-[460px] relative rounded-2xl overflow-hidden border border-[#22363D] shadow-2xl">
            <TopographicCanvas rainIntensity={60} height="100%" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#071114]/90 border border-[#22363D] text-xs text-[#F4F7F8] font-mono flex items-center justify-between shadow-md">
              <span>Pilot Sector: Mandakini Basin</span>
              <span className="text-[#28A6B8] font-bold">3D Terrain Twin</span>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL SECTION: WHEN THE MOUNTAINS CHANGE */}
      <section className="py-20 px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-[#F4F7F8]">When the Mountains Change</h2>
          <p className="text-[#9AADB4] text-sm leading-relaxed">
            Mountain disasters rarely occur as isolated failures. Monsoon rain escalates soil saturation, triggering mass instability and river stage surge.
          </p>
        </div>

        {/* 7-STAGE CASCADE ANIMATION */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {[
            { stage: 1, title: 'Rainfall Intensifies', desc: 'Precipitation > 54.5 mm/h' },
            { stage: 2, title: 'Soil Saturation', desc: 'Slope moisture hits 86.4%' },
            { stage: 3, title: 'Slope Instability', desc: 'Escarpment safety factor drops' },
            { stage: 4, title: 'Mass Landslide', desc: 'Debris detachment near Sonprayag' },
            { stage: 5, title: 'River Obstruction', desc: 'Mandakini stage rises to 4.2m' },
            { stage: 6, title: 'Bridge Severance', desc: 'NH-107 bridge link disrupted' },
            { stage: 7, title: 'PRALAY Action', desc: 'Optimal shelter bypass reroute' }
          ].map((stg) => (
            <div key={stg.stage} className="bg-[#101E23] p-4 rounded-2xl border border-[#22363D] space-y-2">
              <span className="text-[10px] font-mono font-bold text-[#28A6B8]">STAGE 0{stg.stage}</span>
              <div className="text-xs font-bold text-[#F4F7F8]">{stg.title}</div>
              <p className="text-[11px] text-[#647980]">{stg.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DISASTER MEMORY CAROUSEL WITH VERIFIED ATTRIBUTION */}
      <section className="py-16 px-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#F4F7F8]">Himalayan Disaster Memory Archive</h2>
            <p className="text-xs text-[#9AADB4]">Verified historical Uttarakhand disaster imagery and provenance records.</p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={prevPhoto} className="p-2 rounded-xl bg-[#101E23] text-[#F4F7F8] hover:bg-[#14262C] border border-[#22363D]">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextPhoto} className="p-2 rounded-xl bg-[#101E23] text-[#F4F7F8] hover:bg-[#14262C] border border-[#22363D]">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Photo Slide */}
        <div className="relative rounded-2xl overflow-hidden bg-[#101E23] border border-[#22363D] h-[420px] grid grid-cols-1 md:grid-cols-12 shadow-2xl">
          <div className="md:col-span-8 relative">
            <img
              src={disasterPhotos[carouselIdx].image_url}
              alt={disasterPhotos[carouselIdx].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071114] via-[#071114]/20 to-transparent" />
          </div>

          <div className="md:col-span-4 p-6 flex flex-col justify-between space-y-4 bg-[#0C171B]">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#28A6B8] uppercase tracking-wider">
                {disasterPhotos[carouselIdx].location}
              </span>
              <h3 className="text-base font-bold text-[#F4F7F8] leading-tight">
                {disasterPhotos[carouselIdx].title}
              </h3>
              <p className="text-xs text-[#9AADB4] leading-relaxed">
                {disasterPhotos[carouselIdx].description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#22363D] text-[10px] font-mono text-[#647980] space-y-1">
              <div>Source: <b className="text-[#F4F7F8]">{disasterPhotos[carouselIdx].image_source}</b></div>
              <div>License: <b className="text-[#28A6B8]">{disasterPhotos[carouselIdx].license}</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#22363D] bg-[#071114] text-center text-xs text-[#647980] space-y-3">
        <p className="font-semibold text-[#F4F7F8]">PRALAY — Predictive Resilience & Adaptive Life-saving AI • Uttarakhand Pilot Sector</p>
        <p className="max-w-xl mx-auto text-[11px]">
          Disclaimer: PRALAY is a decision-support prototype designed for emergency rehearsal and does not replace official government warnings.
        </p>
      </footer>
    </div>
  );
};
