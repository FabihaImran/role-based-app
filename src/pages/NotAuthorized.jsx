import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { defaultPaths } from '../routes/routeConfig';

function NotAuthorized() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const goBack = () => {
    if (user) {
      navigate(defaultPaths[user.role]);
    } else {
      navigate('/login');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <div style={styles.code}>403</div>
        <h2 style={styles.title}>Access Denied</h2>
        <p style={styles.msg}>
          You don't have permission to view this page.
          {user && ` Your role (${user.role}) cannot access this route.`}
        </p>
        <button onClick={goBack} style={styles.btn}>
          ← Go to my dashboard
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  box: { textAlign: 'center', padding: 40 },
  code: { fontSize: 72, fontWeight: 800, color: '#ef4444', lineHeight: 1 },
  title: { fontSize: 24, color: '#e2e8f0', margin: '12px 0 8px' },
  msg: { color: '#64748b', fontSize: 14, marginBottom: 28, maxWidth: 340, margin: '0 auto 28px' },
  btn: { background: '#6366f1', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 7, fontSize: 14, cursor: 'pointer' },
};

export default NotAuthorized;