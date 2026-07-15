import { useMemo } from 'react';
import './style.css';

interface PaginationProps {
  total: number;
  page: number;
  pageSize?: number;
  onChange: (page: number) => void;
  siblingCount?: number;
}

export default function Pagination({
  total, page, pageSize = 10, onChange, siblingCount = 2,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);

  const pages = useMemo(() => {
    const result: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) result.push(i);
      return result;
    }

    const leftStart = Math.max(1, page - siblingCount);
    const leftEnd = Math.min(totalPages, page + siblingCount);

    if (leftStart > 2) result.push(1, 'ellipsis');
    else for (let i = 1; i < leftStart; i++) result.push(i);

    for (let i = leftStart; i <= leftEnd; i++) result.push(i);

    if (leftEnd < totalPages - 1) result.push('ellipsis', totalPages);
    else for (let i = leftEnd + 1; i <= totalPages; i++) result.push(i);

    return result;
  }, [totalPages, page, siblingCount]);

  if (totalPages <= 1) return null;

  return (
    <div className="ry-ui-pagination">
      <span className="ry-ui-pagination__info">共 {total} 条</span>
      <div className="ry-ui-pagination__btns">
        <button
          className="ry-ui-pagination__btn"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`e-${i}`} className="ry-ui-pagination__ellipsis">...</span>
          ) : (
            <button
              key={p}
              className={`ry-ui-pagination__btn ry-ui-pagination__num ${p === page ? 'active' : ''}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          className="ry-ui-pagination__btn"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
