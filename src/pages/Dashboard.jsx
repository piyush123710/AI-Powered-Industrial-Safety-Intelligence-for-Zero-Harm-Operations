import { Users, FileText, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import './Dashboard.css';

export default function Dashboard() {
  const kpis = [
    { title: 'Active Workers', value: '342', icon: <Users size={24} />, trend: '+12 from last shift', trendType: 'trend-neutral' },
    { title: 'Active Permits', value: '45', icon: <FileText size={24} />, trend: '5 expiring soon', trendType: 'trend-warning' },
    { title: 'High Risk Zones', value: '2', icon: <AlertTriangle size={24} />, trend: 'Requires attention', trendType: 'trend-danger' },
    { title: 'Safety Score', value: '98%', icon: <ShieldCheck size={24} />, trend: '+2% this week', trendType: 'trend-success' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}
    >
      <div className="dashboard-grid">
        {kpis.map((kpi, idx) => (
          <motion.div 
            key={idx} 
            className="kpi-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.3 }}
          >
            <div className="kpi-header">
              <span>{kpi.title}</span>
              <span style={{ color: 'var(--color-primary)' }}>{kpi.icon}</span>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className={`kpi-trend ${kpi.trendType}`}>{kpi.trend}</div>
          </motion.div>
        ))}
      </div>

      <div className="dashboard-main">
        <div className="glass-panel" style={{ flex: 1 }}>
          <h3 className="panel-title">Facility Map Overview</h3>
          <div style={{ 
            height: '300px', 
            borderRadius: '8px', 
            background: 'rgba(0,0,0,0.2)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'var(--color-text-muted)'
          }}>
            Mini Map Preview (Go to Heatmap for full view)
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1 }}>
          <h3 className="panel-title">Recent Compound Alerts</h3>
          <div className="activity-list">
            <div className="activity-item high-risk">
              <AlertTriangle size={20} color="var(--color-danger)" />
              <div className="activity-content">
                <h4>Hot Work near H2S Leak</h4>
                <p>Zone B - Unit 4 • 2 mins ago</p>
              </div>
            </div>
            <div className="activity-item">
              <FileText size={20} color="var(--color-primary)" />
              <div className="activity-content">
                <h4>Permit Approved</h4>
                <p>Scaffolding at Reactor 2 • 15 mins ago</p>
              </div>
            </div>
            <div className="activity-item">
              <Users size={20} color="var(--color-primary)" />
              <div className="activity-content">
                <h4>Shift Handover Complete</h4>
                <p>Team Alpha to Team Bravo • 1 hr ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
