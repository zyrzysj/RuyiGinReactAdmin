import { useState, useEffect } from 'react';
import { analyticsService } from '../services/api';
import type { AnalyticsOverview, TrendItem, TrafficSource, TopProduct } from '../types';
import './Analytics.css';

function TrendChart({ data }: { data: TrendItem[] }) {
  const maxVal = Math.max(...data.map((d) => d.revenue));
  return (
    <div className="ry-trend-chart">
      {data.map((item) => (
        <div key={item.date} className="ry-trend-bar-item">
          <span className="ry-trend-bar-label">{item.date.slice(5)}</span>
          <div className="ry-trend-bar-track">
            <div className="ry-trend-bar" style={{ height: `${(item.revenue / maxVal) * 100}%` }} />
          </div>
          <span className="ry-trend-bar-value">¥{(item.revenue / 10000).toFixed(1)}w</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ sources }: { sources: TrafficSource[] }) {
  const total = sources.reduce((s, i) => s + i.percentage, 0);
  let cumulative = 0;
  const segments = sources.map((s) => {
    const start = cumulative;
    cumulative += s.percentage;
    return { ...s, start, end: cumulative };
  });

  return (
    <div className="ry-donut-wrapper">
      <svg viewBox="0 0 100 100" className="ry-donut-svg">
        {segments.map((seg) => {
          const r = 38;
          const cx = 50, cy = 50;
          const startAngle = (seg.start / total) * 360 - 90;
          const endAngle = (seg.end / total) * 360 - 90;
          const x1 = cx + r * Math.cos((startAngle * Math.PI) / 180);
          const y1 = cy + r * Math.sin((startAngle * Math.PI) / 180);
          const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
          const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
          const large = seg.end - seg.start > 50 ? 1 : 0;
          return (
            <path
              key={seg.source}
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`}
              fill={seg.color}
              opacity="0.85"
            />
          );
        })}
        <circle cx="50" cy="50" r="22" fill="var(--ry-bg-card)" />
      </svg>
      <div className="ry-donut-center">
        <span className="ry-donut-center-value">{sources[0]?.percentage}%</span>
        <span className="ry-donut-center-label">主要来源</span>
      </div>
    </div>
  );
}

function StatCard({ title, value, growth, color }: { title: string; value: string; growth: number; color: string }) {
  return (
    <div className="ry-analytics-stat-card" style={{ '--stat-accent': color } as React.CSSProperties}>
      <div className="ry-analytics-stat-indicator" />
      <span className="ry-analytics-stat-title">{title}</span>
      <span className="ry-analytics-stat-value">{value}</span>
      <span className={`ry-analytics-stat-growth ${growth >= 0 ? 'up' : 'down'}`}>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5">
          {growth >= 0 ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
        </svg>
        {Math.abs(growth)}%
      </span>
    </div>
  );
}

export default function Analytics() {
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [sources, setSources] = useState<TrafficSource[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [ov, tr, src, top] = await Promise.all([
          analyticsService.getOverview(),
          analyticsService.getTrends(),
          analyticsService.getTrafficSources(),
          analyticsService.getTopProducts(),
        ]);
        setOverview(ov);
        setTrends(tr);
        setSources(src);
        setTopProducts(top);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return <div className="ry-page ry-analytics"><div className="ry-loading" style={{ padding: 80, textAlign: 'center' }}>加载中...</div></div>;
  }

  return (
    <div className="ry-page ry-analytics">
      <div className="ry-page-header">
        <h2 className="ry-page-title">数据分析</h2>
      </div>

      {/* 概览卡片 */}
      <div className="ry-analytics-stats">
        <StatCard title="总收入" value={`¥${(overview?.revenue.total ?? 0).toLocaleString()}`} growth={overview?.revenue.growth ?? 0} color="#4a9eff" />
        <StatCard title="总用户" value={(overview?.users.total ?? 0).toLocaleString()} growth={overview?.users.growth ?? 0} color="#22a67e" />
        <StatCard title="总订单" value={(overview?.orders.total ?? 0).toLocaleString()} growth={overview?.orders.growth ?? 0} color="#c9a84c" />
        <StatCard title="转化率" value={`${overview?.conversionRate.value ?? 0}%`} growth={overview?.conversionRate.growth ?? 0} color="#e6a23c" />
      </div>

      <div className="ry-analytics-grid">
        {/* 营收趋势 */}
        <div className="ry-card">
          <div className="ry-card-header">
            <h3 className="ry-card-title">营收趋势</h3>
          </div>
          <div className="ry-card-body">
            <TrendChart data={trends} />
          </div>
        </div>

        {/* 流量来源 */}
        <div className="ry-card">
          <div className="ry-card-header">
            <h3 className="ry-card-title">流量来源</h3>
          </div>
          <div className="ry-card-body">
            <DonutChart sources={sources} />
            <div className="ry-source-legend">
              {sources.map((s) => (
                <div key={s.source} className="ry-source-item">
                  <span className="ry-source-dot" style={{ background: s.color }} />
                  <span className="ry-source-name">{s.source}</span>
                  <span className="ry-source-pct">{s.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 热门产品 */}
      <div className="ry-card">
        <div className="ry-card-header">
          <h3 className="ry-card-title">热门产品 Top 5</h3>
        </div>
        <div className="ry-card-body">
          <table className="ry-table">
            <thead>
              <tr>
                <th>排名</th>
                <th>产品名称</th>
                <th>销量</th>
                <th>营收</th>
                <th>增长</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={p.id}>
                  <td>
                    <span className={`ry-rank-num ${i < 3 ? 'top' : ''}`}>{i + 1}</span>
                  </td>
                  <td>{p.name}</td>
                  <td>{p.sales.toLocaleString()}</td>
                  <td className="ry-amount">¥{p.revenue.toLocaleString()}</td>
                  <td>
                    <span className={`ry-growth-tag ${p.growth >= 0 ? 'up' : 'down'}`}>
                      {p.growth >= 0 ? '+' : ''}{p.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
