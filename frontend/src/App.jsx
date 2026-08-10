import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';

import { DashboardPage } from './pages/DashboardPage';
import { EmployeesPage } from './pages/EmployeesPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { EmployeeFormModal } from './features/employees/EmployeeFormModal';
import { DepartmentFormModal } from './features/departments/DepartmentFormModal';

import { employeeService } from './services/employeeService';
import { departmentService } from './services/departmentService';

export function App() {
  const [activePage, setActivePage] = useState('dashboard');
  
  // Data States
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  // Modals & Active Edit Objects
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Fetch initial data & stats
  const fetchData = async () => {
    try {
      setLoading(true);
      const [empData, deptData, statsData] = await Promise.all([
        employeeService.getAllEmployees(searchQuery, selectedDept, selectedStatus),
        departmentService.getAllDepartments(),
        employeeService.getDashboardStats()
      ]);

      setEmployees(empData || []);
      setDepartments(deptData || []);
      setDashboardStats(statsData || null);
    } catch (error) {
      showToast(error.message || 'Failed to connect to backend server', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [searchQuery, selectedDept, selectedStatus]);

  // Handle direct navigation from Department card to filtered Employees view
  const handleDepartmentFilterClick = (deptName) => {
    setSelectedDept(deptName);
    setActivePage('employees');
    showToast(`Showing employees in ${deptName}`, 'info');
  };

  // Employee Handlers
  const handleCreateOrUpdateEmployee = async (employeeData) => {
    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee.id, employeeData);
        showToast('Employee details updated successfully!');
      } else {
        await employeeService.createEmployee(employeeData);
        showToast('New employee created successfully!');
      }
      setIsEmployeeModalOpen(false);
      setEditingEmployee(null);
      fetchData();
    } catch (error) {
      showToast(error.message || 'Action failed', 'error');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeService.deleteEmployee(id);
        showToast('Employee deleted successfully!');
        fetchData();
      } catch (error) {
        showToast(error.message || 'Delete failed', 'error');
      }
    }
  };

  const openAddEmployeeModal = () => {
    setEditingEmployee(null);
    setIsEmployeeModalOpen(true);
  };

  const openEditEmployeeModal = (employee) => {
    setEditingEmployee(employee);
    setIsEmployeeModalOpen(true);
  };

  // Department Handlers
  const handleCreateOrUpdateDept = async (deptData) => {
    try {
      if (editingDept) {
        await departmentService.updateDepartment(editingDept.id, deptData);
        showToast('Department updated successfully!');
      } else {
        await departmentService.createDepartment(deptData);
        showToast('New department created successfully!');
      }
      setIsDeptModalOpen(false);
      setEditingDept(null);
      fetchData();
    } catch (error) {
      showToast(error.message || 'Department save failed', 'error');
    }
  };

  const handleDeleteDept = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await departmentService.deleteDepartment(id);
        showToast('Department deleted successfully!');
        fetchData();
      } catch (error) {
        showToast(error.message || 'Delete department failed', 'error');
      }
    }
  };

  const openAddDeptModal = () => {
    setEditingDept(null);
    setIsDeptModalOpen(true);
  };

  const openEditDeptModal = (dept) => {
    setEditingDept(dept);
    setIsDeptModalOpen(true);
  };

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        <Navbar activePage={activePage} />

        <div className="page-wrapper">
          {activePage === 'dashboard' && (
            <DashboardPage
              stats={dashboardStats}
              employees={employees}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'employees' && (
            <EmployeesPage
              employees={employees}
              departments={departments}
              onAddClick={openAddEmployeeModal}
              onEditClick={openEditEmployeeModal}
              onDeleteClick={handleDeleteEmployee}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedDept={selectedDept}
              setSelectedDept={setSelectedDept}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
            />
          )}

          {activePage === 'departments' && (
            <DepartmentsPage
              departments={departments}
              onAddClick={openAddDeptModal}
              onEditClick={openEditDeptModal}
              onDeleteClick={handleDeleteDept}
              onDepartmentClick={handleDepartmentFilterClick}
            />
          )}

          {!['dashboard', 'employees', 'departments'].includes(activePage) && (
            <NotFoundPage onGoHome={() => setActivePage('dashboard')} />
          )}
        </div>
      </main>

      {/* Modals & Alerts */}
      <EmployeeFormModal
        isOpen={isEmployeeModalOpen}
        onClose={() => setIsEmployeeModalOpen(false)}
        onSubmit={handleCreateOrUpdateEmployee}
        initialData={editingEmployee}
        departments={departments}
      />

      <DepartmentFormModal
        isOpen={isDeptModalOpen}
        onClose={() => setIsDeptModalOpen(false)}
        onSubmit={handleCreateOrUpdateDept}
        initialData={editingDept}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
