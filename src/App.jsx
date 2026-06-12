import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { roleRoutes } from './routes/routeConfig';
import ProtectedRoute from './routes/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import NotAuthorized from './pages/NotAuthorized';
import NotFound from './pages/NotFound';

function App() {
  return (
    // BrowserRouter wraps everything so React Router works throughout the app
    <BrowserRouter>
      {/* AuthProvider gives every component access to the logged-in user's role */}
      <AuthProvider>
        <Routes>
          {/* Public route: login page, no role required */}
          <Route path="/login" element={<Login />} />

          {/* Public route: shown when a role tries to access a forbidden page */}
          <Route path="/not-authorized" element={<NotAuthorized />} />

          {/*
            Protected routes: wrapped in Layout (sidebar + topbar).
            For each role, we iterate its route config and render a route.
            ProtectedRoute checks if the user has the required role before rendering.
          */}
          <Route element={<Layout />}>
            {Object.entries(roleRoutes).map(([role, routes]) =>
              routes.map(({ path, element, label }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    // ProtectedRoute wraps each page with role-checking logic
                    <ProtectedRoute requiredRole={role}>
                      {element}
                    </ProtectedRoute>
                  }
                />
              ))
            )}
          </Route>

          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Catch-all 404 for any unmatched URLs */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;