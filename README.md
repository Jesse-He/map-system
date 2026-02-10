# map-system

一个基于 React + Vite 的单页应用，集成 Ant Design、MapLibre GL JS 与 Zustand，用于气象风险可视化。

## 项目结构

```
map-system/
├─ src/
│  ├─ components/        # 通用组件（Sidebar、Toolbar、MapView）
│  ├─ pages/             # 业务页面（公共服务、暴雨、雷电、台风等）
│  ├─ router/            # 路由配置（HashRouter）
│  ├─ state/             # 全局状态（Zustand）
│  ├─ services/          # 接口与数据服务
│  ├─ data/              # 静态数据（GBA.geojson）
│  ├─ styles/            # 全局样式
│  ├─ App.jsx            # 应用视图（布局、侧栏、舞台）
│  └─ main.jsx           # 入口文件（样式与 App 挂载）
├─ package.json
└─ README.md
```

- 地图组件：`src/components/MapView.jsx` 使用 MapLibre GL JS 渲染底图，并在 Canvas 叠加特效图层
- 路由模式：HashRouter，页面路径如 `/#/typhoon`
- 侧栏菜单：Antd Menu，支持折叠展开，随窗口宽度自适应

## 启动与开发

1. 安装依赖
   ```
   npm install
   ```
2. 启动开发服务器
   ```
   npm run dev
   ```
   - 本地访问：http://localhost:5173/

3. 代码检查与格式化
   ```
   npm run lint
   npm run format
   ```

## 技术栈

- 构建：Vite
- 前端：React 18
- UI：Ant Design 6
- 地图：MapLibre GL JS
- 状态管理：Zustand

## 环境变量

- `VITE_APP_TITLE`：页面标题
- `VITE_APP_API_BASE`：接口基础地址（可选）

## 地图与特效

- 底图：OpenStreetMap 瓦片
- 范围：最大浏览范围约束为中国大陆区域
- 中心：自动定位至 `src/data/GBA.geojson` 的包围盒中心
- 特效图层：
  - 暴雨风险（`/#/`）与雷电预报（`/#/lightning`）：雨滴效果
  - 台风预报（`/#/typhoon`）：风场粒子效果
  - 特效范围受 `GBA.geojson` 边界限制，不会溢出

## 目录约定

- 新增页面统一放置于 `src/pages/`，并在 `src/router/index.jsx` 中注册路由
- 通用组件放置于 `src/components/`
- 静态数据与边界文件放置于 `src/data/`
