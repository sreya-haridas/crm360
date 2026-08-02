import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { Bell, CheckCircle2, AlertCircle, Trophy, Check } from 'lucide-react';

export const NotificationsPage = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useContext(DataContext);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Notification Center</h1>
          <p className="page-subtitle">Alerts for assigned tasks, lead conversions, and upcoming deadlines</p>
        </div>
        <button onClick={markAllNotificationsRead} className="btn btn-secondary">
          <Check size={16} /> Mark All as Read
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {notifications.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '40px' }}>
            <Bell size={32} color="var(--text-dim)" />
            <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>No system notifications</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n._id}
              className="glass-panel"
              style={{
                padding: '16px 20px',
                borderLeft: n.read ? 'none' : '4px solid var(--primary)',
                background: n.read ? 'var(--bg-card)' : 'rgba(99, 102, 241, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: n.type === 'deal' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {n.type === 'deal' ? <Trophy size={20} color="#4ade80" /> : <Bell size={20} color="var(--primary)" />}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: n.read ? 'var(--text-muted)' : '#ffffff' }}>
                    {n.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{n.message}</p>
                </div>
              </div>

              {!n.read && (
                <button onClick={() => markNotificationRead(n._id)} className="btn btn-secondary btn-sm">
                  Mark Read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
