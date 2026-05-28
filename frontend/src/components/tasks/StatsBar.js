import React from 'react';
import { useTasks } from '../../context/TaskContext';

const StatCard = ({ label, value, icon, color, bg }) => (
  <div className="card" style={{ flex: 1, minWidth: '140px' }}>
    <div className="card-body" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-tertiary)', marginBottom: '8px', fontFamily: "'Syne', sans-serif" }}>
            {label}
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>
            {value ?? '—'}
          </div>
        </div>
        <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
          {icon}
        </div>
      </div>
    </div>
  </div>
);

export default function StatsBar() {
  const { summary, loading } = useTasks();

  const stats = [
    { label: 'Total Tasks', value: summary?.total, icon: '□', color: 'var(--text-secondary)', bg: 'var(--bg-subtle)' },
    { label: 'Pending', value: summary?.pending, icon: '○', color: 'var(--status-pending)', bg: 'var(--status-pending-bg)' },
    { label: 'In Progress', value: summary?.inProgress, icon: '◑', color: 'var(--status-progress)', bg: 'var(--status-progress-bg)' },
    { label: 'Completed', value: summary?.completed, icon: '●', color: 'var(--status-completed)', bg: 'var(--status-completed-bg)' },
  ];

  if (loading && !summary) {
    return (
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ flex: 1, minWidth: '140px', height: '88px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div className="skeleton" style={{ height: '100%' }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      {stats.map(s => <StatCard key={s.label} {...s} />)}
    </div>
  );
}
