import React from 'react';

function Profile() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Profile</h1>
      <p style={{ color: '#64748b', marginBottom: 28, fontSize: 14 }}>Your personal information.</p>
      <div style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 12, padding: 24, maxWidth: 400 }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 16 }}>👤</div>
        {[['Name', 'Sam Employee'], ['Email', 'sam@company.com'], ['Department', 'Operations'], ['Role', 'Employee']].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #2d3148' }}>
            <span style={{ color: '#64748b', fontSize: 13 }}>{k}</span>
            <span style={{ color: '#cbd5e1', fontSize: 14 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;