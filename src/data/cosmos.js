/**
 * Single source of truth for the Orbital Domain Atlas, Four-Quadrant Star Core,
 * Domain Monographs, and Builder Trajectory (星路).
 *
 * Extension guide:
 * - New domain planet: append an entry to `DOMAINS` with `shape` & calibrated `accent`.
 * - New project / sub-project: append an item to that domain's `moons` array.
 * - Archive an older experiment: set `visibility: 'archive'` on any moon or add to `ARCHIVE_BELT`.
 */

export const SITE_CONFIG = {
  cloudOrigin: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com',
  githubProfile: null, // Fill with 'https://github.com/<username>' when ready
  contact: {
    email: 'contact@example.com',
    wechatNote: {
      zh: '后续可在 src/data/cosmos.js 中填入你的公开邮箱、GitHub 主页与各平台账号链接。',
      en: 'Configure your public email, GitHub profile, and social links in src/data/cosmos.js.',
    },
    channels: [
      { label: 'GitHub', value: { zh: '即将公开 / 绑定中', en: 'Pending public bind' }, href: null },
      { label: 'CloudBase', value: { zh: '线上演示域', en: 'Online demo host' }, href: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com' },
      { label: 'Email', value: { zh: '预留联系邮箱', en: 'Contact email slot' }, href: null, copyValue: 'contact@example.com' },
    ],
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
    phase: 0.45,
    eccentricity: 0.08,
    periapsisDeg: -18,
    shape: 'concentric',
    insetType: 'globe-lattice',
    accent: '#FF5A1F',
    quadrantPillarId: 'science',
    status: 'live',
    visibility: 'featured',
    name: { zh: '体系仿真与空间推演', en: 'Systems Simulation & Spatial Modeling' },
    plateLabel: { zh: '体系仿真与空间推演', en: 'Systems Simulation' },
    latin: 'Orbital Observation & Cognitive Earth',
    line: {
      zh: '天基星座协同推演与物理—数字双世界认知建模',
      en: 'Space-based constellation simulation & physical–digital cognitive modeling',
    },
    overview: {
      zh: '对应星核第一象限「工程科学」。围绕复杂空间体系展开：从多星多轨道的场景编排出发，把物理观测、时空演化状态与数字认知推理放进同一三维坐标系，兼顾工程确定性与汇报可读性。',
      en: 'Grounded in Quadrant I (Engineering Science). Bridges multi-orbit scenario choreography and cognitive world modeling inside one deterministic 3D coordinate frame.',
    },
    axes: {
      science: { zh: '版本化场景契约与同源证据模型', en: 'Versioned scene contracts & shared evidence' },
      philosophy: { zh: '场景、内核与发行流程严格解耦', en: 'Decoupled scene, engine & release flow' },
      ergonomics: { zh: '多视角联动与汇报人讲解保持', en: 'Synced lenses & presenter narration hold' },
      aesthetics: { zh: '轨道分色与双世界视觉语义对齐', en: 'Orbital colour coding & dual-world semantics' },
    },
    weights: [0.46, 0.18, 0.16, 0.2],
    moons: [
      {
        id: 'constellation',
        code: '01.1',
        name: { zh: '联合观测', en: 'Joint Observation' },
        latin: 'GEV Constellation Simulator',
        line: {
          zh: '多轨道星座协同与确定性场景推演仿真平台',
          en: 'Multi-orbit constellation coordination & deterministic scenario simulator',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: '0.1.2 · /joint-observation/',
        role: { zh: '平台架构 · 仿真内核 · 发行体系', en: 'Platform architecture · Simulation · Release' },
        stack: ['Cesium', 'satellite.js', 'Web Workers', 'JavaScript', 'Node.js', 'Puppeteer'],
        basis: {
          zh: '基于开源 God’s Eye View（MIT）底座二次开发。',
          en: 'Extended from the open-source God’s Eye View (MIT).',
        },
        overview: {
          zh: '该方向现行主力工程平台。已完成五阶段微内核与能力插件重构，建立线性演进的 `gev-scene/20–23` 场景契约、合作通信全链路与多星时频差定位分析，以及科学绘图基线对照与跨视图探针联动，实现 `/joint-observation/` 云端交互演示与本地工作版双态交付。',
          en: 'The active engineering platform in this domain. Re-architected into a five-layer microkernel with `gev-scene/20–23` linear migrations, cooperative link & multi-satellite TDOA/FDOA geolocation plugins, scientific baseline plots, and dual cloud (`/joint-observation/`) / local delivery.',
        },
        figures: [
          { value: 'v23', label: { zh: '场景格式版本', en: 'Scene rev.' } },
          { value: '7', label: { zh: '内置示例', en: 'Sample scenes' } },
          { value: '5', label: { zh: '平台架构层', en: 'Platform layers' } },
          { value: '2', label: { zh: '交付形态', en: 'Deployments' } },
        ],
        points: [
          {
            title: { zh: '五层微内核与能力插件', en: 'Five-layer platform & plugins' },
            body: {
              zh: '收敛纯物理内核、共享 Worker 池、`SceneStore` 全局撤销重做、`SurfaceManager` 仲裁、`Ctrl+K` 命令中心与可插拔领域能力。',
              en: 'Unifies pure physics kernels, a shared Worker pool, `SceneStore` global undo/redo, `SurfaceManager`, `Ctrl+K` command palette and capability plugins.',
            },
          },
          {
            title: { zh: '合作链路与多星协同定位', en: 'Cooperative links & geolocation' },
            body: {
              zh: '打通天线方向图、双端链路预算与窗口复算、STK 星历转换，以及多星 TDOA/FDOA 定位求解与科学绘图基线对照。',
              en: 'Connects antenna patterns, link budget & window recomputation, STK scene conversion, and multi-satellite TDOA/FDOA geolocation with baseline comparison plots.',
            },
          },
          {
            title: { zh: '云端交互版与本地工作版同构', en: 'Cloud & local dual delivery' },
            body: {
              zh: '支持在 CloudBase `/joint-observation/` 免后端直接交互推演 7 组示例与导入导出场景，并保留本地 4199 工作版及独立候选包管线。',
              en: 'Runs serverless in-browser on CloudBase `/joint-observation/` with 7 built-in scenarios and JSON import/export, alongside the local 4199 workspace.',
            },
          },
        ],
        media: [],
        entry: {
          cloud: '/joint-observation/',
          local: 'http://127.0.0.1:4199/?workspace=constellation',
          label: { zh: '进入联合观测', en: 'Launch Joint Observation' },
        },
        github: null,
      },
      {
        id: 'hypervolume',
        code: '01.2',
        name: { zh: '地球超体', en: 'Earth Hypervolume' },
        latin: 'World Model Hypervolume Matrix',
        line: {
          zh: '物理观测与数字认知并置对齐的全球三维推演沙盘（小行星实证体）',
          en: '3D global sandbox aligning physical observation with digital cognition',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: '0.1.0-rc.1',
        role: { zh: '系统架构 · 三维引擎 · 交互设计', en: 'Architecture · 3D engine · Interaction' },
        stack: ['React 19', 'TypeScript', 'React Three Fiber', 'Cesium', 'MapLibre', 'Zustand', 'Fastify', 'Vitest', 'Playwright'],
        overview: {
          zh: '从联合观测同源脉络演化出的三维认知实验体：把“物理观测世界”与“数字认知世界”放进同一空间坐标系，以实景、数字、双球、叠合四态与八类同源视角展示证据推理闭环。',
          en: 'An interactive 3D cognition prototype evolved alongside Joint Observation—juxtaposing physical observation and digital cognition across four world states and eight single-source analytical lenses.',
        },
        figures: [
          { value: '4', label: { zh: '世界状态', en: 'World states' } },
          { value: '8', label: { zh: '分析视角', en: 'Analysis lenses' } },
          { value: '147', label: { zh: '单元测试', en: 'Unit tests' } },
          { value: '11', label: { zh: '端到端测试', en: 'E2E tests' } },
        ],
        points: [
          {
            title: { zh: '双世界并置与四态对齐', en: 'Dual-world alignment' },
            body: {
              zh: '实景、数字、双球、叠合四种世界态共享底层坐标与时间状态，球体与右侧分析区实时联动。',
              en: 'Physical, digital, dual and overlay states share one coordinate base synced live with the analysis panel.',
            },
          },
          {
            title: { zh: '同源证据链', en: 'Single-source lenses' },
            body: {
              zh: '时间、空间、对象、模态、可信度与数据血缘全部读取同一底层事件证据模型，无装饰性伪数据。',
              en: 'All eight analytical dimensions read one event-evidence model with zero decorative metrics.',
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
        media: [],
        entry: {
          cloud: '/earth-hypervolume/',
          local: 'http://127.0.0.1:4173/',
          label: { zh: '进入地球超体', en: 'Launch Hypervolume' },
        },
        github: null,
      },
    ],
  },
  {
    slug: 'systems',
    no: '02',
    orbit: 2,
    phase: 2.35,
    eccentricity: 0.06,
    periapsisDeg: 42,
    shape: 'diamond',
    insetType: 'layered-frames',
    accent: '#629BF2',
    quadrantPillarId: 'philosophy',
    status: 'integrating',
    visibility: 'featured',
    name: { zh: '自主系统与智能架构', en: 'Autonomous Systems & Architecture' },
    plateLabel: { zh: '自主系统与智能架构', en: 'Autonomous Systems' },
    latin: 'Multi-Agent Governance & Spatial Ops',
    line: {
      zh: '多智能体分层治理、任务闭环协议与空间化人机协同底座',
      en: 'Layered multi-agent governance, closed-loop task protocols & spatial interfaces',
    },
    overview: {
      zh: '对应星核第二象限「系统哲学」。聚焦如何把多智能体和分布式本地节点组织成可靠、可控、可审计的工程系统，强调人机权责边界（L0–L4）、逐层回传与空间化工作台。',
      en: 'Grounded in Quadrant II (System Philosophy). Explores how multiple agents and compute nodes organize into legible, auditable systems with strict L0–L4 governance.',
    },
    axes: {
      science: { zh: '七步任务状态机与实时同步通道', en: 'Seven-step state loop & live sync bridge' },
      philosophy: { zh: 'L0–L4 分层隔离与发布人工门禁', en: 'L0–L4 layer boundaries & manual gate' },
      ergonomics: { zh: '角色工位、公共看板与审批直达', en: 'Role stations, shared board & sign-off' },
      aesthetics: { zh: '空间工作室隐喻取代冗长后台表', en: 'Spatial studio replacing flat tables' },
    },
    weights: [0.18, 0.46, 0.2, 0.16],
    moons: [
      {
        id: 'muse-office',
        code: '02.1',
        name: { zh: '数字办公 · Muse Office', en: 'Muse AI Office' },
        latin: 'Super Agent 3D Studio',
        line: {
          zh: '五层治理与七步闭环驱动的 3D 智能体协作工作室',
          en: '3D multi-agent studio driven by five-layer governance & a seven-step loop',
        },
        status: 'integrating',
        visibility: 'active',
        year: '2026',
        version: 'V1 · /office/',
        role: { zh: '产品架构 · 全栈 · 3D 场景', en: 'Product architecture · Full-stack · 3D scene' },
        stack: ['React 19', 'Three.js', 'GLB', 'Node.js', 'SSE', 'Vite'],
        overview: {
          zh: '把老板席、三位平级主管、公共资源看板、分布式执行节点与产物文件柜放进一座可布置的三维工作室。既可纯前端静态运行，也能连接本地 Node 伴侣读写工作区状态与文件。',
          en: 'Places human decision-makers, three lead agents, shared resource walls, execution nodes and deliverable cabinets in a configurable 3D studio supporting both static web showcase and local Node companion mode.',
        },
        figures: [
          { value: 'L0–L4', label: { zh: '五层治理', en: 'Governance layers' } },
          { value: '7', label: { zh: '任务闭环步', en: 'Loop stages' } },
          { value: '3', label: { zh: '主管席位', en: 'Lead seats' } },
          { value: '2', label: { zh: '运行模式', en: 'Runtime modes' } },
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
            title: { zh: '发布人工确认门禁', en: 'Manual release gate' },
            body: {
              zh: '执行方自报完成不等于交付；任何对外发布动作必须退回 L1 由人手动确认后释放。',
              en: 'Self-reported completion is never final; external release returns to L1 for manual human sign-off.',
            },
          },
          {
            title: { zh: '静/动双模部署', en: 'Static & companion dual mode' },
            body: {
              zh: '公网子路径 `/office/` 可纯前端部署展示与编排；本地启动伴侣服务即接管真实工作目录。',
              en: 'Runs standalone on `/office/` for visual choreography, or connects to a local Node companion for live filesystem state.',
            },
          },
        ],
        media: [],
        entry: {
          cloud: '/office/',
          local: 'http://127.0.0.1:3789/',
          label: { zh: '进入数字办公', en: 'Enter Muse Office' },
        },
        github: null,
      },
    ],
  },
  {
    slug: 'instruments',
    no: '03',
    orbit: 3,
    phase: 4.2,
    eccentricity: 0.1,
    periapsisDeg: 115,
    shape: 'tilted',
    insetType: 'waveform',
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
        version: 'Stage 0',
        role: { zh: '系统规划 · 交互范式探索', en: 'System blueprint · Interaction R&D' },
        stack: ['WebGL / WebGPU', 'Time–Frequency Canvas', 'Adapter Pipeline'],
        overview: {
          zh: '旨在打通高动态频谱瀑布图、瞬时切片与空间分布之间的交互断层，通过脱敏适配器架构支持合成演示流与离线样本切换验证。当前处于架构蓝图与交互预研阶段。',
          en: 'Designed to unify dynamic waterfalls, spectral slices and spatial views in one synchronized coordinate frame, backed by pluggable signal adapters. Currently at blueprint stage.',
        },
        figures: [
          { value: '0', label: { zh: '当前阶段', en: 'Current stage' } },
          { value: '3D', label: { zh: '时·频·空联动', en: 'T–F–S coupling' } },
          { value: '∞', label: { zh: '适配器扩展', en: 'Adapter slots' } },
          { value: 'TBD', label: { zh: '首版发布', en: 'First release' } },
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
    phase: 5.55,
    eccentricity: 0.09,
    periapsisDeg: -65,
    shape: 'dashed',
    insetType: 'lissajous',
    accent: '#D9A75A',
    quadrantPillarId: 'aesthetics',
    status: 'incubating',
    visibility: 'featured',
    name: { zh: '计算媒介与视觉生成', en: 'Computational Media & Generative Aesthetics' },
    plateLabel: { zh: '计算媒介与视觉生成', en: 'Computational Media' },
    latin: 'Typography, Sound, Motion & Imagery',
    line: {
      zh: '文字排版、声音律动、动态图形、人像与风景数字表达',
      en: 'Experimental studies in kinetic type, sound, motion, portraiture & landscape',
    },
    overview: {
      zh: '对应星核第四象限「设计美学」。在硬核仿真与系统工程之外保留一片纯粹探索“审美、感知与数字表达”的轨道，聚焦文字、音乐、美术、动画以及人像风景的算法转译。',
      en: 'Grounded in Quadrant IV (Design Aesthetics). Dedicated to expressive inquiry—using kinetic typography, audio-reactive shaders and procedural geometry for text, sound, motion and imagery.',
    },
    axes: {
      science: { zh: '声画同步、实时着色器与帧率预算', en: 'Audio-visual sync & real-time shader budgets' },
      philosophy: { zh: '工程理性与艺术直觉的双向校准', en: 'Calibrating engineering rigor with intuition' },
      ergonomics: { zh: '有呼吸感的阅读与沉浸浏览节奏', en: 'Rhythmic reading & unhurried visual pacing' },
      aesthetics: { zh: '文字秩序、光影氛围与克制构图', en: 'Typographic order, atmosphere & poise' },
    },
    weights: [0.14, 0.16, 0.2, 0.5],
    moons: [
      {
        id: 'media-sandbox',
        code: '04.1',
        name: { zh: '媒介实验序列（筹备中）', en: 'Media Studies Series (Incubating)' },
        latin: 'Text · Sound · Painting · Motion · Portrait & Landscape',
        line: {
          zh: '预留承载文字动态排版、音乐频谱美术、人像与风景数字画作的系列小行星位',
          en: 'Reserved satellite series for kinetic text, generative audio-art, motion and digital imagery studies',
        },
        status: 'incubating',
        visibility: 'active',
        year: '2026+',
        version: 'Incubating',
        role: { zh: '创意编程 · 视觉导演 · 着色器实验', en: 'Creative coding · Visual direction · Shaders' },
        stack: ['GLSL Shaders', 'Web Audio API', 'Canvas 2D', 'Kinetic Typography'],
        overview: {
          zh: '该领域目前尚在素材整理与构思阶段。未来每一个成型的小作品——无论是交互式诗歌排版、声音驱动粒子画、还是摄影与人像风景的 WebGL 重构——都将作为一颗独立小行星挂载在这条琥珀色轨道上。',
          en: 'Currently in curation and early prototyping. Future standalone pieces—kinetic poetry, audio-driven canvases, or WebGL reconstructions of portraiture and landscape—will dock along this ochre orbit as independent moons.',
        },
        figures: [
          { value: '5', label: { zh: '探索媒介', en: 'Media forms' } },
          { value: '0', label: { zh: '已发布作品', en: 'Published' } },
          { value: '60fps', label: { zh: '目标帧率', en: 'Target cadence' } },
          { value: 'OPEN', label: { zh: '孵化状态', en: 'Status' } },
        ],
        points: [
          {
            title: { zh: '文字与编辑动效', en: 'Kinetic typography' },
            body: {
              zh: '把中文与拉丁字体的结构张力作为核心图形材料，探索有呼吸感的阅读体验。',
              en: 'Treating CJK and Latin typographic tension as primary visual material for rhythmic reading.',
            },
          },
          {
            title: { zh: '音律与美术生成', en: 'Sound & generative visuals' },
            body: {
              zh: '从音乐律动与频率特征映射几何形变，保持低饱和极简美学而不流于绚烂喧嚣。',
              en: 'Mapping acoustic dynamics to subtle geometric modulation without losing editorial restraint.',
            },
          },
          {
            title: { zh: '人像与风景的数字转译', en: 'Portrait & landscape studies' },
            body: {
              zh: '结合景深、点云或笔触着色器对摄影、人像与自然风景做安静克制的空间化重塑。',
              en: 'Reinterpreting photography, portraiture and landscapes through restrained depth-field and shader plates.',
            },
          },
        ],
        media: [],
        entry: {
          cloud: null,
          local: null,
          label: { zh: '素材筹备中', en: 'Curating studies' },
        },
        github: null,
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
      title: { zh: '自主协同与工程交付', en: 'Agent Systems & Delivery' },
      items: ['L0–L4 Layered Governance', 'Node.js / Fastify / SSE', 'CloudBase Multi-App Hosting', 'Automated Release Pipelines'],
    },
  ],
  ledger: [
    {
      period: '2026.11',
      title: { zh: '联合观测五阶段平台架构重构与云端上线', en: 'Joint Observation Five-Stage Platform Refactor & Cloud Launch' },
      note: {
        zh: '完成微内核与能力插件化重构，升级 `gev-scene/20–23` 线性迁移与科学绘图基线对照，并上线 CloudBase `/joint-observation/` 子路径入口。',
        en: 'Completed the five-stage microkernel and plugin refactor with `gev-scene/20–23` linear migrations and baseline plots, and deployed to CloudBase `/joint-observation/`.',
      },
    },
    {
      period: '2026.11',
      title: { zh: '星图、四象限星核与星路体系确立', en: 'Atlas, Four-Quadrant Core & Trajectory Established' },
      note: {
        zh: '建立工程科学、系统哲学、交互工学、设计美学四象限内核，与四大领域行星形成一一对应。',
        en: 'Established the four-quadrant Star Core mapped 1-to-1 with the four engineering domain planets.',
      },
    },
    {
      period: '2026.11',
      title: { zh: '数字办公（Muse Office）与 CloudBase 子路径架构', en: 'Muse Office & CloudBase Subpath Hosting' },
      note: {
        zh: '落地五层七步 3D 协作工作室，完成单托管桶 `/earth-hypervolume/`、`/office/` 与根门户隔离部署方案。',
        en: 'Built the 3D Super Agent studio and isolated `/earth-hypervolume/`, `/office/` and root portal hosting on CloudBase.',
      },
    },
    {
      period: '2026.09–11',
      title: { zh: '联合观测 M08 基线与地球超体沉浸版', en: 'Joint Observation M08 & Hypervolume Release' },
      note: {
        zh: '完成双世界对齐、同源八视角分析、gev-scene/19 场景格式与独立候选发行管线。',
        en: 'Shipped dual-world alignment, single-source eight-lens analytics, gev-scene/19 format and candidate packaging.',
      },
    },
  ],
};

export const UI = {
  nav: {
    home: { zh: '星图', en: 'Atlas' },
    architecture: { zh: '星核', en: 'Core' },
    resume: { zh: '星路', en: 'Path' },
    contact: { zh: '联络', en: 'Contact' },
    search: { zh: '搜索', en: 'Search' },
  },
  plate: {
    fig: { zh: '图 01 — 领域轨道星历', en: 'FIG. 01 — DOMAIN EPHEMERIS' },
    tilt: { zh: '倾角', en: 'Tilt' },
    motion: { zh: '运行', en: 'Run' },
    hold: { zh: '驻留', en: 'Hold' },
    idleReadout: { zh: '00 · 四象限星核 // 点击进入星核', en: '00 · QUADRANT CORE // OPEN CORE' },
    footerKeys: { zh: '1–4 进入领域 · 0 星核 · Ctrl K 搜索 · 悬停显色', en: '1–4 DOMAINS · 0 CORE · CTRL K SEARCH · HOVER TO INSPECT' },
  },
  domain: {
    back: { zh: '返回星图', en: 'Back to Atlas' },
    subplateTitle: { zh: '01 / 局部星域与项目小行星', en: '01 / Local Sub-Plate & Project Moons' },
    overview: { zh: '项目概述', en: 'Overview' },
    mechanisms: { zh: '核心机制', en: 'Core Mechanisms' },
    mediaTitle: { zh: '演示媒体位（截图 / 短录屏预留）', en: 'Media Slot (Screenshots / Loop Preview)' },
    mediaEmpty: {
      zh: '预留媒体展示位：后续可直接填入高清界面截图或无声循环演示，方便公网访客无需启动本地服务即可直观预览。',
      en: 'Reserved media gallery slot for screenshots or silent demo loops so online visitors can preview local-only tools immediately.',
    },
    alignment: { zh: '星核四象限坐标映射', en: 'Core Four-Quadrant Alignment' },
    meta: {
      status: { zh: '状态', en: 'Status' },
      version: { zh: '版本', en: 'Version' },
      year: { zh: '年份', en: 'Year' },
      role: { zh: '角色', en: 'Role' },
      stack: { zh: '技术栈', en: 'Stack' },
      basis: { zh: '底座说明', en: 'Foundation' },
      localEntry: { zh: '本地调试', en: 'Local URL' },
      githubPending: { zh: 'GitHub · 仓库待公开', en: 'GitHub · Pending' },
      githubOpen: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
      plannedNote: {
        zh: '当前处于蓝图或素材筹备阶段，实机入口与开源仓库将在首个里程碑后绑定。',
        en: 'Currently in blueprint or curation stage; live entry and repository will link after first milestone.',
      },
      localOnlyPublicNote: {
        zh: '当前主要以本地工作版交付；公网环境隐藏内网地址，后续同步云端子路径或补充演示录屏即可在此直接观看。',
        en: 'Currently runs locally; intranet URLs are hidden on public hosts until cloud hosting or demo clips are attached.',
      },
      localOnlyLocalNote: {
        zh: '当前运行在本地调试环境，可通过上方入口直达本机服务。',
        en: 'Local environment detected—use the entry above to open the local service.',
      },
    },
  },
  arch: {
    eyebrow: { zh: '00 / 星核 · 四象限总架构观', en: '00 / STAR CORE · FOUR QUADRANTS' },
    title: { zh: '星核', en: 'Star Core' },
    quadrantFig: { zh: '图 02 — 四象限星核坐标分布', en: 'FIG. 02 — FOUR-QUADRANT CORE PLOT' },
    quadrantNote: {
      zh: '四条正交坐标轴（工程科学、系统哲学、交互工学、设计美学）将星核划分为四个象限，分别对应一颗领域行星。悬停节点可查看其在四轴上的重心多边形。',
      en: 'Four orthogonal axes divide the core into four quadrants corresponding 1-to-1 with the four domain planets. Hover any node to inspect its four-axis profile.',
    },
    pillarsTitle: { zh: '四象限学科坐标', en: 'Four Quadrant Disciplines' },
    matrixTitle: { zh: '跨领域四象限映射矩阵', en: 'Cross-Domain Quadrant Matrix' },
    switchResume: { zh: '前往星路 →', en: 'Path / Resume →' },
  },
  resume: {
    eyebrow: { zh: '00 / 星路 · 工程履历与演进', en: '00 / PATH · BUILDER TRAJECTORY' },
    switchArch: { zh: '前往星核 →', en: 'Star Core →' },
    capTitle: { zh: '01 / 能力谱系', en: '01 / Capabilities' },
    sysTitle: { zh: '02 / 领域行星与卫星项目', en: '02 / Domains & Project Moons' },
    ledgerTitle: { zh: '03 / 演进记录', en: '03 / Evolution Ledger' },
    contactTitle: { zh: '04 / 坐标与联络', en: '04 / Coordinates' },
  },
  cmd: {
    placeholder: { zh: '搜索星图领域、小行星项目、星核或星路…', en: 'Jump to domain, project moon, core or path…' },
    empty: { zh: '无匹配条目', en: 'No matching entries' },
    esc: { zh: 'ESC 关闭', en: 'ESC TO CLOSE' },
  },
};
