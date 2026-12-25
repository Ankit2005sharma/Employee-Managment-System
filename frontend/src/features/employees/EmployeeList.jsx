import React, { useState } from 'react';
import { EmployeeCard } from './EmployeeCard';
import { Search, Plus, LayoutGrid, List, Download, Edit2, Trash2 } from 'lucide-react';

export const EmployeeList = ({
  employees,
  departments,
  onAddClick,
  onEditClick,
  onDeleteClick,
  searchQuery,
  setSearchQuery,
  selectedDept,
  setSelectedDept,
  selectedStatus,
  setSelectedStatus
}) => {
  const [viewMode, setViewMode] = useState('grid');

  const formatStatus = (status) => {
    switch (status) {
      case 'ACTIVE': return 'Active';
      case 'ON_LEAVE': return 'On Leave';
      case 'INACTIVE': return 'Inactive';
      default: return status || 'Active';
    }
  };

  const escapeCsvCell = (value) => {
    const str = value == null ? '' : String(value);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const exportCSV = () => {
    if (employees.length === 0) return;

    const headers = 'ID,First Name,Last Name,Email,Phone,Role,Department,Salary,Status,Join Date';
    const rows = employees.map((e) => [
      e.id,
      escapeCsvCell(e.firstName),
      escapeCsvCell(e.lastName),
      escapeCsvCell(e.email),
      escapeCsvCell(e.phone || ''),
      escapeCsvCell(e.role),
      escapeCsvCell(e.departmentName || ''),
      e.salary ?? 0,
      escapeCsvCell(e.status),
      escapeCsvCell(e.joinDate || '')
    ].join(','));

    const csvString = [headers, ...rows].join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `EMS_Employees_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Controls & Filter Bar */}
      <div className="glass-card" style={{ padding: '0.85rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Search Bar & Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', flex: 1, minWidth: '280px' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search by name, email, or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control"
              style={{ paddingLeft: '2.25rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select
              aria-label="Filter by Department"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="form-control"
              style={{ minWidth: '140px' }}
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>

            <select
              aria-label="Filter by Status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="form-control"
              style={{ minWidth: '120px' }}
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="ON_LEAVE">On Leave</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        {/* Action Buttons & View Mode Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ display: 'flex', background: '#f1f5f9', padding: '2px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                background: viewMode === 'grid' ? '#ffffff' : 'transparent',
                color: viewMode === 'grid' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                border: viewMode === 'grid' ? '1px solid var(--border-color)' : 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '0.3rem 0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                boxShadow: viewMode === 'grid' ? 'var(--shadow-sm)' : 'none'
              }}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              style={{
                background: viewMode === 'table' ? '#ffffff' : 'transparent',
                color: viewMode === 'table' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                border: viewMode === 'table' ? '1px solid var(--border-color)' : 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '0.3rem 0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                boxShadow: viewMode === 'table' ? 'var(--shadow-sm)' : 'none'
              }}
              title="Table View"
              aria-label="Table View"
            >
              <List size={15} />
            </button>
          </div>

          <button onClick={exportCSV} className="btn btn-secondary" title="Export CSV">
            <Download size={15} /> Export
          </button>

          <button onClick={onAddClick} className="btn btn-primary">
            <Plus size={16} /> Add Employee
          </button>
        </div>
      </div>

      {/* Render Employees */}
      {employees.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Employees Found</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            No records matched your search parameters. Try resetting your search filters.
          </p>
          <button onClick={onAddClick} className="btn btn-primary">
            <Plus size={16} /> Add First Employee
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem'
        }}>
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onEdit={onEditClick}
              onDelete={onDeleteClick}
            />
          ))}
        </div>
      ) : (
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{employee.firstName} {employee.lastName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{employee.email}</div>
                  </td>
                  <td>{employee.role}</td>
                  <td>{employee.departmentName || 'N/A'}</td>
                  <td>
                    <span className={`badge ${employee.status === 'ACTIVE' ? 'badge-active' : employee.status === 'ON_LEAVE' ? 'badge-on-leave' : 'badge-inactive'}`}>
                      {formatStatus(employee.status)}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700 }}>
                    ${employee.salary ? employee.salary.toLocaleString() : '0'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button 
                        onClick={() => onEditClick(employee)} 
                        className="btn btn-secondary btn-icon"
                        title="Edit Employee"
                        aria-label="Edit Employee"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button 
                        onClick={() => onDeleteClick(employee.id)} 
                        className="btn btn-danger btn-icon"
                        title="Delete Employee"
                        aria-label="Delete Employee"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
