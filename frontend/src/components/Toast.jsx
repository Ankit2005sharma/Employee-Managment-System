import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={20} color="#10b981" />,
    error: <AlertCircle size={20} color="#ef4444" />,
    info: <Info size={20} color="#6366f1" />
  };

  const borderColors = {
    success: 'rgba(16, 185, 129, 0.4)',
    error: 'rgba(239, 68, 68, 0.4)',
    info: 'rgba(99, 102, 241, 0.4)'
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.85rem 1.25rem',
      backgroundColor: 'var(--bg-surface-elevated)',
      border: `1px solid ${borderColors[toast.type] || borderColors.info}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      maxWidth: '380px'
    }}>
      {icons[toast.type] || icons.info}
      <div style={{ flex: 1, fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
        {toast.message}
      </div>
      <button 
        onClick={onClose} 
        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        title="Close Toast Notification"
        aria-label="Close Toast Notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};
