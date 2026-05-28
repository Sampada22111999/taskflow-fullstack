import React from 'react';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, total, limit } = pagination;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) {
    pages.push(i);
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Showing {start}–{end} of {total} tasks
      </span>

      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >← Prev</button>

        {pages[0] > 1 && (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => onPageChange(1)}>1</button>
            {pages[0] > 2 && <span style={{ color: 'var(--text-tertiary)' }}>…</span>}
          </>
        )}

        {pages.map(p => (
          <button
            key={p}
            className={`btn btn-sm ${p === page ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => onPageChange(p)}
          >{p}</button>
        ))}

        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && <span style={{ color: 'var(--text-tertiary)' }}>…</span>}
            <button className="btn btn-ghost btn-sm" onClick={() => onPageChange(totalPages)}>{totalPages}</button>
          </>
        )}

        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >Next →</button>
      </div>
    </div>
  );
}
