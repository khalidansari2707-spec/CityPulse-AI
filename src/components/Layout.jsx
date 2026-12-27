import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, BarChart3, BrainCircuit, ShieldAlert, LogOut, Clock, Bell } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Layout() {
  const navigate = useNavigate();
  const { emergencyMode, alerts } = useData();
  
  const [time, setTime] = React.useState(new Date());
  
  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { name: 'Live Dashboard', path: '/app', icon: <LayoutDashboard size={20} />, exact: true },
    { name: 'City Map', path: '/app/map', icon: <Map size={20} /> },
    { name: 'Analytics & Reports', path: '/app/analytics', icon: <BarChart3 size={20} /> },
    { name: 'AI Insights', path: '/app/ai', icon: <BrainCircuit size={20} /> },
    { name: 'Admin Control', path: '/app/admin', icon: <ShieldAlert size={20} /> },
  ];

  return (
    <div className={`flex h-screen w-full transition-colors duration-500 ${emergencyMode ? 'bg-red-950/20' : ''}`}>
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-cyan-500/15 flex flex-col backdrop-blur-xl z-20">
        <div className="p-6 border-b border-cyan-500/15">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-background font-bold shadow-[0_0_15px_rgba(0,212,255,0.6)]">
              CP
            </div>
            <h2 className="text-xl font-display font-bold text-glow text-cyan-500">CityPulse AI</h2>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-400 font-mono">
            <Clock size={14} />
            {time.toLocaleTimeString()}
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-cyan-500/10 text-cyan-500 shadow-[inset_0_0_12px_rgba(0,212,255,0.1)] border border-cyan-500/30' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-100'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-cyan-500/15">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-white/5 hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Topbar */}
        <header className="h-16 border-b border-cyan-500/15 bg-surface/50 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div>
            {emergencyMode && (
              <div className="px-4 py-1 bg-red-500/20 border border-red-500 text-red-500 rounded-full text-sm font-bold animate-pulse flex items-center gap-2">
                <ShieldAlert size={16} />
                EMERGENCY MODE ACTIVE
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                document.documentElement.classList.toggle('dark');
              }}
              className="p-2 text-gray-400 hover:text-cyan-500 transition-colors bg-white/5 rounded-full"
              title="Toggle Theme"
            >
              <div className="w-5 h-5 flex items-center justify-center font-bold text-xs">D/L</div>
            </button>
            <div className="relative cursor-pointer">
              <Bell size={20} className="text-gray-400 hover:text-cyan-500 transition-colors" />
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
              )}
            </div>
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-sm font-bold text-cyan-500">
              AD
            </div>
          </div>
        </header>

        {/* Global Simulated Data Notice */}
        <div
          role="note"
          className="px-8 py-2 bg-amber-500/10 border-b border-amber-500/30 text-xs text-amber-300 flex items-center gap-2 z-10"
        >
          <ShieldAlert size={14} className="shrink-0" />
          <span>
            <strong>Simulated Demo Data:</strong> All traffic, AQI, noise, alerts, analytics, and sponsor figures are randomly generated in the browser (`Math.random()` in <code>DataContext.jsx</code>). No live IoT sensors or trained AI models are connected.
          </span>
        </div>

        {/* Scrollable View */}
        <div className="flex-1 overflow-y-auto p-8 relative z-0">
          <Outlet />
        </div>
        
        {/* Emergency Overlay Glow */}
        {emergencyMode && (
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(255,0,0,0.2)] animate-pulse z-0" />
        )}
      </main>
    </div>
  );
}
