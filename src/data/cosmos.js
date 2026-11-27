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
  // Origin hosting the cloud demos (/joint-observation/, /earth-hypervolume/, /office/).
  cloudOrigin: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com',
  // Canonical public origin of this portal. Switch to your custom domain once bound;
  // share cards, canonical links and sitemap.xml are generated from it at build time.
  siteOrigin: 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com',
  contact: {
    // Every channel renders only when it has a value. Unfilled channels stay hidden on the
    // public site; on localhost a "待补充" hint lists them (see DevHint.jsx).
    email: null, // e.g. 'you@domain.com'
    github: null, // e.g. 'https://github.com/<username>'
    extra: [
      // { label: 'Bilibili', href: 'https://space.bilibili.com/...', value: { zh: '视频', en: 'Videos' } },
    ],
  },
};

/**
 * Who this site belongs to. Leave a field null to hide it; the codename is used as a fallback.
 */
export const OWNER = {
  name: null, // e.g. { zh: '张三', en: 'San Zhang' }
  role: {
    zh: '体系仿真 · 智能体系统 · 交互仪器工程师',
    en: 'Simulation · Agent Systems · Interactive Instruments Engineer',
  },
  now: {
    zh: '正在做：联合观测平台迭代、Muse Office 智能体工作室接入真实工作流',
    en: 'Now: iterating the Joint Observation platform and wiring Muse Office into live workflows',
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
        brief: {
          problem: {
            zh: '多星多轨道的协同观测，既要算得准、能复核，又要在汇报现场让非专业听众看懂。原有工程能力堆在一起，场景格式不断演化，难以维护。',
            en: 'Multi-orbit coordinated observation must be precise and reviewable, yet readable to non-specialists in a live briefing. Capabilities had piled up and the scene format kept drifting.',
          },
          approach: {
            zh: '在开源 God’s Eye View 底座上重构为五层微内核加能力插件；场景格式按 `gev-scene/20–23` 线性迁移，链路预算、多星定位等领域能力以插件挂载。',
            en: 'Rebuilt on the open-source God’s Eye View into a five-layer microkernel with capability plugins; scenes migrate linearly through `gev-scene/20–23`, domain features (link budget, geolocation) dock as plugins.',
          },
          outcome: {
            zh: '云端 `/joint-observation/` 免后端可直接交互 7 组示例场景，本地工作版与云端版同构交付。',
            en: 'Serverless `/joint-observation/` runs 7 sample scenes in the browser; the local workspace and cloud build ship from one codebase.',
          },
        },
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
        media: [
          {
            type: 'image',
            src: 'portal-assets/media/joint-observation/coverage-global.webp',
            w: 1440,
            h: 900,
            caption: { zh: '全星座 276 颗卫星全球覆盖与时间轴回放', en: '276-satellite constellation global coverage & timeline playback' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/joint-observation/geolocation-track.webp',
            w: 1440,
            h: 900,
            caption: { zh: '多星协同 TDOA/FDOA 定位求解与 CEP50 误差椭圆', en: 'Multi-satellite TDOA/FDOA geolocation & CEP50 error ellipse' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/joint-observation/antenna-link.webp',
            w: 1440,
            h: 922,
            caption: { zh: '三维天线方向图与星地合作链路预算', en: '3D antenna pattern & cooperative link budget' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/joint-observation/isochrones.webp',
            w: 1440,
            h: 900,
            caption: { zh: '协同定位等时线与区域目标态势视图', en: 'Geolocation isochrones & regional target posture' },
          },
        ],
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
        brief: {
          problem: {
            zh: '“物理世界看到了什么”和“数字模型推断了什么”通常分在两套界面里，推理链条断裂，证据和结论对不上。',
            en: 'What the physical world shows and what the digital model infers usually live in separate tools, so evidence and conclusions drift apart.',
          },
          approach: {
            zh: '把两个世界放进同一空间坐标与时间状态：实景、数字、双球、叠合四种世界态，八个分析视角全部读同一份事件证据模型。',
            en: 'Put both worlds in one spatial frame and timeline: four world states, eight lenses, all reading one event-evidence model.',
          },
          outcome: {
            zh: '可交互三维沙盘上线 `/earth-hypervolume/`，147 项单元测试与 11 项端到端测试守住同源一致性。',
            en: 'Interactive 3D sandbox live at `/earth-hypervolume/`, guarded by 147 unit and 11 end-to-end tests.',
          },
        },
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
        media: [
          {
            type: 'image',
            src: 'portal-assets/media/earth-hypervolume/digital-hypervolume.webp',
            w: 1280,
            h: 800,
            caption: { zh: '数字认知超体：多尺度电磁谱面与晶格流场', en: 'Digital cognitive hypervolume: spectral surface & lattice flow' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/earth-hypervolume/twin-dual-world.webp',
            w: 1024,
            h: 1019,
            caption: { zh: '物理观测球与数字认知球双世界并置与总线同步', en: 'Dual-world alignment: physical space network synced with digital hypervolume' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/earth-hypervolume/slice-analysis.webp',
            w: 1024,
            h: 576,
            caption: { zh: '空间切片与八视角同源事件证据联动面板', en: 'Spatial slicing & single-source analytical lenses' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/earth-hypervolume/cislunar-orbit.webp',
            w: 1280,
            h: 800,
            caption: { zh: '地月空间与多轨道态势演进全景', en: 'Cislunar & multi-orbit posture panorama' },
          },
        ],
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
    phase: 2.05,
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
        noteSlug: 'super-agent-architecture',
        brief: {
          problem: {
            zh: '多个 AI 智能体并行干活时，谁在做什么、谁卡住了、哪些产物等人确认，在聊天窗口和后台表格里都很难一眼看清。',
            en: 'When several AI agents work in parallel, who is doing what, who is stuck and what awaits sign-off is hard to see in chat logs or admin tables.',
          },
          approach: {
            zh: '用 L0–L4 五层治理和七步任务闭环约束协作，再把它空间化成一座三维工作室：老板席、主管工位、公共看板、执行节点和产物文件柜。',
            en: 'Constrain collaboration with L0–L4 governance and a seven-step loop, then spatialize it as a 3D studio: owner desk, lead stations, shared boards, execution nodes and deliverable cabinets.',
          },
          outcome: {
            zh: '公网 `/office/` 纯前端可看可编排；本地启动 Node 伴侣后接管真实工作目录。角色、场景与动作资产见「04 计算媒介」。',
            en: 'Static `/office/` for showcase and choreography; a local Node companion takes over the real workspace. Character, scene and motion assets are documented under domain 04.',
          },
        },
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
        media: [
          {
            type: 'image',
            src: 'portal-assets/media/muse-office/studio-live.webp',
            w: 1440,
            h: 860,
            wide: true,
            caption: { zh: 'Muse Office 实机运行界面：3D 三主管工位、墙面公共资源架与右侧决策队列', en: 'Muse Office live interface: 3D lead stations, shared resource wall & decision queue' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/muse-office/office-diagram-v8.webp',
            w: 1536,
            h: 1024,
            caption: { zh: 'Super Agent 办公室 v8：L0 老板席到 L4 工具间的五层结构与七步闭环', en: 'Super Agent office v8: five layers from L0 owner desk to L4 tool room, with the seven-step loop' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/muse-office/architecture-v2.webp',
            w: 1600,
            h: 900,
            caption: { zh: '多智能体协作架构 V2.0：人机交互、智能指挥、分布式执行与本机能力四层', en: 'Multi-agent architecture V2.0: interaction, orchestration, distributed execution and local capability layers' },
          },
          {
            type: 'video',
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
    phase: 3.65,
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
            zh: '目前完成坐标抽象与适配器协议设计，下一步构建可交互合成流原型。',
            en: 'Coordinate model and adapter contract defined; next step is an interactive synthetic-stream prototype.',
          },
        },
        overview: {
          zh: '旨在打通高动态频谱瀑布图、瞬时切片与空间分布之间的交互断层，通过脱敏适配器架构支持合成演示流与离线样本切换验证。当前处于架构蓝图与交互预研阶段。',
          en: 'Designed to unify dynamic waterfalls, spectral slices and spatial views in one synchronized coordinate frame, backed by pluggable signal adapters. Currently at blueprint stage.',
        },
        figures: [],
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
            zh: '以指挥为母模定比例并修正侧面轮廓；三套服装（蓝西装指挥、黑夹克探索员、绿西装创作者）沿用同一套骨架与蒙皮，导出 GLB 供 Three.js 场景加载。',
            en: 'Use the chief as master model, fix the profile silhouette, then dress three outfits (navy chief, black-jacket explorer, green creator) on one shared rig and skin, exported as GLB for Three.js.',
          },
          outcome: {
            zh: '三位角色已作为 GLB 资产接入 Muse Office 三维工作室，并配有原地步行循环。',
            en: 'All three ship as GLB assets inside the Muse Office 3D studio, with an in-place walk cycle.',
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
        media: [
          {
            type: 'image',
            src: 'portal-assets/media/muse-character/wardrobe-lineup.webp',
            w: 1188,
            h: 471,
            caption: { zh: '三套服装：指挥、探索员、创作者', en: 'Wardrobe: chief, explorer, creator' },
          },
          {
            type: 'video',
            src: 'portal-assets/media/muse-character/chief-walk-cycle.mp4',
            poster: 'portal-assets/media/muse-character/chief-walk-cycle.webp',
            w: 944,
            h: 572,
            caption: { zh: '指挥步行循环', en: 'Chief walk cycle' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/muse-character/chief-standing-views.webp',
            w: 1100,
            h: 700,
            caption: { zh: '母模站姿：四分之三侧与正侧', en: 'Master stance: three-quarter and side views' },
          },
          {
            type: 'image',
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
        github: null,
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
        status: 'integrating',
        visibility: 'active',
        year: '2026',
        version: 'Single-room MVP',
        role: { zh: '场景搭建 · 分镜 · 动作编排', en: 'Set building · Storyboard · Motion choreography' },
        stack: ['Blender 5.3', 'Python (bpy)', 'NLA', 'Three.js'],
        brief: {
          problem: {
            zh: '要让智能体协作“看得见”，角色得在房间里真的干活：坐着用电脑、起身送稿、取稿归座，而且这些动作要能搬到别的工位。',
            en: 'To make agent collaboration visible, characters must actually work in the room—type, get up, deliver, collect, sit back down—and the motion must transfer to other desks.',
          },
          approach: {
            zh: '先做指挥的窗边办公室，用一次“创作者送样稿、指挥审稿”检验房间尺度与交接点；动作拆成可复用片段，由编排脚本按座位、来源盘、目标盘等空物体自动烘焙。',
            en: 'Build the chief’s window office first and test scale and handoff points with one deliver-and-review task; split motion into reusable clips and let a script bake them against seat / source / target empties.',
          },
          outcome: {
            zh: '完成 22.7 秒连续交接样片与动作试演；动作库加“套用到工位”脚本，可把整段交接迁移到其他办公室。',
            en: 'A 22.7 s continuous handoff preview and a motion demo are done; the kit plus an apply-to-desk script moves the whole handoff into other rooms.',
          },
        },
        overview: {
          zh: '当前是单间最小可运行场景：从进门送稿到指挥取稿归座可连续排演，也能追加下一份稿件。桌椅尺度、交接点和镜头验证后会复用到另外两间办公室。',
          en: 'Currently a single-room MVP: the full deliver-to-reseat sequence plays continuously and can queue the next document. Desk scale, handoff points and cameras will be reused for the other two rooms.',
        },
        figures: [
          { value: '30', label: { zh: '帧率 fps', en: 'Frame rate' } },
          { value: '72', label: { zh: '用电脑循环帧', en: 'Typing loop frames' } },
          { value: '6', label: { zh: '动作同步标记', en: 'Sync markers' } },
          { value: '22.7s', label: { zh: '交接样片', en: 'Handoff preview' } },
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
        media: [
          {
            type: 'video',
            src: 'portal-assets/media/window-office/handoff-loop.mp4',
            poster: 'portal-assets/media/window-office/handoff-loop.webp',
            w: 864,
            h: 544,
            caption: { zh: '送稿与取稿连续样片', en: 'Continuous deliver-and-collect preview' },
          },
          {
            type: 'video',
            src: 'portal-assets/media/window-office/motion-kit-demo.mp4',
            poster: 'portal-assets/media/window-office/motion-kit-demo.webp',
            w: 640,
            h: 426,
            caption: { zh: '办公动作试演：用电脑、上下椅、取放件', en: 'Motion kit demo: typing, chair transitions, pick & place' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/window-office/handoff-storyboard.webp',
            w: 1400,
            h: 416,
            wide: true,
            caption: { zh: '摆位分镜：送稿全景、柜前放稿、桌边审稿', en: 'Blocking storyboard: delivery, tray drop, desk review' },
          },
        ],
        entry: {
          cloud: null,
          local: null,
          label: { zh: 'Blender 工程 · 本地交付', en: 'Blender project · local asset' },
          note: {
            zh: '动作与场景以 Blender 工程交付，上方为渲染样片；网页版排演会随 Muse Office 一起上线。',
            en: 'Delivered as Blender projects—previews above. Web playback will ship with Muse Office.',
          },
        },
        github: null,
      },
      {
        id: 'portal-design',
        code: '04.3',
        name: { zh: '本站设计系统', en: 'This Site’s Design System' },
        latin: 'ARCH·CORE Plate System',
        line: {
          zh: '把个人主页做成一套可交互的技术图纸：天文星历、编辑排版与单一强调色',
          en: 'A personal site as an interactive drawing set: ephemeris plates, editorial type and one accent colour',
        },
        status: 'live',
        visibility: 'active',
        year: '2026',
        version: 'v3.0',
        role: { zh: '视觉设计 · 前端实现', en: 'Visual design · Front-end' },
        stack: ['React 19', 'SVG', 'Web Audio', 'Vite', 'Geist / Noto Sans SC'],
        noteSlug: 'portal-design-system',
        brief: {
          problem: {
            zh: '第一版用了玻璃卡片、青紫渐变、满屏图标与胶囊按钮，字号字重随意，信息没有主次，像随处可见的科幻模板。',
            en: 'v1 used glass cards, cyan-violet gradients, icons everywhere and pill buttons; type was arbitrary and nothing had hierarchy—a generic sci-fi template.',
          },
          approach: {
            zh: '以天文星历表、NASA 图形标准手册和瑞士排版为参照：单一强调色、两族字体两种字重、发丝线代替卡片、每页一个视觉焦点，整站按图号组织成一套图集。',
            en: 'Reference ephemeris tables, the NASA graphics standards manual and Swiss typography: one accent, two families and two weights, hairlines instead of cards, one focal point per page, the whole site numbered as a drawing set.',
          },
          outcome: {
            zh: '主星图以开普勒轨道实时运行、悬停按领域显色，并遵循减弱动效偏好。你正在浏览的就是成品。',
            en: 'The main plate runs live Keplerian orbits, colours by domain on hover and honours reduced-motion. You are looking at the result.',
          },
        },
        overview: {
          zh: '设计规范从 v1 到 v3 的演进记录在札记里。状态用形状区分而不用颜色，SVG 标签用底色描边压掉穿过它的轨道线，开场有约 1.5 秒的“仪器校准”动画。',
          en: 'The evolution from v1 to v3 is written up in Notes. Status is encoded by shape rather than colour, SVG labels knock out orbit lines with a background stroke, and the plate opens with a ~1.5 s calibration sequence.',
        },
        figures: [
          { value: '1', label: { zh: '强调色', en: 'Accent colour' } },
          { value: '2', label: { zh: '字体族', en: 'Type families' } },
          { value: '2', label: { zh: '字重', en: 'Weights' } },
          { value: '12', label: { zh: '栏网格', en: 'Column grid' } },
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
            title: { zh: '图集化', en: 'Drawing-set structure' },
            body: {
              zh: '每页是一张图纸：刊头图号、四角套准标记、底层 120px 十字网格与图签式页脚。',
              en: 'Every page is a sheet: sheet numbers in the masthead, registration marks, a 120 px cross grid and a title-block footer.',
            },
          },
          {
            title: { zh: '克制的动效', en: 'Restrained motion' },
            body: {
              zh: '轨道慢速运转，悬停时平滑减速到 6%；路由切换淡入加 12px 位移，320ms。',
              en: 'Orbits drift slowly and ease to 6% on hover; route transitions fade in with a 12 px rise over 320 ms.',
            },
          },
        ],
        media: [
          {
            type: 'image',
            src: 'portal-assets/media/portal/home-desktop.webp',
            w: 1440,
            h: 900,
            caption: { zh: '主星图 · 桌面', en: 'Main plate · desktop' },
          },
          {
            type: 'image',
            src: 'portal-assets/media/portal/resume-desktop.webp',
            w: 1440,
            h: 900,
            caption: { zh: '履历页 · 编辑排版', en: 'Resume · editorial layout' },
          },
        ],
        entry: {
          cloud: null,
          local: null,
          label: { zh: '你正在浏览本站', en: 'You are here' },
          note: {
            zh: '本站即作品本身；设计规范全文见札记。',
            en: 'The site is the piece; the full design spec is in Notes.',
          },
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
      title: { zh: '自主协同与三维媒介', en: 'Agent Systems & 3D Media' },
      items: ['L0–L4 Layered Governance', 'Node.js / Fastify / SSE', 'Blender / Python Rig & Motion', 'CloudBase Multi-App Hosting'],
    },
  ],
  ledger: [
    {
      period: '2026.11',
      title: { zh: '个人工程门户 v3 内容与实证体系升级', en: 'Personal Engineering Portal v3 Content & Evidence Upgrade' },
      note: {
        zh: '重构门户信息架构：补全身份、项目案例叙事与实机音视频证据，落定 04 计算媒介领域并上线「札记」Markdown 专栏与独立预渲染路由。',
        en: 'Upgraded portal architecture with owner identity, Problem–Approach–Outcome case briefs, live screenshots/loops, domain 04 assets, Markdown Notes and prerendered routes.',
      },
    },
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
      title: { zh: '数字办公（Muse Office）、角色与动作管线', en: 'Muse Office, Character & Motion Pipeline' },
      note: {
        zh: '落地五层七步 3D 协作工作室，完成三套 Muse 共享骨架角色与窗边办公室交接动作库，并实现与 `/earth-hypervolume/` 的子路径隔离托管。',
        en: 'Built the 3D Super Agent studio, shared-rig Muse characters and window-office handoff motion kit alongside isolated CloudBase subpath hosting.',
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
      zh: '各项目线上演示均托管于 CloudBase 公开站点；更多交流渠道与源码仓库陆续整理公开中。',
      en: 'Live project demos are hosted on CloudBase; additional public channels and source repositories are being curated.',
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
    placeholder: { zh: '搜索作品领域、项目、方法、履历或札记…', en: 'Jump to domain, project, method, resume or note…' },
    empty: { zh: '无匹配条目', en: 'No matching entries' },
    esc: { zh: 'ESC 关闭', en: 'ESC TO CLOSE' },
  },
};
