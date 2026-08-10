import { fetchApi } from './api';

export const departmentService = {
  getAllDepartments: async () => {
    return await fetchApi('/departments');
  },

  getDepartmentById: async (id) => {
    return await fetchApi(`/departments/${id}`);
  },

  createDepartment: async (deptData) => {
    return await fetchApi('/departments', {
      method: 'POST',
      body: JSON.stringify(deptData),
    });
  },

  updateDepartment: async (id, deptData) => {
    return await fetchApi(`/departments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(deptData),
    });
  },

  deleteDepartment: async (id) => {
    return await fetchApi(`/departments/${id}`, {
      method: 'DELETE',
    });
  }
};
