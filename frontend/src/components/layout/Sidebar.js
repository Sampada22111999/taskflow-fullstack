import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../context/TaskContext';

export default function Sidebar({ activeFilter, onFilterChange, mobileOpen, onMobileClose }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { summary } = useTasks();

  const navItems = [
    { key: 'all', label: 'All Tasks', icon: '□', count: summary?.total },
    { key: 'pending', label: 'Pending', icon: '○', count: summary?.pending },
    { key: 'in-progress', label: 'In Progress', icon: '◑', count: summary?.inProgress },
    { key: 'completed', label: 'Completed', icon: '●', count: summary?.completed },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div onClick={onMobileClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99, display: 'none' }} className="mobile-overlay" />
      )}

      <aside style={{
        position: 'fixed',
        top: 0, left: 0,
        width: 'var(--sidebar-width)',
        height: '100vh',
        background: 'var(--bg-card)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        transition: 'transform var(--transition)',
      }}>
        {/* Logo */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'var(--accent)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: '1.1rem', fontWeight: 700,
              fontFamily: "'Syne', sans-serif",
            }}>T</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.01em' }}>
              TaskFlow
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 8px', marginBottom: '8px', fontFamily: "'Syne', sans-serif" }}>
            Tasks
          </div>
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => onFilterChange(item.key)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                cursor: 'pointer',
                background: activeFilter === item.key ? 'var(--accent-light)' : 'transparent',
                color: activeFilter === item.key ? 'var(--accent)' : 'var(--text-secondary)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem',
                fontWeight: activeFilter === item.key ? 600 : 400,
                transition: 'all var(--transition)',
                marginBottom: '2px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.85rem' }}>{item.icon}</span>
                {item.label}
              </div>
              {item.count !== undefined && (
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '1px 7px',
                  borderRadius: '100px',
                  background: activeFilter === item.key ? 'var(--accent)' : 'var(--bg-subtle)',
                  color: activeFilter === item.key ? 'white' : 'var(--text-tertiary)',
                }}>
                  {item.count ?? 0}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom area */}
        <div style={{ padding: '12px', borderTop: '1px solid var(--border)' }}>
          <button
            onClick={toggleTheme}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
              color: 'var(--text-secondary)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.9rem',
              transition: 'all var(--transition)',
              marginBottom: '4px',
            }}
          >
            <span>{isDark ? '☀️' : '🌙'}</span>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>

          {/* User profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', marginTop: '8px' }}>
            <div style={{
              width: '32px', height: '32px',
              borderRadius: '50%',
              background: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 700, fontSize: '0.85rem',
              flexShrink: 0,
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', truncate: 'true', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.email}
              </div>
            </div>
            <button
              onClick={logout}
              title="Sign out"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', fontSize: '1rem', flexShrink: 0, padding: '4px' }}
            >
              ↪
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
