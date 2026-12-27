import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, ActivitySquare, BrainCircuit, BarChart4 } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Navbar */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-20 max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center text-background font-bold text-lg shadow-[0_0_20px_rgba(0,212,255,0.6)]">
            CP
          </div>
          <h2 className="text-2xl font-display font-bold text-gray-100">CityPulse AI</h2>
        </div>
        <button 
          onClick={() => navigate('/app')}
          className="text-gray-300 hover:text-cyan-500 transition-colors font-medium flex items-center gap-2"
        >
          Login <ArrowRight size={16} />
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl px-4 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-500 mb-8 font-medium text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Interactive Frontend Prototype · Simulated Data
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-100 leading-tight mb-6">
            The Central Nervous System for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 text-glow">Smart Cities.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Explore a simulated smart-city monitoring UI built with React and Vite — featuring random-walk zone metrics, rule-based insights, emergency mode simulation, and CSV export.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/app')}
              className="bg-cyan-500 hover:bg-cyan-400 text-background px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] flex items-center justify-center gap-2"
            >
              Enter Control Room <ArrowRight size={20} />
            </button>
            <button className="bg-surface border border-gray-700 hover:border-cyan-500/50 text-gray-200 px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2">
              Calculate ROI
            </button>
          </div>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 mt-24 relative z-10 w-full"
      >
        <FeatureCard icon={<ActivitySquare />} title="Simulated Telemetry" desc="Client-side Math.random() updates every 3 seconds." />
        <FeatureCard icon={<BrainCircuit />} title="Rule-Based Insights" desc="Simple score & threshold demo (no ML model)." />
        <FeatureCard icon={<ShieldCheck />} title="Emergency Toggle" desc="Simulate zone overrides and alert states." />
        <FeatureCard icon={<BarChart4 />} title="Analytics & CSV" desc="7-day simulated area charts and CSV export." />
      </motion.div>

      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card hover:-translate-y-1 group">
      <div className="w-12 h-12 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-cyan-500 mb-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-200 mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
