import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Layers, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';

export const AuthPage = () => {
  const { login, setDemoRole } = useContext(AuthContext);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Admin');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password, role);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'radial-gradient(circle at 50% 30%, rgba(99, 102, 241, 0.15) 0%, rgba(11, 15, 25, 1) 75%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '36px' }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)'
          }}>
            <Layers size={28} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>CRM360</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            SaaS Customer Relationship Management Platform
          </p>
        </div>

        {/* Quick Demo Login Switcher Buttons */}
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', padding: '12px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ⚡ 1-Click Quick Demo Login
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
            <button type="button" onClick={() => setDemoRole('Admin')} className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>
              Admin
            </button>
            <button type="button" onClick={() => setDemoRole('Sales Manager')} className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>
              Manager
            </button>
            <button type="button" onClick={() => setDemoRole('Sales Executive')} className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>
              Executive
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Alex Rivera"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="name@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Select System Role</label>
            <select className="input-field" value={role} onChange={e => setRole(e.target.value)}>
              <option value="Admin">Admin (Full Access)</option>
              <option value="Sales Manager">Sales Manager (Team & Pipeline)</option>
              <option value="Sales Executive">Sales Executive (Leads & Tasks)</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px', height: '44px' }}>
            {isRegister ? 'Create Account' : 'Sign In to CRM360'} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            onClick={() => setIsRegister(!isRegister)}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer' }}
          >
            {isRegister ? 'Already have an account? Sign In' : 'Need an account? Register now'}
          </button>
        </div>
      </div>
    </div>
  );
};
