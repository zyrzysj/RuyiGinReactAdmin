import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './style.css';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'glass';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  ...rest
}: ButtonProps) {
  const cls = [
    'ry-ui-btn',
    `ry-ui-btn--${variant}`,
    `ry-ui-btn--${size}`,
    loading ? 'ry-ui-btn--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={cls} disabled={disabled || loading} {...rest}>
      {loading && <span className="ry-ui-btn__spinner"><i /></span>}
      {!loading && icon && <span className="ry-ui-btn__icon">{icon}</span>}
      {children && <span className="ry-ui-btn__text">{children}</span>}
    </button>
  );
}
