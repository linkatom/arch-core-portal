/**
 * Single source of truth for the Orbital Domain Atlas, Four-Quadrant Star Core,
 * Domain Monographs, Work Dossiers, and Builder Trajectory (星路).
 *
 * Extension guide:
 * - New domain planet: append an entry to `DOMAINS` with `shape`, `surface` & calibrated `accent`.
 * - New project / sub-project: append an item to that domain's `moons` array.
 * - Archive an older experiment: set `visibility: 'archive'` on any moon or add to `ARCHIVE_BELT`.
 */

export const SITE_CONFIG = {
  // Origin hosting the cloud demos (/joint-observation/, /earth-hypervolume/, /office/).
  cloudOrigin: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com',
  // Canonical public origin of this portal. Switch to your custom domain once bound;
  // share cards, canonical links and sitemap.xml are generated from it at build time.
  siteOrigin: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com',
  contact: {
    // Every channel renders only when it has a value. Unfilled channels stay hidden on the
    // public site; on localhost a "待补充" hint lists them (see ContactModal.jsx).
    email: null,
    github: 'https://github.com/linkatom',
    extra: [],
  },
};

/**
 * Who this site belongs to. Leave a field null to hide it; the codename is used as a fallback.
 */
export const OWNER = {
  name: { zh: '李琨 · LinkAtom', en: 'Kun Li (LinkAtom)' },
  role: {
    zh: '体系仿真 · 智能体系统 · 交互仪器工程师',
    en: 'Simulation · Agent Systems · Interactive Instruments Engineer',
  },
  now: {
    zh: '正在做：联合观测 1.0 电侦框架、地球超体三域协同与 Muse Office 双模协作看板',
    en: 'Now: Joint Observation 1.0 ELINT framework, Earth Hypervolume tri-domain ops & Muse Office dual-mode relay',
  },
  availability: {
    zh: '欢迎交流合作',
    en: 'Open to conversations & collaboration',
  },
};

export const STATUS = {
  live: { zh: '在线运行', en: 'Live' },
  active: { zh: '工程基线', en: 'Baseline' },
  integrating: { zh: '接入中', en: 'Integrating' },
  planned: { zh: '规划中', en: 'Planned' },
  incubating: { zh: '探索孵化', en: 'Incubating' },
  archived: { zh: '已归档', en: 'Archived' },
};

export const CORE = {
  codename: 'ARCH·CORE',
  year: '2026',
  index: { zh: '个人工程星图', en: 'Personal Engineering Atlas' },
  claim: {
    zh: ['构建可被理解的', '复杂系统'],
    en: ['Building complex systems', 'that can be understood'],
  },
  lead: {
    zh: '工程科学、系统哲学、交互工学、设计美学。四象限立核，四领域并行。',
    en: 'Engineering science, system philosophy, interaction ergonomics, design aesthetics—four quadrants, four domains.',
  },
  thesis: {
    zh: '当物理现实、认知模型、操作仪器与审美形式落在同一套坐标系里，复杂性就可以被阅读、被控制、被验证。星核以四象限为基，四颗领域行星与环绕其侧的小行星共同构成这套系统的实证。',
    en: 'When physical reality, cognitive models, operable instruments and aesthetic form share one coordinate frame, complexity becomes legible, controllable and verifiable. The four-quadrant core grounds four domain planets and their orbiting project moons.',
  },
  // Four Quadrants mapped 1-to-1 to the four Domain Planets
  pillars: [
    {
      id: 'science',
      no: 'I',
      quadrant: 'Q1',
      domainSlug: 'simulation',
      title: { zh: '工程科学', en: 'Engineering Science' },
      axiom: { zh: '先确定，再可视。', en: 'Determinism before depiction.' },
      body: {
        zh: '所有视图读取同一份数据模型。时间可以回放，状态可以追溯，推演结论可以复核。',
        en: 'Every view reads one data model. Time can be replayed, state traced, conclusions verified.',
      },
      principles: [
        { zh: '单一数据源与同源证据', en: 'Single source & shared evidence' },
        { zh: '确定性时间轴与可回放剧本', en: 'Deterministic replayable timeline' },
        { zh: '可复现的场景契约与构建', en: 'Reproducible scenes & releases' },
      ],
    },
    {
      id: 'philosophy',
      no: 'II',
      quadrant: 'Q2',
      domainSlug: 'systems',
      title: { zh: '系统哲学', en: 'System Philosophy' },
      axiom: { zh: '分层，而不越层。', en: 'Layered, never bypassed.' },
      body: {
        zh: '人定目标、审边界、做最终拍板；系统负责拆解、调度与回传。权责清晰，各守边界。',
        en: 'People set goals and sign off; systems decompose, orchestrate and report within strict boundaries.',
      },
      principles: [
        { zh: 'L0–L4 逐层治理与回传', en: 'L0–L4 layered governance' },
        { zh: '人在回路中的发布确认门禁', en: 'Human sign-off release gate' },
        { zh: '领域轨道与具体项目解耦', en: 'Domains decoupled from instances' },
      ],
    },
    {
      id: 'ergonomics',
      no: 'III',
      quadrant: 'Q3',
      domainSlug: 'instruments',
      title: { zh: '交互工学', en: 'Interaction Ergonomics' },
      axiom: { zh: '把不可见信号做成趁手仪器。', en: 'Turning signals into operable instruments.' },
      body: {
        zh: '面向高密度工程观测与多维频谱，追求零遮挡读数、跟手操作与人机协同研判效率。',
        en: 'Built for dense telemetry and multidimensional signals—clear readouts, tactile control and assisted diagnosis.',
      },
      principles: [
        { zh: '零遮挡精密读数布局', en: 'Unoccluded instrument readouts' },
        { zh: '渲染层与信号适配器解耦', en: 'Decoupled adapter pipelines' },
        { zh: '焦点始终由操作者掌控', en: 'Operator keeps control of focus' },
      ],
    },
    {
      id: 'aesthetics',
      no: 'IV',
      quadrant: 'Q4',
      domainSlug: 'media',
      title: { zh: '设计美学', en: 'Design Aesthetics' },
      axiom: { zh: '每一笔都承担语义与情绪。', en: 'Every stroke carries sense and poise.' },
      body: {
        zh: '从克制的排版秩序出发，延伸到文字、音律、动态图形与影像光影，让理性与美感彼此校准。',
        en: 'From typographic order to kinetic text, sound, motion and imagery—calibrating rigor with aesthetic sensibility.',
      },
      principles: [
        { zh: '语义编码先于无意义装饰', en: 'Semantics before ornament' },
        { zh: '静默秩序与按域显色节奏', en: 'Quiet order, pigment on focus' },
        { zh: '文字、声画与实时几何表达', en: 'Type, audio-visual & shader craft' },
      ],
    },
  ],
};

export const DOMAINS = [
  {
    slug: 'simulation',
    no: '01',
    orbit: 1,
    phase: 0.78,
    eccentricity: 0.08,
    periapsisDeg: -18,
    shape: 'concentric',
    insetType: 'globe-lattice',
    surface: 'instrument',
    accent: '#FF5A1F',
    quadrantPillarId: 'science',
    status: 'live',
    visibility: 'featured',
    name: { zh: '体系仿真与空间推演', en: 'Systems Simulation & Spatial Modeling' },
    plateLabel: { zh: '体系仿真与空间推演', en: 'Systems Simulation' },
    latin: 'Orbital Observation & Cognitive Earth',
    line: {
      zh: '天基星座协同推演与物理—数字—赛博三域认知建模',
      en: 'Space-based constellation simulation & physical–digital–cyber cognitive modeling',
    },
    overview: {
      zh: '对应星核第一象限「工程科学」。围绕复杂空间体系展开：从多星多轨道的场景编排出发，把物理观测、时空演化状态、赛博信息流与数字认知推理放进同一三维坐标系，兼顾工程确定性与汇报可读性。',
      en: 'Grounded in Quadrant I (Engineering Science). Bridges multi-orbit scenario choreography, cyber infosphere streams and cognitive world modeling inside one deterministic 3D coordinate frame.',
    },
    axes: {
      science: { zh: '版本化场景契约与同源证据模型', en: 'Versioned scene contracts & shared evidence' },
      philosophy: { zh: '场景、内核与发行流程严格解耦', en: 'Decoupled scene, engine & release flow' },
      ergonomics: { zh: '多视角联动与汇报人讲解保持', en: 'Synced lenses & presenter narration hold' },
      aesthetics: { zh: '轨道分色与三域视觉语义对齐', en: 'Orbital colour coding & tri-domain semantics' },
    },
    weights: [0.46, 0.18, 0.16, 0.2],
    moons: [
      {
        id: 'constellation',
        code: '01.1',
        name: { zh: '联合观测', en: 'Joint Observation' },
        latin: 'GEV Constellation & ELINT Simulator',
        line: {
          zh: '通用框架 1.0 与电侦（ELINT）能力包驱动的星座协同仿真平台',
          en: 'Constellation co-simulation platform powered by Generic Framework 1.0 & the ELINT capability pack',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: '1.0 · gev-scene/27 · /joint-observation/',
        role: { zh: '平台架构 · 物理内核 · 电侦工作台 · 发行体系', en: 'Platform architecture · Physics · ELINT workbench · Release' },
        stack: ['Cesium', 'satellite.js', 'Web Workers', 'JavaScript', 'Node.js', 'Puppeteer'],
        brief: {
          problem: {
            zh: '多星多轨道的协同观测与电子侦察，既要满足物理精度（机动目标、信号碰撞、自适应零陷、GDOP/CRLB 误差分析）与回归可复核，又要在汇报现场让决策者看清时空因果。',
            en: 'Multi-orbit coordinated observation and ELINT require strict physical fidelity (maneuvering targets, pulse collision, adaptive nulling, GDOP/CRLB error stats) while staying legible during live briefings.',
          },
          approach: {
            zh: '在开源 God’s Eye View 底座上收口为「通用框架 1.0 + 电侦能力包」：纯物理内核受 AST 无 DOM 门禁约束，`SimulationRegistry` 六段流水线与 `gev-scene/20–27` 线性迁移统一调度合作通信、电侦扫描、相控阵 5 视图与真实地形遮挡。',
            en: 'Consolidated on open-source God’s Eye View into Generic Framework 1.0 + an ELINT capability pack: AST-guarded pure physics kernels, a six-stage `SimulationRegistry` pipeline, and linear `gev-scene/20–27` migrations unify cooperative links, ELINT scan/tracking, phased-array 5-view plots and DEM terrain occlusion.',
          },
          outcome: {
            zh: '2026-12-02 合并主线并开放源代码；内置 8 组样例（含高保真「三星15端协同电侦」），云端 `/joint-observation/` 免后端直接交互，本地 4199 工作版同步透传 AIS/OpenSky 与天地图实景图层。',
            en: 'Merged to main and open-sourced with 8 built-in scenarios (including high-fidelity Three-Satellite 15-Terminal ELINT); serverless `/joint-observation/` runs in-browser while the local 4199 workspace proxies live AIS/OpenSky streams and Tianditu basemaps.',
          },
        },
        basis: {
          zh: '基于开源 God’s Eye View（MIT）底座深度重构与二次开发，完整保留 MIT 许可与上游署名。',
          en: 'Built upon the open-source God’s Eye View (MIT) baseline with full MIT license and upstream attribution.',
        },
        overview: {
          zh: '该方向现行主力工程平台，现已收口「通用框架 1.0 + 电侦能力包」基线：场景契约演进至 `gev-scene/27`（支持机动目标动力学、紧耦合 EKF/IMM/AOA、POI 碰撞与相控阵 `uv-hexagonal` 双层扫描），集成全场景电侦态势总览、相控阵 5 视图工作台、蒙特卡洛参数扫描实验台、真 DEM 地形遮挡、NASA Blue Marble 昼夜与天地图底图，以及 `GEV_COSIM_V1` 外部 Python/MATLAB 协同桥。',
          en: 'The flagship simulation workbench, now consolidated as Generic Framework 1.0 + ELINT Capability Pack (`gev-scene/27`). Covers maneuvering target kinematics, tightly coupled EKF/IMM/AOA, pulse collision POI, `uv-hexagonal` phased-array 5-view analysis, Monte Carlo sweeps, DEM terrain masking, NASA Blue Marble/Tianditu layers, and `GEV_COSIM_V1` co-simulation.',
        },
        figures: [
          { value: 'v27', label: { zh: '场景契约版本', en: 'Scene schema' } },
          { value: '8', label: { zh: '内置样例场景', en: 'Sample scenes' } },
          { value: '6', label: { zh: '平台流水线段', en: 'Pipeline stages' } },
          { value: '15+', label: { zh: '电侦协同端数', en: 'ELINT terminals' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '先把物理计算关进无 DOM 的纯函数内核，再谈三维视口、插件能力与智能体建景。',
              en: 'Lock all physics inside DOM-free pure kernels first—before 3D viewports, capability plugins or agentic scene builders.',
            },
            title: { zh: '通用框架 1.0 与 AST 无 DOM 物理门禁', en: 'Generic Framework 1.0 & DOM-free Physics Gate' },
            choice: {
              zh: '通过 `SimulationRegistry` 六段式流水线、`SceneStore` 全局撤销栈、`SurfaceManager` 仲裁器与线性契约迁移（`gev-scene/20–27`），将合作链路、电侦定位、相控阵与蒙特卡洛实验统一为可插拔能力。',
              en: 'Unifies cooperative links, ELINT geolocation, phased-array and Monte Carlo sweeps under a six-stage `SimulationRegistry`, `SceneStore` undo stack, `SurfaceManager`, and linear `gev-scene/20–27` migrations.',
            },
            why: {
              zh: '纯物理内核与能力插件边界由 AST 脚本强制检查，同一份场景既可在浏览器 `60fps` 交互，也能在 Node.js 中脱离 Cesium 跑数千项回归验证。',
              en: 'AST boundary checks guarantee the same physics kernel runs both interactively in Cesium and headlessly across thousands of Node.js unit assertions.',
            },
          },
          {
            title: { zh: '高保真电侦物理核与相控阵 5 视图工作台', en: 'High-Fidelity ELINT Kernel & Phased-Array 5-View Workbench' },
            choice: {
              zh: '在纯内核中实现 CV/CA/CT 机动、脉冲碰撞 POI、`SINR` 同频干扰与 LCMV 自适应零陷、GDOP/CRLB 精度场，并整合相控阵 2D `(u,v)` 热力图、3D 波瓣、阵面 TTD 分区、宽带斜视与 `PA_CODEBOOK_V1` 码表。',
              en: 'Implements CV/CA/CT target motion, pulse-collision POI, `SINR` interference + LCMV nulling and GDOP/CRLB fields alongside a 5-view phased-array workbench with `PA_CODEBOOK_V1`.',
            },
            why: {
              zh: '「三星15端协同电侦」直接通过 45°/4 路物理约束推导瞬时波束覆盖与 CEP50 误差椭圆，配合白话体检框与极坐标雷达图，不用手动调参拼效果。',
              en: 'The Three-Satellite 15-Terminal ELINT scenario derives instantaneous beam grids and CEP50 ellipses from physical 45°/4-beam constraints with plain-language health diagnostics.',
            },
          },
          {
            title: { zh: 'NASA 昼夜 / 天地图实景图层与双态交付', en: 'NASA Day-Night / Tianditu Earth & Dual Delivery' },
            choice: {
              zh: '2026-12 新增本地 NASA Blue Marble / 夜光昼夜切换、3D 薄云壳层、真 DEM 地形遮挡与 Geo-aware AOI 磁吸绘制；云端 `/joint-observation/` 纯前端运行，本地 4199 服务端透传 AIS/OpenSky 实时流。',
              en: 'Adds local NASA Blue Marble / city night-lights, 3D thin cloud shell, DEM terrain masking and magnetic AOI drawing; cloud `/joint-observation/` runs serverless while local 4199 proxies live AIS/OpenSky.',
            },
            why: {
              zh: '公开云端部署不依赖任何服务端密钥即可流畅打开 8 大样例，本地工作室连网后立即切换高精度实景底图与实时空海目标。',
              en: 'Public cloud visitors explore all 8 scenarios with zero API keys, while local 4199 workstations unlock real-time AIS/OpenSky and high-res basemaps.',
            },
          },
        ],
        architectureNote: {
          zh: '全平台采用「航天测控单行顶栏 + 下沉视角胶囊 + 顶部图层速控 + 左对象 / 右分析」布局。点击对象或切至相控阵/态势总览时，所有指标与 2D 科学绘图均通过 `CrossViewProbeBus` 与底层场景唯一真值实时联动。',
          en: 'Uses a compact aerospace single-row header, floating layer toggles and synchronized left-object / right-analytics drawers linked through `CrossViewProbeBus`.',
        },
        ownership: [
          { zh: '主导从开源底座到「通用框架 1.0 + 电侦能力包」五阶段重构与 AST 架构门禁落地', en: 'Led the five-stage refactor from open-source baseline to Generic Framework 1.0 + ELINT Pack with AST boundary gates' },
          { zh: '设计 `gev-scene/20–27` 线性迁移契约、STK 转换器、蒙特卡洛实验台与 `GEV_COSIM_V1` 协同桥', en: 'Designed `gev-scene/20–27` schema migrations, STK converter, Monte Carlo workbench and `GEV_COSIM_V1` co-simulation bridge' },
          { zh: '构建云端 `/joint-observation/` 子路径隔离发布与 4199 桌面工作版同构交付管线', en: 'Built isolated CloudBase `/joint-observation/` releases alongside the local 4199 desktop pipeline' },
        ],
        timeline: [
          {
            date: '2026.12',
            label: { zh: '通用框架 1.0 + 电侦能力包合并主线', en: 'Generic Framework 1.0 + ELINT Pack on main' },
            detail: { zh: '完成 `gev-scene/27`、三星15端协同电侦、相控阵 5 视图、AOI 磁吸与 NASA/天地图实景地球层并开源发布。', en: 'Shipped `gev-scene/27`, 3-sat 15-terminal ELINT, 5-view phased-array workbench, magnetic AOI and NASA/Tianditu Earth layers.' },
          },
          {
            date: '2026.11',
            label: { zh: '五阶段微内核重构与 STK 逐秒对齐', en: 'Five-stage microkernel refactor & STK alignment' },
            detail: { zh: '收敛物理内核与能力插件边界，完成 STK 链路预算核对、J2/J4 对照与 `/joint-observation/` 云端上线。', en: 'Locked physics/plugin boundaries, verified STK link budgets and J2/J4 propagation, and launched `/joint-observation/`.' },
          },
        ],
        points: [
          {
            title: { zh: '六段式微内核与能力插件', en: 'Six-stage microkernel & plugins' },
            body: {
              zh: '收敛纯物理内核、共享 Worker 池、`SceneStore` 全局撤销重做、`SurfaceManager` 仲裁、`Ctrl+K` 命令中心与可插拔领域能力。',
              en: 'Unifies pure physics kernels, a shared Worker pool, `SceneStore` global undo/redo, `SurfaceManager`, `Ctrl+K` command palette and capability plugins.',
            },
          },
          {
            title: { zh: '三星电侦与相控阵协同工作台', en: 'Three-sat ELINT & phased-array workbench' },
            body: {
              zh: '打通全场景电侦态势总览、多星 TDOA/FDOA/AOA 混合求解、POI 碰撞、`SINR` 压制、白话体检与相控阵 5 视图实时分析。',
              en: 'Connects full-scene ELINT posture, TDOA/FDOA/AOA hybrid solvers, pulse POI, `SINR` nulling, automated diagnostics and 5-view phased-array analysis.',
            },
          },
          {
            title: { zh: '云端交互版与本地工作版同构', en: 'Cloud & local dual delivery' },
            body: {
              zh: '支持在 CloudBase `/joint-observation/` 免后端直接交互推演 8 组示例与导入导出，并保留本地 4199 实时 AIS/OpenSky 与 `GEV_COSIM_V1` 桥接。',
              en: 'Runs serverless in-browser on CloudBase `/joint-observation/` with 8 built-in scenarios alongside the local 4199 AIS/OpenSky & `GEV_COSIM_V1` workspace.',
            },
          },
        ],
        cover: {
          type: 'image',
          figCode: 'FIG 01.1-A',
          sourceKind: 'live',
          marginNote: 'gev-scene/27 · 15/15',
          src: 'portal-assets/media/joint-observation/elint-three-sat.webp',
          w: 1440,
          h: 900,
          caption: {
            zh: '三星 15 端协同电侦：45°/4 波束瞬时网格、混合测向定位与 CEP50=307m 体检诊断',
            en: 'Three-Satellite 15-Terminal ELINT: 45°/4-beam grids, hybrid TDOA/AOA solve & CEP50=307m diagnostics',
          },
          callout: {
            zh: '右侧「逐星三层四态诊断」与底部极坐标雷达图实时锁定「陆固 01」误差椭圆（CEP50 307 m），下方列表已接入 IMM/CV 机动转弯车辆目标。',
            en: 'Right-hand per-satellite diagnostics and polar radar plot lock onto Ground Fixed 01 (CEP50 307 m) while tracking maneuvering CT/IMM ground vehicles.',
          },
        },
        media: [
          {
            type: 'image',
            figCode: 'FIG 01.1-B',
            sourceKind: 'live',
            marginNote: '276 SATS',
            src: 'portal-assets/media/joint-observation/coverage-global.webp',
            w: 1440,
            h: 900,
            caption: { zh: '全星座 276 颗卫星全球覆盖与时间轴回放', en: '276-satellite constellation global coverage & timeline playback' },
            callout: {
              zh: '同一时间轴驱动全球覆盖网格与轨道动力学，支持倍速回放与过境窗口筛选。',
              en: 'Single timeline drives global swath grids and orbit propagation with variable-speed playback.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.1-C',
            sourceKind: 'live',
            marginNote: 'TDOA / FDOA',
            src: 'portal-assets/media/joint-observation/geolocation-track.webp',
            w: 1440,
            h: 900,
            caption: { zh: '多星协同 TDOA/FDOA 定位求解与 CEP50 误差椭圆', en: 'Multi-satellite TDOA/FDOA geolocation & CEP50 error ellipse' },
            callout: {
              zh: '三维定位点云与右侧 2D 误差椭圆实时同步，直观解释几何构型（GDOP）对精度的影响。',
              en: '3D geolocation fixes sync live with the right-hand 2D error ellipse to expose GDOP sensitivity.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.1-D',
            sourceKind: 'live',
            marginNote: 'ELINT PACK 1.0',
            wide: true,
            src: 'portal-assets/media/joint-observation/elint-three-sat.webp',
            w: 1440,
            h: 900,
            caption: { zh: '三星 15 端协同电侦工作台：620km 编队波位网格、实时解算与极坐标定位雷达', en: 'Three-Satellite 15-Terminal ELINT workbench: 620km formation beams, live solver & polar plot' },
            callout: {
              zh: '顶部航天测控单行顶栏统一「检索 / 镜头编排 / 公开图层 / 精简视图 / 沉浸演示」，左栏海陆目标列表内嵌实时 CEP 与跟踪状态徽章。',
              en: 'Top aerospace bar unifies search, camera choreography and view modes while left-hand target rows surface live CEP and tracking badges.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.1-E',
            sourceKind: 'live',
            marginNote: 'LINK BUDGET',
            src: 'portal-assets/media/joint-observation/antenna-link.webp',
            w: 1440,
            h: 922,
            caption: { zh: '三维天线方向图与星地合作链路预算', en: '3D antenna pattern & cooperative link budget' },
            callout: {
              zh: '支持导入 STK 方向图并逐秒复算接收功率、C/N 与链路裕量。',
              en: 'Imports STK antenna patterns to recompute received power, C/N and link margin second-by-second.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.1-F',
            sourceKind: 'live',
            marginNote: 'ISOCHRONES',
            src: 'portal-assets/media/joint-observation/isochrones.webp',
            w: 1440,
            h: 900,
            caption: { zh: '协同定位等时线与区域目标态势视图', en: 'Geolocation isochrones & regional target posture' },
            callout: {
              zh: '等时差双曲面与等频差曲线交汇处直接指示可定位最优区域。',
              en: 'Intersecting TDOA hyperbolas and FDOA contours highlight optimal observability zones.',
            },
          },
        ],
        entry: {
          cloud: '/joint-observation/',
          local: 'http://127.0.0.1:4199/?workspace=constellation',
          label: { zh: '进入联合观测', en: 'Launch Joint Observation' },
        },
        github: 'https://github.com/linkatom/joint-observation',
      },
      {
        id: 'hypervolume',
        code: '01.2',
        name: { zh: '地球超体', en: 'Earth Hypervolume' },
        latin: 'Tri-Domain World Model Hypervolume',
        line: {
          zh: '物理观测、数字认知与赛博信息三域协同对齐的全球推演沙盘',
          en: 'Tri-domain 3D/2D sandbox aligning physical observation, digital cognition & cyber infosphere',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: '0.1.0-rc.1 · Tri-Domain',
        role: { zh: '系统架构 · 三维引擎 · 赛博联动 · 交互设计', en: 'Architecture · 3D engine · Cyber link · Interaction' },
        stack: ['React 19', 'TypeScript', 'React Three Fiber', 'Cesium', 'MapLibre', 'Zustand', 'Fastify', 'Vitest', 'Playwright'],
        brief: {
          problem: {
            zh: '“物理世界看到了什么”、“数字模型推断了什么”与“赛博舆情正在传播什么”常分散在三套界面里，面对虚假舆情和跨模态冲突时，证据链条断裂、真伪难辨。',
            en: 'What physical sensors observe, what digital models infer, and what the cyber infosphere amplifies usually live in separate tools—making cross-modal conflicts and synthetic noise hard to audit.',
          },
          approach: {
            zh: '构建「实景 / 数字 / 赛博 / 三体 / 叠合」五种世界状态与 210 秒三幕剧本：三体构型以光量子桥互联三域，MapLibre 二维赛博信息墙联动右下角同步 3D 伴飞球，八大分析视角全部读取同一底层事件证据模型。',
            en: 'Built five world modes (Physical / Digital / Cyber / Three-Body / Overlay) over a 210 s three-act script: a triangular Three-Body bridge connects domains, a 2D MapLibre cyber wall pairs with a live mini-globe, and eight analytical lenses read one event-evidence model.',
          },
          outcome: {
            zh: '升级上线 `/earth-hypervolume/`（2,344 星 / 293 轨 / 66,560 超体单元），第三幕实证三域对账剔除 42 条境外同源假消息并消除置信度扰动，全仓 34 个单测文件与 Playwright 端到端测试守护一致性。',
            en: 'Live at `/earth-hypervolume/` (2,344 satellites, 293 orbits, 66,560 hypervolume units), where Act III tri-domain reconciliation filters 42 synthetic noise bursts, guarded by 34 unit test suites and Playwright E2E checks.',
          },
        },
        overview: {
          zh: '从联合观测同源脉络演化出的三域认知沙盘：已完成「实景 × 数字 × 赛博」三域协同与赛博模块重构，统一 2,344 颗在轨卫星、293 条轨道、48 束并发观测与 66,560 个逻辑超体单元口径，内置 3D 赛博全球球（海底光缆、7,901 城市光点、昼夜活跃对比）、6+1 热点区域 MapLibre 二维赛博信息墙，以及波斯湾 6 维全息融合合片与自动化任务回写链。',
          en: 'A tri-domain cognitive sandbox refactored for Physical × Digital × Cyber alignment: 2,344 satellites, 293 orbits, 48 beams and 66,560 logical hypervolume units backing a 3D Cyber Globe (submarine cables, 7,901 city nodes), a 2D MapLibre Cyber Wall with 6+1 hotspot theaters, and 6-dimensional holographic fusion.',
        },
        figures: [
          { value: '5', label: { zh: '世界状态', en: 'World modes' } },
          { value: '8', label: { zh: '分析视角', en: 'Analysis lenses' } },
          { value: '2,344', label: { zh: '在轨星座星数', en: 'Constellation sats' } },
          { value: '66,560', label: { zh: '逻辑超体单元', en: 'Hypervolume units' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '同一事件在物理球、数字晶格与赛博信息墙之间同时对账——假消息一旦脱离物理与海缆遥测佐证，立刻被降权剔除。',
              en: 'Reconcile physical observation, digital lattices and cyber chatter on one timeline—synthetic rumors without physical backing are isolated immediately.',
            },
            title: { zh: '五种世界状态与「三体」三角光量子桥', en: 'Five World Modes & Three-Body Triangular Bridge' },
            choice: {
              zh: '将原有双球对比拓展为「实景 / 数字 / 赛博 / 三体 / 叠合」五态切换，「三体」模式把物理地球、数字超体与赛博球三角并置并用光量子桥实时映射关联事件。',
              en: 'Expanded the dual-globe view into five states (Physical / Digital / Cyber / Three-Body / Overlay), juxtaposing all three globes in Three-Body mode with optical bridges.',
            },
            why: {
              zh: '汇报人无需在多套工具间切屏：既能单独审查赛博信道，也能在「三体」里一口气讲清第三幕“42 条假消息如何被实景雷达和海缆遥测联合证伪”。',
              en: 'Presenters explain cross-domain cause and effect in one frame—showing directly how Act III disproves 42 synthetic rumors against radar and subsea cable telemetry.',
            },
          },
          {
            title: { zh: '3D 赛博全球球 ↔ 2D 赛博信息墙双向切换', en: '3D Cyber Globe ↔ 2D Cyber Info Wall' },
            choice: {
              zh: '打造 `CyberInfosphereWorld` 发光海底光缆网格与 7,901 城市信源光点，下钻「近地」后切换为 MapLibre 二维精细信息墙，并在右下角常驻可一键切回的同步旋转 3D 伴飞球。',
              en: 'Pairs the 3D `CyberInfosphereWorld` (submarine cables, 7,901 city nodes) with a 2D MapLibre Cyber Wall and a synchronized mini-globe in the corner for instant 3D return.',
            },
            why: {
              zh: '全球尺度适合看跨洲传播链与昼夜信道波动，而 2D 信息墙能精确阅读波斯湾等 6+1 热点的首发源头、2 跳转发链、ASN 与 IP 归属，并故意设置亚丁湾纯赛博空响诱饵防止唯舆情论。',
              en: '3D reveals transcontinental spread and diurnal shifts, while the 2D wall exposes first-hop origins, ASN/IP provenance, and an Aden false-alarm decoy.',
            },
          },
          {
            title: { zh: '同源证据契约、固化近地底图与讲解保持', en: 'Single-Source Contract, Solidified Atlas & Narration Hold' },
            choice: {
              zh: '本地固化 `solidified://near-earth-atlas.bin` 脱离在线瓦片依赖；八视角与六维融合面板共享同一事件证据源；「讲解保持」冻结 210 秒剧本推进但保持轨道、云层与地球持续运动。',
              en: 'Ships a solidified offline `near-earth-atlas.bin` atlas, drives all 8 lenses and 6D fusion from one model, and pauses narrative cues without freezing orbital motion.',
            },
            why: {
              zh: '离线演示零卡顿、不依赖外网瓦片，且彻底消除“左右面板数字打架”的演示通病。',
              en: 'Zero external tile failures in offline briefings and zero metric drift between panels.',
            },
          },
        ],
        architectureNote: {
          zh: '全应用按 7 大左栏模块（态势、对象、星座、任务、产品、近地、报告）与 5 种顶栏世界态正交组织，由 `SceneVisualBus` 与 `ProductContract` 统管 18 份观测产品与 6 步自动任务回写链。',
          en: 'Orthogonally structured across 7 left-rail modules and 5 top-bar world states, coordinated via `SceneVisualBus` and `ProductContract` across 18 observation products.',
        },
        ownership: [
          { zh: '设计「实景 / 数字 / 赛博 / 三体 / 叠合」五态世界模型与 210 秒三幕式推演剧本', en: 'Architected the five-state tri-domain world model and 210 s three-act narrative script' },
          { zh: '实现 3D 赛博全球球、MapLibre 二维赛博信息墙与右下角同步伴飞球联动视图', en: 'Implemented the 3D Cyber Globe, 2D MapLibre Cyber Wall and synchronized mini-globe switcher' },
          { zh: '建立 `PRODUCT.md` 契约、固化近地底图管线与 34 套单元测试 + Playwright E2E 回归护栏', en: 'Established the `PRODUCT.md` contract, solidified atlas pipeline and 34 unit test suites + Playwright E2E' },
        ],
        timeline: [
          {
            date: '2026.11 末',
            label: { zh: '三域协同重构与赛博信息墙上线', en: 'Tri-domain refactor & Cyber Wall launch' },
            detail: { zh: '拓展为 5 世界态、接入赛博球与 MapLibre 二维信息墙，完成 2,344 星口径统一并部署 `/earth-hypervolume/`。', en: 'Expanded to 5 world modes, shipped Cyber Globe + 2D Cyber Wall at 2,344 satellites, and deployed `/earth-hypervolume/`.' },
          },
          {
            date: '2026.11 中',
            label: { zh: '固话基准版本与 147 项单测落地', en: 'Solidified baseline & 147 unit tests' },
            detail: { zh: '完成双世界对齐、同源八视角、讲解保持模式与本地 NASA/Near-Earth 纹理固化。', en: 'Shipped dual-world alignment, single-source 8 lenses, narration hold and local Earth atlas textures.' },
          },
        ],
        points: [
          {
            title: { zh: '五世界态与三体并置', en: 'Five world modes & Three-Body view' },
            body: {
              zh: '实景、数字、赛博、三体、叠合五态共享底层坐标与时间状态，光量子桥实时映射三域互证关系。',
              en: 'Physical, digital, cyber, three-body and overlay modes share one spatial frame with live optical-bridge synchronization.',
            },
          },
          {
            title: { zh: '3D/2D 赛博信息墙与防诱饵对账', en: '3D/2D Cyber Wall & false-alarm audit' },
            body: {
              zh: '覆盖 7,901 城市信源光点与 6+1 热点二维地图，在第三幕通过物理+数字交叉验证剔除 42 条同源假消息。',
              en: 'Spans 7,901 city nodes and 6+1 hotspot maps, filtering 42 synthetic rumor bursts in Act III via physical–digital cross-verification.',
            },
          },
          {
            title: { zh: '讲解保持模式', en: 'Narration hold' },
            body: {
              zh: '汇报人可随时冻结推理剧本进行讲解，同时地球、云层与轨道基础运动保持丝滑运行。',
              en: 'Presenters can pause reasoning cadence for live walkthroughs while orbital and cloud layers continue.',
            },
          },
        ],
        cover: {
          type: 'image',
          figCode: 'FIG 01.2-A',
          sourceKind: 'live',
          marginNote: '5 MODES · 02:59',
          src: 'portal-assets/media/earth-hypervolume/twin-threebody.webp',
          w: 1024,
          h: 640,
          caption: {
            zh: '三体世界态（02:59）：实景、数字晶格与赛博球三角互联，波斯湾全息融合 83% 剔除 42 条假消息',
            en: 'Three-Body mode (02:59): physical, digital lattice & cyber globes bridged; 83% Persian Gulf fusion rejects 42 rumors',
          },
          callout: {
            zh: '右侧「波斯湾切片孔径投影（83%）」与六维得分（电磁 92% / 航迹 89% / 赛博 84%）明确写明：实景雷达确认水面空旷、海缆遥测完好，正式剔除 42 条同源假消息。',
            en: 'Right-hand 83% aperture projection and six-axis scores prove clean sea surface and intact subsea cables, rejecting 42 synthetic noise items.',
          },
        },
        media: [
          {
            type: 'image',
            figCode: 'FIG 01.2-B',
            sourceKind: 'live',
            marginNote: '7,901 NODES',
            src: 'portal-assets/media/earth-hypervolume/cyber-globe.webp',
            w: 1024,
            h: 640,
            caption: { zh: '赛博全球球：海底光缆网格、7,901 城市信源与 2,344 星载荷轨道切换', en: 'Cyber Globe: submarine cables, 7,901 city nodes & 2,344-sat constellation layers' },
            callout: {
              zh: '左下角「全球赛博信源（UTC 09:43）」量化昼活跃 142% 与六类信道占比，左侧面板可独立开关低轨 1,952 星、中轨 264 星、高轨 128 星与月球轨道。',
              en: 'Bottom-left telemetry breaks down six cyber channel shares while left toggles control 1,952 LEO, 264 MEO, 128 GEO and cislunar tracks.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-C',
            sourceKind: 'live',
            marginNote: '2D INFO WALL',
            src: 'portal-assets/media/earth-hypervolume/cyber-wall-2d.webp',
            w: 919,
            h: 1024,
            caption: { zh: '全球赛博信息墙（二维精细查看）：波斯湾传播溯源与右下角 3D 同步伴飞球', en: '2D Cyber Info Wall: Persian Gulf provenance tracing & synced 3D mini-globe' },
            callout: {
              zh: '左栏直接追踪「2跳 · 同源 ×18 · AS20473」北美云节点批量水帖告警，顶部地区条包含「亚丁湾空响」防诱饵对比域，右下角小窗可一键切回 3D。',
              en: 'Left feed flags 2-hop / ×18 synthetic amplification (`AS20473`) alongside an Aden false-alarm region tab and corner 3D return widget.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-D',
            sourceKind: 'live',
            marginNote: 'TRI-DOMAIN',
            wide: true,
            src: 'portal-assets/media/earth-hypervolume/twin-threebody.webp',
            w: 1024,
            h: 640,
            caption: { zh: '三体世界态全貌：光量子桥连接物理地球、数字语义晶格与赛博地球', en: 'Three-Body panorama: optical bridges linking physical, digital lattice & cyber globes' },
            callout: {
              zh: '底部 210 秒时间轴精确停在 02:59「三域对账剔除伪证与稳态监视」，右侧 6/6 自动任务链已全部完成回写。',
              en: 'Timeline pauses at 02:59 "Tri-Domain Reconciliation" while all 6/6 automated write-back tasks report complete.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-E',
            sourceKind: 'live',
            marginNote: 'LATTICE',
            src: 'portal-assets/media/earth-hypervolume/digital-hypervolume.webp',
            w: 1024,
            h: 640,
            caption: { zh: '数字认知超体：多尺度电磁谱面与晶格流场', en: 'Digital cognitive hypervolume: spectral surface & lattice flow' },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-F',
            sourceKind: 'live',
            marginNote: 'DUAL-WORLD',
            src: 'portal-assets/media/earth-hypervolume/twin-dual-world.webp',
            w: 1024,
            h: 1019,
            caption: { zh: '物理观测球与数字认知球双世界并置与总线同步', en: 'Dual-world alignment: physical space network synced with digital hypervolume' },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-G',
            sourceKind: 'live',
            marginNote: '8 LENSES',
            src: 'portal-assets/media/earth-hypervolume/slice-analysis.webp',
            w: 1024,
            h: 576,
            caption: { zh: '空间切片与八视角同源事件证据联动面板', en: 'Spatial slicing & single-source analytical lenses' },
          },
          {
            type: 'image',
            figCode: 'FIG 01.2-H',
            sourceKind: 'live',
            marginNote: 'CISLUNAR',
            src: 'portal-assets/media/earth-hypervolume/cislunar-orbit.webp',
            w: 1024,
            h: 640,
            caption: { zh: '地月空间与多轨道态势演进全景', en: 'Cislunar & multi-orbit posture panorama' },
          },
        ],
        entry: {
          cloud: '/earth-hypervolume/',
          local: 'http://127.0.0.1:4173/',
          label: { zh: '进入地球超体', en: 'Launch Hypervolume' },
        },
        github: 'https://github.com/linkatom/earth-hypervolume',
      },
    ],
  },
  {
    slug: 'systems',
    no: '02',
    orbit: 2,
    phase: 2.05,
    eccentricity: 0.06,
    periapsisDeg: 42,
    shape: 'diamond',
    insetType: 'layered-frames',
    surface: 'blueprint',
    accent: '#629BF2',
    quadrantPillarId: 'philosophy',
    status: 'live',
    visibility: 'featured',
    name: { zh: '自主系统与智能架构', en: 'Autonomous Systems & Architecture' },
    plateLabel: { zh: '自主系统与智能架构', en: 'Autonomous Systems' },
    latin: 'Multi-Agent Governance & Spatial Ops',
    line: {
      zh: '多智能体分层治理、双模协作看板与空间化 3D 工作室',
      en: 'Layered multi-agent governance, dual-mode relay board & spatial 3D studio',
    },
    overview: {
      zh: '对应星核第二象限「系统哲学」。聚焦如何把多个 AI 智能体（Muse / Dot）和本地工具节点组织成可靠、可控、可审计的工程系统，强调 L0–L4 权责边界、人工确认门禁、双模协作看板与空间化工作台。',
      en: 'Grounded in Quadrant II (System Philosophy). Explores how multiple AI agents (Muse / Dot) and local nodes organize into auditable systems with L0–L4 boundaries, dual-mode relay boards and spatial studios.',
    },
    axes: {
      science: { zh: '确定性交接状态机与双端共用规则', en: 'Deterministic handoff state machine & shared rules' },
      philosophy: { zh: 'L0–L4 分层隔离与发布人工门禁', en: 'L0–L4 layer boundaries & manual gate' },
      ergonomics: { zh: '六区 3D 工作室、桌面任务卡与看板直达', en: '6-zone 3D studio, desk cards & relay board' },
      aesthetics: { zh: '空间工作室隐喻取代冗长后台表', en: 'Spatial studio replacing flat tables' },
    },
    weights: [0.18, 0.46, 0.2, 0.16],
    moons: [
      {
        id: 'muse-office',
        code: '02.1',
        name: { zh: '数字办公 · Muse Office', en: 'Muse AI Office' },
        latin: 'Super Agent 3D Studio & Relay Board',
        line: {
          zh: '六区剖视 3D 智能体工作室与云端/本机双模协作看板系统',
          en: 'Six-zone cutaway 3D agent studio paired with a cloud/local dual-mode relay board',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: 'V2 · /office/ + /office/relay/',
        role: { zh: '产品架构 · 全栈 · 3D 场景 · 协作看板', en: 'Product architecture · Full-stack · 3D scene · Relay board' },
        stack: ['React 19', 'Three.js', 'GLB', 'Node.js', 'SQLite / PostgreSQL', 'CloudBase'],
        noteSlug: 'super-agent-architecture',
        brief: {
          problem: {
            zh: '多个 AI 智能体并行干活时，谁在读哪份网页、谁卡在交接、哪版产物需要复核或人工放行，在聊天窗口和传统工单表里都很难一眼看清，且公网与本机缺少统一的任务交接协议。',
            en: 'When multiple AI agents work concurrently across local machines and web tools, chat logs hide who holds which task, where handoffs block, and which draft needs human sign-off.',
          },
          approach: {
            zh: '以 L0–L4 五层治理与七步闭环为骨架，在三维「Muse 工作室」实现六区自动剖视、9 个带 Logo 网页卡、自由交接/三人分镜演练/桌面任务卡三模式；同时上线共业务规则（`relay/model.cjs`）的云端 PG+RLS 与本机 SQLite 双模协作看板 `/office/relay/`。',
            en: 'Backed by L0–L4 governance, ships a 6-zone cutaway 3D studio with 9 logo web portals, three choreography/task modes (`draft.html` V1/V2 viewer), and the `/office/relay/` dual-mode board sharing `relay/model.cjs` across cloud PostgreSQL (RLS) and local SQLite.',
          },
          outcome: {
            zh: '2026-11-30 正式发布至 `/office/` 与 `/office/relay/`：支持动态添加 Muse/Dot 成员并生成 14 天签名邀请、派工模板、双席「提交复核 / 退回修改 / 本人确认」流转，并通过 `npm run check:office` 四项全链路验证。',
            en: 'Launched on `/office/` and `/office/relay/` with dynamic Muse/Dot seats (14-day signed invites), reusable dispatch templates, dual-seat review/return handoffs, help escalation, and four automated `check:office` verification suites.',
          },
        },
        overview: {
          zh: '由「三维日常工作循环工作室（`/office/`）」与「双模协作看板（`/office/relay/`）」两部分组成。三维场景包含会客厅、指挥室、创作室、我的办公室、机房、技术室六大剖视区及 9 宫格公共网络大屏；协作看板通过席位专属链接区分本人、指挥、技术、创作及动态加入的 Muse/Dot 成员，共用一套业务规则持久化席位需求回执、线索建议、派工模板与多轮复核交接。',
          en: 'Combines the 3D Daily Studio (`/office/`) and the Dual-Mode Relay Board (`/office/relay/`). The 3D scene renders six cutaway rooms and a 9-tile web wall; the Relay Board serves signed seat workspaces (Owner, Chief, Tech, Creator plus dynamic Muse/Dot seats) with shared PostgreSQL/SQLite state machines for leads, templates, review handoffs and help requests.',
        },
        figures: [
          { value: 'L0–L4', label: { zh: '五层治理', en: 'Governance layers' } },
          { value: '6', label: { zh: '工作室功能区', en: 'Studio zones' } },
          { value: '7', label: { zh: '任务闭环动作', en: 'Action types' } },
          { value: '14d', label: { zh: '成员邀请有效期', en: 'Invite TTL' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '任何执行方自报“已完成”都不算交付——有复核席位的任务必须走「提交复核 → 本人确认」，对外发布永远退回 L1 人工拍板。',
              en: 'Self-reported completion is never final: reviewed work moves through peer review to manual L1 owner confirmation.',
            },
            title: { zh: '双模协作看板与 14 天动态席位邀请', en: 'Dual-Mode Relay Board & 14-Day Signed Invites' },
            choice: {
              zh: '抽出零依赖业务内核 `relay/model.cjs`：云端由 CloudBase 云函数 + PostgreSQL（启用 RLS）运行，本机由 Node + SQLite（`%LOCALAPPDATA%\\MuseOfficeRelay\\`）运行；支持动态新增 Muse/Dot 成员、14 天 HMAC 签名邀请、派工模板与「提交复核 / 退回修改 / 需协助」全流程。',
              en: 'Shares pure business rules in `relay/model.cjs` between a CloudBase PostgreSQL+RLS function and local SQLite—adding dynamic Muse/Dot seats, 14-day signed invites, reusable dispatch templates and peer-review handoffs.',
            },
            why: {
              zh: '既能给外部协同 Agent 发线上席位链接直接开工，也能在断网本机完整离线验收，所有版本冲突均通过乐观锁拦截。',
              en: 'External agents join via signed URLs online while local studios test identically offline with optimistic version locking.',
            },
          },
          {
            title: { zh: '六区自动剖视 3D 工作室与桌面任务卡', en: 'Six-Zone Cutaway 3D Studio & Desk Task Cards' },
            choice: {
              zh: '将办公室升级为会客厅、指挥室、创作室、我的办公室、机房、技术室六区，支持「自由交接」「三人分镜演练」「办公室任务」三模式；右栏内置 9 个带 Logo 公共网站入口，点击大屏或桌面任务卡即可触发分镜制作、退回补图与 `draft.html` 阅稿。',
              en: 'Models six cutaway rooms with three choreography/task modes (`free`, `storyboard`, `desk`), 9 logo portal cards in the sidebar and interactive desk cards opening V1/V2 drafts.',
            },
            why: {
              zh: '把真实阻塞（交接盘占位、退回补图、待协助提醒）和工位双屏内容同步到 3D 空间里，一眼即可定位瓶颈。',
              en: 'Surfaces real handoff bottlenecks, tray clearance gates and screen updates directly in 3D space.',
            },
          },
          {
            title: { zh: '单一基线场景与四项自动化回归门禁', en: 'Single Scene Baseline & Four Automated Check Suites' },
            choice: {
              zh: '以 `public/scenes/muse-daily.html` 为已定版场景基线，用 `build_office_release.mjs` 一键打包生成 `/office/`（含 `index.html`、`draft.html`、`relay/`），并配套 `npm run check:office` 校验交接接触帧、排程队列、桌面任务与看板全权限链路。',
              en: 'Builds `/office/` (3D studio, `draft.html`, `relay/`) from one scene baseline via `build_office_release.mjs`, guarded by four `check:office` test scripts.',
            },
            why: {
              zh: '公网浏览器存储与本机 `/api/desk-tasks` 共用编排逻辑，每次修改只需一条构建与校验命令即可保证端到端行为一致。',
              en: 'Browser storage and local `/api/desk-tasks` share one ruleset, verified end-to-end on every build.',
            },
          },
        ],
        architectureNote: {
          zh: '系统严格按 L0（本人）→ L1（门户/看板）→ L2（指挥调度）→ L3（执行席位）→ L4（本机工具/数据库）逐层流通；9 宫格公共资源挂在工作区侧壁供各席位检索，不越权直写外部账号。',
          en: 'Strictly routes control across L0 (Owner) → L1 (Board) → L2 (Chief) → L3 (Workers) → L4 (Local Tools/DB) with shared web portals scoped safely.',
        },
        ownership: [
          { zh: '设计 L0–L4 五层协作架构、七种标准动作与「复核—退回—本人确认」交付门禁', en: 'Designed L0–L4 governance, seven standard actions and the review-return-confirm release gate' },
          { zh: '全栈研发 `relay/` 云端 PostgreSQL+RLS 云函数与本机 SQLite 双模协作看板及测试集', en: 'Built both the CloudBase PG+RLS function and local SQLite `relay/` board with full test coverage' },
          { zh: '开发 Three.js 场景播放器、`build_office_release.mjs` 发布脚本与桌面任务卡系统', en: 'Engineered the Three.js studio player, `build_office_release.mjs` packager and desk task card engine' },
        ],
        timeline: [
          {
            date: '2026.12',
            label: { zh: '双模协作看板扩展与全链路校验上线', en: 'Dual-mode Relay Board expansion & 4-suite check' },
            detail: { zh: '新增动态成员与 14 天签名邀请、派工模板、双席复核交接、需协助流转与 `npm run check:office`。', en: 'Added dynamic seats with 14-day invites, dispatch templates, peer-review handoffs, help tracking and `check:office`.' },
          },
          {
            date: '2026.11 末',
            label: { zh: '六区 3D 工作室与 `/office/` 云端正式发布', en: 'Six-zone 3D studio & `/office/` cloud launch' },
            detail: { zh: '发布「Muse 工作室 · 日常工作循环」全景、9 宫格网站入口与桌面分镜稿任务卡至 CloudBase `/office/`。', en: 'Shipped the 6-zone daily studio, 9-site portal wall and desk storyboard cards to `/office/`.' },
          },
        ],
        points: [
          {
            title: { zh: '严格分层不越权', en: 'Strict layer boundaries' },
            body: {
              zh: '向下派发与向上汇报逐层传递，隔离 L4 本地节点资源与 L2 外部公共资源访问边界。',
              en: 'Downward dispatch and upward reporting move strictly layer by layer, isolating local nodes from external web walls.',
            },
          },
          {
            title: { zh: '双模协作看板 `/office/relay/`', en: 'Dual-mode Relay Board `/office/relay/`' },
            body: {
              zh: '云端 PG+RLS 与本机 SQLite 共用业务规则，支持动态成员 14 天邀请、派工模板、复核退回与需协助流转。',
              en: 'Cloud PG+RLS and local SQLite share one rule engine supporting 14-day member invites, templates, review handoffs and help requests.',
            },
          },
          {
            title: { zh: '三维工作室与桌面任务卡', en: '3D studio & desk task cards' },
            body: {
              zh: '六区自动剖视实时呈现取稿、交接让开、双屏提示与 `draft.html` 分镜稿 V1/V2 阅览。',
              en: 'Six cutaway zones visualize collection, tray clearance, desk screen alerts and V1/V2 storyboard draft reading.',
            },
          },
        ],
        cover: {
          type: 'image',
          figCode: 'FIG 02.1-A',
          sourceKind: 'live',
          marginNote: '6 ZONES · 9 PORTALS',
          src: 'portal-assets/media/muse-office/studio-daily-v2.webp',
          w: 1440,
          h: 860,
          caption: {
            zh: 'Muse 工作室全景：六区自动剖视、右栏 9 宫格网页入口、协作看板状态与桌面任务卡',
            en: 'Muse Studio overview: 6-zone cutaway, 9 website portals, relay panel & desk task cards',
          },
          callout: {
            zh: '左下角「我的办公室」墙面大屏与右侧「网站快捷入口」共用同一组 9 宫格数据，点击大屏或任务卡即可在三维空间内触发交接演练。',
            en: 'The 3D wall display inside the owner room mirrors the 9-portal sidebar; clicking the desk card or wall triggers live 3D handoffs.',
          },
        },
        media: [
          {
            type: 'image',
            figCode: 'FIG 02.1-B',
            sourceKind: 'live',
            marginNote: '3D STUDIO V2',
            src: 'portal-assets/media/muse-office/studio-daily-v2.webp',
            w: 1440,
            h: 860,
            caption: { zh: 'Muse 工作室 · 日常工作循环：会客厅、三室工位、机房与公共网络大屏', en: 'Muse Studio daily loop: lounge, 3 agent rooms, server rack & web portal wall' },
            callout: {
              zh: '绿衣创作、蓝衣指挥、灰衣技术各占独立工位，左下状态胶囊「创作起身取稿」实时追踪交接接触帧。',
              en: 'Creator, Chief and Tech occupy separate desks while the corner status pill tracks exact animation handoff phases.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 02.1-C',
            sourceKind: 'live',
            marginNote: '/office/relay/',
            src: 'portal-assets/media/muse-office/relay-board.webp',
            w: 1440,
            h: 860,
            caption: { zh: '协作看板（/office/relay/）：席位专属链接入口、切换席位与高对比可读排版', en: 'Relay Board (/office/relay/): signed seat entry, seat switcher & high-contrast layout' },
            callout: {
              zh: '每个席位通过专属链接或 14 天签名邀请进入，支持需求已读回执、线索建议、派工模板与双席复核闭环。',
              en: 'Seats authenticate via signed links or 14-day invites for read receipts, lead triage, templates and dual-seat review.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 02.1-D',
            sourceKind: 'diagram',
            marginNote: 'L0–L4 · 7 STEPS',
            wide: true,
            src: 'portal-assets/media/muse-office/office-diagram-v8.webp',
            w: 1536,
            h: 1024,
            caption: { zh: 'Super Agent 办公室 v8：L0 老板席到 L4 工具间的五层结构与七步闭环', en: 'Super Agent office v8: five layers from L0 owner desk to L4 tool room, with the seven-step loop' },
            callout: {
              zh: '外部平台（GitHub / 抖音 / Bilibili / 公众号）置于公共资源支路，由 L2 检索附入派工单，防止 L3/L4 节点越权直连外部账号。',
              en: 'External platforms stay in the shared-resource branch read by L2, preventing unreviewed L3/L4 direct writes.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 02.1-E',
            sourceKind: 'diagram',
            marginNote: 'ARCH V2.0',
            src: 'portal-assets/media/muse-office/architecture-v2.webp',
            w: 1600,
            h: 900,
            caption: { zh: '多智能体协作架构 V2.0：人机交互、智能指挥、分布式执行与本机能力四层', en: 'Multi-agent architecture V2.0: interaction, orchestration, distributed execution and local capability layers' },
          },
          {
            type: 'image',
            figCode: 'FIG 02.1-F',
            sourceKind: 'live',
            marginNote: 'STUDIO V1',
            src: 'portal-assets/media/muse-office/studio-live.webp',
            w: 1440,
            h: 860,
            caption: { zh: 'Muse Office 早期原型界面：三主管工位、墙面公共资源架与右侧决策队列', en: 'Muse Office early studio prototype: 3D lead stations, shared resource wall & decision queue' },
          },
          {
            type: 'video',
            figCode: 'FIG 02.1-G',
            sourceKind: 'loop',
            marginNote: '22.7S LOOP',
            src: 'portal-assets/media/window-office/handoff-loop.mp4',
            poster: 'portal-assets/media/window-office/handoff-loop.webp',
            w: 864,
            h: 544,
            wide: true,
            caption: { zh: '窗边办公室：创作者送稿、指挥取稿归座的连续交接（Blender 样片）', en: 'Window office: creator delivers, chief collects and returns to seat (Blender preview)' },
          },
        ],
        entry: {
          cloud: '/office/',
          relay: '/office/relay/',
          local: 'http://127.0.0.1:3789/scenes/muse-daily.html#all',
          label: { zh: '进入数字办公', en: 'Enter Muse Office' },
        },
        github: 'https://github.com/linkatom/muse-office',
      },
    ],
  },
  {
    slug: 'instruments',
    no: '03',
    orbit: 3,
    phase: 3.65,
    eccentricity: 0.1,
    periapsisDeg: 115,
    shape: 'tilted',
    insetType: 'waveform',
    surface: 'oscilloscope',
    accent: '#47C4A1',
    quadrantPillarId: 'ergonomics',
    status: 'planned',
    visibility: 'featured',
    name: { zh: '科学可视化与交互仪器', en: 'Scientific Visualization & Instruments' },
    plateLabel: { zh: '科学可视化与交互仪器', en: 'Visual Instruments' },
    latin: 'Visual Analytics & Signal Workbenches',
    line: {
      zh: '面向高动态专业信号与多维数据的精密交互工作台体系',
      en: 'Precision interactive workbenches for high-dynamic signals & multidimensional telemetry',
    },
    overview: {
      zh: '对应星核第三象限「交互工学」。聚焦如何把高密度工程观测与电磁信号转化成“零遮挡读数、语义清晰、响应跟手”的浏览器端科学仪器界面。',
      en: 'Grounded in Quadrant III (Interaction Ergonomics). Turns dense engineering telemetry and multidimensional spectrum signals into responsive browser-based instruments.',
    },
    axes: {
      science: { zh: '时频空多维坐标统一抽象', en: 'Unified T–F–S coordinate abstraction' },
      philosophy: { zh: '渲染层与信号数据源彻底解耦', en: 'Rendering decoupled from signal sources' },
      ergonomics: { zh: '零遮挡瀑布读数与辅助标注回路', en: 'Unoccluded waterfall & assisted cues' },
      aesthetics: { zh: '克制频谱语义着色与精密刻度', en: 'Restrained spectral semantics & ticks' },
    },
    weights: [0.22, 0.16, 0.44, 0.18],
    moons: [
      {
        id: 'spectrum',
        code: '03.1',
        name: { zh: '智能频谱工作台', en: 'Intelligent Spectrum Workbench' },
        latin: 'Electromagnetic Spectrum Workbench',
        line: {
          zh: '规划中的多维电磁频谱感知、瀑布态势与协同研判平台',
          en: 'Planned multidimensional electromagnetic spectrum visualization workbench',
        },
        status: 'planned',
        visibility: 'active',
        year: '2026+',
        version: 'Stage 0 · Blueprint',
        role: { zh: '系统规划 · 交互范式探索', en: 'System blueprint · Interaction R&D' },
        stack: ['WebGL / WebGPU', 'Time–Frequency Canvas', 'Adapter Pipeline'],
        hasSchematic: true,
        brief: {
          problem: {
            zh: '专业频谱分析工具往往把瀑布图、瞬时切片和空间态势拆成彼此割裂的窗口，高动态数据下读数容易被面板遮挡。',
            en: 'Spectrum tools often split waterfalls, instantaneous slices and spatial maps into disconnected windows where overlays occlude critical readouts.',
          },
          approach: {
            zh: '先把时间—频率—空间统一进一套联动坐标模型，渲染层只面向脱敏适配器接口，与底层真实或合成信号流解耦。',
            en: 'Unify time, frequency and space inside one linked coordinate model while keeping rendering strictly decoupled behind signal adapters.',
          },
          outcome: {
            zh: '已完成 T–F–S 坐标抽象、适配器协议与交互原理蓝图设计（见上方原理图），下一步构建 WebGPU/WebGL2 合成流原型。',
            en: 'Completed T–F–S coordinate abstraction, adapter contract and interaction schematic (shown above); next milestone is a WebGPU/WebGL2 synthetic-stream prototype.',
          },
        },
        overview: {
          zh: '旨在打通高动态频谱瀑布图、瞬时切片与空间分布之间的交互断层，通过脱敏适配器架构支持合成演示流与离线样本切换验证。当前处于架构蓝图与交互预研阶段。',
          en: 'Designed to unify dynamic waterfalls, spectral slices and spatial views in one synchronized coordinate frame, backed by pluggable signal adapters. Currently at blueprint stage.',
        },
        figures: [
          { value: 'T×F×S', label: { zh: '三域联动坐标', en: 'Coordinate axes' } },
          { value: '60fps', label: { zh: '瀑布目标帧率', en: 'Waterfall target' } },
          { value: '3', label: { zh: '规划里程碑', en: 'Milestones' } },
          { value: 'Stage 0', label: { zh: '当前阶段', en: 'Current stage' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '读数永远不被弹窗遮挡，游标锁在时间—频率—空间同一坐标系上，算法只提候选建议、不越权替代人定性。',
              en: 'Readouts stay unoccluded; one crosshair locks across time, frequency and space while models suggest cues rather than final verdicts.',
            },
            title: { zh: '四联屏零遮挡 T–F–S 总线设计', en: 'Zero-Occlusion 4-Pane T–F–S Bus' },
            choice: {
              zh: '把时频瀑布（T×F）、瞬时功率谱切片（PSD）、空间态势足迹与适配器契约排进固定四栏网格，共用一根锁定游标 `LOCK f₀ / t`。',
              en: 'Locks Waterfall (T×F), Spectral Slice (PSD), Spatial Footprint and Adapter Contract into fixed non-overlapping panes sharing one crosshair.',
            },
            why: {
              zh: '高动态突发信号出现时，操作者只需移动一次十字游标即可同时看到历史脉冲轨迹、瞬时峰值和地面波束覆盖。',
              en: 'One cursor movement exposes burst history, instantaneous PSD peaks and ground footprint simultaneously.',
            },
          },
          {
            title: { zh: '面向合成流与离线回放的适配器契约', en: 'Adapter Contract for Synthetic & Replay Streams' },
            choice: {
              zh: '渲染器不直接绑定硬件驱动或特定协议，统一由 WebWorker 解码适配器输出规范化的时间—频率—空间切片缓冲。',
              en: 'Decouples rendering behind WebWorker decoder adapters emitting normalized time–frequency–space tile buffers.',
            },
            why: {
              zh: '既能用离线样例和合成流做公网浏览器可复现演示，也为后续接入联合观测电侦数据流预留了同一套界面内核。',
              en: 'Enables reproducible public browser demos with synthetic/offline packs while keeping the interface ready for ELINT streams.',
            },
          },
        ],
        architectureNote: {
          zh: '上方 `FIG 03.1-A` 展示了规划中的 T–F–S 同步总线：左侧上下分别为时频瀑布与瞬时切片，右侧上为空间足迹映射，右下为三路解耦适配器契约队列。',
          en: '`FIG 03.1-A` above diagrams the planned T–F–S bus: stacked Waterfall + PSD Slice on the left, Spatial Footprint and 3-tier Adapter Contract on the right.',
        },
        ownership: [
          { zh: '主导时频空（T–F–S）统一坐标模型与零遮挡仪器排版规范定义', en: 'Defined the unified T–F–S coordinate model and zero-occlusion instrument layout rules' },
          { zh: '设计面向脱敏合成流、离线样本包与人工定性标注的适配器接口', en: 'Specified the adapter interface for synthetic streams, offline packs and assisted annotation cues' },
        ],
        roadmap: [
          {
            phase: 'M1',
            status: 'active',
            title: { zh: '坐标抽象与脱敏适配器契约', en: 'T–F–S Coordinate & Adapter Contract' },
            note: {
              zh: '定义时频空统一采样窗口、离线样本包格式与 WebWorker 解码接口。',
              en: 'Define unified time–frequency–space windows, offline sample schemas and worker decoding contracts.',
            },
          },
          {
            phase: 'M2',
            status: 'planned',
            title: { zh: 'WebGPU / WebGL2 零遮挡瀑布绘制器', en: 'WebGPU / WebGL2 Waterfall Canvas' },
            note: {
              zh: '完成 60fps 滚屏瀑布图、游标联动切片与克制频谱语义色表。',
              en: 'Ship a 60fps scrolling waterfall, crosshair-synced slices and restrained spectral colour maps.',
            },
          },
          {
            phase: 'M3',
            status: 'planned',
            title: { zh: '辅助特征标注回路与公开演示', en: 'Assisted Annotation Loop & Public Demo' },
            note: {
              zh: '接入合成多信号演示流与人机确认标注流程，作为子路径在线发布。',
              en: 'Connect synthetic signal streams with human-verified feature cues as a hosted subpath demo.',
            },
          },
        ],
        points: [
          {
            title: { zh: '时频空统一坐标', en: 'Unified T–F–S frame' },
            body: {
              zh: '瀑布时序、瞬时频谱与空间态势共用联动坐标系，缩放与选取实时同步。',
              en: 'Links waterfall history, spectral slices and spatial posture inside one synchronized viewport.',
            },
          },
          {
            title: { zh: '适配器驱动架构', en: 'Adapter-first pipeline' },
            body: {
              zh: '渲染层不绑定底层具体信号源，支持演示生成流与离线样本无缝接入。',
              en: 'Rendering decouples completely from signal providers for clean switching between synthetic streams and offline replays.',
            },
          },
          {
            title: { zh: '辅助特征回路', en: 'Assisted pattern cues' },
            body: {
              zh: '算法提出候选特征标注建议，最终定性与处置交由操作者确认。',
              en: 'Models propose candidate annotations while operators retain final diagnostic verification.',
            },
          },
        ],
        media: [],
        entry: {
          cloud: null,
          local: null,
          label: { zh: '蓝图规划中', en: 'In blueprint' },
        },
        github: null,
      },
    ],
  },
  {
    slug: 'media',
    no: '04',
    orbit: 4,
    phase: 5.05,
    eccentricity: 0.09,
    periapsisDeg: -65,
    shape: 'cross',
    insetType: 'lissajous',
    surface: 'paper',
    accent: '#D9A75A',
    quadrantPillarId: 'aesthetics',
    status: 'active',
    visibility: 'featured',
    name: { zh: '计算媒介与视觉设计', en: 'Computational Media & Visual Design' },
    plateLabel: { zh: '计算媒介与视觉设计', en: 'Computational Media' },
    latin: 'Character, Scene, Motion & Interface',
    line: {
      zh: '角色造型、场景动画、动作编排与界面设计系统',
      en: 'Character design, scene animation, motion choreography & interface systems',
    },
    overview: {
      zh: '对应星核第四象限「设计美学」。工程系统要先被看见、被喜欢，才会被使用。这条轨道收纳角色造型、场景搭建、动作编排与界面排版：它们是独立作品，也是其他领域项目的视觉底座。',
      en: 'Grounded in Quadrant IV (Design Aesthetics). Systems get used once they are seen and liked. This orbit holds character, scene, motion and interface work—standalone pieces that also form the visual foundation of the other domains.',
    },
    axes: {
      science: { zh: '共享骨架、动作烘焙与可复现编排脚本', en: 'Shared rigs, baked actions & reproducible choreography' },
      philosophy: { zh: '作品同时服务工程项目的视觉底座', en: 'Craft that doubles as engineering foundation' },
      ergonomics: { zh: '阅读节奏、键盘可达与减弱动效', en: 'Reading rhythm, keyboard reach & reduced motion' },
      aesthetics: { zh: '毛绒材质、柔光布景与克制排版', en: 'Plush materials, soft light & restrained type' },
    },
    weights: [0.14, 0.16, 0.2, 0.5],
    moons: [
      {
        id: 'muse-character',
        code: '04.1',
        name: { zh: 'Muse 角色造型', en: 'Muse Character Design' },
        latin: 'Muse Character Sheet',
        line: {
          zh: '三位 Muse 的造型、服装与步态，Muse Office 的角色资产',
          en: 'Form, wardrobe and gait of the three Muses—character assets of Muse Office',
        },
        status: 'active',
        visibility: 'active',
        year: '2026',
        version: 'Chief + 2 outfits',
        role: { zh: '角色设计 · Blender 建模 · 绑定与步态', en: 'Character design · Blender modeling · Rig & gait' },
        stack: ['Blender', 'Python (bpy)', 'glTF / GLB', 'Three.js'],
        brief: {
          problem: {
            zh: '智能体工作室需要一组能长期出镜的角色：亲和但不幼稚，三人一眼可分，还要共用同一套骨架，动作才能复用。',
            en: 'The agent studio needed a cast that could appear everywhere: friendly but not childish, instantly distinguishable, and sharing one rig so motion can be reused.',
          },
          approach: {
            zh: '以指挥为母模定比例并修正侧面轮廓；三套服装（蓝西装指挥、灰夹克技术、绿西装创作者）沿用同一套骨架与蒙皮，导出 GLB 供 Three.js 场景加载。',
            en: 'Use the chief as master model, fix the profile silhouette, then dress three outfits (navy chief, slate tech, green creator) on one shared rig and skin, exported as GLB for Three.js.',
          },
          outcome: {
            zh: '三位角色已作为压缩 GLB 资产接入 Muse Office 三维工作室，并配有原地步行循环与走廊成员挂画。',
            en: 'All three ship as compressed GLB assets inside the Muse Office 3D studio with an in-place walk cycle and corridor portraits.',
          },
        },
        overview: {
          zh: '这组角色服务于「02 自主系统」里的 Muse Office：每位 Muse 对应一个智能体席位。造型阶段先定母模比例，再做服装与步态，所有动作片段三人通用。',
          en: 'The cast serves Muse Office in domain 02—each Muse represents an agent seat. Proportions were fixed on the master model first, then wardrobe and gait; every motion clip works for all three.',
        },
        figures: [
          { value: '3', label: { zh: '角色服装', en: 'Outfits' } },
          { value: '1', label: { zh: '共享骨架', en: 'Shared rig' } },
          { value: '0.82×', label: { zh: '统一入场比例', en: 'Scene scale' } },
          { value: 'GLB', label: { zh: '交付格式', en: 'Delivery' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '母模定高、侧面修轮廓、三套服装共用同一骨架——换人演戏零重绑成本。',
              en: 'Lock master proportions, sculpt the side silhouette, and share one rig across all three outfits.',
            },
            title: { zh: '同骨架三服装与母模侧面轮廓修正', en: 'Shared-Rig Wardrobe & Profile Correction' },
            choice: {
              zh: '先打磨指挥母模（站高 ~2.03 BU，入场缩放 0.82×）并按对比图修正肚腩与面部侧面曲线，再通过 Python 脚本将三套工装绑定到同一骨架。',
              en: 'Refined the master chief (~2.03 BU at 0.82× scene scale) against before/after profile comparisons, then bound all three outfits via `bpy` onto one rig.',
            },
            why: {
              zh: '所有坐姿打字、起身送件、让开通道的动作库都能直接通用给指挥、技术与创作三位角色。',
              en: 'Every typing, delivery and clearance clip works identically across Chief, Tech and Creator.',
            },
          },
          {
            title: { zh: '毛绒感步态循环与 Meshopt 轻量压缩', en: 'Plush Walk Cycle & Meshopt Compression' },
            choice: {
              zh: '步行循环保持站姿圆润轮廓，只加轻微上下起伏与摆臂；最终用 `pack_studio_glb.mjs` 压缩嵌入 HTML 场景包。',
              en: 'Walk cycle preserves the round plush silhouette with subtle bounce, then packs via `pack_studio_glb.mjs` for fast browser load.',
            },
            why: {
              zh: '兼顾了三维实景的绒感观感与网页端秒开加载体积。',
              en: 'Balances tactile plushness with lightweight browser delivery.',
            },
          },
        ],
        ownership: [
          { zh: '完成指挥母模造型、三套工装材质与 Python (`bpy`) 自动化绑定脚本', en: 'Built master chief sculpt, three outfit shaders and `bpy` rigging scripts' },
          { zh: '制作原地步行循环动画并接入 Muse Office GLB 压缩交付管线', en: 'Authored walk cycle animation and integrated it into the Muse Office GLB pipeline' },
        ],
        points: [
          {
            title: { zh: '母模与轮廓', en: 'Master model & silhouette' },
            body: {
              zh: '指挥定稿母模站高约 2.03 BU，以 0.82 倍统一入场；侧面轮廓按调整前后对比图修正。',
              en: 'The chief master stands ~2.03 BU and enters scenes at 0.82×; the side silhouette was corrected against a before/after comparison.',
            },
          },
          {
            title: { zh: '同骨架换装', en: 'One rig, three outfits' },
            body: {
              zh: '三套服装共用骨架与蒙皮，任何动作片段都能直接套给三位角色。',
              en: 'Outfits share skeleton and skinning, so any action clip applies to all three characters.',
            },
          },
          {
            title: { zh: '步态循环', en: 'Walk cycle' },
            body: {
              zh: '行走时保留站姿的圆肚轮廓，只给身体少量自然起伏。',
              en: 'Walking keeps the round standing silhouette with only a gentle natural bob.',
            },
          },
        ],
        cover: {
          type: 'image',
          figCode: 'FIG 04.1-A',
          sourceKind: 'render',
          marginNote: '3 OUTFITS · 1 RIG',
          src: 'portal-assets/media/muse-character/wardrobe-lineup.webp',
          w: 1188,
          h: 471,
          caption: { zh: '三套服装定妆照：蓝西装指挥、灰夹克技术、绿西装创作', en: 'Wardrobe lineup: chief (navy), tech (slate), creator (green)' },
        },
        media: [
          {
            type: 'image',
            figCode: 'FIG 04.1-B',
            sourceKind: 'render',
            marginNote: 'LINEUP',
            src: 'portal-assets/media/muse-character/wardrobe-lineup.webp',
            w: 1188,
            h: 471,
            caption: { zh: '三套服装：指挥、技术、创作', en: 'Wardrobe: chief, tech, creator' },
            callout: {
              zh: '三套工装共享同一套骨骼与蒙皮权重，色调直接映射工作室三间办公室与看板席位。',
              en: 'Shared skeleton and skin weights across all three outfits, colour-keyed to each office room.',
            },
          },
          {
            type: 'video',
            figCode: 'FIG 04.1-C',
            sourceKind: 'loop',
            marginNote: 'WALK LOOP',
            src: 'portal-assets/media/muse-character/chief-walk-cycle.mp4',
            poster: 'portal-assets/media/muse-character/chief-walk-cycle.webp',
            w: 944,
            h: 572,
            caption: { zh: '指挥步行循环', en: 'Chief walk cycle' },
            callout: {
              zh: '步态节奏克制，在快速走廊移动时仍保持稳重的圆润剪影。',
              en: 'Measured stride keeps the compact rounded silhouette clean during corridor traversal.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 04.1-D',
            sourceKind: 'render',
            marginNote: 'TURNAROUND',
            wide: true,
            src: 'portal-assets/media/muse-character/chief-standing-views.webp',
            w: 1100,
            h: 700,
            caption: { zh: '母模站姿：四分之三侧与正侧', en: 'Master stance: three-quarter and side views' },
          },
          {
            type: 'image',
            figCode: 'FIG 04.1-E',
            sourceKind: 'render',
            marginNote: 'SILHOUETTE QA',
            src: 'portal-assets/media/muse-character/chief-profile-comparison.webp',
            w: 960,
            h: 644,
            caption: { zh: '侧面轮廓：调整前 / 调整后', en: 'Profile silhouette: before / after' },
          },
        ],
        entry: {
          cloud: '/office/',
          local: null,
          label: { zh: '在数字办公中查看', en: 'See them in Muse Office' },
        },
        github: 'https://github.com/linkatom/muse-office',
      },
      {
        id: 'window-office',
        code: '04.2',
        name: { zh: '窗边办公室 · 动作与交接', en: 'Window Office · Motion & Handoff' },
        latin: 'Office Motion Kit & Handoff Choreography',
        line: {
          zh: '一次“送稿—审稿”交接的场景搭建、分镜与可复用办公动作库',
          en: 'Scene, storyboard and a reusable office motion kit for one deliver-and-review handoff',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: '3-Room Kit · Live in /office/',
        role: { zh: '场景搭建 · 分镜 · 动作编排', en: 'Set building · Storyboard · Motion choreography' },
        stack: ['Blender 5.3', 'Python (bpy)', 'NLA', 'Three.js'],
        brief: {
          problem: {
            zh: '要让智能体协作“看得见”，角色得在房间里真的干活：坐着用电脑、起身送稿、取稿归座，而且这些动作要能无缝复用到三间不同布局的办公室。',
            en: 'To make agent collaboration visible, characters must actually work in the room—type, get up, deliver, collect, sit back down—and transfer cleanly across three differently laid-out rooms.',
          },
          approach: {
            zh: '先用指挥窗边办公室做尺度与交接验证；把动作拆成可拼接片段（打字循环、上下椅、取放件、短步），通过空物体驱动脚本按工位、来源盘、目标盘与走廊路线自动烘焙出接触帧一致的轨迹。',
            en: 'Validated desk scale and handoff clearances in the single window room first, then split motion into modular clips baked via Python against seat, tray and waypoint empties.',
          },
          outcome: {
            zh: '不仅产出 22.7 秒送稿样片，整套动作与轨迹库已完整迁移进六区三室的 Muse Office 线上场景（`/office/`），实现六个方向交接零穿模与两步让开门口门禁。',
            en: 'The 22.7 s handoff study and modular motion kit are now fully baked into the 6-zone Muse Office live studio (`/office/`), driving all six inter-room deliveries with zero clipping.',
          },
        },
        overview: {
          zh: '最初作为单间窗边办公室的最小可运行交接实验，验证了桌椅尺度、交接盘高度和同步事件标记；如今这套空物体驱动动作库已直接服务于 Muse Office 三室六区的日常工作循环。',
          en: 'Started as a single-room MVP validating desk clearances and sync markers; the empty-driven motion kit now drives every multi-room handoff inside Muse Office.',
        },
        figures: [
          { value: '30', label: { zh: '帧率 fps', en: 'Frame rate' } },
          { value: '72', label: { zh: '用电脑循环帧', en: 'Typing loop frames' } },
          { value: '6', label: { zh: '双向交接路线', en: 'Handoff routes' } },
          { value: '22.7s', label: { zh: '交接样片', en: 'Handoff preview' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '必须等稿件落盘、送件人走出门口让开，收件人才能起身——物理空间门禁让并发状态机不再撞车。',
              en: 'The receiver rises only after the folder lands on the tray and the courier clears the doorway.',
            },
            title: { zh: '空物体驱动编排与两条件通道门禁', en: 'Empty-Driven Baking & Two-Condition Doorway Gate' },
            choice: {
              zh: '在 Blender 场景中放置座位、来源盘、目标盘与路线点空物体，脚本自动烘焙角色与同一份文件对象的关键帧，并输出 `picked / desked / placed / clear` 精确帧标记。',
              en: 'Places seat, source/target tray and waypoint empties so `bpy` scripts bake aligned character/paper keyframes and emit `picked / desked / placed / clear` frame cues.',
            },
            why: {
              zh: '无论时间步长如何波动，前端状态机总在严格相同的物理接触帧交接控制权，避免“手还没放稳文件先瞬移”。',
              en: 'Decouples simulation frame rate from exact physical contact moments so folders never teleport.',
            },
          },
          {
            title: { zh: '从单间试验扩展到三室六区通用动作包', en: 'Scaling from Single-Room Study to 6-Zone Studio' },
            choice: {
              zh: '将 `build_muse_motion_kit.py` 与 `export_daily_studio.py` 打通，复用同一套打字、切屏、上下椅与托盘动作生成三室六个交接轨迹。',
              en: 'Connects `build_muse_motion_kit.py` and `export_daily_studio.py` to generate six inter-room delivery routes across all three rooms.',
            },
            why: {
              zh: '新增任务模式与分镜演练无需重做动画，只需要在 `dailyWorkflow.js` 里调度既有动作片段即可。',
              en: 'New task flows in `dailyWorkflow.js` compose directly over existing baked clips with zero manual re-animation.',
            },
          },
        ],
        ownership: [
          { zh: '搭建窗边办公室与三室工作室 Blender 布局并编写 `bpy` 自动摆位与轨迹烘焙脚本', en: 'Built window & 3-room Blender sets and authored `bpy` placement/baking automation' },
          { zh: '定义 `aisle.clear`、`paper.onTray` 等接触帧同步协议，并在 Three.js 端通过 `check_daily_workflow.mjs` 校验', en: 'Defined contact-frame sync markers verified in Three.js via `check_daily_workflow.mjs`' },
        ],
        points: [
          {
            title: { zh: '可复用动作片段', en: 'Reusable action clips' },
            body: {
              zh: '用电脑 72 帧一循环；扶椅落地与重新上椅是两段独立过渡；取件、放件和小步走都能单独追加。',
              en: 'Typing loops every 72 frames; getting off and back onto the chair are separate transitions; pick, place and short steps can be appended individually.',
            },
          },
          {
            title: { zh: '空物体驱动编排', en: 'Empty-driven choreography' },
            body: {
              zh: '在场景里放好座位、来源盘、目标盘三个空物体和可选路线点，脚本即生成可编辑的角色与文件关键帧。',
              en: 'Place seat, source and target empties plus optional waypoints; the script generates editable character and document keyframes.',
            },
          },
          {
            title: { zh: '多角色同步交接', en: 'Multi-character sync' },
            body: {
              zh: '两位角色各有时间轴、共享同一份文件对象，用 `aisle.clear`、`paper.onTray` 等标记衔接，互不抢道。',
              en: 'Each performer has its own timeline but shares one document object; markers like `aisle.clear` and `paper.onTray` keep them from colliding.',
            },
          },
        ],
        cover: {
          type: 'video',
          figCode: 'FIG 04.2-A',
          sourceKind: 'loop',
          marginNote: '22.7S CONTINUOUS',
          src: 'portal-assets/media/window-office/handoff-loop.mp4',
          poster: 'portal-assets/media/window-office/handoff-loop.webp',
          w: 864,
          h: 544,
          caption: { zh: '送稿与取稿连续样片：创作托稿送盘、让开门口、指挥起身取稿归座', en: 'Continuous deliver-and-collect preview: creator drops folder, clears doorway, chief collects' },
        },
        media: [
          {
            type: 'video',
            figCode: 'FIG 04.2-B',
            sourceKind: 'loop',
            marginNote: 'HANDOFF',
            src: 'portal-assets/media/window-office/handoff-loop.mp4',
            poster: 'portal-assets/media/window-office/handoff-loop.webp',
            w: 864,
            h: 544,
            caption: { zh: '送稿与取稿连续样片', en: 'Continuous deliver-and-collect preview' },
            callout: {
              zh: '文件对象由单一位置四元数轨迹驱动，在送件人手部与桌面交接盘之间无跳变过渡。',
              en: 'The shared folder tracks a single quaternion curve with seamless hand-to-tray handoff.',
            },
          },
          {
            type: 'video',
            figCode: 'FIG 04.2-C',
            sourceKind: 'loop',
            marginNote: 'MOTION KIT',
            src: 'portal-assets/media/window-office/motion-kit-demo.mp4',
            poster: 'portal-assets/media/window-office/motion-kit-demo.webp',
            w: 640,
            h: 426,
            caption: { zh: '办公动作试演：用电脑、上下椅、取放件', en: 'Motion kit demo: typing, chair transitions, pick & place' },
            callout: {
              zh: '拆解为原子动作片段，方便用 `dailyWorkflow.js` 组合出通用任务与分镜演练。',
              en: 'Modular atomic clips enable arbitrary task sequences inside `dailyWorkflow.js`.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 04.2-D',
            sourceKind: 'diagram',
            marginNote: 'STORYBOARD',
            wide: true,
            src: 'portal-assets/media/window-office/handoff-storyboard.webp',
            w: 1400,
            h: 416,
            caption: { zh: '摆位分镜：送稿全景、柜前放稿、桌边审稿', en: 'Blocking storyboard: delivery, tray drop, desk review' },
          },
        ],
        entry: {
          cloud: '/office/',
          local: 'http://127.0.0.1:3789/scenes/muse-daily.html#all',
          label: { zh: '在数字办公中查看动作', en: 'See choreography in Muse Office' },
          note: {
            zh: '动作资产已在「Muse 工作室（/office/）」三室场景中实际运行，下方另提供 Blender 渲染样片与分镜。',
            en: 'These motion assets run live inside Muse Office (`/office/`); Blender previews and blocking sheets are shown above.',
          },
        },
        github: 'https://github.com/linkatom/muse-office',
      },
      {
        id: 'portal-design',
        code: '04.3',
        name: { zh: '本站设计系统', en: 'This Site’s Design System' },
        latin: 'ARCH·CORE Plate System',
        line: {
          zh: '把个人主页做成一套可交互的技术图纸：天文星历、项目全卷与四种领域介质表面',
          en: 'A personal site as an interactive drawing set: ephemeris plates, project dossiers & material surfaces',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: 'v3.1',
        role: { zh: '视觉设计 · 前端架构 · 预渲染工程', en: 'Visual design · Front-end · Prerender pipeline' },
        stack: ['React 19', 'SVG', 'Web Audio', 'Vite', 'Geist / Noto Sans SC', 'Playwright'],
        noteSlug: 'portal-design-system',
        brief: {
          problem: {
            zh: '第一版用了玻璃卡片、青紫渐变、满屏图标与胶囊按钮，信息没有主次；第二版确立图版秩序后，仍缺少深入到单个项目的“全卷案例”与真实更新追踪。',
            en: 'v1 suffered from generic glass cards and arbitrary typography; v2 established order, yet lacked dedicated deep project dossiers and live evidence tracking.',
          },
          approach: {
            zh: '以天文星历表、NASA 1975 图形标准手册和瑞士排版为参照（v2–v3），在 v3.1 补齐独立 `#/work/:id` 项目全卷（`WorkPage`）、四种领域介质表面 `FigPlate`（仪器/蓝图/示波/纸本）、`look-here` 图注标注与工程原理 SVG 蓝图，并生成全路由预渲染 HTML 与 OG 图卡。',
            en: 'Grounded in ephemeris tables, the 1975 NASA manual and Swiss grids; v3.1 adds dedicated `#/work/:id` dossiers, four domain `FigPlate` material surfaces, look-here callouts, interactive schematics and full-route prerendered OG plates.',
          },
          outcome: {
            zh: '主星图以开普勒轨道实时运行、支持 `0–75°` 黄道倾角调节，全站 20+ 条路线均由 Playwright + Microsoft Edge 无头核验零报错零溢出。',
            en: 'Live Keplerian ephemeris plate with 0–75° ecliptic tilt, verified across all routes with zero console errors or layout overflow.',
          },
        },
        overview: {
          zh: '设计规范从 v1 到 v3.1 的演进记录在札记里。全站统一按图集编号（`01/04` 作品星图、`02/04` 方法星核、`03/04` 履历、`04/04` 札记及 `01.x` 项目全卷），状态只用形状编码，SVG 标签用底色描边压断穿过字体的轨道线，配轻柔 Web Audio 循环音轨（快捷键 `M`）。',
          en: 'Documented from v1 to v3.1 in Notes. Every page acts as a numbered drawing sheet (`01/04` Works, `02/04` Method, `03/04` Resume, `04/04` Notes, `01.x` Dossiers), paired with shape-coded statuses, knockout label strokes and Web Audio loop playback (`M`).',
        },
        figures: [
          { value: '1', label: { zh: '强调色', en: 'Accent colour' } },
          { value: '2', label: { zh: '字体族', en: 'Type families' } },
          { value: '4', label: { zh: '领域介质表面', en: 'Material surfaces' } },
          { value: '12', label: { zh: '栏网格', en: 'Column grid' } },
        ],
        decisions: [
          {
            pullQuote: {
              zh: '炫技放在项目里；门户本身只负责秩序、节奏、读数和直达真相的证据。',
              en: 'Put the fireworks inside the projects; the portal itself owns order, pacing, readouts and direct evidence.',
            },
            title: { zh: '单强调色、形状状态与四种领域介质表面', en: 'Single Accent, Shape States & 4 Material Surfaces' },
            choice: {
              zh: '全局锁定 `#FF5A1F` 单一信号色，状态严格用实心点/白点/环内点/虚线环区分；在 `WorkPage` 与 `FigPlate` 中按领域区分仪器、蓝图、示波与档案纸四种极克制底纹。',
              en: 'Reserves `#FF5A1F` as the single global signal colour, encodes status strictly by geometry, and differentiates `FigPlate` surfaces across instrument, blueprint, oscilloscope and archival paper.',
            },
            why: {
              zh: '同一套发丝线网格下，仿真仪器与三维角色案例各自拥有恰如其分的图纸质感，不会喧宾夺主。',
              en: 'Lets simulations and character studies feel distinct inside one disciplined hairline grid.',
            },
          },
          {
            title: { zh: '子路径零冲突构建与全路由静态预渲染', en: 'Collision-Free Subpath Build & Route Prerendering' },
            choice: {
              zh: '将构建静态资源隔离至 `portal-assets/`，并由 `prerender.mjs` + `generate-og.mjs` 为根路由、领域页、项目全卷（`/work/.../`）与札记生成独立 HTML、Open Graph 分享图和 `sitemap.xml`。',
              en: 'Isolates portal assets under `portal-assets/` and prerenders unique HTML, Open Graph plates and `sitemap.xml` across root, domains, `/work/.../` dossiers and notes.',
            },
            why: {
              zh: '与托管在同一域下的 `/joint-observation/`、`/earth-hypervolume/`、`/office/` 零资源冲突，同时保证每条分享链接打开都有独立标题与摘要图。',
              en: 'Avoids asset collisions with `/joint-observation/`, `/earth-hypervolume/` and `/office/` while giving every shared link proper OG metadata.',
            },
          },
        ],
        ownership: [
          { zh: '主导 ARCH·CORE v2→v3.1 设计系统、SVG 开普勒星历与四象限星核组件研发', en: 'Designed and built the ARCH·CORE v2→v3.1 design system, Keplerian ephemeris plate and 4-quadrant core' },
          { zh: '搭建 `prepare-media.py`、`generate-og.mjs`、`prerender.mjs` 与 Playwright 自动化截图验收管线', en: 'Built `prepare-media.py`, `generate-og.mjs`, `prerender.mjs` and Playwright visual verification scripts' },
        ],
        points: [
          {
            title: { zh: '形状编码状态', en: 'Status by shape' },
            body: {
              zh: '实心强调点为在线，实心白点为工程基线，环加内点为接入中，虚线环为规划中。',
              en: 'Filled accent dot = live, filled white = baseline, ring with dot = integrating, dashed ring = planned.',
            },
          },
          {
            title: { zh: '图集化与全卷结构', en: 'Drawing-set & dossier structure' },
            body: {
              zh: '每页是一张图纸：刊头图号、四角套准标记、120px 十字网格、四介质 `FigPlate` 与图签式页脚。',
              en: 'Every page is a sheet: masthead sheet codes, crop marks, 120 px cross grid, material `FigPlate`s and title-block colophons.',
            },
          },
          {
            title: { zh: '克制的动效与声轨', en: 'Restrained motion & ambient track' },
            body: {
              zh: '轨道慢速运转，悬停平滑减速到 6%；内置低通柔化循环音轨（`M` 键启停），完整遵循 `prefers-reduced-motion`。',
              en: 'Orbits ease to 6% on hover; optional lowpass Web Audio loop (`M`) and full `prefers-reduced-motion` support.',
            },
          },
        ],
        cover: {
          type: 'image',
          figCode: 'FIG 04.3-A',
          sourceKind: 'live',
          marginNote: 'SHEET 01/04',
          src: 'portal-assets/media/portal/home-desktop.webp',
          w: 1440,
          h: 900,
          caption: { zh: '主星图 · 桌面图版（1440×900）', en: 'Main ephemeris plate · desktop (1440×900)' },
        },
        media: [
          {
            type: 'image',
            figCode: 'FIG 04.3-B',
            sourceKind: 'live',
            marginNote: 'HOME PLATE',
            src: 'portal-assets/media/portal/home-desktop.webp',
            w: 1440,
            h: 900,
            caption: { zh: '主星图 · 桌面', en: 'Main plate · desktop' },
            callout: {
              zh: '左侧四行领域索引与右侧开普勒星图双向悬停联动，底部实时读取光标方位角与轨道半径。',
              en: 'Left index rows and right Keplerian orbits highlight together while the footer reads live cursor azimuth and radius.',
            },
          },
          {
            type: 'image',
            figCode: 'FIG 04.3-C',
            sourceKind: 'live',
            marginNote: 'RESUME · PDF',
            src: 'portal-assets/media/portal/resume-desktop.webp',
            w: 1440,
            h: 900,
            caption: { zh: '履历页 · 编辑排版（支持导出浅色打印 PDF）', en: 'Resume · editorial layout (with light-mode print PDF)' },
            callout: {
              zh: '切换到打印模式时自动反转为白底黑字印刷色表并隐藏导航栏，直接导出工程履历 PDF。',
              en: 'Print styles invert cleanly to crisp paper-white typography for direct PDF export.',
            },
          },
        ],
        entry: {
          cloud: null,
          local: null,
          label: { zh: '你正在浏览本站', en: 'You are here' },
          note: {
            zh: '本站即作品本身；设计规范全文见札记，源码已独立开源于 GitHub。',
            en: 'The site is the piece; read the design spec in Notes or inspect the standalone GitHub repository.',
          },
        },
        github: 'https://github.com/linkatom/arch-core-portal',
      },
    ],
  },
];

// Standalone tools or retired prototypes live in the outer archive belt without crowding main orbits.
export const ARCHIVE_BELT = {
  code: 'BELT',
  title: { zh: '外环归档与独立工具带', en: 'Outer Archive & Tooling Belt' },
  description: {
    zh: '预留用于收纳跨领域工程脚手架、自动化转换工具或已退役的早期实验体。',
    en: 'Reserved belt for cross-domain CLI scaffolding, automation scripts, and retired early prototypes.',
  },
  items: [],
};

export const RESUME = {
  codename: 'ARCH·CORE',
  headline: {
    zh: '体系仿真 · 智能架构 · 交互仪器与计算媒介工程师',
    en: 'Simulation · Autonomous Systems · Instruments & Computational Media Engineer',
  },
  location: { zh: '中国', en: 'China' },
  bio: {
    zh: '沿工程科学、系统哲学、交互工学与设计美学四象限展开实践，把复杂系统的空间逻辑、智能体治理与视觉表达收束进清晰可验证的软件系统。',
    en: 'Working across engineering science, system philosophy, interaction ergonomics and design aesthetics—turning complex spatial and agent systems into legible software.',
  },
  capabilities: [
    {
      no: '01',
      title: { zh: '体系仿真与三维引擎', en: 'Simulation & 3D Engines' },
      items: ['Cesium / satellite.js', 'Three.js / React Three Fiber', 'MapLibre / Spatial Framing', 'Deterministic Scene Schemas'],
    },
    {
      no: '02',
      title: { zh: '前端架构与仪器交互', en: 'Frontend & Instrument UI' },
      items: ['React 19 / TypeScript', 'Canvas 2D / SVG Technical Plates', 'Vite Subpath Isolation', 'Vitest / Playwright Verification'],
    },
    {
      no: '03',
      title: { zh: '自主协同与三维媒介', en: 'Agent Systems & 3D Media' },
      items: ['L0–L4 Layered Governance', 'Node.js / SQLite / PostgreSQL', 'Blender / Python Rig & Motion', 'CloudBase Multi-App Hosting'],
    },
  ],
  ledger: [
    {
      period: '2026.12',
      title: { zh: '个人工程门户 v3.1 升级与四大项目独立开源归档', en: 'Portal v3.1 Dossier Upgrade & Standalone GitHub Releases' },
      note: {
        zh: '上线 `#/work/:id` 项目全卷页、`FigPlate` 四介质图版与频谱原理图，补充李琨（LinkAtom）署名，并将联合观测、地球超体、Muse Office 与门户工程拆分为四个独立 GitHub 仓库与中文文档体系。',
        en: 'Launched `#/work/:id` dossiers, 4-surface `FigPlate`s and spectrum schematics; published standalone GitHub repos for Joint Observation, Earth Hypervolume, Muse Office and ARCH·CORE Portal.',
      },
    },
    {
      period: '2026.12',
      title: { zh: '联合观测「通用框架 1.0 + 电侦能力包」合并主线', en: 'Joint Observation Generic Framework 1.0 + ELINT Pack' },
      note: {
        zh: '场景契约演进至 `gev-scene/27`，落地三星 15 端协同电侦、相控阵 5 视图工作台、蒙特卡洛实验台、真 DEM 遮挡、NASA 昼夜与天地图图层及 `4199` 实时 AIS/OpenSky 透传。',
        en: 'Evolved to `gev-scene/27` with 3-sat 15-terminal ELINT, 5-view phased-array workbench, Monte Carlo sweeps, DEM masking, NASA/Tianditu Earth layers and live AIS/OpenSky proxying.',
      },
    },
    {
      period: '2026.11 末',
      title: { zh: 'Muse Office 云端发布、双模协作看板与地球超体三域协同', en: 'Muse Office Cloud Launch, Dual-Mode Relay & Hypervolume Tri-Domain' },
      note: {
        zh: 'Muse Office 上线 `/office/` 六区 3D 工作室与 `/office/relay/` 云端 PG+RLS / 本机 SQLite 双模协作看板；地球超体拓展至「实景 / 数字 / 赛博 / 三体 / 叠合」五世界态并上线二维赛博信息墙。',
        en: 'Shipped Muse Office `/office/` 6-zone 3D studio and `/office/relay/` dual-mode board alongside Earth Hypervolume’s 5 world modes and 2D Cyber Info Wall.',
      },
    },
    {
      period: '2026.11',
      title: { zh: '联合观测五阶段重构与个人工程门户 v3 内容实证升级', en: 'Joint Observation Five-Stage Refactor & Portal v3 Upgrade' },
      note: {
        zh: '完成微内核与能力插件化重构，建立门户四领域拓扑、问题→方案→结果叙事、实机音视频图集、工程札记与独立路由预渲染。',
        en: 'Completed microkernel/plugin refactoring and established the v3 portal topology, case briefs, media gallery, Markdown Notes and prerendered routes.',
      },
    },
  ],
};

export const UI = {
  nav: {
    home: { zh: '作品', en: 'Works' },
    architecture: { zh: '方法', en: 'Method' },
    resume: { zh: '履历', en: 'Resume' },
    notes: { zh: '札记', en: 'Notes' },
    contact: { zh: '联络', en: 'Contact' },
    search: { zh: '搜索', en: 'Search' },
  },
  plate: {
    fig: { zh: '图 01 — 领域轨道星历', en: 'FIG. 01 — DOMAIN EPHEMERIS' },
    tilt: { zh: '倾角', en: 'Tilt' },
    motion: { zh: '运行', en: 'Run' },
    hold: { zh: '驻留', en: 'Hold' },
    idleReadout: { zh: '00 · 方法星核 // 点击进入', en: '00 · METHOD CORE // OPEN CORE' },
    footerKeys: { zh: '1–4 进入领域 · 0 方法 · N 札记 · Ctrl K 搜索', en: '1–4 DOMAINS · 0 METHOD · N NOTES · CTRL K SEARCH' },
  },
  domain: {
    back: { zh: '返回作品星图', en: 'Back to Works' },
    subplateTitle: { zh: '01 / 局部星域与项目小行星', en: '01 / Local Sub-Plate & Project Moons' },
    openDossier: { zh: '查看项目全卷', en: 'Open Full Dossier' },
    briefTitle: { zh: '案例摘要', en: 'Case Brief' },
    briefProblem: { zh: '问题与约束', en: 'Problem & Constraints' },
    briefApproach: { zh: '做法与取舍', en: 'Approach' },
    briefOutcome: { zh: '结果与交付', en: 'Outcome' },
    overview: { zh: '背景与脉络', en: 'Context' },
    mechanisms: { zh: '技术机制', en: 'Technical Mechanisms' },
    roadmapTitle: { zh: '阶段路线图', en: 'Milestone Roadmap' },
    mediaTitle: { zh: '实机视图与演示', en: 'Visual Evidence & Demos' },
    readNote: { zh: '阅读相关札记', en: 'Read related note' },
    alignment: { zh: '方法四象限坐标映射', en: 'Method Four-Quadrant Alignment' },
    meta: {
      status: { zh: '状态', en: 'Status' },
      version: { zh: '版本', en: 'Version' },
      year: { zh: '年份', en: 'Year' },
      role: { zh: '角色', en: 'Role' },
      stack: { zh: '技术栈', en: 'Stack' },
      basis: { zh: '底座说明', en: 'Foundation' },
      localEntry: { zh: '本地工作台', en: 'Local workspace' },
      githubOpen: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
      plannedNote: {
        zh: '当前处于蓝图规划与原型验证阶段，完成首个可用里程碑后开放体验入口。',
        en: 'Currently in architecture and prototype R&D; a live entry will open after the first milestone.',
      },
      localOnlyPublicNote: {
        zh: '当前主要面向本地工程交付，公网版本提供上方实机图集与短片预览。',
        en: 'Delivered primarily as a local workspace; online visitors can inspect the visual gallery and clips above.',
      },
      localOnlyLocalNote: {
        zh: '已检测到本地运行环境，可通过上方入口打开本机工作台。',
        en: 'Local environment detected—use the entry above to launch the workspace.',
      },
    },
  },
  arch: {
    eyebrow: { zh: '00 / 方法（星核）· 四象限总架构观', en: '00 / METHOD (STAR CORE) · FOUR QUADRANTS' },
    title: { zh: '方法 · 星核', en: 'Method · Core' },
    quadrantFig: { zh: '图 02 — 四象限星核坐标分布', en: 'FIG. 02 — FOUR-QUADRANT CORE PLOT' },
    quadrantNote: {
      zh: '四条正交坐标轴（工程科学、系统哲学、交互工学、设计美学）将方法星核划分为四个象限，分别对应一颗领域行星。悬停节点可查看其在四轴上的重心多边形。',
      en: 'Four orthogonal axes divide the core into four quadrants corresponding 1-to-1 with the four domain planets. Hover any node to inspect its four-axis profile.',
    },
    pillarsTitle: { zh: '四象限学科坐标', en: 'Four Quadrant Disciplines' },
    matrixTitle: { zh: '跨领域四象限映射矩阵', en: 'Cross-Domain Quadrant Matrix' },
    switchResume: { zh: '前往履历 →', en: 'Resume →' },
  },
  resume: {
    eyebrow: { zh: '00 / 履历（星路）· 工程实践与演进', en: '00 / RESUME (PATH) · BUILDER TRAJECTORY' },
    switchArch: { zh: '前往方法 →', en: 'Method →' },
    printBtn: { zh: '打印 / 导出 PDF', en: 'Print / Export PDF' },
    capTitle: { zh: '01 / 能力谱系', en: '01 / Capabilities' },
    sysTitle: { zh: '02 / 领域行星与项目索引', en: '02 / Domains & Projects' },
    ledgerTitle: { zh: '03 / 演进记录', en: '03 / Evolution Ledger' },
    contactTitle: { zh: '04 / 联络与在线入口', en: '04 / Channels & Entry' },
    contactPublicHint: {
      zh: '各项目线上演示托管于 CloudBase 公开站点，源码与 Release 发行包均已独立发布于 GitHub（linkatom）。',
      en: 'Live project demos run on CloudBase; source repositories and packaged releases are published on GitHub (linkatom).',
    },
  },
  notes: {
    eyebrow: { zh: '00 / 札记 · 架构记录与设计拆解', en: '00 / NOTES · ARCHITECTURE & DESIGN LOGS' },
    title: { zh: '工程札记', en: 'Engineering Notes' },
    lead: {
      zh: '围绕多智能体协作、科学可视化与技术图版排版写下的实践复盘与笔记。',
      en: 'Field notes and architectural breakdowns on multi-agent systems, visualization and editorial UI.',
    },
    backList: { zh: '返回札记列表', en: 'All Notes' },
  },
  cmd: {
    placeholder: { zh: '搜索作品领域、项目全卷、方法、履历或札记…', en: 'Jump to domain, work dossier, method, resume or note…' },
    empty: { zh: '无匹配条目', en: 'No matching entries' },
    esc: { zh: 'ESC 关闭', en: 'ESC TO CLOSE' },
  },
};
