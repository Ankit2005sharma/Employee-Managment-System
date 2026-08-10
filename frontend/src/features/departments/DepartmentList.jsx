import React from 'react';
import { Building2, Plus, Users, Edit2, Trash2, ArrowRight } from 'lucide-react';

export const DepartmentList = ({ departments, onAddClick, onEditClick, onDeleteClick, onDepartmentClick }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header action bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>Company Departments</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Manage organizational divisions and team structure
          </p>
        </div>

        <button onClick={onAddClick} className="btn btn-primary">
          <Plus size={16} /> Add Department
        </button>
      </div>

      {/* Department Cards Grid */}
      {departments.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Departments Configured</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            Create departments to organize your company workforce effectively.
          </p>
          <button onClick={onAddClick} className="btn btn-primary">
            <Plus size={16} /> Create First Department
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1rem'
        }}>
          {departments.map((dept) => (
            <div key={dept.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                      border: '1px solid #dbeafe'
                    }}>
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{dept.name}</h4>
                      <span style={{
                        fontSize: '0.675rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.4rem',
                        background: '#f1f5f9',
                        borderRadius: '4px',
                        color: 'var(--text-secondary)'
                      }}>
                        CODE: {dept.code}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: '1.45', margin: '0.75rem 0 1rem 0' }}>
                  {dept.description || 'No description provided.'}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-color)'
              }}>
                {/* Interactive Employee Count Button */}
                <button
                  onClick={() => onDepartmentClick(dept.name)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    color: 'var(--accent-primary)',
                    fontWeight: 600,
                    background: 'var(--accent-soft)',
                    border: '1px solid #dbeafe',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.3rem 0.65rem',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                  title={`View all ${dept.name} employees`}
                >
                  <Users size={15} />
                  <span>{dept.employeeCount || 0} Employees</span>
                  <ArrowRight size={13} style={{ marginLeft: '0.15rem' }} />
                </button>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button 
                    onClick={() => onEditClick(dept)} 
                    className="btn btn-secondary btn-icon"
                    title="Edit Department"
                    aria-label="Edit Department"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button 
                    onClick={() => onDeleteClick(dept.id)} 
                    className="btn btn-danger btn-icon"
                    title="Delete Department"
                    aria-label="Delete Department"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
