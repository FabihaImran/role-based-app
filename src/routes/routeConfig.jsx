import React from 'react';

// Admin pages
import Dashboard from '../pages/admin/Dashboard';
import Users from '../pages/admin/Users';
import Settings from '../pages/admin/Settings';
import AdminReports from '../pages/admin/Reports';

// Seller pages
import Products from '../pages/seller/Products';
import Orders from '../pages/seller/Orders';

// Employee pages
import Tasks from '../pages/employee/Tasks';
import Profile from '../pages/employee/Profile';
import EmployeeReports from '../pages/employee/Reports';

/*
  roleRoutes maps each role to an array of route definitions.
  Each route has:
    - path: the URL path
    - label: shown in the sidebar nav
    - icon: emoji icon for the nav item
    - element: the React component to render
*/
export const roleRoutes = {
  admin: [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '🏠', element: <Dashboard /> },
    { path: '/admin/users',     label: 'Users',     icon: '👥', element: <Users /> },
    { path: '/admin/settings',  label: 'Settings',  icon: '⚙️',  element: <Settings /> },
    { path: '/admin/reports',   label: 'Reports',   icon: '📊', element: <AdminReports /> },
  ],
  seller: [
    { path: '/seller/products', label: 'Products', icon: '📦', element: <Products /> },
    { path: '/seller/orders',   label: 'Orders',   icon: '🛒', element: <Orders /> },
  ],
  employee: [
    { path: '/employee/tasks',   label: 'Tasks',   icon: '✅', element: <Tasks /> },
    { path: '/employee/profile', label: 'Profile', icon: '👤', element: <Profile /> },
    { path: '/employee/reports', label: 'Reports', icon: '📋', element: <EmployeeReports /> },
  ],
};

// Default landing path per role — used after login to redirect to first route
export const defaultPaths = {
  admin:    '/admin/dashboard',
  seller:   '/seller/products',
  employee: '/employee/tasks',
};