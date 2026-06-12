import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { defaultPaths } from '../routes/routeConfig';

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  // If already logged in, skip the login screen
  if (user) {
    return <Navigate to={defaultPaths[user.role]} replace />;
  }

  const roles = [
    { id: 'admin',    label: 'Admin',    icon: '🛡️',  desc: 'Full access: Dashboard, Users, Settings, Reports' },
    { id: 'seller',   label: 'Seller',   icon: '🏪',  desc: 'Access: Products, Orders' },
    { id: 'employee', label: 'Employee', icon: '💼',  desc: 'Access: Tasks, Profile, Reports' },
  ];

  const handleLogin = () => {
    if (!selected) return;
    login(selected);
    navigate(defaultPaths[selected]);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>⬡</div>
        <h1 style={styles.title}>RoleApp</h1>
        <p style={styles.subtitle}>Select a role to sign in and explore the dashboard</p>

        <div style={styles.roleGrid}>
          {roles.map(({ id, label, icon, desc }) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              style={{
                ...styles.roleCard,
                borderColor: selected === id ? '#6366f1' : '#2d3148',
                background: selected === id ? 'rgba(99,102,241,0.1)' : '#1a1d27',
              }}
            >
              <span style={styles.roleIcon}>{icon}</span>
              <strong style={styles.roleLabel}>{label}</strong>
              <span style={styles.roleDesc}>{desc}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleLogin}
          disabled={!selected}
          style={{
            ...styles.loginBtn,
            opacity: selected ? 1 : 0.4,
            cursor: selected ? 'pointer' : 'not-allowed',
          }}
        >
          Sign in as {selected ? roles.find(r => r.id === selected)?.label : '...'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f1117',
    padding: 20,
  },
  card: {
    background: '#1a1d27',
    border: '1px solid #2d3148',
    borderRadius: 16,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 460,
    textAlign: 'center',
  },
  logo: {
    fontSize: 36,
    color: '#6366f1',
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    color: '#e2e8f0',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 28,
    lineHeight: 1.5,
  },
  roleGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 24,
  },
  roleCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '14px 16px',
    border: '1.5px solid',
    borderRadius: 10,
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'border-color 0.15s, background 0.15s',
    width: '100%',
  },
  roleIcon: {
    fontSize: 22,
    flexShrink: 0,
  },
  roleLabel: {
    fontSize: 15,
    color: '#e2e8f0',
    display: 'block',
    marginBottom: 2,
  },
  roleDesc: {
    fontSize: 12,
    color: '#64748b',
    display: 'block',
    lineHeight: 1.4,
  },
  loginBtn: {
    width: '100%',
    padding: '13px',
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    transition: 'opacity 0.15s',
  },
};

export default Login;

