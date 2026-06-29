import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CityMap from './components/CityMap';
import Analytics from './components/Analytics';
import AIPanel from './components/AIPanel';
import AdminPanel from './components/AdminPanel';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="map" element={<CityMap />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="ai" element={<AIPanel />} />
        <Route path="admin" element={<AdminPanel />} />
      </Route>
    </Routes>
  );
}
