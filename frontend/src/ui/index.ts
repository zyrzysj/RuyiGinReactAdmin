/* ============================================================
   RuyiGin UI — 统一导出入口
   Tree-shakable: 只导入你使用的组件
   ============================================================ */

// ── Layout / Primitives ──
export { default as Card } from './Card';

// ── Actions ──
export { default as Button } from './Button';
export type { ButtonVariant, ButtonSize } from './Button';

// ── Data Display ──
export { default as Tag, StatusDot } from './Tag';
export type { TagColor } from './Tag';
export { default as Table } from './Table';
export type { TableColumn } from './Table';
export { default as Empty } from './Empty';

// ── Feedback ──
export { default as Spinner, LoadingOverlay } from './Loading';
export { default as Modal } from './Modal';

// ── Data Entry ──
export { default as SearchField } from './SearchField';

// ── Navigation ──
export { default as Pagination } from './Pagination';

// ── Hooks ──
export { useDebounce, usePagination, useSelection } from './hooks';

/* ============================================================
   样式导入说明：使用 UI 组件时，样式随组件自动引入
   也可在 main.tsx 中统一导入：
   import './ui/Button/style.css';
   import './ui/Table/style.css';
   ...
   ============================================================ */
