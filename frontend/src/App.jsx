import React, { useState, useEffect, useCallback, useRef } from 'react';
import { RefreshCw, ServerCrash } from 'lucide-react';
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

  // Responsive Sidebar State
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  );
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 1024px)').matches : true
  );
  const mainRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Data States
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState('connecting');
  const [connectionError, setConnectionError] = useState(null);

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

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1024px)');
    const handleMediaChange = (event) => {
      setIsMobile(event.matches);
      setSidebarOpen(!event.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.inert = isMobile && sidebarOpen;
    }
  }, [isMobile, sidebarOpen]);

  useEffect(() => {
    if (!isMobile || !sidebarOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobile, sidebarOpen]);

  const closeMobileSidebar = () => {
    setSidebarOpen(false);
    menuButtonRef.current?.focus();
  };

  // Fetch full workspace data (employees, departments, dashboard stats)
  const fetchAllData = useCallback(async (query = searchQuery, dept = selectedDept, status = selectedStatus) => {
    try {
      const [empData, deptData, statsData] = await Promise.all([
        employeeService.getAllEmployees(query, dept, status),
        departmentService.getAllDepartments(),
        employeeService.getDashboardStats()
      ]);

      setEmployees(empData || []);
      setDepartments(deptData || []);
      setDashboardStats(statsData || null);
      setApiStatus('connected');
      setConnectionError(null);
    } catch (error) {
      const msg = error.message || 'Failed to connect to backend server';
      setApiStatus('error');
      setConnectionError(msg);
      showToast(msg, 'error');
    } finally {
      setInitialLoading(false);
    }
  }, [searchQuery, selectedDept, selectedStatus]);

  // Initial load
  useEffect(() => {
    fetchAllData('', 'ALL', 'ALL');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-fetch filtered employees when search or filter controls change
  useEffect(() => {
    let cancelled = false;

    const loadFilteredEmployees = async () => {
      try {
        const empData = await employeeService.getAllEmployees(searchQuery, selectedDept, selectedStatus);
        if (!cancelled) {
          setEmployees(empData || []);
          setApiStatus('connected');
          setConnectionError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setApiStatus('error');
          showToast(error.message || 'Failed to fetch employees', 'error');
        }
      }
    };

    loadFilteredEmployees();
    return () => {
      cancelled = true;
    };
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
      await fetchAllData();
    } catch (error) {
      showToast(error.message || 'Action failed', 'error');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeService.deleteEmployee(id);
        showToast('Employee deleted successfully!');
        await fetchAllData();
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
      await fetchAllData();
    } catch (error) {
      showToast(error.message || 'Department save failed', 'error');
    }
  };

  const handleDeleteDept = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await departmentService.deleteDepartment(id);
        showToast('Department deleted successfully!');
        await fetchAllData();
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

  const handleRetryConnection = () => {
    setApiStatus('connecting');
    setInitialLoading(true);
    fetchAllData();
  };

  return (
    <div className={`app-container ${!isMobile && !sidebarOpen ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onClose={closeMobileSidebar}
      />

      <main ref={mainRef} className="main-content">
        <Navbar
          toggleSidebar={() => setSidebarOpen((prev) => !prev)}
          isSidebarOpen={sidebarOpen}
          menuButtonRef={menuButtonRef}
          activePage={activePage}
          apiStatus={apiStatus}
        />

        <div className="page-wrapper">
          {initialLoading ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                Connecting to EMS Backend...
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                Loading workforce analytics, employees, and department records.
              </p>
            </div>
          ) : apiStatus === 'error' && !dashboardStats && departments.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'var(--danger-bg)',
                color: 'var(--danger)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}>
                <ServerCrash size={28} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Unable to Reach Backend Server
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                {connectionError || 'Ensure the Spring Boot server is running on http://localhost:8080.'}
              </p>
              <button type="button" onClick={handleRetryConnection} className="btn btn-primary">
                <RefreshCw size={16} /> Retry Connection
              </button>
            </div>
          ) : (
            <>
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
            </>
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
