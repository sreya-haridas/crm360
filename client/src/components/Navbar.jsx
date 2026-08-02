import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { DataContext } from '../context/DataContext';
import { Bell, Search, User, Shield, ChevronDown, LogOut, CheckCircle2 } from 'lucide-react';

export const Navbar = ({ activePage, setActivePage }) => {
  const { user, setDemoRole, logout } = useContext(AuthContext);
  const { notifications, markAllNotificationsRead, markNotificationRead } = useContext(DataContext);

  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header style={{
      height: '70px',
      borderBottom: '1px solid var(--border-color)',
      background: 'rgba(11, 15, 25, 0.8)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Search Input */}
      <div style={{ position: 'relative', width: '320px' }}>
        <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
        <input
          type="text"
          placeholder="Search leads, customers, tasks..."
          className="input-field"
          style={{ paddingLeft: '38px', height: '40px', borderRadius: '20px' }}
        />
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Role Quick Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px 10px', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
          <Shield size={14} color="#6366f1" />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Role:</span>
          <select
            value={user?.role || 'Admin'}
            onChange={(e) => setDemoRole(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="Admin">Admin</option>
            <option value="Sales Manager">Sales Manager</option>
            <option value="Sales Executive">Sales Executive</option>
          </select>
        </div>

        {/* Notifications Icon & Popover */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-color)',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                background: '#ef4444',
                color: '#fff',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifMenu && (
            <div className="glass-panel" style={{
              position: 'absolute',
              right: 0,
              top: '50px',
              width: '340px',
              maxHeight: '400px',
              overflowY: 'auto',
              zIndex: 200,
              padding: '16px'
            }}>
              <div className="flex-between" style={{ paddingBottom: '10px', marginBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Notifications</span>
                <button onClick={markAllNotificationsRead} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}>
                  Mark all read
                </button>
              </div>

              {notifications.length === 0 ? (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>No notifications</p>
              ) : (
                notifications.map(n => (
                  <div
                    key={n._id}
                    onClick={() => markNotificationRead(n._id)}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      marginBottom: '8px',
                      background: n.read ? 'transparent' : 'rgba(99, 102, 241, 0.1)',
                      borderLeft: n.read ? 'none' : '3px solid var(--primary)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '0.825rem', fontWeight: 700, color: n.read ? 'var(--text-muted)' : '#ffffff' }}>{n.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{n.message}</div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
              alt="Avatar"
              style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
            />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, lineHeight: 1.2 }}>{user?.name || 'Alex Rivera'}</div>
              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{user?.role || 'Admin'}</div>
            </div>
            <ChevronDown size={14} color="var(--text-muted)" />
          </div>

          {showUserMenu && (
            <div className="glass-panel" style={{
              position: 'absolute',
              right: 0,
              top: '50px',
              width: '200px',
              zIndex: 200,
              padding: '8px'
            }}>
              <button
                onClick={() => { setActivePage('profile'); setShowUserMenu(false); }}
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', padding: '10px' }}
              >
                <User size={16} /> My Profile
              </button>
              <button
                onClick={logout}
                className="btn btn-danger"
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', padding: '10px', marginTop: '4px' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
