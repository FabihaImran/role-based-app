import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { roleRoutes } from '../routes/routeConfig';

/*
  Layout wraps all protected pages.
  It renders:
    - A sidebar with only the nav links for the current user's role
    - A top bar with the role badge and logout button
    - <Outlet /> where the current page renders
*/
function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get the nav links that belong to this role only
  const navLinks = user ? roleRoutes[user.role] || [] : [];

  const roleBadgeColors = {
    admin:    { bg: '#3b82f6', label: 'Admin' },
    seller:   { bg: '#10b981', label: 'Seller' },
    employee: { bg: '#8b5cf6', label: 'Employee' },
  };
  const badge = roleBadgeColors[user?.role] || { bg: '#64748b', label: 'Guest' };

  return (
    <div style={styles.shell}>
      {/* ── Sidebar ── */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? 220 : 64 }}>
        {/* Logo / brand */}
        <div style={styles.brand}>
          <span style={styles.brandIcon}>⬡</span>
          {sidebarOpen && <span style={styles.brandName}>RoleApp</span>}
        </div>

        {/* Role badge */}
        {sidebarOpen && (
          <div style={{ ...styles.roleBadge, background: badge.bg }}>
            {badge.label}
          </div>
        )}

        {/* Nav links — only routes for the current role */}
        <nav style={styles.nav}>
          {navLinks.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              style={({ isActive }) => ({
                ...styles.navLink,
                background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: isActive ? '#ffffff' : '#94a3b8',
              })}
            >
              <span style={styles.navIcon}>{icon}</span>
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={styles.collapseBtn}
          title={sidebarOpen ? 'Collapse' : 'Expand'}
        >
          {sidebarOpen ? '◀' : '▶'}
        </button>
      </aside>

      {/* ── Main content area ── */}
      <div style={styles.main}>
        {/* Top bar */}
        <header style={styles.topbar}>
          <span style={styles.topbarTitle}>
            Welcome back, <strong>{badge.label}</strong>
          </span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout →
          </button>
        </header>

        {/* Page content — React Router renders the matched child route here */}
        <main style={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const styles = {
  shell: {
    display: 'flex',
    minHeight: '100vh',
    background: '#0f1117',
  },
  sidebar: {
    background: '#1a1d27',
    borderRight: '1px solid #2d3148',
    display: 'flex',
    flexDirection: 'column',
    transition: 'width 0.25s ease',
    overflow: 'hidden',
    flexShrink: 0,
    position: 'relative',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '24px 16px 16px',
    borderBottom: '1px solid #2d3148',
  },
  brandIcon: {
    fontSize: 22,
    color: '#6366f1',
    flexShrink: 0,
  },
  brandName: {
    fontWeight: 700,
    fontSize: 16,
    color: '#e2e8f0',
    letterSpacing: '0.02em',
    whiteSpace: 'nowrap',
  },
  roleBadge: {
    margin: '12px 16px 4px',
    padding: '4px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#fff',
    textAlign: 'center',
  },
  nav: {
    flex: 1,
    padding: '8px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 16px',
    borderRadius: 8,
    margin: '0 8px',
    fontSize: 14,
    fontWeight: 500,
    transition: 'background 0.15s, color 0.15s',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  navIcon: {
    fontSize: 16,
    flexShrink: 0,
    width: 20,
    textAlign: 'center',
  },
  collapseBtn: {
    background: 'none',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    padding: '12px 16px',
    fontSize: 12,
    borderTop: '1px solid #2d3148',
    textAlign: 'right',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
  },
  topbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 28px',
    height: 60,
    background: '#1a1d27',
    borderBottom: '1px solid #2d3148',
    flexShrink: 0,
  },
  topbarTitle: {
    fontSize: 14,
    color: '#94a3b8',
  },
  logoutBtn: {
    background: 'transparent',
    border: '1px solid #3d4263',
    color: '#94a3b8',
    padding: '6px 14px',
    borderRadius: 6,
    fontSize: 13,
    cursor: 'pointer',
    transition: 'color 0.15s, border-color 0.15s',
  },
  content: {
    flex: 1,
    padding: 28,
    overflowY: 'auto',
  },
};

export default Layout;