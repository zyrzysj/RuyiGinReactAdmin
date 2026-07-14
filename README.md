
<p align="center">
  <img src="frontend/public/favicon.svg" alt="如意管理" width="64" />
</p>

<h1 align="center">RuyiGinReactAdmin · 如意 Gin React 管理后台</h1>

<p align="center">
  🚧 <strong>项目早期开发中</strong> — 基于 <b>React 19</b> + <b>TypeScript</b> + <b>Gin</b> 的全栈管理后台模板
</p>

<br/>

## 📖 项目简介

**RuyiGinReactAdmin**（如意 Gin React 管理后台）是一个正在建设中的全栈企业级后台管理面板。项目名称 "如意" 寓意顺心如意、灵活便捷。

- **前端**：React 19 + TypeScript + Vite，**零第三方 UI 库**，全部组件手写定制，搭配国风科技蓝主题
- **后端**（规划中）：Go + Gin 框架，提供 RESTful API

> ⏳ 当前版本仅包含前端仪表盘界面，使用 Mock 数据展示布局与设计风格。后端部分正在开发中。

<br/>

## ✨ 功能特性

### ✅ 已完成

| 功能 | 说明 |
|------|------|
| 🎨 **国风科技主题** | 深蓝 + 金色定制 CSS 变量体系 |
| 📊 **数据概览仪表盘** | 统计卡片、营收趋势图、快捷操作 |
| 📋 **最近订单列表** | Mock 数据表格，含状态标签 |
| 🔍 **全局搜索栏** | 顶栏居中搜索，支持 `Cmd+K` 快捷键 |
| 📱 **响应式侧边栏** | 主导航 + 底部辅助菜单 |
| 🔔 **通知中心** | 铃铛图标 + 未读红点指示 |

### 🗺️ 规划中

| 功能 | 状态 |
|------|------|
| 🔐 用户认证与权限管理 | 待开发 |
| 👥 用户管理页面 | 待开发 |
| 📦 订单管理页面 | 待开发 |
| 🏷️ 产品管理页面 | 待开发 |
| 📈 数据分析页面 | 待开发 |
| ⚙️ 系统设置页面 | 待开发 |
| 🖥️ Go/Gin 后端 API | 待开发 |
| 💾 数据库集成 | 待开发 |

<br/>

## 🛠️ 技术栈

### 前端

| 技术 | 版本 | 用途 |
|------|------|------|
| [React](https://react.dev/) | ^19.2.7 | UI 框架 |
| [TypeScript](https://www.typescriptlang.org/) | ~6.0.2 | 类型安全 |
| [Vite](https://vitejs.dev/) | ^5.4.21 | 构建工具 |
| [Oxlint](https://oxc.rs/) | ^1.71.0 | 代码检查 |

### 后端（规划中）

| 技术 | 用途 |
|------|------|
| [Go](https://go.dev/) | 后端语言 |
| [Gin](https://gin-gonic.com/) | HTTP Web 框架 |
| [GORM](https://gorm.io/) | ORM 数据库操作 |
| MySQL / PostgreSQL | 数据库 |

<br/>

## 📁 项目结构

```
RuyiGinReactAdmin/
├── package.json                  # 根项目配置（统一启动脚本）
├── frontend/                     # 前端项目
│   ├── public/                   # 静态资源
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/               # 图片等资源
│   │   ├── components/           # 页面组件
│   │   │   ├── Dashboard.*       # 仪表盘
│   │   │   ├── Users.*           # 用户管理
│   │   │   ├── Orders.*          # 订单管理
│   │   │   ├── Products.*        # 产品管理
│   │   │   ├── Analytics.*       # 数据分析
│   │   │   ├── Settings.*        # 系统设置
│   │   │   ├── Help.*            # 帮助中心
│   │   │   ├── Header.*          # 顶部导航栏
│   │   │   └── Sidebar.*         # 侧边导航栏
│   │   ├── mock/                 # Mock 数据
│   │   ├── services/             # API 服务层
│   │   ├── types/                # TypeScript 类型定义
│   │   └── ...                   # 路由、入口、样式
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
├── backend/                      # 后端项目（开发中）
└── README.md
```

<br/>

## 🚀 快速开始

### 前置环境

- **Node.js** >= 18
- **npm** >= 9

### 安装与运行

```bash
# 1. 安装根目录依赖（concurrently）
npm install

# 2. 安装前端依赖
cd frontend && npm install && cd ..

# 3. 启动开发服务器（根目录）
npm run dev
```

浏览器打开 `http://localhost:5173` 即可查看效果。

### 构建生产版本

```bash
npm run build
```

构建产物输出至 `frontend/dist/`，可通过 `npm run preview` 本地预览。

<br/>

## 📜 可用脚本

所有命令在**项目根目录**执行：

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动前端开发服务器（热更新） |
| `npm run build` | TypeScript 类型检查 + Vite 生产构建 |
| `npm run preview` | 本地预览生产构建 |
| `npm run lint` | 使用 Oxlint 进行代码检查 |
| `npm run dev:frontend` | 等同于 `dev`，显式启动前端 |
| `npm run dev:backend` | 启动 Go 后端（需先实现 `backend/`） |
| `npm run dev:all` | 同时启动前端 + 后端（需先实现后端） |

<br/>

## 🎨 设计主题

项目采用自定义 **"如意国风科技蓝"** 主题，通过 CSS 变量集中管理：

| 变量 | 值 | 用途 |
|------|----|------|
| `--primary-bg` | `#0a1830` | 主背景深蓝 |
| `--primary-blue` | `#4a9eff` | 主题蓝色 |
| `--accent-gold` | `#c9a84c` | 金色点缀 |
| `--success-green` | `#22c55e` | 成功状态 |
| `--warning-orange` | `#f59e0b` | 警告状态 |
| `--danger-red` | `#ef4444` | 危险状态 |
| `--info-blue` | `#3b82f6` | 信息提示 |

> 主题变量定义在 `frontend/src/index.css` 中，可全局替换。

<br/>

## 🗺️ 开发路线图

```
Phase 1: 前端骨架（当前）
├── 仪表盘概览页面        ✅
├── 侧边栏导航 + 顶栏     ✅
├── Mock 数据层           ✅
└── 国风科技主题           ✅

Phase 2: 前端完善
├── React Router 路由集成  ⬜
├── 用户/订单/产品页面     ⬜
├── 数据分析页面           ⬜
├── 系统设置 + 帮助中心    ⬜
└── 主题切换（暗色模式）   ⬜

Phase 3: 后端开发
├── Go/Gin 项目骨架        ⬜
├── RESTful API 设计       ⬜
├── JWT 认证               ⬜
├── 数据库设计与集成        ⬜
└── API 接口对接前端        ⬜

Phase 4: 生产完善
├── 权限管理 RBAC          ⬜
├── 单元测试 + E2E 测试    ⬜
├── Docker 部署            ⬜
└── CI/CD 流水线           ⬜
```

<br/>

## 🤝 贡献指南

欢迎贡献！目前项目处于早期阶段，如果您有兴趣参与：

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交您的改动 (`git commit -m 'feat: add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

<br/>

## 📄 开源协议

[MIT](LICENSE)

<br/>

## 🔗 相关链接

- [Vite 官方文档](https://vitejs.dev/)
- [React 官方文档](https://react.dev/)
- [Gin Web Framework](https://gin-gonic.com/)
- [Oxlint 规则文档](https://oxc.rs/docs/guide/usage/linter/rules)
