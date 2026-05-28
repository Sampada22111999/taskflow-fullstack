import React, { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import StatsBar from '../components/tasks/StatsBar';
import TaskCard from '../components/tasks/TaskCard';
import TaskModal from '../components/tasks/TaskModal';
import TaskFilters from '../components/tasks/TaskFilters';
import Pagination from '../components/ui/Pagination';

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks, pagination, loading, fetchTasks, clearCompleted, filters, setFilters } = useTasks();
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchTasks(filters);
    // eslint-disable-next-line
  }, [filters.status, filters.priority, filters.search, filters.page, filters.sortBy]);

  const handleFilterChange = (status) => {
    setActiveFilter(status);
    setFilters({ status, page: 1 });
  };

  const handleSearch = useCallback((search) => {
    setFilters({ search, page: 1 });
  }, [setFilters]);

  const handleAddTask = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handlePageChange = (page) => {
    setFilters({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="main-content">
        <TopBar
          onSearch={handleSearch}
          onAddTask={handleAddTask}
          onMenuToggle={() => setMobileMenuOpen(p => !p)}
        />

        <main style={{ padding: '28px 28px 48px' }}>
          {/* Greeting */}
          <div style={{ marginBottom: '28px' }}>
            <h1 style={{ fontSize: '1.75rem', fontFamily: "'Syne', sans-serif", marginBottom: '4px' }}>
              {getGreeting()}, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Here's your task overview for today.
            </p>
          </div>

          {/* Stats */}
          <StatsBar />

          {/* Filters */}
          <div style={{ marginTop: '32px', marginBottom: '20px' }}>
            <TaskFilters onClearCompleted={clearCompleted} />
          </div>

          {/* Tasks list */}
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ height: '104px', borderRadius: 'var(--radius-lg)' }}>
                  <div className="skeleton" style={{ height: '100%' }} />
                </div>
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <div className="card">
              <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <h3>No tasks found</h3>
                <p>{filters.search ? `No tasks match "${filters.search}"` : 'Create your first task to get started'}</p>
                {!filters.search && (
                  <button className="btn btn-primary" onClick={handleAddTask} style={{ marginTop: '8px' }}>
                    + Create Task
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {tasks.map(task => (
                <TaskCard key={task._id} task={task} onEdit={handleEditTask} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        </main>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        task={editingTask}
      />
    </div>
  );
}
