import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Activity, Map, MessageSquare, Settings, Bell, Search, User } from 'lucide-react';
import './App.css';

// Placeholder Pages
import Dashboard from './pages/Dashboard';
import Heatmap from './pages/Heatmap';
import Alerts from './pages/Alerts';
import IntelligenceAgent from './pages/IntelligenceAgent';

function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Activity size={20} /> },
    { path: '/heatmap', label: 'Safety Heatmap', icon: <Map size={20} /> },
    { path: '/alerts', label: 'Compound Risks', icon: <ShieldAlert size={20} /> },
    { path: '/agent', label: 'Intelligence Agent', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="sidebar">
      <div className="brand">
        <ShieldAlert size={28} />
        <h1>Zero-Harm<br/>Intelligence</h1>
      </div>
      
      <div className="nav-links">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </div>
      
      <div className="nav-links" style={{ flex: 0 }}>
        <a className="nav-item">
          <Settings size={20} />
          Settings
        </a>
      </div>
    </div>
  );
}

function Header() {
  const location = useLocation();
  
  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Facility Overview';
      case '/heatmap': return 'Geospatial Safety Heatmap';
      case '/alerts': return 'Active Compound Risks';
      case '/agent': return 'Safety Intelligence Agent';
      default: return 'Platform';
    }
  };

  return (
    <header className="header">
      <div className="header-title">{getTitle()}</div>
      <div className="header-actions">
        <button className="action-btn">
          <Search size={20} />
        </button>
        <button className="action-btn" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span style={{
            position: 'absolute', top: '2px', right: '4px', width: '8px', height: '8px', 
            backgroundColor: 'var(--color-danger)', borderRadius: '50%'
          }}></span>
        </button>
        <button className="action-btn">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Header />
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/heatmap" element={<Heatmap />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/agent" element={<IntelligenceAgent />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
