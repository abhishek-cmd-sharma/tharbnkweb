import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('TharBnk_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });
  
  const [token, setToken] = useState(() => {
    return localStorage.getItem('TharBnk_token') || null;
  });

  // Keep useEffect to handle cross-tab synchronization if needed, 
  // but initial state is now set synchronously!
  useEffect(() => {
    const storedUser = localStorage.getItem('TharBnk_user');
    const storedToken = localStorage.getItem('TharBnk_token');
    if (storedUser && storedToken && !user) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, [user]);

  const login = (userData, accessToken) => {
    // 1. Set State
    setUser(userData);
    setToken(accessToken);

    // 2. Persist to LocalStorage (so refresh doesn't logout)
    localStorage.setItem('TharBnk_user', JSON.stringify(userData));
    localStorage.setItem('TharBnk_token', accessToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('TharBnk_user');
    localStorage.removeItem('TharBnk_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
