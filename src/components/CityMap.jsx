import React from 'react';
import { useData } from '../context/DataContext';
import { motion } from 'framer-motion';

export default function CityMap() {
  const { liveData, ZONES } = useData();

  // A simple hardcoded 3x2 grid layout to simulate a city map topology
  const layout = [
    { zone: ZONES[0], pos: 'col-span-2 row-span-2', type: 'downtown' },
    { zone: ZONES[1], pos: 'col-span-1 row-span-1', type: 'industrial' },
    { zone: ZONES[2], pos: 'col-span-1 row-span-1', type: 'tech' },
    { zone: ZONES[3], pos: 'col-span-2 row-span-1', type: 'residential' },
    { zone: ZONES[4], pos: 'col-span-2 row-span-1', type: 'transit' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-100">City Zone Grid (Simulated)</h1>
        <p className="text-gray-400 mt-1">Static CSS grid displaying simulated zone status.</p>
      </div>

      <div className="flex-1 glass-card p-8 bg-[#050A15]">
        <div className="grid grid-cols-4 grid-rows-3 gap-6 h-full">
          {layout.map((item, idx) => {
            const data = liveData[item.zone];
            if (!data) return null;
            
            const isDanger = data.status === 'danger';
            const isWarning = data.status === 'warning';
            
            let bgClass = 'bg-gray-900/50 border-gray-800';
            if (isDanger) bgClass = 'bg-red-950/40 border-red-500/50 shadow-[inset_0_0_30px_rgba(255,0,0,0.2)]';
            else if (isWarning) bgClass = 'bg-yellow-950/40 border-yellow-500/50 shadow-[inset_0_0_20px_rgba(255,184,48,0.15)]';
            else bgClass = 'bg-green-950/20 border-green-500/30 shadow-[inset_0_0_20px_rgba(57,255,106,0.05)]';

            return (
              <motion.div 
                key={item.zone}
                className={`relative rounded-2xl border-2 p-6 flex flex-col justify-between ${item.pos} ${bgClass} transition-colors duration-500 hover:z-10 hover:scale-[1.02] cursor-crosshair group`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-display font-bold text-gray-200 group-hover:text-cyan-400 transition-colors">{item.zone}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    isDanger ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 
                    isWarning ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50' : 
                    'bg-green-500/20 text-green-500 border border-green-500/50'
                  }`}>
                    {data.status}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div>
                    <div className="text-gray-500 text-xs uppercase font-semibold">Traffic Density</div>
                    <div className="text-2xl font-mono text-gray-100">{data.traffic}<span className="text-sm text-gray-500">/100</span></div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase font-semibold">AQI Level</div>
                    <div className="text-2xl font-mono text-gray-100">{data.aqi}<span className="text-sm text-gray-500"> PM2.5</span></div>
                  </div>
                </div>

                {isDanger && (
                  <div className="absolute inset-0 border-2 border-red-500 rounded-2xl animate-ping opacity-20 pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
