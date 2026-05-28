import React, { useState } from 'react';
import { format, isAfter, parseISO } from 'date-fns';
import { useTasks } from '../../context/TaskContext';

const PRIORITY_CONFIG = {
  high: { label: 'High', class: 'badge-high' },
  medium: { label: 'Medium', class: 'badge-medium' },
  low: { label: 'Low', class: 'badge-low' },
};

const STATUS_CONFIG = {
  pending: { label: 'Pending', class: 'badge-pending' },
  'in-progress': { label: 'In Progress', class: 'badge-in-progress' },
  completed: { label: 'Completed', class: 'badge-completed' },
};

export default function TaskCard({ task, onEdit }) {
  const { toggleTask, deleteTask } = useTasks();
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  const isOverdue = task.dueDate && task.status !== 'completed' && isAfter(new Date(), parseISO(task.dueDate));
  const isCompleted = task.status === 'completed';

  const handleToggle = async (e) => {
    e.stopPropagation();
    setToggling(true);
    await toggleTask(task._id);
    setToggling(false);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this task?')) return;
    setDeleting(true);
    await deleteTask(task._id);
    setDeleting(false);
  };

  return (
    <div
      className="card"
      style={{
        opacity: deleting ? 0.5 : 1,
        transition: 'all var(--transition)',
        cursor: 'pointer',
        borderLeft: `3px solid ${isCompleted ? 'var(--status-completed)' : isOverdue ? 'var(--danger)' : 'transparent'}`,
      }}
      onClick={() => onEdit(task)}
    >
      <div className="card-body" style={{ padding: '16px 20px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          {/* Checkbox */}
          <button
            onClick={handleToggle}
            disabled={toggling}
            style={{
              width: '20px', height: '20px',
              borderRadius: '50%',
              border: `2px solid ${isCompleted ? 'var(--status-completed)' : 'var(--border)'}`,
              background: isCompleted ? 'var(--status-completed)' : 'transparent',
              cursor: 'pointer',
              flexShrink: 0,
              marginTop: '2px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all var(--transition)',
              color: 'white',
              fontSize: '10px',
            }}
          >
            {isCompleted && '✓'}
          </button>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
              <h4 style={{
                fontSize: '0.9375rem',
                fontWeight: 600,
                color: isCompleted ? 'var(--text-tertiary)' : 'var(--text-primary)',
                textDecoration: isCompleted ? 'line-through' : 'none',
                fontFamily: "'Syne', sans-serif",
                lineHeight: 1.3,
              }}>
                {task.title}
              </h4>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                <button
                  className="btn-icon btn-sm"
                  onClick={() => onEdit(task)}
                  title="Edit"
                  style={{ fontSize: '0.8rem' }}
                >✏</button>
                <button
                  className="btn-icon btn-sm"
                  onClick={handleDelete}
                  disabled={deleting}
                  title="Delete"
                  style={{ fontSize: '0.8rem', color: 'var(--danger)' }}
                >🗑</button>
              </div>
            </div>

            {/* Description */}
            {task.description && (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {task.description}
              </p>
            )}

            {/* Footer: badges + due date */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              <span className={`badge ${STATUS_CONFIG[task.status]?.class}`}>
                {STATUS_CONFIG[task.status]?.label}
              </span>
              <span className={`badge ${PRIORITY_CONFIG[task.priority]?.class}`}>
                {PRIORITY_CONFIG[task.priority]?.label}
              </span>

              {task.dueDate && (
                <span style={{
                  fontSize: '0.75rem',
                  color: isOverdue ? 'var(--danger)' : 'var(--text-tertiary)',
                  display: 'flex', alignItems: 'center', gap: '3px',
                  marginLeft: 'auto',
                }}>
                  {isOverdue ? '⚠ ' : '📅 '}
                  {format(parseISO(task.dueDate), 'MMM d, yyyy')}
                </span>
              )}
            </div>

            {/* Tags */}
            {task.tags?.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                {task.tags.map(tag => (
                  <span key={tag} style={{ fontSize: '0.72rem', padding: '2px 8px', borderRadius: '100px', background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
