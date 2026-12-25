import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/Modal';

export const DepartmentFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: ''
  });

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      setFormData({
        name: initialData.name || '',
        code: initialData.code || '',
        description: initialData.description || ''
      });
    } else {
      setFormData({
        name: '',
        code: '',
        description: ''
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'code' ? value.toUpperCase() : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
      description: formData.description.trim()
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Department' : 'Create New Department'}
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div className="input-group">
          <label htmlFor="dept-name" className="input-label">Department Name *</label>
          <input
            id="dept-name"
            type="text"
            name="name"
            required
            autoFocus
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Engineering"
            className="form-control"
          />
        </div>

        <div className="input-group">
          <label htmlFor="dept-code" className="input-label">Department Code *</label>
          <input
            id="dept-code"
            type="text"
            name="code"
            required
            value={formData.code}
            onChange={handleChange}
            placeholder="e.g. ENG"
            className="form-control"
            style={{ textTransform: 'uppercase' }}
          />
        </div>

        <div className="input-group">
          <label htmlFor="dept-description" className="input-label">Description</label>
          <textarea
            id="dept-description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief overview of department functions..."
            className="form-control"
          ></textarea>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {initialData ? 'Update Department' : 'Create Department'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
