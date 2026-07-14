/* ===== 通用类型 ===== */
export interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface QueryParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
  [key: string]: unknown;
}

/* ===== 仪表盘 ===== */
export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: 'up' | 'down';
  icon: string;
}

export interface ChartData {
  month: string;
  revenue: number;
  users: number;
  orders: number;
}

export interface RecentOrder {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  date: string;
}

/* ===== 用户管理 ===== */
export type UserRole = 'admin' | 'editor' | 'viewer';
export type UserStatus = 'active' | 'disabled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  department: string;
  createdAt: string;
  lastLogin: string;
}

export interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  department: string;
  password?: string;
}

/* ===== 订单管理 ===== */
export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunding';
export type PaymentMethod = 'alipay' | 'wechat' | 'card' | 'transfer';

export interface Order {
  id: string;
  customer: string;
  contact: string;
  product: string;
  category: string;
  amount: number;
  quantity: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  createTime: string;
  payTime?: string;
  address: string;
  remark?: string;
}

/* ===== 产品管理 ===== */
export type ProductStatus = 'active' | 'inactive' | 'draft';
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  stock: number;
  sales: number;
  status: ProductStatus;
  image?: string;
  description: string;
  createdAt: string;
}

/* ===== 数据分析 ===== */
export interface AnalyticsOverview {
  revenue: { total: number; growth: number };
  users: { total: number; growth: number };
  orders: { total: number; growth: number };
  conversionRate: { value: number; growth: number };
}

export interface TrendItem {
  date: string;
  revenue: number;
  users: number;
  orders: number;
}

export interface TrafficSource {
  source: string;
  percentage: number;
  color: string;
}

export interface TopProduct {
  id: string;
  name: string;
  sales: number;
  revenue: number;
  growth: number;
}

/* ===== 系统设置 ===== */
export interface SystemConfig {
  siteName: string;
  siteDescription: string;
  logo: string;
  footer: string;
  records: string;
}

export interface EmailConfig {
  host: string;
  port: number;
  username: string;
  encrypted: boolean;
}

export interface SecurityConfig {
  sessionTimeout: number;
  maxLoginAttempts: number;
  passwordPolicy: string;
  twoFactorEnabled: boolean;
}
