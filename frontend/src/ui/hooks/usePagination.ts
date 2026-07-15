import { useMemo } from 'react';

interface UsePaginationOptions {
  total: number;
  page: number;
  pageSize: number;
  siblingCount?: number;
}

export function usePagination({ total, page, pageSize, siblingCount = 2 }: UsePaginationOptions) {
  const totalPages = Math.ceil(total / pageSize);

  const pageRange = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    const leftStart = Math.max(1, page - siblingCount);
    const leftEnd = Math.min(totalPages, page + siblingCount);

    if (leftStart > 2) {
      pages.push(1, 'ellipsis');
    } else {
      for (let i = 1; i < leftStart; i++) pages.push(i);
    }

    for (let i = leftStart; i <= leftEnd; i++) pages.push(i);

    if (leftEnd < totalPages - 1) {
      pages.push('ellipsis', totalPages);
    } else {
      for (let i = leftEnd + 1; i <= totalPages; i++) pages.push(i);
    }

    return pages;
  }, [totalPages, page, siblingCount]);

  return {
    totalPages,
    pageRange,
    hasPrev: page > 1,
    hasNext: page < totalPages,
    from: (page - 1) * pageSize + 1,
    to: Math.min(page * pageSize, total),
  };
}
