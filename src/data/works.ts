export type WorkType = 'game' | 'app' | 'miniprogram'
export type WorkStatusKey = 'released' | 'demo' | 'in-dev'

export interface WorkScreenshot {
  src: string
  caption: string
}

export interface WorkPlayableConfig {
  url: string
  aspectRatio?: string
  controls: { key: string; action: string }[]
  note?: string
}

export interface WorkDownloadLink {
  label: string
  url: string
  platform?: 'appstore' | 'testflight' | 'android' | 'macos' | 'windows' | 'web' | 'steam' | 'itch' | 'github'
  primary?: boolean
}

export interface WorkMiniProgramConfig {
  qrImage: string
  appName: string
  tip?: string
}

export interface WorkItem {
  slug: string
  catalogNo: string
  type: WorkType
  title: string
  tagline: string
  status: WorkStatusKey
  progress: number
  version: string
  releaseDate: string
  featured: boolean
  techStack: string
  categories: string[]
  platforms: string[]
  cover: string
  screenshots: WorkScreenshot[]
  playable?: WorkPlayableConfig
  miniprogram?: WorkMiniProgramConfig
  downloads: WorkDownloadLink[]
  description: string[]
  highlights: string[]
  specs: {
    stack: string
    language: string
    scopeLabel: string
    scopeValue: string
    release: string
  }
}

export const WORK_TYPE: Record<WorkType, { label: string; short: string }> = {
  game: { label: '独立游戏', short: '游戏' },
  app: { label: 'App 应用', short: 'App' },
  miniprogram: { label: '微信小程序', short: '小程序' }
}

export const WORK_STATUS: Record<WorkStatusKey, { label: string; isLive?: boolean }> = {
  released: { label: '已发布' },
  demo: { label: 'Web 可试玩', isLive: true },
  'in-dev': { label: '开发中' }
}

/**
 * 统一作品列表（独立游戏 / App 应用 / 微信小程序）
 * - 封面图放在 public/images/art/（推荐无文字艺术封面或干净产品实拍）
 * - 游戏 Web 试玩放在 public/play/<slug>/index.html，配置 playable.url
 * - 微信小程序将小程序码图片放到 public/images/works/，配置 miniprogram.qrImage
 * - 博客在 frontmatter 中填写 `work: "<slug>"`（兼容 `game`）即可自动双向关联
 */
export const works: WorkItem[] = [
  {
    slug: 'star-drift',
    catalogNo: 'No.01',
    type: 'game',
    title: '星轨漂流',
    tagline: '单指可玩的极简轨道闪避街机，贴近彗星边缘擦弹充能并叠加连击倍率',
    status: 'demo',
    progress: 78,
    version: 'v0.8.2',
    releaseDate: '2026.11',
    featured: true,
    techStack: 'HTML5 Canvas',
    categories: ['街机', '弹幕闪避', '高分挑战'],
    platforms: ['Web 浏览器', '桌面 / 移动端'],
    cover: '/images/art/star-drift.jpg',
    screenshots: [
      { src: '/images/art/star-drift.jpg', caption: '深空轨道与战机视觉主图' },
      { src: '/images/games/star-drift-shot-1.svg', caption: '擦弹感应圈与核心受击盒机制示意' },
      { src: '/images/games/star-drift-shot-2.svg', caption: '相位冲刺无敌帧与星核收集路径' }
    ],
    playable: {
      url: '/play/star-drift/index.html',
      aspectRatio: '16 / 10',
      controls: [
        { key: 'WASD / 方向键 / 鼠标', action: '移动飞船' },
        { key: 'Space / 左键点击', action: '相位冲刺（短暂无敌）' },
        { key: 'R / M', action: '重开 / 静音' }
      ],
      note: '纯前端 HTML5 Canvas 版本，支持键鼠与触屏直接开玩，最高分保存在本地。'
    },
    downloads: [
      { label: 'GitHub 源码', url: 'https://github.com/silentbird/f1y0.cc', platform: 'github' }
    ],
    description: [
      '《星轨漂流》是一次围绕「30 秒极简爽感」展开的纯前端街机原型实验。没有冗长的新手引导，打开网页即可在 60FPS 的深空轨道里直接开局。',
      '核心乐趣来自风险与收益的博弈：单纯远离障碍物只能缓慢涨分，贴近彗星轨迹「擦弹」会瞬间充能并叠加连击倍率，配合短暂无敌的相位冲刺，在弹幕缝隙里拉出漂亮轨迹。'
    ],
    highlights: [
      '纯 Canvas 2D + 固定步长与微顿帧手感，稳定 60FPS 且零第三方引擎体积负担',
      '内置 WebAudio API 程序化合成音效，涵盖擦弹蜂鸣、拾取和弦与冲刺音',
      '同时适配键鼠与触屏拖拽，支持站内嵌玩、一键重开与全屏模式'
    ],
    specs: {
      stack: 'HTML5 Canvas + WebAudio',
      language: 'Vanilla JavaScript',
      scopeLabel: '单局时长',
      scopeValue: '1–3 分钟',
      release: '2026 年 11 月（持续迭代）'
    }
  },
  {
    slug: 'focus-desk',
    catalogNo: 'No.02',
    type: 'app',
    title: '番茄专注台',
    tagline: '极简无广告的跨端番茄计时与环境白噪音工具，支持菜单栏常驻与离线统计',
    status: 'released',
    progress: 100,
    version: 'v2.1.0',
    releaseDate: '2026.08',
    featured: true,
    techStack: 'Flutter / Swift',
    categories: ['效率工具', '白噪音', '跨端应用'],
    platforms: ['iOS', 'macOS', 'Android'],
    cover: '/images/art/focus-desk.jpg',
    screenshots: [
      { src: '/images/art/focus-desk.jpg', caption: '产品概念与专注桌面氛围' },
      { src: '/images/works/focus-desk-shot-1.svg', caption: '本地专注热力图与每日任务回顾视图' }
    ],
    downloads: [
      { label: 'App Store', url: 'https://apps.apple.com', platform: 'appstore', primary: true },
      { label: 'macOS 安装包', url: 'https://github.com/silentbird', platform: 'macos' },
      { label: 'Android APK', url: 'https://github.com/silentbird', platform: 'android' },
      { label: 'GitHub', url: 'https://github.com/silentbird', platform: 'github' }
    ],
    description: [
      '为写代码、画画与阅读设计的轻量专注计时器：不要求强制登录、不弹推广弹窗，打开即开始 25 分钟深度工作，并支持雨声、键盘声、壁炉白噪音混音。',
      '数据全部优先存储在本地 SQLite，可选开启 iCloud 同步，支持一键导出 Markdown 周报。'
    ],
    highlights: [
      '原生级轻量菜单栏小组件（macOS）与灵动岛实时活动（iOS），不打断手头工作流',
      '纯本地 SQLite 存储 + 可选 iCloud 同步，支持一键导出 Markdown 周报',
      '多平台安装包直链与 App Store 商店页统一收口展示'
    ],
    specs: {
      stack: 'Flutter + Swift WidgetKit',
      language: 'Dart / Swift',
      scopeLabel: '适用场景',
      scopeValue: '日常专注 / 番茄工作法',
      release: '2026 年 8 月已上架'
    }
  },
  {
    slug: 'snap-list',
    catalogNo: 'No.03',
    type: 'miniprogram',
    title: '轻量清单卡片',
    tagline: '打开即用的微信小程序，随手记下出行与灵感清单，支持群聊协同勾选与海报导出',
    status: 'released',
    progress: 100,
    version: 'v1.4.2',
    releaseDate: '2026.06',
    featured: true,
    techStack: '微信小程序',
    categories: ['效率小工具', '协同清单', '即用即走'],
    platforms: ['微信小程序'],
    cover: '/images/art/snap-list.jpg',
    screenshots: [
      { src: '/images/art/snap-list.jpg', caption: '轻量纸卡视觉概念与户外清单场景' },
      { src: '/images/works/snap-list-shot-1.svg', caption: '三步建卡、群聊协作与长图海报导出流程' }
    ],
    miniprogram: {
      qrImage: '/images/works/snap-list-qr.svg',
      appName: '轻量清单卡片',
      tip: '打开微信扫一扫，无需下载即可体验（将 public/images/works/snap-list-qr.svg 替换为真实小程序码即可）'
    },
    downloads: [
      { label: 'GitHub', url: 'https://github.com/silentbird', platform: 'github' }
    ],
    description: [
      '很多时候只需要在微信里发一份「露营携带清单」或「周末聚餐分工」，不想让朋友专门下 App。这款小程序主打零门槛即用即走，点开卡片即可同步勾选。',
      '基于微信云开发实现实时同步，并内置 Canvas 海报生成器，支持一键导出高清清单长图。'
    ],
    highlights: [
      '基于微信云开发实现毫秒级多端协作同步，无需复杂注册流程',
      '内置 Canvas 海报生成器，支持将清单导出为高颜值长图分享到朋友圈',
      '支持在站内列表与详情页一键弹出小程序码，桌面端扫码即用'
    ],
    specs: {
      stack: '原生微信小程序 + 云开发',
      language: 'TypeScript / WXSS',
      scopeLabel: '体验方式',
      scopeValue: '微信扫一扫即开即用',
      release: '2026 年 6 月线上运行'
    }
  },
  {
    slug: 'clockwork-archive',
    catalogNo: 'No.04',
    type: 'game',
    title: '发条档案馆',
    tagline: '在停摆的蒸汽钟楼书库里修复时间齿轮，拼凑失落的馆员手记',
    status: 'in-dev',
    progress: 45,
    version: 'Dev 0.4',
    releaseDate: '2027 预计',
    featured: false,
    techStack: 'Godot 4',
    categories: ['叙事解谜', '等距视角', '机制探索'],
    platforms: ['Windows', 'macOS', 'Steam Deck'],
    cover: '/images/art/clockwork-archive.jpg',
    screenshots: [
      { src: '/images/art/clockwork-archive.jpg', caption: '午夜钟楼书库与暖色提灯概念画面' },
      { src: '/images/games/clockwork-shot-1.svg', caption: '双时间轴齿轮联动与局部倒带快照缓冲' }
    ],
    downloads: [
      { label: 'itch.io', url: 'https://itch.io', platform: 'itch' },
      { label: 'GitHub', url: 'https://github.com/silentbird', platform: 'github' }
    ],
    description: [
      '《发条档案馆》是一款以「局部时间回溯」为核心机制的等距视角叙事解谜游戏。玩家扮演夜班档案修复师，提着黄铜油灯穿行于齿轮停转的巨大书库。',
      '通过给不同房间的发条装置上弦，你可以让碎裂的书架短暂复原、让过去的影子重演开门路线，从而在多层空间中打通隐藏档案室。'
    ],
    highlights: [
      '基于 Godot 4 的 2D 法线贴图 + 实时阴影，营造温暖细腻的书库光影层次',
      '无暴力、慢节奏的箱庭式解谜结构，所有谜题围绕「齿轮传动 + 局部倒带」展开',
      '核心渲染与状态回溯设计均同步记录在站内开发日志中'
    ],
    specs: {
      stack: 'Godot 4.3',
      language: 'GDScript / GLSL',
      scopeLabel: '预计流程',
      scopeValue: '3–4 小时',
      release: '开发中（预计 2027）'
    }
  },
  {
    slug: 'ember-grid',
    catalogNo: 'No.05',
    type: 'game',
    title: '余烬棋局',
    tagline: '5×5 紧凑棋盘上的回合制肉鸽战棋，每一步站位都决定连锁引爆',
    status: 'released',
    progress: 100,
    version: 'v1.2.0',
    releaseDate: '2025.09',
    featured: false,
    techStack: 'Unity',
    categories: ['回合制战棋', 'Roguelike', '策略构筑'],
    platforms: ['Windows', 'macOS'],
    cover: '/images/art/ember-grid.jpg',
    screenshots: [
      { src: '/images/art/ember-grid.jpg', caption: '5×5 玄武岩余烬棋盘视觉主图' },
      { src: '/images/games/ember-grid-shot-1.svg', caption: '战后遗物三选一与构筑协同界面' }
    ],
    downloads: [
      { label: 'Steam 商店', url: 'https://store.steampowered.com', platform: 'steam', primary: true },
      { label: 'itch.io', url: 'https://itch.io', platform: 'itch' },
      { label: 'GitHub', url: 'https://github.com/silentbird', platform: 'github' }
    ],
    description: [
      '受《Into the Breach》与极简桌游启发，《余烬棋局》将战场压缩在 5×5 的方格之内，所有敌人意图完全公开，强调「零隐藏信息」的纯粹推演乐趣。',
      '每次攻击都会在地面留下持续两回合的余烬格，你可以用钩索、冲撞与换位把敌人推入连锁爆炸区，在极少的操作步数内打出清屏快感。'
    ],
    highlights: [
      '100% 透明的敌方意图预告与同管线沙盒伤害预览，降低计算心智负担',
      '36 种可叠加触发的余烬遗物与 3 套差异化初始小队',
      '从 48 小时 Game Jam 原型打磨到完整版本，附带完整开发复盘文章'
    ],
    specs: {
      stack: 'Unity 2022 LTS',
      language: 'C#',
      scopeLabel: '单局时长',
      scopeValue: '20–30 分钟',
      release: '2025 年 9 月已发布'
    }
  }
]

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return works.find((w) => w.slug === slug)
}

export function getFeaturedWorks(): WorkItem[] {
  return works.filter((w) => w.featured)
}
