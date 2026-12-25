import React from 'react';
import { Menu } from 'lucide-react';

export const Navbar = ({ toggleSidebar, isSidebarOpen, menuButtonRef, activePage, apiStatus }) => {
  const pageTitles = {
    dashboard: 'Executive Overview',
    employees: 'Employee Directory',
    departments: 'Department Operations',
  };

  const statusConfig = {
    connected: {
      label: 'API Connected',
      bg: 'var(--success-bg)',
      border: '#bbf7d0',
      text: '#15803d',
      dot: '#16a34a',
    },
    connecting: {
      label: 'Connecting...',
      bg: 'var(--warning-bg)',
      border: '#fef08a',
      text: '#b45309',
      dot: '#d97706',
    },
    error: {
      label: 'API Offline',
      bg: 'var(--danger-bg)',
      border: '#fecdd3',
      text: '#be123c',
      dot: '#dc2626',
    },
  };

  const badge = statusConfig[apiStatus] || statusConfig.connecting;

  return (
    <header className="top-navbar" style={{
      height: '64px',
      background: '#ffffff',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleSidebar}
          className="btn btn-secondary btn-icon"
          title="Toggle Navigation Menu"
          aria-label="Toggle Navigation Menu"
          aria-expanded={isSidebarOpen}
          aria-controls="ems-sidebar"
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
            {pageTitles[activePage] || 'Page Not Found'}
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
          background: badge.bg,
          border: `1px solid ${badge.border}`,
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: badge.text
        }}>
          <span style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: badge.dot
          }}></span>
          {badge.label}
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
          <div className="navbar-user-text">
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Admin Portal</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>admin@ems.com</div>
          </div>
        </div>
      </div>
    </header>
  );
};
