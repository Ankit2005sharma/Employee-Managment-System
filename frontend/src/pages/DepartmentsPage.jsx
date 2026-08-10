import React from 'react';
import { DepartmentList } from '../features/departments/DepartmentList';

export const DepartmentsPage = ({ departments, onAddClick, onEditClick, onDeleteClick, onDepartmentClick }) => {
  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 className="page-title">Departments</h1>
        <p className="page-subtitle">Configure organization structure and business units</p>
      </div>

      <DepartmentList
        departments={departments}
        onAddClick={onAddClick}
        onEditClick={onEditClick}
        onDeleteClick={onDeleteClick}
        onDepartmentClick={onDepartmentClick}
      />
    </div>
  );
};
