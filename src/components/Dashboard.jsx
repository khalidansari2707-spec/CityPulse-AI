import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Activity, Wind, Volume2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import AdPanel from './AdPanel';

export default function Dashboard() {
  const { liveData, alerts, ZONES } = useData();

  // Aggregate Metrics
  const avgTraffic = Math.round(ZONES.reduce((acc, z) => acc + liveData[z].traffic, 0) / ZONES.length);
  const avgAqi = Math.round(ZONES.reduce((acc, z) => acc + liveData[z].aqi, 0) / ZONES.length);
  
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-100">Operations Dashboard (Simulated Data)</h1>
        <p className="text-gray-400 mt-1">Random-walk simulated traffic, AQI, and noise values across 5 sample zones.</p>
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Simulated Traffic Avg" value={avgTraffic} max={100} icon={<Activity />} unit="" type="traffic" />
        <KPICard title="Simulated AQI Avg" value={avgAqi} max={500} icon={<Wind />} unit="PM2.5" type="aqi" />
        <KPICard title="Simulated Zones" value={ZONES.length} max={ZONES.length} icon={<CheckCircle2 />} unit="Mock" type="safe" />
        <KPICard title="Critical Alerts" value={alerts.filter(a => a.type === 'danger').length} max={100} icon={<AlertTriangle />} unit="Active" type="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Zone Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-display font-semibold text-gray-200">Zone Status Grid</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ZONES.map(zone => (
              <ZoneCard key={zone} zone={zone} data={liveData[zone]} />
            ))}
          </div>
        </div>

        {/* Alerts Feed */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold text-gray-200">Smart Alerts</h2>
          <div className="glass-card h-[500px] overflow-y-auto p-4 space-y-3">
            <AnimatePresence>
              {alerts.length === 0 ? (
                <div className="text-center text-gray-500 py-10">All systems nominal.</div>
              ) : (
                alerts.map(alert => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`p-3 rounded-lg border-l-4 text-sm ${
                      alert.type === 'danger' ? 'bg-red-950/30 border-red-500 text-red-200' :
                      alert.type === 'warning' ? 'bg-yellow-950/30 border-yellow-500 text-yellow-200' :
                      'bg-green-950/30 border-green-500 text-green-200'
                    }`}
                  >
                    <div className="font-semibold">{alert.type.toUpperCase()}</div>
                    <div>{alert.message}</div>
                    <div className="text-xs mt-1 opacity-60">{alert.time.toLocaleTimeString()}</div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      <AdPanel />
    </div>
  );
}

function KPICard({ title, value, icon, unit, type }) {
  const isDanger = type === 'danger' && value > 0;
  
  return (
    <div className={`glass-card flex flex-col relative overflow-hidden group ${isDanger ? 'border-red-500/50' : ''}`}>
      <div className="flex justify-between items-start mb-4 text-gray-400 group-hover:text-cyan-500 transition-colors">
        <span className="font-medium text-sm tracking-wide uppercase">{title}</span>
        {icon}
      </div>
      <div className="flex items-baseline gap-1">
        <motion.span 
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`text-4xl font-mono font-bold ${isDanger ? 'text-red-500 text-glow' : 'text-gray-100'}`}
        >
          {value}
        </motion.span>
        {unit && <span className="text-gray-500 text-sm font-medium">{unit}</span>}
      </div>
      {isDanger && (
        <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />
      )}
    </div>
  );
}

function ZoneCard({ zone, data }) {
  const { traffic, aqi, noise, status, lastUpdated } = data;
  
  const statusColor = 
    status === 'danger' ? 'border-red-500 bg-red-950/20 shadow-[inset_0_0_20px_rgba(255,0,0,0.2)]' :
    status === 'warning' ? 'border-yellow-500 bg-yellow-950/20 shadow-[inset_0_0_15px_rgba(255,184,48,0.15)]' :
    'border-green-500/50 bg-green-950/10';

  return (
    <motion.div 
      layout
      className={`rounded-xl border p-4 transition-all duration-300 ${statusColor}`}
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-display font-semibold text-gray-200">{zone}</h3>
        <div className="flex items-center gap-2 text-xs">
          <span className={`w-2 h-2 rounded-full animate-ping ${
            status === 'danger' ? 'bg-red-500' : status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
          }`} />
          <span className="text-gray-400 font-mono">Sim</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="bg-black/20 p-2 rounded">
          <div className="text-gray-500 text-xs uppercase mb-1">Traffic</div>
          <div className={`font-mono font-bold ${traffic > 75 ? 'text-red-400' : 'text-gray-300'}`}>{traffic}/100</div>
        </div>
        <div className="bg-black/20 p-2 rounded">
          <div className="text-gray-500 text-xs uppercase mb-1">AQI</div>
          <div className={`font-mono font-bold ${aqi > 150 ? 'text-red-400' : 'text-gray-300'}`}>{aqi}</div>
        </div>
      </div>
      
      <div className="mt-3 text-[10px] text-gray-500 text-right">
        Updated: {new Date(lastUpdated).toLocaleTimeString()}
      </div>
    </motion.div>
  );
}
