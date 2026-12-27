import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';
import { Download, Printer } from 'lucide-react';

export default function Analytics() {
  const { history, ZONES } = useData();
  const [metric, setMetric] = useState('traffic');
  const [selectedZone, setSelectedZone] = useState(ZONES[0]);

  // Format data for Recharts
  const chartData = history[selectedZone].map((d) => ({
    date: d.date,
    traffic: d.traffic,
    aqi: d.aqi,
    noise: d.noise,
  })).reverse(); // oldest to newest

  const colors = {
    traffic: '#00D4FF',
    aqi: '#FFB830',
    noise: '#A855F7'
  };

  const handleExportCSV = () => {
    let csv = `Date,Traffic,AQI,Noise\n`;
    chartData.forEach(row => {
      csv += `${row.date},${row.traffic},${row.aqi},${row.noise}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedZone.replace(' ', '_')}_report.csv`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-100">Analytics &amp; Reports (Simulated Data)</h1>
          <p className="text-gray-400 mt-1">7-day randomly generated metrics with CSV export and print view.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={handleExportCSV} className="flex items-center gap-2 bg-surface border border-cyan-500/30 hover:border-cyan-500 text-cyan-500 px-4 py-2 rounded-lg transition-colors">
            <Download size={18} /> Export CSV
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-2 bg-surface border border-gray-700 hover:border-gray-500 text-gray-300 px-4 py-2 rounded-lg transition-colors">
            <Printer size={18} /> Print
          </button>
        </div>
      </div>

      <div className="glass-card flex gap-4 p-4">
        <select 
          value={selectedZone} 
          onChange={(e) => setSelectedZone(e.target.value)}
          className="bg-black/50 border border-gray-700 text-gray-200 px-4 py-2 rounded-lg outline-none focus:border-cyan-500"
        >
          {ZONES.map(z => <option key={z} value={z}>{z}</option>)}
        </select>
        
        <select 
          value={metric} 
          onChange={(e) => setMetric(e.target.value)}
          className="bg-black/50 border border-gray-700 text-gray-200 px-4 py-2 rounded-lg outline-none focus:border-cyan-500"
        >
          <option value="traffic">Traffic Density</option>
          <option value="aqi">Air Quality (AQI)</option>
          <option value="noise">Noise Levels (dB)</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card h-[500px] p-6">
          <h3 className="text-lg font-bold text-gray-200 mb-6 font-display">7-Day Trend: {metric.toUpperCase()}</h3>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors[metric]} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors[metric]} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0F1E', borderColor: '#00D4FF', borderRadius: '8px' }}
                itemStyle={{ color: '#00D4FF' }}
              />
              <Area type="monotone" dataKey={metric} stroke={colors[metric]} fillOpacity={1} fill="url(#colorMetric)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">Weekly High</h3>
            <div className="text-3xl font-mono text-gray-100">
              {Math.max(...chartData.map(d => d[metric]))}
            </div>
          </div>
          <div className="glass-card">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">Weekly Low</h3>
            <div className="text-3xl font-mono text-gray-100">
              {Math.min(...chartData.map(d => d[metric]))}
            </div>
          </div>
          <div className="glass-card">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">Weekly Average</h3>
            <div className="text-3xl font-mono text-cyan-500 text-glow">
              {Math.round(chartData.reduce((acc, curr) => acc + curr[metric], 0) / chartData.length)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
