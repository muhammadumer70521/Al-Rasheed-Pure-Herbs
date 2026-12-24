import { createContext, useContext, useEffect, useState } from 'react';
import axios from '../api/axiosInstance';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('arh_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    const { data } = await axios.post('/auth/login', { email, password });
    setUser(data);
    localStorage.setItem('arh_user', JSON.stringify(data));
    setLoading(false);
    return data;
  };

  const register = async (name, email, password, phone) => {
    setLoading(true);
    const { data } = await axios.post('/auth/register', { name, email, password, phone });
    setUser(data);
    localStorage.setItem('arh_user', JSON.stringify(data));
    setLoading(false);
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('arh_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
