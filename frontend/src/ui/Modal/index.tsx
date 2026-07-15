import { useEffect, useCallback, type ReactNode } from 'react';
import Button from '../Button';
import './style.css';

interface ModalProps {
  open: boolean;
  title?: ReactNode;
  children: ReactNode;
  onClose: () => void;
  onOk?: () => void;
  okText?: string;
  cancelText?: string;
  okDisabled?: boolean;
  okLoading?: boolean;
  footer?: ReactNode;
  width?: number | string;
  closable?: boolean;
}

export default function Modal({
  open, title, children, onClose,
  onOk, okText = '确认', cancelText = '取消',
  okDisabled = false, okLoading = false,
  footer, width = 520, closable = true,
}: ModalProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' && closable) onClose();
  }, [closable, onClose]);

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div className="ry-ui-modal-overlay" onClick={closable ? onClose : undefined}>
      <div
        className="ry-ui-modal ry-anim-scale-in"
        style={{ maxWidth: typeof width === 'number' ? `${width}px` : width }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="ry-ui-modal__header">
          <h3 className="ry-ui-modal__title">{title || '提示'}</h3>
          {closable && (
            <button className="ry-ui-modal__close" onClick={onClose} aria-label="关闭">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        {/* Body */}
        <div className="ry-ui-modal__body">{children}</div>

        {/* Footer */}
        <div className="ry-ui-modal__footer">
          {footer !== undefined ? footer : (
            <>
              <Button onClick={onClose}>{cancelText}</Button>
              {onOk && (
                <Button variant="primary" onClick={onOk} disabled={okDisabled} loading={okLoading}>
                  {okText}
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
