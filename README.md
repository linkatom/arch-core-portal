# ARCH·CORE — 个人工程星图（v3.1）

面向个人工程作品展示、方法论沉淀与工程履历的静态技术图版门户（[李琨 · LinkAtom](https://github.com/linkatom)）。以「行星 = 长期深耕工作领域、小行星 = 领域内具体项目、四象限星核 = 底层工程方法」为核心拓扑，提供「作品 · 方法 · 履历 · 札记」四栏主干与独立项目全卷（`#/work/:id`）。

- 在线主页：<https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com/>
- 关联开源仓库：
  - [联合观测 `joint-observation`](https://github.com/linkatom/joint-observation) — 通用框架 1.0 + 电侦（ELINT）能力包星座协同仿真平台
  - [地球超体 `earth-hypervolume`](https://github.com/linkatom/earth-hypervolume) — 物理观测 × 数字认知 × 赛博信息三域协同推演沙盘
  - [Muse AI 办公室 `muse-office`](https://github.com/linkatom/muse-office) — L0–L4 五层治理 3D 智能体工作室与双模协作看板

## v3.1 目录结构

- `src/data/cosmos.js`：站点唯一数据源（`OWNER`、`SITE_CONFIG`、`CORE`、`DOMAINS` 四大领域与各自 `moons`、`RESUME`、`UI`）
- `src/data/notesMeta.js` / `src/data/notes.js` / `src/notes/*.md`：中英双语 Markdown 工程札记
- `src/components/EphemerisPlate.jsx`：纯几何天文星历 SVG 图版（开普勒偏心椭圆、40° 渐隐尾迹、卫星轨道、左下角天体几何剖面小窗与光标方位角游标）
- `src/components/HomeView.jsx`：首页（主宣言、作者与当前专注状态、四大领域索引）
- `src/components/DomainPage.jsx`：领域专页（局部星域子图、卫星切换、轨道要素与摘要）
- `src/components/WorkPage.jsx` & `FigPlate.jsx` & `SpectrumSchematic.jsx`：项目全卷专页，按四大领域呈现 `instrument` / `blueprint` / `oscilloscope` / `paper` 四种图版表面、看这里（Look Here）标注、取舍对比、架构说明与频谱交互蓝图
- `src/components/ArchitecturePage.jsx`：方法论专页（四象限星核坐标图与跨领域映射矩阵）
- `src/components/ResumePage.jsx`：可打印个人工程履历（浅色排版导出 PDF）
- `src/components/NotesPage.jsx` & `MarkdownView.jsx`：工程札记列表与文章阅读器
- `src/audio/bgmEngine.js` & `public/portal-assets/audio/`：轻柔低通循环背景音轨（`M` 键启停）
- `scripts/prepare-media.py`：批量压缩生成 WebP 图集与无声 H.264 样片
- `scripts/generate-og.mjs` & `scripts/prerender.mjs`：生成全路由（含 `/domains/.../`、`/work/.../`、`/notes/.../`）Open Graph 分享图、预渲染 HTML、`sitemap.xml` 与 `robots.txt`
- `scripts/capture.mjs`：基于 Playwright + Microsoft Edge 的桌面/移动端自动化截图、破图/溢出与交互验收脚本

## 本地开发与构建

```powershell
npm ci
npm run dev
```

默认开发端口：`http://127.0.0.1:5180/`（生产预览端口 `4180`）。

```powershell
npm run build:og          # 更新 public/portal-assets/og/*.png（含全部项目全卷卡片）
npm run build             # Vite 构建 + 全路由静态 HTML 预渲染
node scripts/capture.mjs verify   # 无头校验所有路由及交互无报错、无断图、无横向溢出
```

## CloudBase 静态托管部署

`vite.config.js` 使用 `base: '/'` 与独立资源目录 `portal-assets/`，搭配预渲染静态路由与 Hash 路由兼容，确保部署到 CloudBase 根目录 `/` 时与 `/joint-observation/`、`/earth-hypervolume/`、`/office/` 子路径零冲突。

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-cloudbase.ps1
```
