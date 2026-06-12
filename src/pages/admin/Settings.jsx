import React, { useState } from 'react';

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [maintenance, setMaintenance] = useState(false);

  const Toggle = ({ value, onChange, label }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #2d3148' }}>
      <span style={{ color: '#cbd5e1', fontSize: 14 }}>{label}</span>
      <button
        onClick={() => onChange(!value)}
        style={{ background: value ? '#6366f1' : '#374151', border: 'none', borderRadius: 20, width: 44, height: 24, cursor: 'pointer', transition: 'background 0.2s', position: 'relative' }}
      >
        <span style={{ position: 'absolute', top: 3, left: value ? 22 : 2, width: 18, height: 18, background: '#fff', borderRadius: '50%', transition: 'left 0.2s' }} />
      </button>
    </div>
  );

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Settings</h1>
      <p style={{ color: '#64748b', marginBottom: 28, fontSize: 14 }}>System configuration options.</p>
      <div style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '0 20px', maxWidth: 480 }}>
        <Toggle value={notifications} onChange={setNotifications} label="Email Notifications" />
        <Toggle value={maintenance} onChange={setMaintenance} label="Maintenance Mode" />
      </div>
    </div>
  );
}

export default Settings;