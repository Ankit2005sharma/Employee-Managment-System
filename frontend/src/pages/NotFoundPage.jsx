import React from 'react';
import { AlertTriangle, Home } from 'lucide-react';

export const NotFoundPage = ({ onGoHome }) => {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: 'rgba(239, 68, 68, 0.1)',
        color: '#ef4444',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem auto'
      }}>
        <AlertTriangle size={32} />
      </div>
      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        The requested resource or view does not exist.
      </p>
      <button onClick={onGoHome} className="btn btn-primary">
        <Home size={18} /> Return to Dashboard
      </button>
    </div>
  );
};
