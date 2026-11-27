# ARCH·CORE — 个人工程星图（v3）

面向个人作品展示、方法论沉淀与工程履历的静态门户工程。以“行星 = 长期深耕工作领域、小行星 = 领域内具体项目、四象限星核 = 底层工程方法”为核心拓扑，提供「作品 · 方法 · 履历 · 札记」四栏结构。

## 目录结构

- `src/data/cosmos.js`：站点主数据源（`OWNER`、`SITE_CONFIG`、`CORE`、`DOMAINS` 四大领域与各自 `moons` 项目、`RESUME`、`UI`）
- `src/data/notesMeta.js` / `src/data/notes.js` / `src/notes/*.md`：双语 Markdown 工程札记
- `src/components/EphemerisPlate.jsx`：纯几何天文星历 SVG 图版（开普勒偏心椭圆、40° 渐隐尾迹、卫星轨道与小行星、左下角天体几何剖面小窗、指针方位角游标）
- `src/components/HomeView.jsx`：首页（主宣言、当前状态与四大领域索引）
- `src/components/DomainPage.jsx`：统一二级领域专页（局部星域子图、页内项目切换、问题→做法→结果案例摘要、实机图集与灯箱、`MediaLightbox.jsx`）
- `src/components/ArchitecturePage.jsx`：方法论专页（四象限星核坐标图与跨领域映射矩阵）
- `src/components/ResumePage.jsx`：可打印个人工程履历（支持导出 PDF）
- `src/components/NotesPage.jsx` & `MarkdownView.jsx`：工程札记列表与文章阅读器
- `src/audio/bgmEngine.js` & `public/portal-assets/audio/`：轻柔背景音轨引擎（支持 `M` 键启停）
- `scripts/prepare-media.py`：从父工作区批量生成 WebP 图集与无声 MP4 循环预览
- `scripts/generate-og.mjs` & `scripts/prerender.mjs`：生成全路由 Open Graph 分享图，并在构建期预渲染独立路由 HTML、`sitemap.xml` 与 `robots.txt`

## 本地开发与构建

```powershell
cd portal
npm install
npm run dev
```

默认开发端口：`http://127.0.0.1:5180/`（生产预览端口 `4180`）。

```powershell
npm run build:og   # 生成或更新 public/portal-assets/og/*.png
npm run build      # Vite 构建 + 预渲染各路由静态 HTML
```

## CloudBase 静态托管部署

`vite.config.js` 使用 `base: '/'` 与独立资源目录 `portal-assets/`，搭配预渲染静态路由与 Hash 路由兼容，确保部署到 CloudBase 根目录 `/` 时与 `/joint-observation/`、`/earth-hypervolume/`、`/office/` 子路径零冲突。

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-cloudbase.ps1
```
