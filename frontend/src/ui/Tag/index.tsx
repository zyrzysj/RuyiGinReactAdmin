import type { ReactNode } from 'react';
import './style.css';

export type TagColor = 'blue' | 'green' | 'gold' | 'red' | 'gray' | 'cyan' | 'purple';

interface TagProps {
  children: ReactNode;
  color?: TagColor;
  variant?: 'filled' | 'light' | 'dot';
  className?: string;
}

const COLOR_MAP: Record<TagColor, string> = {
  blue: 'ry-ui-tag--blue',
  green: 'ry-ui-tag--green',
  gold: 'ry-ui-tag--gold',
  red: 'ry-ui-tag--red',
  gray: 'ry-ui-tag--gray',
  cyan: 'ry-ui-tag--cyan',
  purple: 'ry-ui-tag--purple',
};

export default function Tag({
  children, color = 'gray', variant = 'light', className = '',
}: TagProps) {
  const cls = [
    'ry-ui-tag',
    COLOR_MAP[color],
    `ry-ui-tag--${variant}`,
    className,
  ].filter(Boolean).join(' ');

  if (variant === 'dot') {
    return (
      <span className={cls}>
        <span className="ry-ui-tag__dot" />
        <span className="ry-ui-tag__text">{children}</span>
      </span>
    );
  }

  return <span className={cls}><span className="ry-ui-tag__text">{children}</span></span>;
}

export function StatusDot({ status, label }: { status: 'success' | 'warning' | 'danger' | 'default'; label: string }) {
  return (
    <span className={`ry-ui-dot ry-ui-dot--${status}`}>
      <span className="ry-ui-dot__circle" />
      {label}
    </span>
  );
}
