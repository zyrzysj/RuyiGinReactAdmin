import { useState, useEffect } from 'react';
import { settingsService } from '../services/api';
import type { SystemConfig, EmailConfig, SecurityConfig } from '../types';
import './Settings.css';

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'basic' | 'email' | 'security'>('basic');
  const [system, setSystem] = useState<SystemConfig | null>(null);
  const [email, setEmail] = useState<EmailConfig | null>(null);
  const [security, setSecurity] = useState<SecurityConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async () => {
      const [sys, em, sec] = await Promise.all([
        settingsService.getSystemConfig(),
        settingsService.getEmailConfig(),
        settingsService.getSecurityConfig(),
      ]);
      setSystem(sys);
      setEmail(em);
      setSecurity(sec);
    })();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      if (activeTab === 'basic' && system) await settingsService.updateSystemConfig(system);
      if (activeTab === 'email' && email) await settingsService.updateEmailConfig(email);
      if (activeTab === 'security' && security) await settingsService.updateSecurityConfig(security);
      setMessage('保存成功');
      setTimeout(() => setMessage(''), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="ry-page ry-settings">
      <div className="ry-page-header">
        <h2 className="ry-page-title">系统设置</h2>
      </div>

      <div className="ry-settings-layout">
        {/* 侧边标签 */}
        <div className="ry-settings-tabs">
          <button className={`ry-settings-tab ${activeTab === 'basic' ? 'active' : ''}`} onClick={() => setActiveTab('basic')}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
            基本设置
          </button>
          <button className={`ry-settings-tab ${activeTab === 'email' ? 'active' : ''}`} onClick={() => setActiveTab('email')}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            邮件服务
          </button>
          <button className={`ry-settings-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            安全设置
          </button>
        </div>

        {/* 内容区 */}
        <div className="ry-card ry-settings-content">
          {message && <div className="ry-settings-toast">{message}</div>}

          {activeTab === 'basic' && system && (
            <div className="ry-settings-form">
              <h3>基本设置</h3>
              <div className="ry-form-group">
                <label>网站名称</label>
                <input type="text" value={system.siteName} onChange={(e) => setSystem({ ...system, siteName: e.target.value })} />
              </div>
              <div className="ry-form-group">
                <label>网站描述</label>
                <textarea rows={3} value={system.siteDescription} onChange={(e) => setSystem({ ...system, siteDescription: e.target.value })} />
              </div>
              <div className="ry-form-group">
                <label>页脚信息</label>
                <input type="text" value={system.footer} onChange={(e) => setSystem({ ...system, footer: e.target.value })} />
              </div>
              <div className="ry-form-group">
                <label>备案号</label>
                <input type="text" value={system.records} onChange={(e) => setSystem({ ...system, records: e.target.value })} />
              </div>
            </div>
          )}

          {activeTab === 'email' && email && (
            <div className="ry-settings-form">
              <h3>邮件服务配置</h3>
              <div className="ry-form-group">
                <label>SMTP 服务器</label>
                <input type="text" value={email.host} onChange={(e) => setEmail({ ...email, host: e.target.value })} />
              </div>
              <div className="ry-form-row">
                <div className="ry-form-group">
                  <label>端口</label>
                  <input type="number" value={email.port} onChange={(e) => setEmail({ ...email, port: Number(e.target.value) })} />
                </div>
                <div className="ry-form-group">
                  <label>用户名</label>
                  <input type="text" value={email.username} onChange={(e) => setEmail({ ...email, username: e.target.value })} />
                </div>
              </div>
              <div className="ry-form-group">
                <label>
                  <input type="checkbox" checked={email.encrypted} onChange={(e) => setEmail({ ...email, encrypted: e.target.checked })} style={{ width: 'auto', marginRight: 8 }} />
                  使用 SSL/TLS 加密连接
                </label>
              </div>
            </div>
          )}

          {activeTab === 'security' && security && (
            <div className="ry-settings-form">
              <h3>安全设置</h3>
              <div className="ry-form-group">
                <label>会话超时时间（分钟）</label>
                <input type="number" value={security.sessionTimeout} onChange={(e) => setSecurity({ ...security, sessionTimeout: Number(e.target.value) })} />
              </div>
              <div className="ry-form-group">
                <label>最大登录尝试次数</label>
                <input type="number" value={security.maxLoginAttempts} onChange={(e) => setSecurity({ ...security, maxLoginAttempts: Number(e.target.value) })} />
              </div>
              <div className="ry-form-group">
                <label>密码策略</label>
                <select value={security.passwordPolicy} onChange={(e) => setSecurity({ ...security, passwordPolicy: e.target.value })}>
                  <option value="low">低（仅要求长度）</option>
                  <option value="medium">中（字母+数字）</option>
                  <option value="high">高（字母+数字+特殊字符）</option>
                </select>
              </div>
              <div className="ry-form-group">
                <label>
                  <input type="checkbox" checked={security.twoFactorEnabled} onChange={(e) => setSecurity({ ...security, twoFactorEnabled: e.target.checked })} style={{ width: 'auto', marginRight: 8 }} />
                  启用双因素认证（2FA）
                </label>
              </div>
            </div>
          )}

          <div className="ry-settings-actions">
            <button className="ry-btn ry-btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? '保存中...' : '保存设置'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
