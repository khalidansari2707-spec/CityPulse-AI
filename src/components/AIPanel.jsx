import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, RefreshCw, AlertTriangle, ArrowRight } from 'lucide-react';

export default function AIPanel() {
  const { liveData, ZONES } = useData();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [selectedZone, setSelectedZone] = useState(ZONES[0]);

  const generateForecast = () => {
    setLoading(true);
    setResults(null);
    
    // Simulate complex AI processing
    setTimeout(() => {
      const data = liveData[selectedZone];
      
      // Smart logic based on actual data
      let trafficTrend = data.traffic > 70 ? 'Gridlock Expected' : 'Flow Normalizing';
      let aqiTrend = data.aqi > 150 ? 'Hazardous Spikes' : 'Stable';
      let score = Math.max(0, 100 - (data.traffic * 0.4 + data.aqi * 0.3));

      setResults({
        score: Math.round(score),
        trafficTrend,
        aqiTrend,
        recommendations: data.status === 'danger' 
          ? ['Initiate immediate rerouting of commercial vehicles.', 'Trigger public health advisory via SMS.']
          : ['Maintain current signal phasing.', 'Monitor industrial emissions closely.']
      });
      setLoading(false);
    }, 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-100">Rule-Based Insights (Demo)</h1>
        <p className="text-gray-400 mt-1">Simple formula &amp; threshold-based summary from current simulated zone values (no deep learning model).</p>
      </div>

      <div className="glass-card flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex-1 w-full">
          <label className="text-sm font-semibold text-gray-500 uppercase mb-2 block">Select Target Zone</label>
          <select 
            value={selectedZone}
            onChange={e => setSelectedZone(e.target.value)}
            className="w-full bg-black/50 border border-gray-700 text-gray-200 px-4 py-3 rounded-lg outline-none focus:border-cyan-500"
          >
            {ZONES.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
        <button 
          onClick={generateForecast}
          disabled={loading}
          className="w-full md:w-auto btn-primary flex items-center justify-center gap-2 mt-6 md:mt-0"
        >
          {loading ? <RefreshCw className="animate-spin" /> : <BrainCircuit />}
          {loading ? 'Calculating Demo Score...' : 'Run Rule-Based Check'}
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="glass-card space-y-6">
              <h3 className="text-xl font-display font-bold text-cyan-400">Simulated Outlook (Rule-Based)</h3>
              
              <div>
                <div className="text-sm text-gray-500 uppercase font-semibold mb-1">Predicted Health Score</div>
                <div className="text-5xl font-mono font-bold text-gray-100">{results.score}<span className="text-xl text-gray-500">/100</span></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                  <div className="text-sm text-gray-500 mb-1">Traffic Trend</div>
                  <div className="font-semibold text-gray-200">{results.trafficTrend}</div>
                </div>
                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                  <div className="text-sm text-gray-500 mb-1">AQI Trend</div>
                  <div className="font-semibold text-gray-200">{results.aqiTrend}</div>
                </div>
              </div>
            </div>

            <div className="glass-card border-cyan-500/30 space-y-6">
              <h3 className="text-xl font-display font-bold text-cyan-400 flex items-center gap-2">
                <AlertTriangle size={20} /> Sample Recommendations (If/Else Rules)
              </h3>
              <ul className="space-y-4">
                {results.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <ArrowRight className="text-cyan-500 shrink-0 mt-0.5" size={18} />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
