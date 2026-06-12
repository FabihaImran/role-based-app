import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/*
  ProtectedRoute wraps any page component.
  Props:
    - requiredRole: the role string that is allowed to view this route
    - children: the page component to render if access is granted

  Logic:
    1. If no user is logged in → redirect to /login
    2. If user's role doesn't match the required role → redirect to /not-authorized
    3. Otherwise → render the page normally
*/
function ProtectedRoute({ requiredRole, children }) {
  const { user } = useAuth();

  // Not logged in at all
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but wrong role
  if (user.role !== requiredRole) {
    return <Navigate to="/not-authorized" replace />;
  }

  // Access granted
  return children;
}

export default ProtectedRoute;