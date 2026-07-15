import './Header.css';

export default function Header() {
  const now = new Date();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 星期${weekdays[now.getDay()]}`;

  return (
    <header className="ry-header">
      <div className="ry-header-left">
        <div className="ry-logo">
          <svg className="ry-logo-icon" viewBox="0 0 32 32" width="28" height="28">
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b6df7" />
                <stop offset="100%" stopColor="#4a9eff" />
              </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="14" fill="none" stroke="url(#logoGradient)" strokeWidth="2" />
            <path d="M16 6 L16 26 M8 12 L24 12 M8 20 L24 20" stroke="#6b4af0" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3" fill="#00d4aa" />
          </svg>
          <span className="ry-logo-text">如意管理</span>
        </div>
      </div>

      <div className="ry-header-center">
        <div className="ry-search-box">
          <svg className="ry-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="搜索功能、订单、用户..." className="ry-search-input" />
          <span className="ry-search-shortcut">⌘K</span>
        </div>
      </div>

      <div className="ry-header-right">
        <span className="ry-header-date">{dateStr}</span>
        <div className="ry-header-notification">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="ry-notification-dot"></span>
        </div>
        <div className="ry-header-avatar">
          <span className="ry-avatar-text">管</span>
        </div>
      </div>
    </header>
  );
}
