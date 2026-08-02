import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Shield, Mail, Key, CheckCircle } from 'lucide-react';

export const ProfilePage = () => {
  const { user } = useContext(AuthContext);

  const permissions = {
    Admin: ['Full Customer CRUD', 'Full Lead CRUD & 1-Click Conversion', 'Delete Records', 'Assign & Reassign Tasks', 'System Settings'],
    'Sales Manager': ['Full Customer CRUD', 'Full Lead CRUD & Conversion', 'Assign & Manage Team Tasks', 'Sales Pipeline Audit'],
    'Sales Executive': ['View & Add Customers', 'Manage Assigned Leads', 'Pipeline Stage Transitions', 'Complete Assigned Tasks']
  };

  const userPerms = permissions[user?.role] || permissions['Sales Executive'];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">User Profile & Account Permissions</h1>
          <p className="page-subtitle">Inspect user details, active role, and system authorization matrix</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* User Card */}
        <div className="glass-panel" style={{ textAlign: 'center', padding: '32px' }}>
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
            alt="User Avatar"
            style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)', marginBottom: '16px' }}
          />
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{user?.name}</h2>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>{user?.title}</div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '20px', fontWeight: 700, fontSize: '0.8rem', marginTop: '16px' }}>
            <Shield size={14} /> {user?.role}
          </div>

          <div style={{ marginTop: '24px', textAlign: 'left', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
              ✉️ Email: <strong style={{ color: '#fff' }}>{user?.email}</strong>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              🆔 User ID: <strong style={{ color: '#fff' }}>{user?.id}</strong>
            </div>
          </div>
        </div>

        {/* Role Permissions Card */}
        <div className="glass-panel">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield color="var(--primary)" size={20} /> Active Role Permissions ({user?.role})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {userPerms.map((perm, idx) => (
              <div key={idx} style={{ padding: '10px 14px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem' }}>
                <CheckCircle size={16} color="#4ade80" />
                <span>{perm}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
