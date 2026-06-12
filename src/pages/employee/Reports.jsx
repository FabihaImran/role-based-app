import React from 'react';

function Reports() {
  const items = [
    { name: 'Weekly Summary – Jun W1', date: 'Jun 7, 2026' },
    { name: 'Attendance Report – May',  date: 'Jun 1, 2026' },
  ];
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Reports</h1>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Reports assigned to you.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(r => (
          <div key={r.name} style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '14px 18px' }}>
            <div style={{ color: '#e2e8f0', fontWeight: 500 }}>{r.name}</div>
            <div style={{ color: '#64748b', fontSize: 12, marginTop: 4 }}>{r.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reports;