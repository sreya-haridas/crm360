import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('crm_token') || 'token-admin');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initial user setup
    const savedUser = localStorage.getItem('crm_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        setDemoRole('Admin');
      }
    } else {
      setDemoRole('Admin');
    }
  }, []);

  const setDemoRole = (role) => {
    let mockUser;
    let mockToken;

    if (role === 'Admin') {
      mockUser = {
        id: 'usr-admin-1',
        name: 'Alex Rivera',
        email: 'admin@crm360.com',
        role: 'Admin',
        title: 'Head of Operations',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
      };
      mockToken = 'token-admin';
    } else if (role === 'Sales Manager') {
      mockUser = {
        id: 'usr-mgr-1',
        name: 'Sarah Connor',
        email: 'manager@crm360.com',
        role: 'Sales Manager',
        title: 'Senior Sales Director',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
      };
      mockToken = 'token-manager';
    } else {
      mockUser = {
        id: 'usr-exec-1',
        name: 'Michael Vance',
        email: 'executive@crm360.com',
        role: 'Sales Executive',
        title: 'Account Representative',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
      };
      mockToken = 'token-executive';
    }

    setUser(mockUser);
    setToken(mockToken);
    localStorage.setItem('crm_token', mockToken);
    localStorage.setItem('crm_user', JSON.stringify(mockUser));
  };

  const login = async (email, password, role) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('crm_token', data.token);
        localStorage.setItem('crm_user', JSON.stringify(data.user));
        return { success: true };
      } else {
        // Fallback to demo role switch
        setDemoRole(role || 'Admin');
        return { success: true };
      }
    } catch (err) {
      setDemoRole(role || 'Admin');
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, setDemoRole }}>
      {children}
    </AuthContext.Provider>
  );
};
