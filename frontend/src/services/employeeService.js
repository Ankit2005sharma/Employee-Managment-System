import { fetchApi } from './api';

export const employeeService = {
  getAllEmployees: async (query = '', department = '', status = '') => {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (department && department !== 'ALL') params.append('department', department);
    if (status && status !== 'ALL') params.append('status', status);

    const queryString = params.toString() ? `?${params.toString()}` : '';
    return await fetchApi(`/employees${queryString}`);
  },

  getEmployeeById: async (id) => {
    return await fetchApi(`/employees/${id}`);
  },

  createEmployee: async (employeeData) => {
    return await fetchApi('/employees', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    });
  },

  updateEmployee: async (id, employeeData) => {
    return await fetchApi(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
    });
  },

  deleteEmployee: async (id) => {
    return await fetchApi(`/employees/${id}`, {
      method: 'DELETE',
    });
  },

  getDashboardStats: async () => {
    return await fetchApi('/dashboard/stats');
  }
};
