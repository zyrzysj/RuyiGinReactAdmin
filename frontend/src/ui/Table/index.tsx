import type { ReactNode, HTMLAttributes } from 'react';
import Empty from '../Empty';
import Spinner from '../Loading';
import './style.css';

export interface TableColumn<T> {
  key: string;
  title: string;
  render?: (record: T, index: number) => ReactNode;
  width?: number | string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

interface TableProps<T> extends HTMLAttributes<HTMLTableElement> {
  columns: TableColumn<T>[];
  dataSource: T[];
  rowKey: keyof T | ((record: T) => string);
  loading?: boolean;
  variant?: 'default' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  selectedIds?: Set<string>;
  onSelectionChange?: (ids: Set<string>) => void;
  actions?: (record: T) => ReactNode;
  emptyText?: string;
}

export default function Table<T extends Record<string, unknown>>({
  columns, dataSource, rowKey, loading = false,
  variant = 'default', size = 'md',
  selectedIds, onSelectionChange, actions,
  emptyText = '暂无数据', className = '', ...rest
}: TableProps<T>) {

  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === 'function') return rowKey(record);
    return String(record[rowKey] ?? index);
  };

  const cls = [
    'ry-ui-table-wrapper',
    `ry-ui-table--${variant}`,
    `ry-ui-table--${size}`,
    loading ? 'ry-ui-table--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} {...rest}>
      <table className="ry-ui-table">
        <thead>
          <tr>
            {onSelectionChange && (
              <th className="ry-ui-table__cell ry-ui-table__check" style={{ width: 40 }}>
                <input
                  type="checkbox"
                  checked={dataSource.length > 0 && selectedIds?.size === dataSource.length}
                  onChange={() => {
                    if (selectedIds?.size === dataSource.length) {
                      onSelectionChange(new Set());
                    } else {
                      onSelectionChange(new Set(dataSource.map((r, i) => getRowKey(r, i))));
                    }
                  }}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`ry-ui-table__cell ${col.className || ''}`}
                style={{
                  width: col.width,
                  textAlign: col.align || 'left',
                }}
              >
                {col.title}
              </th>
            ))}
            {actions && <th className="ry-ui-table__cell ry-ui-table__actions" style={{ width: 100 }}>操作</th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (onSelectionChange ? 1 : 0) + (actions ? 1 : 0)}>
                <div className="ry-ui-table__loading">
                  <Spinner />
                  <span>加载中...</span>
                </div>
              </td>
            </tr>
          ) : dataSource.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (onSelectionChange ? 1 : 0) + (actions ? 1 : 0)}>
                <Empty description={emptyText} />
              </td>
            </tr>
          ) : dataSource.map((record, index) => {
            const key = getRowKey(record, index);
            return (
              <tr key={key} className={selectedIds?.has(key) ? 'ry-ui-table__row--selected' : ''}>
                {onSelectionChange && (
                  <td className="ry-ui-table__cell ry-ui-table__check">
                    <input
                      type="checkbox"
                      checked={selectedIds?.has(key) || false}
                      onChange={() => {
                        const next = new Set(selectedIds);
                        if (next.has(key)) next.delete(key);
                        else next.add(key);
                        onSelectionChange(next);
                      }}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`ry-ui-table__cell ${col.className || ''}`}
                    style={{ textAlign: col.align || 'left' }}
                  >
                    {col.render ? col.render(record, index) : String(record[col.key] ?? '')}
                  </td>
                ))}
                {actions && (
                  <td className="ry-ui-table__cell ry-ui-table__actions">
                    <div className="ry-ui-table__action-group">
                      {actions(record)}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
