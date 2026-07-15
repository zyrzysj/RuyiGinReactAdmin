import type { ReactNode } from 'react';
import './style.css';

interface EmptyProps {
  description?: ReactNode;
  image?: ReactNode;
  action?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export default function Empty({
  description = '暂无数据',
  image,
  action,
  size = 'md',
}: EmptyProps) {
  return (
    <div className={`ry-ui-empty ry-ui-empty--${size}`}>
      <div className="ry-ui-empty__image">
        {image || (
          <svg viewBox="0 0 80 80" width={size === 'sm' ? 48 : 64} height={size === 'sm' ? 48 : 64} fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="10" y="20" width="60" height="50" rx="4" stroke="var(--ry-gray-300)" />
            <line x1="20" y1="34" x2="60" y2="34" stroke="var(--ry-gray-300)" />
            <line x1="20" y1="44" x2="50" y2="44" stroke="var(--ry-gray-200)" />
            <line x1="20" y1="52" x2="45" y2="52" stroke="var(--ry-gray-200)" />
            <circle cx="60" cy="60" r="14" fill="var(--ry-gray-100)" stroke="var(--ry-gray-300)" />
            <line x1="60" y1="54" x2="60" y2="66" stroke="var(--ry-gray-400)" strokeWidth="2" strokeLinecap="round" />
            <line x1="54" y1="60" x2="66" y2="60" stroke="var(--ry-gray-400)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <p className="ry-ui-empty__desc">{description}</p>
      {action && <div className="ry-ui-empty__action">{action}</div>}
    </div>
  );
}
