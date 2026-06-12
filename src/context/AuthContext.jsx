import React, { createContext, useContext, useState } from 'react';

// 1. Create the context object
const AuthContext = createContext(null);

// 2. Provider component — wraps the app and holds auth state
export function AuthProvider({ children }) {
  // user is null when logged out, or { role: 'admin' | 'seller' | 'employee' } when logged in
  const [user, setUser] = useState(null);

  // Called from the Login page — sets the active role
  const login = (role) => {
    setUser({ role });
  };

  // Called from the Layout's logout button — clears the session
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook — any component calls useAuth() to read/write auth state
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}