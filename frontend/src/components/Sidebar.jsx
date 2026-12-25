import React, { useEffect, useRef } from 'react';
import { LayoutDashboard, Users, Building2, ShieldCheck, Layers, ChevronRight, X } from 'lucide-react';

export const Sidebar = ({ activePage, setActivePage, isOpen, isMobile, onClose }) => {
  const closeBtnRef = useRef(null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'departments', label: 'Departments', icon: Building2 },
  ];

  useEffect(() => {
    if (isMobile && isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isMobile, isOpen]);

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    if (isMobile) {
      onClose();
    }
  };

  return (
    <>
      {isMobile && isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="ems-sidebar"
        className={`sidebar ${isOpen ? 'is-open' : 'is-closed'}`}
        role={isMobile && isOpen ? 'dialog' : undefined}
        aria-modal={isMobile && isOpen ? 'true' : undefined}
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
      >
        {/* Brand Header */}
        <div style={{
          height: '64px',
          padding: '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <Layers size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Nexus<span style={{ color: 'var(--accent-primary)' }}>EMS</span>
              </h1>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Enterprise System
              </span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn btn-secondary btn-icon sidebar-close-btn"
            aria-label="Close navigation menu"
            title="Close navigation menu"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav style={{ padding: '1.25rem 0.75rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div style={{
            fontSize: '0.675rem',
            fontWeight: 700,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            paddingLeft: '0.75rem',
            marginBottom: '0.35rem',
            letterSpacing: '0.05em'
          }}>
            Navigation
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} color={isActive ? 'var(--accent-primary)' : 'currentColor'} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight size={15} color="var(--accent-primary)" />}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Badge */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', background: '#f8fafc' }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-md)',
            padding: '0.75rem',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem'
          }}>
            <ShieldCheck size={20} color="var(--accent-primary)" />
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>Spring Boot REST API</div>
              <div style={{ fontSize: '0.675rem', color: 'var(--text-secondary)' }}>v1.0.0 • Active Backend</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
