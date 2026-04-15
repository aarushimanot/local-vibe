import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('lv_token');
    const storedUser = localStorage.getItem('lv_user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  const login = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('lv_token', userToken);
    localStorage.setItem('lv_user', JSON.stringify(userData));
    axios.defaults.headers.common['Authorization'] = `Bearer ${userToken}`;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('lv_token');
    localStorage.removeItem('lv_user');
    delete axios.defaults.headers.common['Authorization'];
  };

  const role = user?.role || null;
  const isAdmin = role === 'admin';
  const isOrganiser = role === 'organiser';
  const isUser = role === 'user';

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, isAuth: !!user, role, isAdmin, isOrganiser, isUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
