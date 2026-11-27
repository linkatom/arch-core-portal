# ARCH·CORE — 个人工程星图（v3 两级领域模型）

面向个人简历与多领域成果展示的前端门户工程。以“行星 = 长期深耕工作领域、小行星 = 领域内具体项目与实证体、外环带 = 离散工具归档”为核心拓扑，采用**两级扁平路由**与**悬停按域显色的纯几何天文星历图版**。

## 目录结构

- `src/data/cosmos.js`：唯一数据源（`SITE_CONFIG`、`DOMAINS` 四大领域与各自 `moons` 项目、预留 `ARCHIVE_BELT`、`RESUME`）
- `src/components/EphemerisPlate.jsx`：方向 A 纯几何天文星历 SVG 图版（开普勒偏心椭圆、40° 渐隐尾迹、卫星轨道与小行星、左下角天体几何剖面小窗、指针方位角游标）
- `src/components/HomeView.jsx`：首页（主宣言 + 四大领域索引 + 动态统计底栏）
- `src/components/DomainPage.jsx`：统一二级领域专页（`#/domains/:slug?item=...`，内含局部星域子图、页内小行星切换、媒体占位槽、环境自适应实机入口与 GitHub 仓库入口）
- `src/components/ArchitecturePage.jsx`：总技术架构观（`#/architecture`，三元重心分布图与跨领域映射矩阵）
- `src/components/ResumePage.jsx`：可打印个人工程履历（`#/resume`）
- `src/audio/bgmEngine.js` & `public/portal-assets/audio/`：轻柔背景音轨引擎（Web Audio 无缝采样循环、阅读页自动降音低通滤波、切标签页自动暂停；无自定义音频时回退纯合成铺底，默认接入 `orbital-ascent-loop.m4a`）
- `src/components/ContactModal.jsx` & `src/components/CommandModal.jsx`：联络弹窗与全局搜索索引（支持 `M` 键一键启停声轨）

## 本地开发与构建

```powershell
cd portal
npm install
npm run dev
```

默认开发端口：`http://127.0.0.1:5180/`（生产构建预览端口 `4180`）。

## CloudBase 静态托管部署

`vite.config.js` 使用 `base: './'` 与独立资源目录 `portal-assets/`，搭配 Hash 路由，确保部署到 CloudBase 根目录 `/` 时与 `/earth-hypervolume/`、`/office/` 子路径零冲突。

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-cloudbase.ps1
```
