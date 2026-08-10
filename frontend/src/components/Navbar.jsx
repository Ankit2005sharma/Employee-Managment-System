import React from 'react';
import { Sparkles, Menu } from 'lucide-react';

export const Navbar = ({ toggleSidebar, activePage }) => {
  return (
    <header style={{
      height: '64px',
      background: '#ffffff',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          onClick={toggleSidebar} 
          className="btn btn-secondary btn-icon"
          title="Toggle Navigation Menu"
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={18} />
        </button>

        <div>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            color: 'var(--accent-primary)',
            letterSpacing: '0.05em'
          }}>
            EMS Workspace
          </span>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '-2px', color: 'var(--text-primary)' }}>
            {activePage === 'dashboard' && 'Executive Overview'}
            {activePage === 'employees' && 'Employee Directory'}
            {activePage === 'departments' && 'Department Operations'}
          </h2>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* Status Indicator */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.35rem 0.75rem',
          background: 'var(--success-bg)',
          border: '1px solid #bbf7d0',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: '#15803d'
        }}>
          <span style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: '#16a34a'
          }}></span>
          API Connected
        </div>

        {/* User Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          paddingLeft: '0.75rem',
          borderLeft: '1px solid var(--border-color)'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--accent-soft)',
            color: 'var(--accent-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.85rem',
            border: '1px solid #dbeafe'
          }}>
            AD
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Admin Portal</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>admin@ems.com</div>
          </div>
        </div>
      </div>
    </header>
  );
};
