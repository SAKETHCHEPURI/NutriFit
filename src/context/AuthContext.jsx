import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nutrifit_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('nutrifit_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await API.get('/auth/me');
          setUser(res.data);
          localStorage.setItem('nutrifit_user', JSON.stringify(res.data));
        } catch (err) {
          console.error("Failed to fetch current user", err);
          logout();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    const { access_token, user: userData } = res.data;
    setToken(access_token);
    setUser(userData);
    localStorage.setItem('nutrifit_token', access_token);
    localStorage.setItem('nutrifit_user', JSON.stringify(userData));
    return userData;
  };

  const register = async (fullName, email, password) => {
    const res = await API.post('/auth/register', {
      full_name: fullName,
      email,
      password,
    });
    const { access_token, user: userData } = res.data;
    setToken(access_token);
    setUser(userData);
    localStorage.setItem('nutrifit_token', access_token);
    localStorage.setItem('nutrifit_user', JSON.stringify(userData));
    return userData;
  };

  const loginDemoUser = async () => {
    return await login('demo@nutrifit.ai', 'password123');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('nutrifit_token');
    localStorage.removeItem('nutrifit_user');
  };

  const refreshUser = async () => {
    try {
      const res = await API.get('/auth/me');
      setUser(res.data);
      localStorage.setItem('nutrifit_user', JSON.stringify(res.data));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, loginDemoUser, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
