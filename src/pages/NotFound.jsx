import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <div style={styles.code}>404</div>
        <h2 style={styles.title}>Page Not Found</h2>
        <p style={styles.msg}>This URL doesn't match any route in the app.</p>
        <button onClick={() => navigate('/login')} style={styles.btn}>← Back to Login</button>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  box: { textAlign: 'center', padding: 40 },
  code: { fontSize: 72, fontWeight: 800, color: '#f59e0b', lineHeight: 1 },
  title: { fontSize: 24, color: '#e2e8f0', margin: '12px 0 8px' },
  msg: { color: '#64748b', fontSize: 14, marginBottom: 28 },
  btn: { background: '#6366f1', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 7, fontSize: 14, cursor: 'pointer' },
};

export default NotFound;