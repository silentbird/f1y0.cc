export const siteConfig = {
  brand: 'F1Y0',
  domain: 'flyo.fun',
  url: 'https://flyo.fun',
  title: 'F1Y0 — 独立游戏、应用与开发手记',
  description:
    'F1Y0 的独立创作空间：收录自研独立游戏（含浏览器试玩）、跨端 App、微信小程序以及同步沉淀的开发日志与技术笔记。',
  heroHeadlineLine1: '做有手感的小游戏，',
  heroHeadlineLine2: '也造顺手的小工具',
  heroLead:
    'F1Y0 的独立创作空间。这里展示我做的独立游戏、跨端 App 与微信小程序，以及随作品同步沉淀的开发手记。',
  author: {
    name: 'F1Y0',
    role: '独立开发者 · 游戏客户端与全栈工程师',
    location: 'China',
    status: '正在打磨新原型，欢迎交流',
    bio: '长期关注游戏客户端架构与玩法手感打磨，也习惯把日常里的小痛点做成顺手的 App 与微信小程序。比起堆砌复杂功能，更在意前三十秒的体验是否干净、克制且经得起反复使用。',
    philosophy: [
      {
        title: '体验先于规模',
        detail: '不管是游戏还是效率工具，先让核心循环在三十秒内足够顺手，再去扩展内容与体量。'
      },
      {
        title: '公开迭代过程',
        detail: '用开发日志和产品复盘记录机制取舍、性能调优与踩坑经过，留给未来的自己参考。'
      },
      {
        title: '低门槛直接上手',
        detail: '善用 Web 试玩、跨端封装与微信小程序，让朋友和访客用最少步骤体验到作品本身。'
      }
    ],
    links: {
      github: 'https://github.com/silentbird',
      email: 'mailto:f1y0@flyo.fun',
      itch: 'https://itch.io',
      bilibili: 'https://space.bilibili.com'
    }
  },
  skills: [
    {
      group: '游戏与图形',
      items: ['Unity / C#', 'Godot 4 / GDScript', 'HTML5 Canvas / WebGL', '2D 光照与 Shader', '状态机与战斗框架']
    },
    {
      group: '应用与前端',
      items: ['Flutter / Swift', '微信小程序 / 云开发', 'Astro / Vue 3', 'TypeScript', 'Tailwind CSS']
    },
    {
      group: '工程与设计',
      items: ['玩法原型验证', 'WebAudio 程序化音效', 'Node.js 自动化脚本', 'Docker / Nginx 部署']
    }
  ],
  timeline: [
    {
      period: '2026',
      title: '重构 flyo.fun 为个人作品展厅与开发手记站',
      description: '以 Astro 与 Vue 交互岛重构，统一呈现独立游戏（含浏览器试玩）、App 下载、微信小程序扫码与本地 Markdown 博客。'
    },
    {
      period: '2025',
      title: '推进《发条档案馆》原型并发布轻量效率工具',
      description: '探索 Godot 4 等距视角 2D 暖光与局部时间倒带机制，同时上线跨端专注 App 与微信小程序清单工具。'
    },
    {
      period: '2024',
      title: '发布独立战棋小品《余烬棋局》',
      description: '从 48 小时 Game Jam 原型打磨到完整版本，完成了首次独立发布与复盘总结。'
    }
  ]
}
