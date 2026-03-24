# Vue3 + TypeScript + Pinia + Vite + Element Plus 项目脚手架

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集，提供类型安全
- **Pinia** - Vue 的状态管理库
- **Vue Router** - Vue.js 官方路由
- **Vite** - 新一代前端构建工具
- **Element Plus** - 基于 Vue 3 的组件库
- **Axios** - HTTP 请求库
- **SCSS** - CSS 预处理器
- **ESLint + Prettier** - 代码规范和格式化工具

## 项目结构

```
vue3-ts-starter/
├── public/                          # 静态资源
├── src/
│   ├── api/                         # API 接口层
│   │   ├── index.ts
│   │   └── modules/
│   │       ├── user.ts
│   │       └── common.ts
│   ├── assets/                      # 资源文件
│   │   └── styles/
│   │       ├── index.scss
│   │       ├── variables.scss
│   │       ├── mixins.scss
│   │       └── reset.scss
│   ├── components/                  # 公共组件
│   │   └── common/
│   │       ├── AppHeader.vue
│   │       ├── AppSidebar.vue
│   │       └── AppFooter.vue
│   ├── composables/                 # 组合式函数
│   ├── layouts/                     # 布局组件
│   │   ├── DefaultLayout.vue
│   │   └── BlankLayout.vue
│   ├── router/                      # 路由配置
│   │   ├── index.ts
│   │   └── modules/
│   ├── stores/                      # Pinia 状态管理
│   │   ├── index.ts
│   │   └── modules/
│   │       ├── user.ts
│   │       ├── app.ts
│   │       └── theme.ts
│   ├── types/                       # TypeScript 类型定义
│   │   ├── api.ts
│   │   ├── user.ts
│   │   └── global.d.ts
│   ├── utils/                       # 工具函数
│   │   ├── request.ts               # 请求封装
│   │   ├── storage.ts
│   │   ├── auth.ts
│   │   └── validate.ts
│   ├── views/                       # 页面视图
│   │   ├── Home/index.vue
│   │   ├── Login/index.vue
│   │   ├── User/index.vue
│   │   ├── User/Profile.vue
│   │   └── 404.vue
│   ├── App.vue
│   └── main.ts
├── .env
├── .env.development
├── .env.production
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

### 代码检查和格式化

```bash
# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 功能特性

- ✅ Vue 3 Composition API
- ✅ TypeScript 类型支持
- ✅ Pinia 状态管理 + 持久化
- ✅ Vue Router 路由守卫
- ✅ Element Plus UI 组件库
- ✅ Axios 请求封装和拦截器
- ✅ 自动导入配置
- ✅ SCSS 样式变量和混合
- ✅ ESLint + Prettier 代码规范
- ✅ 环境变量配置
- ✅ 默认布局和页面示例

## 测试账号

- 用户名：admin
- 密码：123456

## License

MIT
