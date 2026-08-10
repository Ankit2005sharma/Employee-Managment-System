import React from 'react';
import { StatCard } from '../../components/StatCard';
import { Users, UserCheck, Clock, Building2, DollarSign, ArrowUpRight } from 'lucide-react';

export const DashboardView = ({ stats, employees, onNavigate }) => {
  if (!stats) return null;

  const formattedPayroll = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(stats.totalPayroll || 0);

  const deptCounts = stats.employeesPerDepartment || {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Overview Stat Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '1rem'
      }}>
        <StatCard
          title="Total Headcount"
          value={stats.totalEmployees}
          subtitle="Across all departments"
          icon={Users}
          color="#2563eb"
        />
        <StatCard
          title="Active Workforce"
          value={stats.activeEmployees}
          subtitle={`${Math.round((stats.activeEmployees / (stats.totalEmployees || 1)) * 100)}% active rate`}
          icon={UserCheck}
          color="#16a34a"
        />
        <StatCard
          title="On Leave"
          value={stats.onLeaveEmployees}
          subtitle="Temporary leave"
          icon={Clock}
          color="#d97706"
        />
        <StatCard
          title="Active Departments"
          value={stats.totalDepartments}
          subtitle="Operational units"
          icon={Building2}
          color="#7c3aed"
        />
      </div>

      {/* Secondary Dashboard Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.25rem'
      }}>
        {/* Department Breakdown */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Department Distribution</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Employee allocation per business unit</p>
            </div>
            <button 
              onClick={() => onNavigate('departments')} 
              className="btn btn-secondary" 
              style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}
            >
              View Depts <ArrowUpRight size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {Object.keys(deptCounts).length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem' }}>No department data</div>
            ) : (
              Object.entries(deptCounts).map(([deptName, count]) => {
                const percentage = stats.totalEmployees > 0 ? Math.round((count / stats.totalEmployees) * 100) : 0;
                return (
                  <div key={deptName} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{deptName}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{count} employees ({percentage}%)</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: '#f1f5f9', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: 'var(--accent-primary)',
                        borderRadius: '9999px'
                      }}></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Financial & Quick Actions */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Payroll Expenditure</h3>
              <div style={{ padding: '0.35rem', borderRadius: '6px', background: 'var(--success-bg)', color: '#16a34a' }}>
                <DollarSign size={18} />
              </div>
            </div>
            <div style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {formattedPayroll}
            </div>
            <p style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Total monthly base salary investment across active staff.
            </p>
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => onNavigate('employees')} className="btn btn-primary" style={{ flex: 1 }}>
                Manage Employees
              </button>
              <button onClick={() => onNavigate('departments')} className="btn btn-secondary" style={{ flex: 1 }}>
                Departments
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
