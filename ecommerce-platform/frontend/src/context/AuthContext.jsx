import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
        // Ideally, verify token with backend here
        setUser({ token }); 
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Note: FastAPI OAuth2 expects form-data usually, adapt as needed
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    
    const { data } = await api.post('/auth/token', formData);
    localStorage.setItem('token', data.access_token);
    setUser({ token: data.access_token });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);