import React from 'react';
import { useTasks } from '../../context/TaskContext';

export default function TaskFilters({ onClearCompleted }) {
  const { filters, setFilters, summary } = useTasks();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
      {/* Priority filter */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <select
          className="form-select"
          value={filters.priority}
          onChange={e => setFilters({ priority: e.target.value })}
          style={{ height: '36px', fontSize: '0.85rem', paddingTop: '0', paddingBottom: '0', minWidth: '130px' }}
        >
          <option value="">All Priorities</option>
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
      </div>

      {/* Sort */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <select
          className="form-select"
          value={filters.sortBy}
          onChange={e => setFilters({ sortBy: e.target.value })}
          style={{ height: '36px', fontSize: '0.85rem', paddingTop: '0', paddingBottom: '0', minWidth: '140px' }}
        >
          <option value="createdAt">Sort: Newest</option>
          <option value="dueDate">Sort: Due Date</option>
          <option value="title">Sort: Title</option>
          <option value="priority">Sort: Priority</option>
        </select>
      </div>

      <div style={{ flex: 1 }} />

      {/* Clear completed */}
      {summary?.completed > 0 && (
        <button
          className="btn btn-secondary btn-sm"
          onClick={onClearCompleted}
          style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
        >
          Clear {summary.completed} completed
        </button>
      )}
    </div>
  );
}
