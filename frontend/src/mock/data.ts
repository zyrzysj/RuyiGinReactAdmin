import type {
  DashboardStat, RecentOrder, ChartData,
  User, Order, Product,
  AnalyticsOverview, TrendItem, TrafficSource, TopProduct,
  SystemConfig, EmailConfig, SecurityConfig,
} from '../types';

/* ===== 仪表盘 ===== */
export const dashboardStats: DashboardStat[] = [
  { id: '1', label: '总用户数', value: '12,846', change: '+12.5%', changeType: 'up', icon: 'users' },
  { id: '2', label: '今日订单', value: '328', change: '+8.2%', changeType: 'up', icon: 'orders' },
  { id: '3', label: '营收总额', value: '¥168,492', change: '+23.7%', changeType: 'up', icon: 'revenue' },
  { id: '4', label: '活跃设备', value: '4,721', change: '-3.1%', changeType: 'down', icon: 'devices' },
];

export const recentOrders: RecentOrder[] = [
  { id: 'ORD-001', customer: '张三科技', product: '企业版 License', amount: '¥12,800', status: 'completed', date: '2026-07-14 09:32' },
  { id: 'ORD-002', customer: '李想网络', product: '专业版订阅', amount: '¥4,600', status: 'processing', date: '2026-07-14 10:15' },
  { id: 'ORD-003', customer: '王建国', product: '基础版套餐', amount: '¥899', status: 'pending', date: '2026-07-14 10:48' },
  { id: 'ORD-004', customer: '赵灵儿科技', product: '企业版 License', amount: '¥12,800', status: 'completed', date: '2026-07-14 11:05' },
  { id: 'ORD-005', customer: '陈平安', product: '增值服务包', amount: '¥3,200', status: 'completed', date: '2026-07-14 11:30' },
  { id: 'ORD-006', customer: '孙悟饭', product: '年度VIP', amount: '¥6,800', status: 'cancelled', date: '2026-07-14 11:52' },
  { id: 'ORD-007', customer: '周瑜集团', product: '专业版订阅', amount: '¥4,600', status: 'processing', date: '2026-07-14 13:10' },
  { id: 'ORD-008', customer: '吴用咨询', product: '基础版套餐', amount: '¥899', status: 'pending', date: '2026-07-14 13:45' },
];

export const chartData: ChartData[] = [
  { month: '1月', revenue: 28500, users: 3200, orders: 145 },
  { month: '2月', revenue: 32600, users: 4100, orders: 178 },
  { month: '3月', revenue: 35800, users: 4900, orders: 202 },
  { month: '4月', revenue: 40200, users: 5600, orders: 235 },
  { month: '5月', revenue: 43600, users: 6400, orders: 268 },
  { month: '6月', revenue: 48900, users: 7200, orders: 298 },
  { month: '7月', revenue: 52300, users: 8100, orders: 328 },
];

/* ===== 用户数据 ===== */
export const users: User[] = [
  { id: 'U-001', name: '张明远', email: 'zhangmy@example.com', phone: '138-0001-0001', role: 'admin', status: 'active', department: '技术部', createdAt: '2025-01-15', lastLogin: '2026-07-14 08:30' },
  { id: 'U-002', name: '李思琪', email: 'lisq@example.com', phone: '138-0001-0002', role: 'editor', status: 'active', department: '运营部', createdAt: '2025-02-20', lastLogin: '2026-07-13 16:45' },
  { id: 'U-003', name: '王浩然', email: 'wanghr@example.com', phone: '138-0001-0003', role: 'viewer', status: 'active', department: '市场部', createdAt: '2025-03-10', lastLogin: '2026-07-12 10:20' },
  { id: 'U-004', name: '赵雪晴', email: 'zhaoxq@example.com', phone: '138-0001-0004', role: 'editor', status: 'active', department: '设计部', createdAt: '2025-03-22', lastLogin: '2026-07-14 09:10' },
  { id: 'U-005', name: '陈子轩', email: 'chenzx@example.com', phone: '138-0001-0005', role: 'viewer', status: 'disabled', department: '客服部', createdAt: '2025-04-05', lastLogin: '2026-06-28 14:30' },
  { id: 'U-006', name: '刘晓雅', email: 'liuxy@example.com', phone: '138-0001-0006', role: 'admin', status: 'active', department: '财务部', createdAt: '2025-04-18', lastLogin: '2026-07-14 07:55' },
  { id: 'U-007', name: '黄嘉伟', email: 'huangjw@example.com', phone: '138-0001-0007', role: 'editor', status: 'active', department: '技术部', createdAt: '2025-05-02', lastLogin: '2026-07-13 18:00' },
  { id: 'U-008', name: '周若涵', email: 'zhourh@example.com', phone: '138-0001-0008', role: 'viewer', status: 'disabled', department: '人事部', createdAt: '2025-05-15', lastLogin: '2026-06-15 11:20' },
  { id: 'U-009', name: '吴昊天', email: 'wuht@example.com', phone: '138-0001-0009', role: 'editor', status: 'active', department: '运营部', createdAt: '2025-06-01', lastLogin: '2026-07-13 15:40' },
  { id: 'U-010', name: '林雨桐', email: 'linyt@example.com', phone: '138-0001-0010', role: 'viewer', status: 'active', department: '市场部', createdAt: '2025-06-18', lastLogin: '2026-07-10 09:30' },
  { id: 'U-011', name: '杨子豪', email: 'yangzh@example.com', phone: '138-0001-0011', role: 'editor', status: 'active', department: '技术部', createdAt: '2025-07-05', lastLogin: '2026-07-14 10:00' },
  { id: 'U-012', name: '刘思涵', email: 'liush@example.com', phone: '138-0001-0012', role: 'viewer', status: 'active', department: '设计部', createdAt: '2025-07-20', lastLogin: '2026-07-11 13:25' },
  { id: 'U-013', name: '孙明哲', email: 'sunmz@example.com', phone: '138-0001-0013', role: 'admin', status: 'active', department: '管理部', createdAt: '2025-08-02', lastLogin: '2026-07-14 08:10' },
  { id: 'U-014', name: '唐婉清', email: 'tangwq@example.com', phone: '138-0001-0014', role: 'editor', status: 'disabled', department: '客服部', createdAt: '2025-08-18', lastLogin: '2026-05-20 16:00' },
  { id: 'U-015', name: '郑子墨', email: 'zhengzm@example.com', phone: '138-0001-0015', role: 'viewer', status: 'active', department: '市场部', createdAt: '2025-09-05', lastLogin: '2026-07-12 14:15' },
  { id: 'U-016', name: '沈梦琪', email: 'shenmq@example.com', phone: '138-0001-0016', role: 'editor', status: 'active', department: '运营部', createdAt: '2025-09-22', lastLogin: '2026-07-14 09:50' },
  { id: 'U-017', name: '韩子睿', email: 'hanzr@example.com', phone: '138-0001-0017', role: 'viewer', status: 'active', department: '技术部', createdAt: '2025-10-10', lastLogin: '2026-07-13 17:30' },
  { id: 'U-018', name: '苏雨晴', email: 'suyq@example.com', phone: '138-0001-0018', role: 'editor', status: 'disabled', department: '设计部', createdAt: '2025-10-25', lastLogin: '2026-06-10 10:40' },
  { id: 'U-019', name: '马文博', email: 'mawb@example.com', phone: '138-0001-0019', role: 'viewer', status: 'active', department: '财务部', createdAt: '2025-11-08', lastLogin: '2026-07-11 15:10' },
  { id: 'U-020', name: '高诗雅', email: 'gaosy@example.com', phone: '138-0001-0020', role: 'admin', status: 'active', department: '管理部', createdAt: '2025-11-20', lastLogin: '2026-07-14 08:00' },
  { id: 'U-021', name: '曹明远', email: 'caomy@example.com', phone: '138-0001-0021', role: 'editor', status: 'active', department: '技术部', createdAt: '2025-12-05', lastLogin: '2026-07-13 11:20' },
  { id: 'U-022', name: '许若溪', email: 'xurx@example.com', phone: '138-0001-0022', role: 'viewer', status: 'active', department: '人事部', createdAt: '2025-12-18', lastLogin: '2026-07-09 14:50' },
  { id: 'U-023', name: '何宇轩', email: 'heyx@example.com', phone: '138-0001-0023', role: 'editor', status: 'active', department: '运营部', createdAt: '2026-01-02', lastLogin: '2026-07-14 10:30' },
  { id: 'U-024', name: '叶一琳', email: 'yeyl@example.com', phone: '138-0001-0024', role: 'viewer', status: 'disabled', department: '客服部', createdAt: '2026-01-15', lastLogin: '2026-06-05 09:10' },
];

/* ===== 订单数据 ===== */
export const orders: Order[] = [
  { id: 'ORD-001', customer: '张三科技', contact: '张三', product: '企业版 License', category: '软件授权', amount: 12800, quantity: 1, status: 'completed', paymentMethod: 'alipay', createTime: '2026-07-14 09:32', payTime: '2026-07-14 09:33', address: '北京市朝阳区建国路88号', remark: '需要发票' },
  { id: 'ORD-002', customer: '李想网络', contact: '李想', product: '专业版订阅', category: '软件服务', amount: 4600, quantity: 1, status: 'processing', paymentMethod: 'wechat', createTime: '2026-07-14 10:15', address: '上海市浦东新区张江高科技园区', remark: '' },
  { id: 'ORD-003', customer: '王建国', contact: '王建国', product: '基础版套餐', category: '软件服务', amount: 899, quantity: 1, status: 'pending', paymentMethod: 'alipay', createTime: '2026-07-14 10:48', address: '广州市天河区体育西路100号', remark: '急用，请尽快处理' },
  { id: 'ORD-004', customer: '赵灵儿科技', contact: '赵灵儿', product: '企业版 License', category: '软件授权', amount: 12800, quantity: 1, status: 'completed', paymentMethod: 'transfer', createTime: '2026-07-14 11:05', payTime: '2026-07-14 11:20', address: '深圳市南山区科技园南区', remark: '公司转账' },
  { id: 'ORD-005', customer: '陈平安', contact: '陈平安', product: '增值服务包', category: '增值服务', amount: 3200, quantity: 2, status: 'completed', paymentMethod: 'alipay', createTime: '2026-07-14 11:30', payTime: '2026-07-14 11:31', address: '杭州市西湖区文三路478号', remark: '' },
  { id: 'ORD-006', customer: '孙悟饭', contact: '孙悟饭', product: '年度VIP', category: '会员服务', amount: 6800, quantity: 1, status: 'cancelled', paymentMethod: 'wechat', createTime: '2026-07-14 11:52', address: '成都市高新区天府大道999号', remark: '客户主动取消' },
  { id: 'ORD-007', customer: '周瑜集团', contact: '周瑜', product: '专业版订阅', category: '软件服务', amount: 4600, quantity: 1, status: 'processing', paymentMethod: 'card', createTime: '2026-07-14 13:10', address: '南京市鼓楼区汉中路89号', remark: '' },
  { id: 'ORD-008', customer: '吴用咨询', contact: '吴用', product: '基础版套餐', category: '软件服务', amount: 899, quantity: 1, status: 'pending', paymentMethod: 'alipay', createTime: '2026-07-14 13:45', address: '武汉市洪山区珞喻路1037号', remark: '' },
  { id: 'ORD-009', customer: '诸葛亮科技', contact: '诸葛亮', product: '企业版 License', category: '软件授权', amount: 25600, quantity: 2, status: 'completed', paymentMethod: 'transfer', createTime: '2026-07-13 14:20', payTime: '2026-07-13 14:50', address: '西安市雁塔区高新路88号', remark: '集团采购' },
  { id: 'ORD-010', customer: '赵云网络', contact: '赵云', product: '专业版订阅', category: '软件服务', amount: 4600, quantity: 1, status: 'completed', paymentMethod: 'wechat', createTime: '2026-07-13 15:00', payTime: '2026-07-13 15:02', address: '长沙市岳麓区梅溪湖路100号', remark: '' },
  { id: 'ORD-011', customer: '黄忠实业', contact: '黄忠', product: '基础版套餐', category: '软件服务', amount: 899, quantity: 1, status: 'processing', paymentMethod: 'alipay', createTime: '2026-07-13 16:30', address: '郑州市金水区农业路22号', remark: '要求月底开票' },
  { id: 'ORD-012', customer: '马超集团', contact: '马超', product: '年度VIP', category: '会员服务', amount: 6800, quantity: 1, status: 'pending', paymentMethod: 'card', createTime: '2026-07-13 17:00', address: '济南市历下区泉城路180号', remark: '' },
  { id: 'ORD-013', customer: '貂蝉传媒', contact: '貂蝉', product: '增值服务包', category: '增值服务', amount: 1600, quantity: 1, status: 'completed', paymentMethod: 'alipay', createTime: '2026-07-12 09:15', payTime: '2026-07-12 09:16', address: '厦门市思明区环岛南路200号', remark: '' },
  { id: 'ORD-014', customer: '吕布科技', contact: '吕布', product: '企业版 License', category: '软件授权', amount: 12800, quantity: 1, status: 'refunding', paymentMethod: 'wechat', createTime: '2026-07-12 10:30', payTime: '2026-07-12 10:35', address: '青岛市市南区香港中路68号', remark: '申请退款中' },
  { id: 'ORD-015', customer: '大乔科技', contact: '大乔', product: '专业版订阅', category: '软件服务', amount: 9200, quantity: 2, status: 'completed', paymentMethod: 'transfer', createTime: '2026-07-12 14:00', payTime: '2026-07-12 14:30', address: '大连市中山区人民路55号', remark: '续费两年' },
  { id: 'ORD-016', customer: '小乔网络', contact: '小乔', product: '基础版套餐', category: '软件服务', amount: 899, quantity: 1, status: 'cancelled', paymentMethod: 'alipay', createTime: '2026-07-11 11:20', address: '天津市南开区南门外大街88号', remark: '重复下单' },
];

/* ===== 产品数据 ===== */
export const products: Product[] = [
  { id: 'P-001', name: '如意企业管理平台 - 企业版', category: '企业管理软件', price: 12800, originalPrice: 16800, stock: 99, sales: 342, status: 'active', description: '全功能企业管理平台，包含OA、CRM、项目管理等模块，支持定制化开发和私有部署。', createdAt: '2025-01-01' },
  { id: 'P-002', name: '如意企业管理平台 - 专业版', category: '企业管理软件', price: 4600, originalPrice: 6800, stock: 199, sales: 568, status: 'active', description: '适合中小企业的管理平台，包含核心OA、CRM功能，支持标准API对接。', createdAt: '2025-01-01' },
  { id: 'P-003', name: '如意企业管理平台 - 基础版', category: '企业管理软件', price: 899, stock: 500, sales: 1230, status: 'active', description: '轻量级企业管理工具，适合创业团队，包含任务管理、审批、公告等基础功能。', createdAt: '2025-01-15' },
  { id: 'P-004', name: '如意数据分析平台', category: '数据分析', price: 8800, originalPrice: 10800, stock: 50, sales: 156, status: 'active', description: '一站式数据分析平台，支持多数据源接入、可视化报表、智能预警等功能。', createdAt: '2025-02-01' },
  { id: 'P-005', name: '如意智能客服系统', category: '客户服务', price: 3600, stock: 100, sales: 289, status: 'active', description: 'AI驱动的智能客服系统，支持多渠道接入、智能问答、工单管理。', createdAt: '2025-02-15' },
  { id: 'P-006', name: '如意云存储服务 - 100GB', category: '云服务', price: 299, stock: 1000, sales: 2100, status: 'active', description: '安全可靠的云存储服务，支持文件同步、分享、在线预览。', createdAt: '2025-03-01' },
  { id: 'P-007', name: '如意云存储服务 - 1TB', category: '云服务', price: 999, stock: 500, sales: 876, status: 'active', description: '大容量云存储方案，适合团队使用，支持细粒度权限管理。', createdAt: '2025-03-01' },
  { id: 'P-008', name: '如意年度VIP会员', category: '会员服务', price: 6800, stock: 999, sales: 445, status: 'active', description: '年度VIP会员，享受全平台产品折扣、专属技术支持、优先功能体验等权益。', createdAt: '2025-03-15' },
  { id: 'P-009', name: '如意数据安全防护包', category: '安全服务', price: 5800, originalPrice: 7800, stock: 30, sales: 98, status: 'active', description: '企业级数据安全解决方案，包含数据加密、防火墙、入侵检测、安全审计。', createdAt: '2025-04-01' },
  { id: 'P-010', name: '如意低代码开发平台', category: '开发工具', price: 9600, stock: 80, sales: 123, status: 'active', description: '可视化低代码开发平台，快速构建企业应用，支持拖拽式开发和自定义组件。', createdAt: '2025-04-15' },
  { id: 'P-011', name: '如意HR管理系统', category: '企业管理软件', price: 3600, stock: 120, sales: 267, status: 'active', description: '专业人力资源管理系统，涵盖招聘、考勤、绩效、培训等全流程管理。', createdAt: '2025-05-01' },
  { id: 'P-012', name: '如意财务管理系统', category: '企业管理软件', price: 4800, stock: 60, sales: 198, status: 'active', description: '中小企业财务管理软件，支持账务处理、报表生成、税务申报辅助等功能。', createdAt: '2025-05-15' },
  { id: 'P-013', name: '如意项目管理工具 - 团队版', category: '协作工具', price: 1999, stock: 200, sales: 890, status: 'active', description: '专业的项目管理工具，支持看板、甘特图、工时管理、团队协作。', createdAt: '2025-06-01' },
  { id: 'P-014', name: '如意在线培训系统', category: '客户服务', price: 2800, stock: 150, sales: 345, status: 'active', description: '企业在线培训平台，支持课程管理、考试评估、学习路径规划。', createdAt: '2025-06-15' },
  { id: 'P-015', name: '如意增值服务包', category: '增值服务', price: 3200, stock: 999, sales: 567, status: 'active', description: '包含优先技术支持、定制开发咨询、专属客户经理等增值服务。', createdAt: '2025-07-01' },
  { id: 'P-016', name: '老旧：如意 CRM 1.0', category: '企业管理软件', price: 1880, stock: 0, sales: 1200, status: 'inactive', description: '已停售的旧版CRM系统，建议升级至企业版或专业版。', createdAt: '2024-06-01' },
  { id: 'P-017', name: '如意 API 网关服务', category: '云服务', price: 1500, stock: 300, sales: 212, status: 'draft', description: '高性能API网关，支持流量控制、身份验证、请求转发、日志记录。', createdAt: '2026-07-01' },
  { id: 'P-018', name: '如意物联网平台', category: 'IoT', price: 12800, stock: 40, sales: 56, status: 'draft', description: '物联网设备管理与数据采集平台，支持多种协议接入和设备管理。', createdAt: '2026-07-05' },
];

/* ===== 分析数据 ===== */
export const analyticsOverview: AnalyticsOverview = {
  revenue: { total: 489200, growth: 23.7 },
  users: { total: 12846, growth: 12.5 },
  orders: { total: 4528, growth: 18.3 },
  conversionRate: { value: 3.42, growth: 0.8 },
};

export const trendData: TrendItem[] = [
  { date: '2026-01', revenue: 55200, users: 2800, orders: 420 },
  { date: '2026-02', revenue: 61800, users: 3200, orders: 485 },
  { date: '2026-03', revenue: 68200, users: 3800, orders: 520 },
  { date: '2026-04', revenue: 72600, users: 4200, orders: 568 },
  { date: '2026-05', revenue: 78800, users: 4800, orders: 612 },
  { date: '2026-06', revenue: 85200, users: 5400, orders: 668 },
  { date: '2026-07', revenue: 89600, users: 6200, orders: 725 },
];

export const trafficSources: TrafficSource[] = [
  { source: '搜索引擎', percentage: 38, color: '#4a9eff' },
  { source: '直接访问', percentage: 28, color: '#22a67e' },
  { source: '社交媒体', percentage: 18, color: '#c9a84c' },
  { source: '邮件营销', percentage: 10, color: '#e6a23c' },
  { source: '其他渠道', percentage: 6, color: '#e64c3c' },
];

export const topProducts: TopProduct[] = [
  { id: 'P-003', name: '基础版套餐', sales: 1230, revenue: 1105770, growth: 15.2 },
  { id: 'P-006', name: '云存储100GB', sales: 2100, revenue: 627900, growth: 22.8 },
  { id: 'P-002', name: '专业版订阅', sales: 568, revenue: 2612800, growth: 11.5 },
  { id: 'P-013', name: '项目工具团队版', sales: 890, revenue: 1779110, growth: 32.1 },
  { id: 'P-001', name: '企业版 License', sales: 342, revenue: 4377600, growth: 8.6 },
];

/* ===== 系统设置默认值 ===== */
export const defaultSystemConfig: SystemConfig = {
  siteName: '如意管理后台',
  siteDescription: '全栈企业级管理平台',
  logo: '',
  footer: '© 2026 RuyiGinReactAdmin. All rights reserved.',
  records: '京ICP备2026XXXXXX号',
};

export const defaultEmailConfig: EmailConfig = {
  host: 'smtp.example.com',
  port: 465,
  username: 'noreply@example.com',
  encrypted: true,
};

export const defaultSecurityConfig: SecurityConfig = {
  sessionTimeout: 30,
  maxLoginAttempts: 5,
  passwordPolicy: 'medium',
  twoFactorEnabled: false,
};
