import { useState, useEffect, useCallback } from 'react';
import { orderService } from '../services/api';
import type { Order, OrderStatus } from '../types';
import './Orders.css';

const STATUS_MAP: Record<OrderStatus, { label: string; className: string }> = {
  completed: { label: '已完成', className: 'status-completed' },
  processing: { label: '处理中', className: 'status-processing' },
  pending: { label: '待处理', className: 'status-pending' },
  cancelled: { label: '已取消', className: 'status-cancelled' },
  refunding: { label: '退款中', className: 'status-refunding' },
};

const PAYMENT_MAP: Record<string, string> = {
  alipay: '支付宝', wechat: '微信支付', card: '银行卡', transfer: '银行转账',
};

const STATUS_OPTIONS: { value: OrderStatus | ''; label: string }[] = [
  { value: '', label: '全部状态' },
  { value: 'pending', label: '待处理' },
  { value: 'processing', label: '处理中' },
  { value: 'completed', label: '已完成' },
  { value: 'cancelled', label: '已取消' },
  { value: 'refunding', label: '退款中' },
];

export default function Orders() {
  const [list, setList] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('');
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState<Order | null>(null);
  const pageSize = 10;

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await orderService.getList({
        page, pageSize, keyword,
        ...(statusFilter && { status: statusFilter }),
      });
      setList(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }, [page, keyword, statusFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const [searchInput, setSearchInput] = useState('');
  useEffect(() => {
    const t = setTimeout(() => { setKeyword(searchInput); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const totalPages = Math.ceil(total / pageSize);

  const formatAmount = (n: number) => `¥${n.toLocaleString()}`;

  return (
    <div className="ry-page ry-orders">
      <div className="ry-page-header">
        <h2 className="ry-page-title">订单管理</h2>
        <span className="ry-page-subtitle">共 {total} 笔订单</span>
      </div>

      {/* 筛选 */}
      <div className="ry-toolbar">
        <div className="ry-search-field">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="搜索订单号、客户、产品..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as OrderStatus | ''); setPage(1); }}>
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* 统计标签 */}
      <div className="ry-order-stats">
        {[
          { label: '待处理', count: list.filter((o) => o.status === 'pending').length, color: 'var(--ry-warning)' },
          { label: '处理中', count: list.filter((o) => o.status === 'processing').length, color: 'var(--ry-primary-light)' },
          { label: '已完成', count: list.filter((o) => o.status === 'completed').length, color: 'var(--ry-success)' },
          { label: '退款中', count: list.filter((o) => o.status === 'refunding').length, color: 'var(--ry-danger)' },
        ].map((s) => (
          <div key={s.label} className="ry-order-stat-item" style={{ '--stat-color': s.color } as React.CSSProperties}>
            <span className="ry-order-stat-count">{s.count}</span>
            <span className="ry-order-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* 表格 */}
      <div className="ry-card">
        <div className="ry-table-wrapper">
          <table className="ry-table">
            <thead>
              <tr>
                <th>订单号</th>
                <th>客户</th>
                <th>产品</th>
                <th>分类</th>
                <th>金额</th>
                <th>数量</th>
                <th>支付方式</th>
                <th>状态</th>
                <th>下单时间</th>
                <th style={{ width: 60 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={10} className="ry-table-empty">加载中...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan={10} className="ry-table-empty">暂无数据</td></tr>
              ) : list.map((order) => {
                const s = STATUS_MAP[order.status];
                return (
                  <tr key={order.id}>
                    <td><span className="ry-order-id">{order.id}</span></td>
                    <td>
                      <div className="ry-order-customer">
                        <span className="ry-order-customer-name">{order.customer}</span>
                        <span className="ry-order-contact">{order.contact}</span>
                      </div>
                    </td>
                    <td>{order.product}</td>
                    <td>{order.category}</td>
                    <td className="ry-amount">{formatAmount(order.amount)}</td>
                    <td>{order.quantity}</td>
                    <td><span className="ry-payment-tag">{PAYMENT_MAP[order.paymentMethod] || order.paymentMethod}</span></td>
                    <td><span className={`ry-status-tag ${s.className}`}>{s.label}</span></td>
                    <td className="ry-date">{order.createTime}</td>
                    <td>
                      <button className="ry-action-btn" title="查看详情" onClick={() => setDetail(order)}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 分页 */}
      <div className="ry-pagination">
        <span className="ry-pagination-info">共 {total} 条</span>
        <div className="ry-pagination-btns">
          <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>上一页</button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const start = Math.max(1, Math.min(page - 2, totalPages - 4));
            const p = start + i;
            if (p > totalPages) return null;
            return <button key={p} className={p === page ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>;
          })}
          <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>下一页</button>
        </div>
      </div>

      {/* 详情弹窗 */}
      {detail && (
        <div className="ry-modal-overlay" onClick={() => setDetail(null)}>
          <div className="ry-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ry-modal-header">
              <h3>订单详情 - {detail.id}</h3>
              <button className="ry-modal-close" onClick={() => setDetail(null)}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="ry-modal-body">
              <div className="ry-detail-grid">
                <div className="ry-detail-item">
                  <span className="ry-detail-label">客户名称</span>
                  <span className="ry-detail-value">{detail.customer}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">联系人</span>
                  <span className="ry-detail-value">{detail.contact}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">产品名称</span>
                  <span className="ry-detail-value">{detail.product}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">产品分类</span>
                  <span className="ry-detail-value">{detail.category}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">订单金额</span>
                  <span className="ry-detail-value" style={{ fontWeight: 700, color: 'var(--ry-primary-dark)' }}>{formatAmount(detail.amount)}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">数量</span>
                  <span className="ry-detail-value">{detail.quantity}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">支付方式</span>
                  <span className="ry-detail-value">{PAYMENT_MAP[detail.paymentMethod] || detail.paymentMethod}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">订单状态</span>
                  <span className={`ry-status-tag ${STATUS_MAP[detail.status].className}`}>{STATUS_MAP[detail.status].label}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">下单时间</span>
                  <span className="ry-detail-value">{detail.createTime}</span>
                </div>
                <div className="ry-detail-item">
                  <span className="ry-detail-label">支付时间</span>
                  <span className="ry-detail-value">{detail.payTime || '-'}</span>
                </div>
                <div className="ry-detail-item" style={{ gridColumn: '1 / -1' }}>
                  <span className="ry-detail-label">收货地址</span>
                  <span className="ry-detail-value">{detail.address}</span>
                </div>
                {detail.remark && (
                  <div className="ry-detail-item" style={{ gridColumn: '1 / -1' }}>
                    <span className="ry-detail-label">备注</span>
                    <span className="ry-detail-value">{detail.remark}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="ry-modal-footer">
              <button className="ry-btn" onClick={() => setDetail(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
