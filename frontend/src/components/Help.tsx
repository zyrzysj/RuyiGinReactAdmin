import './Help.css';

const faqs = [
  { q: '如何添加新用户？', a: '前往「用户管理」页面，点击右上角的「新增用户」按钮，填写用户信息后点击确认即可。' },
  { q: '订单状态有哪些？分别代表什么？', a: '待处理：订单已提交但尚未处理；处理中：正在处理订单；已完成：订单已成功完成；已取消：订单已被取消；退款中：正在进行退款流程。' },
  { q: '如何查看订单详情？', a: '在「订单管理」页面，点击任意订单行右侧的「眼睛」图标按钮，即可查看该订单的完整信息。' },
  { q: '数据分析页面多久更新一次？', a: '目前数据为演示数据。与后端对接后，数据将实时从数据库获取，反映最新业务状态。' },
  { q: '如何修改系统设置？', a: '前往「系统设置」页面，选择对应的设置分类（基本设置/邮件服务/安全设置），修改后点击「保存设置」按钮。' },
  { q: '忘记密码怎么办？', a: '在登录页面点击「忘记密码」，通过注册邮箱接收重置链接，按照提示操作即可重置密码。此功能待开发。' },
  { q: '如何联系技术支持？', a: '您可以通过以下方式联系我们：发送邮件至 support@ruyiadmin.com，或在工作时间（9:00-18:00）拨打 400-888-8888。' },
];

const shortcuts = [
  { keys: ['⌘K', 'Ctrl+K'], desc: '打开全局搜索' },
  { keys: ['⌘N', 'Ctrl+N'], desc: '快速新建' },
  { keys: ['⌘R', 'Ctrl+R'], desc: '刷新当前页面' },
  { keys: ['⌘S', 'Ctrl+S'], desc: '保存当前表单' },
];

export default function Help() {
  return (
    <div className="ry-page ry-help">
      <div className="ry-page-header">
        <h2 className="ry-page-title">帮助中心</h2>
      </div>

      {/* 快速搜索 */}
      <div className="ry-help-search">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
        <input type="text" placeholder="搜索帮助内容..." readOnly />
        <span className="ry-help-search-hint">输入关键词查找帮助</span>
      </div>

      <div className="ry-help-grid">
        {/* 常见问题 */}
        <div className="ry-card ry-help-section">
          <div className="ry-card-header">
            <h3 className="ry-card-title">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              常见问题
            </h3>
          </div>
          <div className="ry-help-faqs">
            {faqs.map((faq, i) => (
              <details key={i} className="ry-help-faq-item">
                <summary className="ry-help-faq-q">
                  <span className="ry-help-faq-num">{String(i + 1).padStart(2, '0')}</span>
                  {faq.q}
                </summary>
                <div className="ry-help-faq-a">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="ry-help-side">
          {/* 快捷键 */}
          <div className="ry-card ry-help-section">
            <div className="ry-card-header">
              <h3 className="ry-card-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01" />
                </svg>
                快捷键
              </h3>
            </div>
            <div className="ry-help-shortcuts">
              {shortcuts.map((s) => (
                <div key={s.keys[0]} className="ry-shortcut-item">
                  <div className="ry-shortcut-keys">
                    {s.keys.map((k) => (
                      <kbd key={k}>{k}</kbd>
                    ))}
                  </div>
                  <span className="ry-shortcut-desc">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 联系我们 */}
          <div className="ry-card ry-help-section">
            <div className="ry-card-header">
              <h3 className="ry-card-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                联系我们
              </h3>
            </div>
            <div className="ry-help-contact">
              <div className="ry-contact-item">
                <span className="ry-contact-label">邮箱</span>
                <span className="ry-contact-value">support@ruyiadmin.com</span>
              </div>
              <div className="ry-contact-item">
                <span className="ry-contact-label">电话</span>
                <span className="ry-contact-value">400-888-8888</span>
              </div>
              <div className="ry-contact-item">
                <span className="ry-contact-label">时间</span>
                <span className="ry-contact-value">工作日 9:00 - 18:00</span>
              </div>
              <div className="ry-contact-item">
                <span className="ry-contact-label">地址</span>
                <span className="ry-contact-value">北京市朝阳区如意大厦 18 层</span>
              </div>
            </div>
          </div>

          {/* 版本信息 */}
          <div className="ry-card ry-help-section">
            <div className="ry-card-header">
              <h3 className="ry-card-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                版本信息
              </h3>
            </div>
            <div className="ry-help-version">
              <div className="ry-version-row">
                <span>前端版本</span><span>v0.1.0</span>
              </div>
              <div className="ry-version-row">
                <span>React</span><span>19.2.7</span>
              </div>
              <div className="ry-version-row">
                <span>TypeScript</span><span>6.0.2</span>
              </div>
              <div className="ry-version-row">
                <span>后端状态</span><span className="ry-badge-dev">开发中</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
