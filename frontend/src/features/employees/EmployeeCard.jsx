import React from 'react';
import { Mail, Phone, Building2, Edit2, Trash2, Calendar } from 'lucide-react';

export const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const getBadgeClass = (status) => {
    switch (status) {
      case 'ACTIVE': return 'badge-active';
      case 'ON_LEAVE': return 'badge-on-leave';
      case 'INACTIVE': return 'badge-inactive';
      default: return 'badge-active';
    }
  };

  const formatStatus = (status) => {
    switch (status) {
      case 'ACTIVE': return 'Active';
      case 'ON_LEAVE': return 'On Leave';
      case 'INACTIVE': return 'Inactive';
      default: return status || 'Active';
    }
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent-primary)',
              border: '1px solid #dbeafe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.9rem'
            }}>
              {getInitials(employee.firstName, employee.lastName)}
            </div>
            <div>
              <h4 style={{ fontSize: '0.975rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {employee.firstName} {employee.lastName}
              </h4>
              <span style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {employee.role}
              </span>
            </div>
          </div>
          <span className={`badge ${getBadgeClass(employee.status)}`}>
            {formatStatus(employee.status)}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={14} color="var(--accent-primary)" />
            <span>{employee.departmentName || 'Unassigned'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={14} color="var(--text-muted)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{employee.email}</span>
          </div>
          {employee.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={14} color="var(--text-muted)" />
              <span>{employee.phone}</span>
            </div>
          )}
          {employee.joinDate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={14} color="var(--text-muted)" />
              <span>Joined: {employee.joinDate}</span>
            </div>
          )}
        </div>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: '1rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          ${employee.salary ? employee.salary.toLocaleString() : '0'} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ yr</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button 
            onClick={() => onEdit(employee)} 
            className="btn btn-secondary btn-icon" 
            title="Edit Employee"
            aria-label="Edit Employee"
          >
            <Edit2 size={15} />
          </button>
          <button 
            onClick={() => onDelete(employee.id)} 
            className="btn btn-danger btn-icon" 
            title="Delete Employee"
            aria-label="Delete Employee"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
