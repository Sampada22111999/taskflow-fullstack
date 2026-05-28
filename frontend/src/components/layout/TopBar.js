import React from 'react';
import { useDebounce } from '../../hooks';
import { useEffect, useState } from 'react';

export default function TopBar({ onSearch, onAddTask, onMenuToggle }) {
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  return (
    <header style={{
      height: 'var(--topbar-height)',
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Mobile menu button */}
      <button
        className="btn-icon"
        onClick={onMenuToggle}
        style={{ display: 'none' }}
        id="mobile-menu-btn"
      >
        ☰
      </button>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: '480px', position: 'relative' }}>
        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>🔍</span>
        <input
          type="text"
          className="form-input"
          placeholder="Search tasks..."
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          style={{ paddingLeft: '36px', height: '38px', fontSize: '0.9rem' }}
        />
        {searchInput && (
          <button
            onClick={() => setSearchInput('')}
            style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', fontSize: '1.1rem' }}
          >×</button>
        )}
      </div>

      <div style={{ flex: 1 }} />

      {/* Add task button */}
      <button className="btn btn-primary" onClick={onAddTask}>
        <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>+</span>
        New Task
      </button>
    </header>
  );
}
