import { motion } from 'framer-motion';
import { AlertOctagon, Flame, Activity, Zap, Clock } from 'lucide-react';
import './Alerts.css';

const mockAlerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Compound Risk: Fire Hazard',
    isCompound: true,
    time: '2 mins ago',
    description: 'Multiple systems indicate a severe fire hazard. Hot work permit is active while local gas sensors detect elevated H2S levels. Maintenance team is on-site.',
    factors: [
      { icon: <Flame size={16} color="var(--color-warning)" />, text: 'Hot Work Permit #491 (Active)' },
      { icon: <Activity size={16} color="var(--color-danger)" />, text: 'IoT Sensor H2S: 15ppm (High)' },
    ]
  },
  {
    id: 2,
    type: 'warning',
    title: 'Simultaneous Operations (SIMOPS) Conflict',
    isCompound: true,
    time: '15 mins ago',
    description: 'Heavy lifting crane operation is scheduled in the same zone where scaffolders are currently working. Violates safety regulation SR-102.',
    factors: [
      { icon: <Zap size={16} color="var(--color-primary)" />, text: 'Crane Operation PR-12' },
      { icon: <Clock size={16} color="var(--color-primary)" />, text: 'Scaffolding Team Alpha' },
    ]
  }
];

export default function Alerts() {
  return (
    <motion.div 
      className="alerts-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="alerts-header">
        <h2>Active Intelligence Alerts</h2>
        <button className="btn btn-outline">Filter by Zone</button>
      </div>

      <div className="alerts-list">
        {mockAlerts.map((alert, index) => (
          <motion.div 
            key={alert.id}
            className={`alert-card alert-${alert.type}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="alert-icon-wrapper">
              <AlertOctagon size={24} />
            </div>
            
            <div className="alert-content">
              <div className="alert-title">
                {alert.title}
                {alert.isCompound && <span className="badge badge-compound">Compound Risk</span>}
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginLeft: 'auto', fontWeight: 'normal' }}>
                  {alert.time}
                </span>
              </div>
              
              <p className="alert-description">{alert.description}</p>
              
              <div className="alert-factors">
                {alert.factors.map((factor, i) => (
                  <div key={i} className="factor-tag">
                    {factor.icon}
                    {factor.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="alert-actions">
              {alert.type === 'critical' && (
                <motion.button 
                  className="btn btn-danger"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  Initiate Evacuation
                </motion.button>
              )}
              <button className="btn btn-outline">View SOPs</button>
              <button className="btn btn-outline">Dismiss</button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
