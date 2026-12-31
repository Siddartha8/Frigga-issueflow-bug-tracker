import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/issueService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('issueflow_token'));
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('issueflow_account') || 'null');
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
  }, [token]);

  const saveSession = (nextToken, nextAccount) => {
    localStorage.setItem('issueflow_token', nextToken);
    localStorage.setItem('issueflow_account', JSON.stringify(nextAccount));
    setToken(nextToken);
    setAccount(nextAccount);
  };

  const logout = () => {
    localStorage.removeItem('issueflow_token');
    localStorage.removeItem('issueflow_account');
    setToken(null);
    setAccount(null);
  };

  const refreshAccount = async () => {
    if (!token) return null;
    if (account?.role === 'admin') return account;
    const response = await authService.me();
    const nextAccount = response.data;
    localStorage.setItem('issueflow_account', JSON.stringify(nextAccount));
    setAccount(nextAccount);
    return nextAccount;
  };

  const value = useMemo(
    () => ({ token, account, loading, saveSession, logout, refreshAccount }),
    [token, account, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
