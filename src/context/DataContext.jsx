import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const ZONES = ['Downtown Alpha', 'Industrial Hub', 'Tech Park', 'Residential Sector', 'Transit Hub'];

// Generate 7 days of historical data
const generateHistory = () => {
  const history = {};
  const today = new Date();
  ZONES.forEach(zone => {
    history[zone] = [];
    for(let i=7; i>=1; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      history[zone].push({
        date: d.toISOString().split('T')[0],
        traffic: Math.floor(Math.random() * 60) + 20,
        aqi: Math.floor(Math.random() * 150) + 50,
        noise: Math.floor(Math.random() * 50) + 40,
        alerts: 0
      });
    }
  });
  return history;
};

// Generate initial live state
const generateLiveState = () => {
  const state = {};
  ZONES.forEach(zone => {
    state[zone] = {
      traffic: Math.floor(Math.random() * 80) + 10,
      aqi: Math.floor(Math.random() * 200) + 30,
      noise: Math.floor(Math.random() * 70) + 30,
      status: 'safe', // safe, warning, danger
      lastUpdated: new Date().toISOString()
    };
  });
  return state;
};

export function DataProvider({ children }) {
  const [history, setHistory] = useState(generateHistory());
  const [liveData, setLiveData] = useState(generateLiveState());
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [alerts, setAlerts] = useState([]);

  // Simulator Effect
  useEffect(() => {
    if (emergencyMode) return; // Freeze simulation in emergency mode
    
    const interval = setInterval(() => {
      setLiveData(prev => {
        const next = { ...prev };
        ZONES.forEach(zone => {
          // Random walk simulation
          let t = next[zone].traffic + (Math.random() * 10 - 5);
          let a = next[zone].aqi + (Math.random() * 20 - 10);
          
          t = Math.max(0, Math.min(100, t));
          a = Math.max(0, Math.min(500, a));
          
          let status = 'safe';
          if (t > 85 || a > 200) status = 'danger';
          else if (t > 65 || a > 120) status = 'warning';

          // Trigger alert if jumping to danger
          if (status === 'danger' && next[zone].status !== 'danger') {
            addAlert(`Critical conditions reached in ${zone}`, 'danger');
          }

          next[zone] = { ...next[zone], traffic: Math.round(t), aqi: Math.round(a), status, lastUpdated: new Date().toISOString() };
        });
        return next;
      });
    }, 3000); // update every 3 seconds

    return () => clearInterval(interval);
  }, [emergencyMode]);

  const addAlert = (message, type = 'warning') => {
    setAlerts(prev => [{ id: Date.now() + Math.random(), message, type, time: new Date() }, ...prev].slice(0, 10));
  };

  const overrideZone = (zone, data) => {
    setLiveData(prev => ({
      ...prev,
      [zone]: { ...prev[zone], ...data, lastUpdated: new Date().toISOString() }
    }));
    addAlert(`Manual override applied to ${zone}`, 'warning');
  };

  const triggerEmergency = () => {
    setEmergencyMode(true);
    const newLive = {};
    ZONES.forEach(z => {
      newLive[z] = { traffic: 100, aqi: 400, noise: 120, status: 'danger', lastUpdated: new Date().toISOString() };
    });
    setLiveData(newLive);
    addAlert('CITY-WIDE EMERGENCY DECLARED. ALL ZONES CRITICAL.', 'danger');
  };
  
  const resolveEmergency = () => {
    setEmergencyMode(false);
    setLiveData(generateLiveState());
    addAlert('Emergency resolved. Resuming normal operations.', 'safe');
  };

  return (
    <DataContext.Provider value={{ liveData, history, alerts, overrideZone, triggerEmergency, resolveEmergency, emergencyMode, ZONES }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
