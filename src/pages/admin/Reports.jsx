import React from 'react';

function Reports() {
  const reports = [
    { name: 'Monthly Revenue', date: 'Jun 1, 2026', status: 'Ready' },
    { name: 'User Activity Log', date: 'Jun 5, 2026', status: 'Processing' },
    { name: 'System Audit', date: 'Jun 10, 2026', status: 'Ready' },
  ];
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Reports</h1>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Generated system reports.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {reports.map(r => (
          <div key={r.name} style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 4 }}>{r.name}</div>
              <div style={{ color: '#64748b', fontSize: 12 }}>{r.date}</div>
            </div>
            <span style={{ color: r.status === 'Ready' ? '#10b981' : '#f59e0b', fontSize: 13, fontWeight: 600 }}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reports;