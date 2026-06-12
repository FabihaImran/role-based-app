import React from 'react';

function Dashboard() {
  const stats = [
    { label: 'Total Users', value: '1,284', color: '#6366f1' },
    { label: 'Active Sessions', value: '42', color: '#10b981' },
    { label: 'Reports Today', value: '17', color: '#f59e0b' },
    { label: 'Pending Tasks', value: '8', color: '#ef4444' },
  ];

  return (
    <div>
      <h1 style={styles.heading}>Dashboard</h1>
      <p style={styles.sub}>Overview of your system at a glance.</p>
      <div style={styles.grid}>
        {stats.map(({ label, value, color }) => (
          <div key={label} style={{ ...styles.card, borderTop: `3px solid ${color}` }}>
            <div style={{ ...styles.val, color }}>{value}</div>
            <div style={styles.label}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  heading: { fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 },
  sub: { color: '#64748b', marginBottom: 28, fontSize: 14 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 },
  card: { background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '20px 18px' },
  val: { fontSize: 28, fontWeight: 700, marginBottom: 4 },
  label: { color: '#64748b', fontSize: 13 },
};

export default Dashboard;