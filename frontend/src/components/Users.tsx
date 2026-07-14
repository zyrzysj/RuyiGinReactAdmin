import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/api';
import type { User, UserFormData, UserRole, UserStatus } from '../types';
import './Users.css';

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'admin', label: '管理员' },
  { value: 'editor', label: '编辑者' },
  { value: 'viewer', label: '观察者' },
];

const STATUS_OPTIONS: { value: UserStatus | ''; label: string }[] = [
  { value: '', label: '全部' },
  { value: 'active', label: '正常' },
  { value: 'disabled', label: '禁用' },
];

const ROLE_MAP: Record<UserRole, { label: string; className: string }> = {
  admin: { label: '管理员', className: 'role-admin' },
  editor: { label: '编辑者', className: 'role-editor' },
  viewer: { label: '观察者', className: 'role-viewer' },
};

type ModalMode = 'create' | 'edit' | null;

const emptyForm: UserFormData = {
  name: '', email: '', phone: '', role: 'viewer', status: 'active', department: '',
};

export default function Users() {
  const [list, setList] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | ''>('');
  const [statusFilter, setStatusFilter] = useState<UserStatus | ''>('');
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [saving, setSaving] = useState(false);

  const pageSize = 10;

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userService.getList({
        page, pageSize, keyword,
        ...(roleFilter && { role: roleFilter }),
        ...(statusFilter && { status: statusFilter }),
      });
      setList(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }, [page, keyword, roleFilter, statusFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // 搜索防抖
  const [searchInput, setSearchInput] = useState('');
  useEffect(() => {
    const t = setTimeout(() => { setKeyword(searchInput); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const totalPages = Math.ceil(total / pageSize);

  const openModal = (mode: ModalMode, user?: User) => {
    if (mode === 'edit' && user) {
      setEditId(user.id);
      setForm({ name: user.name, email: user.email, phone: user.phone, role: user.role, status: user.status, department: user.department });
    } else {
      setEditId(null);
      setForm(emptyForm);
    }
    setModalMode(mode);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    setSaving(true);
    try {
      if (editId) {
        await userService.update(editId, form);
      } else {
        await userService.create(form);
      }
      setModalMode(null);
      await fetchData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await userService.remove(id);
    await fetchData();
    setSelectedIds((prev) => { const n = new Set(prev); n.delete(id); return n; });
  };

  const handleBatchDelete = async () => {
    if (selectedIds.size === 0) return;
    await userService.batchRemove([...selectedIds]);
    setSelectedIds(new Set());
    await fetchData();
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === list.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(list.map((u) => u.id)));
    }
  };

  return (
    <div className="ry-page ry-users">
      <div className="ry-page-header">
        <h2 className="ry-page-title">用户管理</h2>
        <button className="ry-btn ry-btn-primary" onClick={() => openModal('create')}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          新增用户
        </button>
      </div>

      {/* 筛选栏 */}
      <div className="ry-toolbar">
        <div className="ry-search-field">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="搜索姓名、邮箱、手机号..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value as UserRole | ''); setPage(1); }}>
          <option value="">全部角色</option>
          {ROLE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as UserStatus | ''); setPage(1); }}>
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {selectedIds.size > 0 && (
          <button className="ry-btn ry-btn-danger" onClick={handleBatchDelete}>
            批量删除 ({selectedIds.size})
          </button>
        )}
      </div>

      {/* 表格 */}
      <div className="ry-card">
        <div className="ry-table-wrapper">
          <table className="ry-table">
            <thead>
              <tr>
                <th style={{ width: 40 }}>
                  <input type="checkbox" checked={list.length > 0 && selectedIds.size === list.length} onChange={toggleAll} />
                </th>
                <th>姓名</th>
                <th>邮箱</th>
                <th>手机号</th>
                <th>部门</th>
                <th>角色</th>
                <th>状态</th>
                <th>创建时间</th>
                <th style={{ width: 140 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className="ry-table-empty">加载中...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan={9} className="ry-table-empty">暂无数据</td></tr>
              ) : list.map((user) => (
                <tr key={user.id}>
                  <td><input type="checkbox" checked={selectedIds.has(user.id)} onChange={() => toggleSelect(user.id)} /></td>
                  <td>
                    <div className="ry-user-cell">
                      <span className="ry-user-avatar">{user.name[0]}</span>
                      <span className="ry-user-name">{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.department}</td>
                  <td><span className={`ry-role-tag ${ROLE_MAP[user.role].className}`}>{ROLE_MAP[user.role].label}</span></td>
                  <td>
                    <span className={`ry-status-dot ${user.status === 'active' ? 'active' : 'disabled'}`}>
                      {user.status === 'active' ? '正常' : '禁用'}
                    </span>
                  </td>
                  <td className="ry-date">{user.createdAt}</td>
                  <td>
                    <div className="ry-actions">
                      <button className="ry-action-btn" title="编辑" onClick={() => openModal('edit', user)}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                      </button>
                      <button className="ry-action-btn ry-action-danger" title="删除" onClick={() => handleDelete(user.id)}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
            return (
              <button key={p} className={p === page ? 'active' : ''} onClick={() => setPage(p)}>
                {p}
              </button>
            );
          })}
          <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>下一页</button>
        </div>
      </div>

      {/* 弹窗 */}
      {modalMode && (
        <div className="ry-modal-overlay" onClick={() => setModalMode(null)}>
          <div className="ry-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ry-modal-header">
              <h3>{editId ? '编辑用户' : '新增用户'}</h3>
              <button className="ry-modal-close" onClick={() => setModalMode(null)}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="ry-modal-body">
              <div className="ry-form-group">
                <label>姓名 <span className="required">*</span></label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入姓名" />
              </div>
              <div className="ry-form-group">
                <label>邮箱 <span className="required">*</span></label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="请输入邮箱" />
              </div>
              <div className="ry-form-group">
                <label>手机号</label>
                <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="请输入手机号" />
              </div>
              <div className="ry-form-row">
                <div className="ry-form-group">
                  <label>部门</label>
                  <input type="text" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} placeholder="所属部门" />
                </div>
                <div className="ry-form-group">
                  <label>角色</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
                    {ROLE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>
              {!editId && (
                <div className="ry-form-group">
                  <label>密码 <span className="required">*</span></label>
                  <input type="password" value={form.password || ''} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="默认密码 123456" />
                </div>
              )}
            </div>
            <div className="ry-modal-footer">
              <button className="ry-btn" onClick={() => setModalMode(null)}>取消</button>
              <button className="ry-btn ry-btn-primary" onClick={handleSave} disabled={saving || !form.name.trim() || !form.email.trim()}>
                {saving ? '保存中...' : '确认'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
