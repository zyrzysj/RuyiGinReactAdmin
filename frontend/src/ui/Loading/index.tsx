import './style.css';

interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: string;
  label?: string;
}

export default function Spinner({ size = 'md', color, label }: SpinnerProps) {
  return (
    <span
      className={`ry-ui-spinner ry-ui-spinner--${size}`}
      style={color ? { borderTopColor: color, borderRightColor: color } : undefined}
      role="status"
    >
      {label && <span className="ry-visually-hidden">{label}</span>}
    </span>
  );
}

export function LoadingOverlay({ tip = '加载中...' }: { tip?: string }) {
  return (
    <div className="ry-ui-loading-overlay">
      <div className="ry-ui-loading-inner">
        <Spinner size="lg" />
        <span className="ry-ui-loading-text">{tip}</span>
      </div>
    </div>
  );
}
