import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/api';
import type { Product, ProductStatus } from '../types';
import './Products.css';

const STATUS_MAP: Record<ProductStatus, { label: string; className: string }> = {
  active: { label: '上架中', className: 'status-completed' },
  inactive: { label: '已下架', className: 'status-cancelled' },
  draft: { label: '草稿', className: 'status-pending' },
};

const STATUS_OPTIONS: { value: ProductStatus | ''; label: string }[] = [
  { value: '', label: '全部状态' },
  { value: 'active', label: '上架中' },
  { value: 'inactive', label: '已下架' },
  { value: 'draft', label: '草稿' },
];

export default function Products() {
  const [list, setList] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProductStatus | ''>('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const pageSize = 12;

  const fetchCategories = useCallback(async () => {
    const cats = await productService.getCategories();
    setCategories(cats);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productService.getList({
        page, pageSize, keyword,
        ...(statusFilter && { status: statusFilter }),
        ...(categoryFilter && { category: categoryFilter }),
      });
      setList(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }, [page, keyword, statusFilter, categoryFilter]);

  useEffect(() => { fetchData(); fetchCategories(); }, [fetchData, fetchCategories]);

  const [searchInput, setSearchInput] = useState('');
  useEffect(() => {
    const t = setTimeout(() => { setKeyword(searchInput); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="ry-page ry-products">
      <div className="ry-page-header">
        <h2 className="ry-page-title">产品管理</h2>
        <div className="ry-view-toggle">
          <button className={`ry-view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} title="卡片视图">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <button className={`ry-view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} title="列表视图">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* 筛选 */}
      <div className="ry-toolbar">
        <div className="ry-search-field">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="搜索产品名称、描述..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
          <option value="">全部分类</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as ProductStatus | ''); setPage(1); }}>
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* 卡片视图 */}
      {viewMode === 'grid' ? (
        <>
          <div className="ry-product-grid">
            {loading ? (
              <div className="ry-loading">加载中...</div>
            ) : list.length === 0 ? (
              <div className="ry-empty">暂无产品数据</div>
            ) : list.map((product) => (
              <div key={product.id} className="ry-product-card">
                <div className="ry-product-card-top">
                  <div className="ry-product-icon">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                  </div>
                  <span className={`ry-status-tag ${STATUS_MAP[product.status].className}`}>{STATUS_MAP[product.status].label}</span>
                </div>
                <h4 className="ry-product-card-name">{product.name}</h4>
                <p className="ry-product-card-desc">{product.description}</p>
                <div className="ry-product-card-meta">
                  <span className="ry-product-card-category">{product.category}</span>
                </div>
                <div className="ry-product-card-footer">
                  <span className="ry-product-card-price">¥{product.price.toLocaleString()}</span>
                  <span className="ry-product-card-sales">已售 {product.sales}</span>
                </div>
                {product.originalPrice && (
                  <span className="ry-product-card-original">原价 ¥{product.originalPrice.toLocaleString()}</span>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        /* 列表视图 */
        <div className="ry-card">
          <div className="ry-table-wrapper">
            <table className="ry-table">
              <thead>
                <tr>
                  <th>产品名称</th>
                  <th>分类</th>
                  <th>价格</th>
                  <th>库存</th>
                  <th>销量</th>
                  <th>状态</th>
                  <th>创建时间</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} className="ry-table-empty">加载中...</td></tr>
                ) : list.length === 0 ? (
                  <tr><td colSpan={7} className="ry-table-empty">暂无数据</td></tr>
                ) : list.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="ry-product-cell">
                        <span className="ry-product-cell-name">{product.name}</span>
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td className="ry-amount">¥{product.price.toLocaleString()}</td>
                    <td>
                      <span className={`ry-stock-num ${product.stock === 0 ? 'out' : product.stock < 50 ? 'low' : ''}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td>{product.sales}</td>
                    <td><span className={`ry-status-tag ${STATUS_MAP[product.status].className}`}>{STATUS_MAP[product.status].label}</span></td>
                    <td className="ry-date">{product.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 分页 */}
      <div className="ry-pagination">
        <span className="ry-pagination-info">共 {total} 个产品</span>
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
    </div>
  );
}
