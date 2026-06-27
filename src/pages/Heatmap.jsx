import { useState } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import { AlertTriangle, Info } from 'lucide-react';
import './Heatmap.css';

// Mock facility center (using a typical industrial area coordinates, e.g., an oil refinery in India)
const facilityCenter = [22.3039, 70.8022]; // Jamnagar area mock

const riskZones = [
  { id: 1, center: [22.3045, 70.8010], radius: 150, riskLevel: 'high', name: 'Unit 4 - Gas Leak Detected', workers: 12 },
  { id: 2, center: [22.3025, 70.8040], radius: 200, riskLevel: 'medium', name: 'Sector 7 - Heavy Maintenance', workers: 34 },
  { id: 3, center: [22.3050, 70.8050], radius: 100, riskLevel: 'low', name: 'Control Room Area', workers: 5 },
];

const getColor = (level) => {
  if (level === 'high') return '#ef4444';
  if (level === 'medium') return '#f59e0b';
  return '#10b981';
};

export default function Heatmap() {
  const [activeZone, setActiveZone] = useState(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ height: '100%' }}
    >
      <div className="map-wrapper">
        <MapContainer center={facilityCenter} zoom={15} scrollWheelZoom={true}>
          <TileLayer
            className="dark-map-tiles"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {riskZones.map(zone => (
            <Circle
              key={zone.id}
              center={zone.center}
              radius={zone.radius}
              pathOptions={{
                color: getColor(zone.riskLevel),
                fillColor: getColor(zone.riskLevel),
                fillOpacity: 0.4
              }}
              eventHandlers={{
                click: () => setActiveZone(zone)
              }}
            >
              <Popup>
                <div style={{ color: '#000' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>{zone.name}</h4>
                  <p style={{ margin: '0 0 5px 0' }}>Risk Level: <strong>{zone.riskLevel.toUpperCase()}</strong></p>
                  <p style={{ margin: 0 }}>Active Workers: {zone.workers}</p>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>

        {/* Floating Intelligence Panel */}
        <div className="map-overlay-panel">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--color-text-base)' }}>
            <AlertTriangle size={20} color="var(--color-warning)" />
            Live Zone Status
          </h3>
          
          {riskZones.map(zone => (
            <div className="zone-item" key={zone.id}>
              <div>
                <div style={{ fontWeight: '500', color: 'var(--color-text-base)', fontSize: '0.9rem' }}>{zone.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{zone.workers} workers active</div>
              </div>
              <div className={`zone-status ${zone.riskLevel === 'high' ? 'status-danger' : zone.riskLevel === 'medium' ? 'status-warning' : 'status-safe'}`}>
                {zone.riskLevel.toUpperCase()}
              </div>
            </div>
          ))}

          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', borderLeft: '3px solid var(--color-primary)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
              <Info size={16} /> AI Suggestion
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              Evacuate {riskZones[0].workers} workers from {riskZones[0].name} immediately. Compound risk identified: Hot Work Permit #491 active during gas pressure anomaly.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
