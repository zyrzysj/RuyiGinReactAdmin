import type { ReactNode, HTMLAttributes } from 'react';
import './style.css';

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  subtitle?: string;
  extra?: ReactNode;
  variant?: 'default' | 'glass' | 'glass-dark';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export default function Card({
  title, subtitle, extra,
  variant = 'default',
  padding = 'md',
  children,
  className = '',
  ...rest
}: CardProps) {
  const cls = [
    'ry-ui-card',
    `ry-ui-card--${variant}`,
    `ry-ui-card--pad-${padding}`,
    variant === 'glass' ? 'ry-glass' : '',
    variant === 'glass-dark' ? 'ry-glass-dark' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} {...rest}>
      {(title || extra) && (
        <div className="ry-ui-card__header">
          <div className="ry-ui-card__head-left">
            {title && <h3 className="ry-ui-card__title">{title}</h3>}
            {subtitle && <span className="ry-ui-card__subtitle">{subtitle}</span>}
          </div>
          {extra && <div className="ry-ui-card__extra">{extra}</div>}
        </div>
      )}
      <div className="ry-ui-card__body">{children}</div>
    </div>
  );
}
