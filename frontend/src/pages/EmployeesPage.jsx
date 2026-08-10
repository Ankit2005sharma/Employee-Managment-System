import React from 'react';
import { EmployeeList } from '../features/employees/EmployeeList';

export const EmployeesPage = ({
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
  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 className="page-title">Employee Directory</h1>
        <p className="page-subtitle">Manage company personnel, job roles, department assignments, and salaries</p>
      </div>

      <EmployeeList
        employees={employees}
        departments={departments}
        onAddClick={onAddClick}
        onEditClick={onEditClick}
        onDeleteClick={onDeleteClick}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedDept={selectedDept}
        setSelectedDept={setSelectedDept}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />
    </div>
  );
};
