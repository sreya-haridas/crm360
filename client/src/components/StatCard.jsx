import React from 'react';

export const StatCard = ({ title, value, icon: Icon, color, trend }) => {
  return (
    <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="flex-between">
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '8px', color: '#ffffff' }}>
            {value}
          </div>
          {trend && (
            <div style={{ fontSize: '0.75rem', color: '#4ade80', fontWeight: 600, marginTop: '4px' }}>
              ↑ {trend} from last month
            </div>
          )}
        </div>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: `rgba(${color}, 0.15)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `1px solid rgba(${color}, 0.3)`
        }}>
          <Icon size={24} style={{ color: `rgb(${color})` }} />
        </div>
      </div>
    </div>
  );
};
