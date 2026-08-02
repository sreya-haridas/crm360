import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Toast = ({ toast }) => {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle color="#4ade80" size={20} />,
    danger: <AlertCircle color="#f87171" size={20} />,
    info: <Info color="#60a5fa" size={20} />
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(16px)',
      border: '1px solid var(--border-color-highlight)',
      borderRadius: '12px',
      padding: '14px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
      zIndex: 2000,
      animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {icons[toast.type] || icons.info}
      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ffffff' }}>{toast.message}</span>
    </div>
  );
};
