// frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auto-login with demo user
  useEffect(() => {
    const timer = setTimeout(() => {
      setUser({
        _id: '1',
        name: 'Demo User',
        email: 'demo@example.com'
      });
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const login = async (email, password) => {
    // Accept any credentials for demo
    setUser({
      _id: '1',
      name: email.split('@')[0],
      email
    });
    return { success: true };
  };

  const register = async (name, email, password) => {
    // Auto-login after register
    setUser({
      _id: Date.now().toString(),
      name,
      email
    });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};