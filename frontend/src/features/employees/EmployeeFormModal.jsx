import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/Modal';

export const EmployeeFormModal = ({ isOpen, onClose, onSubmit, initialData, departments }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    departmentName: '',
    salary: '',
    status: 'ACTIVE'
  });

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        role: initialData.role || '',
        departmentName: initialData.departmentName || '',
        salary: initialData.salary ?? '',
        status: initialData.status || 'ACTIVE'
      });
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: '',
        departmentName: departments.length > 0 ? departments[0].name : '',
        salary: '',
        status: 'ACTIVE'
      });
    }
    // Only reset form fields when opening modal or changing target employee
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedSalary = Number.parseFloat(formData.salary);
    onSubmit({
      ...formData,
      salary: Number.isNaN(parsedSalary) ? 0 : parsedSalary
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Employee Details' : 'Add New Employee'}
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="input-group">
            <label htmlFor="emp-firstName" className="input-label">First Name *</label>
            <input
              id="emp-firstName"
              type="text"
              name="firstName"
              required
              autoFocus
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g. Alex"
              className="form-control"
            />
          </div>
          <div className="input-group">
            <label htmlFor="emp-lastName" className="input-label">Last Name *</label>
            <input
              id="emp-lastName"
              type="text"
              name="lastName"
              required
              value={formData.lastName}
              onChange={handleChange}
              placeholder="e.g. Rivers"
              className="form-control"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="input-group">
            <label htmlFor="emp-email" className="input-label">Email Address *</label>
            <input
              id="emp-email"
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@company.com"
              className="form-control"
            />
          </div>
          <div className="input-group">
            <label htmlFor="emp-phone" className="input-label">Phone Number</label>
            <input
              id="emp-phone"
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 555-0199"
              className="form-control"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="input-group">
            <label htmlFor="emp-role" className="input-label">Job Title / Role *</label>
            <input
              id="emp-role"
              type="text"
              name="role"
              required
              value={formData.role}
              onChange={handleChange}
              placeholder="Software Engineer"
              className="form-control"
            />
          </div>
          <div className="input-group">
            <label htmlFor="emp-departmentName" className="input-label">Department *</label>
            <select
              id="emp-departmentName"
              name="departmentName"
              required
              value={formData.departmentName}
              onChange={handleChange}
              className="form-control"
            >
              <option value="" disabled>
                {departments.length === 0 ? 'Create a department first' : 'Select Department'}
              </option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="input-group">
            <label htmlFor="emp-salary" className="input-label">Annual Salary ($) *</label>
            <input
              id="emp-salary"
              type="number"
              name="salary"
              required
              min="0"
              step="500"
              value={formData.salary}
              onChange={handleChange}
              placeholder="85000"
              className="form-control"
            />
          </div>
          <div className="input-group">
            <label htmlFor="emp-status" className="input-label">Status</label>
            <select
              id="emp-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-control"
            >
              <option value="ACTIVE">Active</option>
              <option value="ON_LEAVE">On Leave</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {initialData ? 'Save Changes' : 'Create Employee'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
