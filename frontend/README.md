# RuyiGinReactAdmin — 前端

RuyiGinReactAdmin 的前端部分，基于 **React 19** + **TypeScript** + **Vite** 构建。

## 技术栈

- **React 19** — 最新版本 UI 框架
- **TypeScript 6** — 类型安全
- **Vite 5** — 快速开发与构建
- **Oxlint** — 高性能代码检查工具（替代 ESLint）
- **纯 CSS** — 零第三方 UI 库，手写国风科技主题

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发环境（热更新）
npm run dev

# 构建生产版本
npm run build

# 本地预览构建产物
npm run preview

# 代码检查
npm run lint
```

## 项目结构

```
src/
├── assets/          # 静态资源（图片）
├── components/      # 组件
│   ├── Dashboard.*  # 仪表盘页面
│   ├── Header.*     # 顶部导航栏
│   └── Sidebar.*    # 侧边导航栏
├── mock/            # Mock 数据
│   └── data.ts
├── App.tsx          # 根组件
├── App.css
├── main.tsx         # 入口
└── index.css        # 全局样式与主题变量
```

## 主题

使用 CSS 变量定义 "如意国风科技蓝" 主题，主色为深蓝 (`#0a1830`) + 金色点缀 (`#c9a84c`)，所有变量集中在 `src/index.css` 中，方便全局换肤。
