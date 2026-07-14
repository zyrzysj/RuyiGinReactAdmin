import { dashboardStats, recentOrders, chartData } from '../mock/data';
import './Dashboard.css';

function StatCard({ stat }: { stat: typeof dashboardStats[0] }) {
  return (
    <div className="ry-stat-card">
      <div className="ry-stat-header">
        <span className="ry-stat-label">{stat.label}</span>
        <span className={`ry-stat-change ${stat.changeType === 'up' ? 'up' : 'down'}`}>
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5">
            {stat.changeType === 'up'
              ? <polyline points="18 15 12 9 6 15" />
              : <polyline points="6 9 12 15 18 9" />
            }
          </svg>
          {stat.change}
        </span>
      </div>
      <div className="ry-stat-value">{stat.value}</div>
    </div>
  );
}

function StatusTag({ status }: { status: string }) {
  const statusMap: Record<string, { label: string; className: string }> = {
    completed: { label: '已完成', className: 'status-completed' },
    processing: { label: '处理中', className: 'status-processing' },
    pending: { label: '待处理', className: 'status-pending' },
    cancelled: { label: '已取消', className: 'status-cancelled' },
  };
  const s = statusMap[status] || { label: status, className: '' };
  return <span className={`ry-status-tag ${s.className}`}>{s.label}</span>;
}

const maxRevenue = Math.max(...chartData.map((d) => d.revenue));

export default function Dashboard() {
  return (
    <div className="ry-dashboard">
      {/* 欢迎横幅 */}
      <div className="ry-welcome-banner">
        <div className="ry-welcome-content">
          <h2 className="ry-welcome-title">吉祥如意，欢迎回来！</h2>
          <p className="ry-welcome-desc">今日共有 328 笔新订单，营收 ¥42,680，一切运转正常。</p>
        </div>
        <div className="ry-welcome-decoration">
          <svg viewBox="0 0 200 80" className="ry-welcome-svg">
            <text x="100" y="55" textAnchor="middle" fill="rgba(201,168,76,0.08)" fontSize="60" fontWeight="900" fontFamily="serif">如意</text>
          </svg>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="ry-stat-grid">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* 图表和数据区域 */}
      <div className="ry-dashboard-grid">
        {/* 营收趋势 */}
        <div className="ry-card ry-chart-card">
          <div className="ry-card-header">
            <h3 className="ry-card-title">营收趋势</h3>
            <div className="ry-card-actions">
              <span className="ry-card-action active">月</span>
              <span className="ry-card-action">季</span>
              <span className="ry-card-action">年</span>
            </div>
          </div>
          <div className="ry-chart-container">
            <div className="ry-bar-chart">
              {chartData.map((item) => (
                <div key={item.month} className="ry-bar-item">
                  <div className="ry-bar-wrapper">
                    <div
                      className="ry-bar"
                      style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                    >
                      <span className="ry-bar-tooltip">¥{item.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                  <span className="ry-bar-label">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="ry-card ry-quick-card">
          <div className="ry-card-header">
            <h3 className="ry-card-title">快捷操作</h3>
          </div>
          <div className="ry-quick-actions">
            {[
              { label: '新建订单', icon: 'add', color: '#2d6ecf' },
              { label: '添加用户', icon: 'user-plus', color: '#22a67e' },
              { label: '生成报表', icon: 'file', color: '#c9a84c' },
              { label: '系统配置', icon: 'settings', color: '#4a9eff' },
            ].map((action) => (
              <div key={action.label} className="ry-quick-action" style={{ '--action-color': action.color } as React.CSSProperties}>
                <div className="ry-quick-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {action.icon === 'add' && <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>}
                    {action.icon === 'user-plus' && <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>}
                    {action.icon === 'file' && <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>}
                    {action.icon === 'settings' && <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>}
                  </svg>
                </div>
                <span className="ry-quick-label">{action.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 最近订单 */}
      <div className="ry-card ry-table-card">
        <div className="ry-card-header">
          <h3 className="ry-card-title">最近订单</h3>
          <a href="#" className="ry-card-link">查看全部 &rarr;</a>
        </div>
        <div className="ry-table-wrapper">
          <table className="ry-table">
            <thead>
              <tr>
                <th>订单号</th>
                <th>客户</th>
                <th>产品</th>
                <th>金额</th>
                <th>状态</th>
                <th>时间</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td><span className="ry-order-id">{order.id}</span></td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td className="ry-amount">{order.amount}</td>
                  <td><StatusTag status={order.status} /></td>
                  <td className="ry-date">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
