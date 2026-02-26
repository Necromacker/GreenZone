import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Heatmap from './pages/Heatmap';
import Verification from './pages/Verification';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';
import GreenPass from './pages/GreenPass';
import Auth from './pages/Auth';
import { Toaster } from 'react-hot-toast';

const AppContent = () => {
  return (
    <div className="app-container">
      <Toaster position="top-right" />
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/heatmap" element={<Heatmap />} />
          <Route path="/verify" element={<Verification />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/greenpass" element={<GreenPass />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
