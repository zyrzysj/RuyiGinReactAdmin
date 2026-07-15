import { useState, useCallback } from 'react';

export function useSelection<T extends { id: string }>(items: T[]) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggle = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedIds((prev) =>
      prev.size === items.length
        ? new Set()
        : new Set(items.map((i) => i.id))
    );
  }, [items]);

  const clear = useCallback(() => setSelectedIds(new Set()), []);

  return {
    selectedIds,
    isAllSelected: items.length > 0 && selectedIds.size === items.length,
    toggle,
    toggleAll,
    clear,
  };
}
