import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { AlertOctagon, CheckCircle, ShieldAlert } from 'lucide-react';

export default function AdminPanel() {
  const { ZONES, liveData, overrideZone, triggerEmergency, resolveEmergency, emergencyMode } = useData();
  const [zone, setZone] = useState(ZONES[0]);
  const [traffic, setTraffic] = useState(50);
  const [aqi, setAqi] = useState(100);
  const [noise, setNoise] = useState(60);
  const [toast, setToast] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    overrideZone(zone, {
      traffic: parseInt(traffic),
      aqi: parseInt(aqi),
      noise: parseInt(noise),
      status: parseInt(traffic) > 85 || parseInt(aqi) > 200 ? 'danger' : parseInt(traffic) > 65 || parseInt(aqi) > 120 ? 'warning' : 'safe'
    });
    setToast(`Telemetry updated for ${zone}`);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-100">System Admin Control</h1>
        <p className="text-gray-400 mt-1">Manual overrides and emergency protocol simulation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Manual Data Injection */}
        <div className="glass-card">
          <h3 className="text-xl font-display font-bold text-cyan-400 mb-6">Telemetry Override</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-500 uppercase mb-2">Target Zone</label>
              <select 
                value={zone} onChange={e => setZone(e.target.value)}
                className="w-full bg-black/50 border border-gray-700 text-gray-200 px-4 py-2 rounded-lg outline-none focus:border-cyan-500"
              >
                {ZONES.map(z => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-500 uppercase">Traffic Density</label>
                <span className="text-cyan-500 font-mono font-bold">{traffic}</span>
              </div>
              <input 
                type="range" min="0" max="100" value={traffic} onChange={e => setTraffic(e.target.value)}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-500 uppercase mb-2">AQI Level</label>
              <input 
                type="number" min="0" max="500" value={aqi} onChange={e => setAqi(e.target.value)}
                className="w-full bg-black/50 border border-gray-700 text-gray-200 px-4 py-2 rounded-lg outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-500 uppercase mb-2">Noise Level (dB)</label>
              <input 
                type="number" min="30" max="150" value={noise} onChange={e => setNoise(e.target.value)}
                className="w-full bg-black/50 border border-gray-700 text-gray-200 px-4 py-2 rounded-lg outline-none focus:border-cyan-500"
              />
            </div>

            <button type="submit" className="w-full btn-primary mt-4">
              Inject Telemetry
            </button>
            
            {toast && (
              <div className="mt-4 p-3 bg-green-950/30 border border-green-500 text-green-400 rounded-lg flex items-center gap-2 text-sm">
                <CheckCircle size={16} /> {toast}
              </div>
            )}
          </form>
        </div>

        {/* Emergency Protocols */}
        <div className="glass-card border-red-500/30 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-display font-bold text-red-500 flex items-center gap-2 mb-4">
              <ShieldAlert /> Emergency Protocols
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Simulate a city-wide catastrophic event. This will freeze standard IoT simulation and push all zones into critical red-alert status immediately.
            </p>
          </div>

          {!emergencyMode ? (
            <button 
              onClick={triggerEmergency}
              className="w-full bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500 px-6 py-4 rounded-lg font-display font-bold transition-all flex justify-center items-center gap-2"
            >
              <AlertOctagon /> INITIATE EMERGENCY MODE
            </button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-red-950/50 border border-red-500 text-red-500 rounded-lg font-bold text-center animate-pulse">
                EMERGENCY MODE ACTIVE
              </div>
              <button 
                onClick={resolveEmergency}
                className="w-full bg-green-500/10 hover:bg-green-500 text-green-500 hover:text-white border border-green-500 px-6 py-4 rounded-lg font-display font-bold transition-all flex justify-center items-center gap-2"
              >
                <CheckCircle /> STAND DOWN / RESOLVE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
