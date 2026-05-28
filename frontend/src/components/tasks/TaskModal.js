import React, { useState, useEffect } from 'react';
import { useTasks } from '../../context/TaskContext';
import { format } from 'date-fns';

const defaultForm = { title: '', description: '', status: 'pending', priority: 'medium', dueDate: '', tags: '' };

const validate = (v) => {
  const e = {};
  if (!v.title || v.title.trim().length < 3) e.title = 'Title must be at least 3 characters';
  if (v.description && v.description.length > 500) e.description = 'Max 500 characters';
  return e;
};

export default function TaskModal({ isOpen, onClose, task }) {
  const { createTask, updateTask } = useTasks();
  const [values, setValues] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(task?._id);

  useEffect(() => {
    if (task) {
      setValues({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '',
        tags: task.tags?.join(', ') || '',
      });
    } else {
      setValues(defaultForm);
    }
    setErrors({});
  }, [task, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    const payload = {
      ...values,
      dueDate: values.dueDate || null,
      tags: values.tags ? values.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    };
    const result = isEditing ? await updateTask(task._id, payload) : await createTask(payload);
    setLoading(false);
    if (result.success) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.2rem' }}>
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h3>
          <button className="btn-icon" onClick={onClose} style={{ fontSize: '1.2rem' }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Title */}
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                name="title"
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="What needs to be done?"
                value={values.title}
                onChange={handleChange}
                autoFocus
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                placeholder="Add details..."
                value={values.description}
                onChange={handleChange}
                rows={3}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {errors.description && <span className="form-error">{errors.description}</span>}
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginLeft: 'auto' }}>{values.description.length}/500</span>
              </div>
            </div>

            {/* Status & Priority */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select name="status" className="form-select" value={values.status} onChange={handleChange}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select name="priority" className="form-select" value={values.priority} onChange={handleChange}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                name="dueDate"
                className="form-input"
                value={values.dueDate}
                onChange={handleChange}
              />
            </div>

            {/* Tags */}
            <div className="form-group">
              <label className="form-label">Tags</label>
              <input
                name="tags"
                className="form-input"
                placeholder="design, frontend, urgent (comma-separated)"
                value={values.tags}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <span className="spin" style={{ display: 'inline-block', width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
              ) : null}
              {loading ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
