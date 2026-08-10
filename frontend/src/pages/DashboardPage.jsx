import React from 'react';
import { DashboardView } from '../features/dashboard/DashboardView';

export const DashboardPage = ({ stats, employees, onNavigate }) => {
  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 className="page-title">Executive Dashboard</h1>
        <p className="page-subtitle">Real-time enterprise metrics & workforce analytics</p>
      </div>

      <DashboardView stats={stats} employees={employees} onNavigate={onNavigate} />
    </div>
  );
};
