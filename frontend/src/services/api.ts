/**
 * API 服务层
 *
 * 【设计说明】
 * 当前所有服务使用 Mock 数据。对接后端时只需：
 * 1. 实现各 service 中的真实 API 调用（替换 mock 逻辑）
 * 2. 不需要改动页面代码
 *
 * 所有接口返回 Promise，与真实 API 行为一致。
 */

import type {
  User, UserFormData, PageResult, QueryParams,
  Order, Product,
  AnalyticsOverview, TrendItem, TrafficSource, TopProduct,
  SystemConfig, EmailConfig, SecurityConfig,
} from '../types';
import {
  users as mockUsers, orders as mockOrders, products as mockProducts,
  analyticsOverview, trendData, trafficSources, topProducts,
  defaultSystemConfig, defaultEmailConfig, defaultSecurityConfig,
} from '../mock/data';

/* ===== 配置（对接后端时修改此处） ===== */
// const API_BASE = '/api';

/* ===== 模拟延迟 ===== */
function delay(ms = 200): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/* ===== 分页辅助 ===== */
function paginate<T>(list: T[], params: QueryParams): PageResult<T> {
  const page = params.page || 1;
  const pageSize = params.pageSize || 10;
  const start = (page - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  };
}

/* ===== 筛选辅助 ===== */
function filterByKeyword<T>(list: T[], keyword: string, fields: (keyof T)[]): T[] {
  if (!keyword) return list;
  const kw = keyword.toLowerCase();
  return list.filter((item) =>
    fields.some((f) => {
      const val = item[f];
      return val != null && String(val).toLowerCase().includes(kw);
    })
  );
}

/* ========================================================================
 * 用户服务
 * ======================================================================== */
export const userService = {
  async getList(params: QueryParams = {}): Promise<PageResult<User>> {
    await delay();
    let list = [...mockUsers];
    if (params.keyword) {
      list = filterByKeyword(list, params.keyword as string, ['name', 'email', 'phone', 'department']);
    }
    if (params.role) {
      list = list.filter((u) => u.role === params.role);
    }
    if (params.status) {
      list = list.filter((u) => u.status === params.status);
    }
    return paginate(list, params);
  },

  async getById(id: string): Promise<User | undefined> {
    await delay();
    return mockUsers.find((u) => u.id === id);
  },

  async create(data: UserFormData): Promise<User> {
    await delay(300);
    const user: User = {
      id: `U-${String(mockUsers.length + 1).padStart(3, '0')}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      status: data.status,
      department: data.department,
      createdAt: new Date().toISOString().slice(0, 10),
      lastLogin: '-',
    };
    return user;
  },

  async update(id: string, data: Partial<UserFormData>): Promise<void> {
    await delay(300);
    const idx = mockUsers.findIndex((u) => u.id === id);
    if (idx > -1) Object.assign(mockUsers[idx], data);
  },

  async remove(id: string): Promise<void> {
    await delay(200);
    const idx = mockUsers.findIndex((u) => u.id === id);
    if (idx > -1) mockUsers.splice(idx, 1);
  },

  async batchRemove(ids: string[]): Promise<void> {
    await delay(300);
    ids.forEach((id) => {
      const idx = mockUsers.findIndex((u) => u.id === id);
      if (idx > -1) mockUsers.splice(idx, 1);
    });
  },
};

/* ========================================================================
 * 订单服务
 * ======================================================================== */
export const orderService = {
  async getList(params: QueryParams = {}): Promise<PageResult<Order>> {
    await delay();
    let list = [...mockOrders];
    if (params.keyword) {
      list = filterByKeyword(list, params.keyword as string, ['id', 'customer', 'product', 'contact']);
    }
    if (params.status) {
      list = list.filter((o) => o.status === params.status);
    }
    if (params.category) {
      list = list.filter((o) => o.category === params.category);
    }
    list.sort((a, b) => b.createTime.localeCompare(a.createTime));
    return paginate(list, params);
  },

  async getById(id: string): Promise<Order | undefined> {
    await delay();
    return mockOrders.find((o) => o.id === id);
  },
};

/* ========================================================================
 * 产品服务
 * ======================================================================== */
export const productService = {
  async getList(params: QueryParams = {}): Promise<PageResult<Product>> {
    await delay();
    let list = [...mockProducts];
    if (params.keyword) {
      list = filterByKeyword(list, params.keyword as string, ['name', 'category', 'description']);
    }
    if (params.category) {
      list = list.filter((p) => p.category === params.category);
    }
    if (params.status) {
      list = list.filter((p) => p.status === params.status);
    }
    return paginate(list, params);
  },

  async getById(id: string): Promise<Product | undefined> {
    await delay();
    return mockProducts.find((p) => p.id === id);
  },

  async getCategories(): Promise<string[]> {
    await delay(50);
    return [...new Set(mockProducts.map((p) => p.category))];
  },
};

/* ========================================================================
 * 数据分析服务
 * ======================================================================== */
export const analyticsService = {
  async getOverview(): Promise<AnalyticsOverview> {
    await delay();
    return analyticsOverview;
  },

  async getTrends(): Promise<TrendItem[]> {
    await delay();
    return trendData;
  },

  async getTrafficSources(): Promise<TrafficSource[]> {
    await delay();
    return trafficSources;
  },

  async getTopProducts(): Promise<TopProduct[]> {
    await delay();
    return topProducts;
  },
};

/* ========================================================================
 * 系统设置服务
 * ======================================================================== */
export const settingsService = {
  async getSystemConfig(): Promise<SystemConfig> {
    await delay();
    return { ...defaultSystemConfig };
  },
  async updateSystemConfig(data: SystemConfig): Promise<void> {
    await delay(300);
    Object.assign(defaultSystemConfig, data);
  },
  async getEmailConfig(): Promise<EmailConfig> {
    await delay();
    return { ...defaultEmailConfig };
  },
  async updateEmailConfig(data: EmailConfig): Promise<void> {
    await delay(300);
    Object.assign(defaultEmailConfig, data);
  },
  async getSecurityConfig(): Promise<SecurityConfig> {
    await delay();
    return { ...defaultSecurityConfig };
  },
  async updateSecurityConfig(data: SecurityConfig): Promise<void> {
    await delay(300);
    Object.assign(defaultSecurityConfig, data);
  },
};
