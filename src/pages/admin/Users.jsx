import React from 'react';

const users = [
  { id: 1, name: 'Alice Johnson', role: 'Admin',    status: 'Active' },
  { id: 2, name: 'Bob Smith',     role: 'Seller',   status: 'Active' },
  { id: 3, name: 'Carol White',   role: 'Employee', status: 'Inactive' },
  { id: 4, name: 'David Brown',   role: 'Seller',   status: 'Active' },
];

function Users() {
  return (
    <div>
      <h1 style={styles.heading}>Users</h1>
      <p style={styles.sub}>Manage all registered users.</p>
      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th style={styles.th}>#</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} style={styles.tr}>
              <td style={styles.td}>{u.id}</td>
              <td style={styles.td}>{u.name}</td>
              <td style={styles.td}>{u.role}</td>
              <td style={styles.td}>
                <span style={{ color: u.status === 'Active' ? '#10b981' : '#ef4444', fontWeight: 600 }}>
                  {u.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  heading: { fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 },
  sub: { color: '#64748b', marginBottom: 24, fontSize: 14 },
  table: { width: '100%', borderCollapse: 'collapse', background: '#1a1d27', borderRadius: 10, overflow: 'hidden', border: '1px solid #2d3148' },
  thead: { background: '#12151f' },
  th: { padding: '12px 16px', textAlign: 'left', color: '#64748b', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' },
  tr: { borderBottom: '1px solid #2d3148' },
  td: { padding: '12px 16px', color: '#cbd5e1', fontSize: 14 },
};

export default Users;