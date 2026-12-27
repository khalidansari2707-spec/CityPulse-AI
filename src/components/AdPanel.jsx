import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Tag, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function AdPanel() {
  const { liveData, ZONES } = useData();
  const [toast, setToast] = useState('');

  // Map user's Zone B and Zone C to our data model
  const zoneB = ZONES[1] || 'Zone B';
  const zoneC = ZONES[2] || 'Zone C';

  const handleCTA = (brand) => {
    setToast(`Redirecting to ${brand}...`);
    setTimeout(() => setToast(''), 2000);
  };

  const getAQIBanner = (zoneName) => {
    const data = liveData[zoneName];
    if (!data) return null;
    
    if (data.aqi > 150) {
      return (
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-red-600/90 flex items-center justify-center text-xs font-bold text-white tracking-wide">
          ⚠️ HIGH AQI ALERT
        </div>
      );
    }
    return (
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-green-600/80 flex items-center justify-center text-[10px] font-bold text-white tracking-widest uppercase">
        ✅ Air Quality Normal
      </div>
    );
  };

  const getStatusDot = (zoneName) => {
    const data = liveData[zoneName];
    if (!data) return null;
    const isDanger = data.aqi > 150;
    return (
      <span className="relative flex h-2.5 w-2.5">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isDanger ? 'bg-red-400' : 'bg-green-400'}`}></span>
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isDanger ? 'bg-red-500' : 'bg-green-500'}`}></span>
      </span>
    );
  };

  // Grain texture string
  const noiseTexture = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`;

  return (
    <div className="space-y-6 mt-12 pt-8 border-t border-gray-800/50">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-100 flex items-center gap-2">
            <Tag className="text-cyan-500" /> Local Sponsorships (Mock UI)
          </h2>
          <p className="text-gray-400 mt-1">Hardcoded sample ad cards and placeholder revenue figures reacting to simulated AQI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        
        {/* Ad 1: UrbanThread Co. */}
        <div className="relative group rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 overflow-hidden"
             style={{ 
               background: `linear-gradient(135deg, #1a1a2e, #16213e)`,
               borderTop: '3px solid #f5a623',
               boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
             }}
        >
          {/* Noise Texture */}
          <div className="absolute inset-0 pointer-events-none mix-blend-overlay" style={{ backgroundImage: noiseTexture }} />
          
          {/* Hover Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
               style={{ boxShadow: 'inset 0 0 30px rgba(245, 166, 35, 0.25)' }} />

          {/* Sponsored Pill */}
          <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] uppercase font-bold text-white/80 tracking-widest rounded-full z-10 border border-white/5">
            Sponsored
          </div>
          
          <div className="p-6 pb-14 flex items-center gap-5 relative z-10">
            {/* Left Emoji */}
            <div className="w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(245,166,35,0.4)] bg-[#1a1a2e] border border-[#f5a623]/30">
              👔
            </div>

            {/* Right Content */}
            <div className="flex-1">
              <h3 className="text-xl font-bold tracking-wide text-white">UrbanThread Co.</h3>
              <p className="text-sm font-medium opacity-90 text-gray-200 mt-1">"Stay Fresh — Even on High AQI Days"</p>
              <p className="text-xs opacity-60 text-gray-300 mt-1 mb-4">Breathable collection now in {zoneB} stores</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                  {getStatusDot(zoneB)}
                  📍 {zoneB}
                </div>
                
                <button 
                  onClick={() => handleCTA('UrbanThread Co.')}
                  className="rounded-full px-5 py-2 font-bold text-sm transition-all duration-300 ease-out hover:scale-105 hover:brightness-110 flex items-center gap-2"
                  style={{ backgroundColor: '#f5a623', color: '#1a1a2e' }}
                >
                  Shop Now <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
          
          {/* AQI Banner */}
          {getAQIBanner(zoneB)}
        </div>

        {/* Ad 2: BurgerByte */}
        <div className="relative group rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 overflow-hidden"
             style={{ 
               background: `linear-gradient(135deg, #1a0a0a, #2d1010)`,
               borderTop: '3px solid #e63946',
               boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
             }}
        >
          {/* Noise Texture */}
          <div className="absolute inset-0 pointer-events-none mix-blend-overlay" style={{ backgroundImage: noiseTexture }} />
          
          {/* Hover Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
               style={{ boxShadow: 'inset 0 0 40px rgba(230, 57, 70, 0.25)' }} />

          {/* Sponsored Pill */}
          <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] uppercase font-bold text-white/80 tracking-widest rounded-full z-10 border border-white/5">
            Sponsored
          </div>
          
          <div className="p-6 pb-14 flex items-center gap-5 relative z-10">
            {/* Left Emoji */}
            <div className="w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(230,57,70,0.4)] bg-[#1a0a0a] border border-[#e63946]/30">
              🍔
            </div>

            {/* Right Content */}
            <div className="flex-1">
              <h3 className="text-xl font-bold tracking-wide text-white">BurgerByte</h3>
              <p className="text-sm font-medium opacity-90 text-gray-200 mt-1">"Comfort Food for Every AQI Day"</p>
              <p className="text-xs opacity-60 text-gray-300 mt-1 mb-4">{zoneC} outlet — delivery in 20 mins!</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                  {getStatusDot(zoneC)}
                  📍 {zoneC}
                </div>
                
                <button 
                  onClick={() => handleCTA('BurgerByte')}
                  className="rounded-full px-5 py-2 font-bold text-sm transition-all duration-300 ease-out hover:scale-105 hover:brightness-110 flex items-center gap-2"
                  style={{ backgroundColor: '#e63946', color: '#ffffff' }}
                >
                  Order Now <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
          
          {/* AQI Banner */}
          {getAQIBanner(zoneC)}
        </div>

        {/* Floating Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute -top-12 left-1/2 -translate-x-1/2 bg-cyan-500 text-gray-900 font-bold px-6 py-2 rounded-full shadow-[0_0_20px_rgba(0,212,255,0.4)] z-50 flex items-center gap-2"
            >
              <CheckCircle2 size={16} /> {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Admin Stat Card */}
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 mt-6 transition-all duration-300 hover:bg-white/10 relative overflow-hidden group">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ backgroundImage: noiseTexture }} />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          
          {/* Stats with Dividers */}
          <div className="flex w-full md:w-auto items-center">
            <div className="pr-6 border-r border-white/10">
              <div className="text-gray-400 text-[10px] uppercase tracking-widest font-semibold mb-1">Ad Revenue</div>
              <div className="text-2xl font-mono font-bold text-green-400 flex items-center gap-2">
                ₹18,500 <TrendingUp size={16} className="text-green-500" />
              </div>
            </div>
            
            <div className="px-6 border-r border-white/10">
              <div className="text-gray-400 text-[10px] uppercase tracking-widest font-semibold mb-1">Active Sponsors</div>
              <div className="text-2xl font-mono font-bold text-gray-100">2</div>
            </div>
            
            <div className="pl-6">
              <div className="text-gray-400 text-[10px] uppercase tracking-widest font-semibold mb-1">Available Zones</div>
              <div className="text-2xl font-mono font-bold text-gray-100">4</div>
            </div>
          </div>
          
          {/* Gradient Progress Bar */}
          <div className="w-full md:w-1/3">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-gray-300 uppercase tracking-wider">Revenue Goal</span>
              <span className="text-gray-100 font-mono">68%</span>
            </div>
            <div className="w-full bg-black/40 rounded-full h-3 overflow-hidden border border-white/10">
              <div 
                className="h-3 rounded-full" 
                style={{ 
                  width: '68%', 
                  background: 'linear-gradient(90deg, #39FF6A 0%, #FFB830 50%, #FF3D5A 100%)',
                  boxShadow: '0 0 10px rgba(57,255,106,0.3)' 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
