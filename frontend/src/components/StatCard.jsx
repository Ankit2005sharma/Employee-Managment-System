import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, color = 'var(--accent-primary)' }) => {
  return (
    <div className="glass-card" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div>
        <span style={{
          fontSize: '0.725rem',
          fontWeight: 700,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          {title}
        </span>
        <div style={{ fontSize: '1.625rem', fontWeight: 800, margin: '0.2rem 0', color: 'var(--text-primary)' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {subtitle}
          </div>
        )}
      </div>

      <div style={{
        width: '46px',
        height: '46px',
        borderRadius: 'var(--radius-md)',
        background: `${color}10`,
        border: `1px solid ${color}25`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: color
      }}>
        <Icon size={22} />
      </div>
    </div>
  );
};
