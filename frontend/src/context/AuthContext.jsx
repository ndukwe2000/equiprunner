import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchMe, loginUser, registerUser } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('er_token') || null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('er_token')));

  // Hydrate user when a token exists
  useEffect(() => {
    let active = true;
    if (!token) {
      setLoading(false);
      setUser(null);
      return undefined;
    }
    setLoading(true);
    fetchMe()
      .then((u) => {
        if (active) setUser(u);
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('er_token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);

  const login = useCallback(async (email, password) => {
    const data = await loginUser({ email, password });
    localStorage.setItem('er_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (email, password, name) => {
    const data = await registerUser({ email, password, name });
    localStorage.setItem('er_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('er_token');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
