import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'youbloom_demo_auth';

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const login = (rawPhone) => {
    const normalized = rawPhone.trim();
    localStorage.setItem(STORAGE_KEY, normalized);
    setPhone(normalized);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPhone('');
  };

  return (
    <AuthContext.Provider value={{ phone, isAuthenticated: Boolean(phone), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}