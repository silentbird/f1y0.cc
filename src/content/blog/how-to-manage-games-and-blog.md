---
title: "站点使用手册：如何上架游戏、App、小程序并维护 Markdown 博客"
date: 2026-10-05
category: "建站笔记"
tags: ["Astro", "Markdown", "工作流"]
excerpt: "记录 flyo.fun 基于 Astro + Tailwind CSS + Vue 交互岛重构后的日常维护方式：几秒钟发布新博客，或新增游戏试玩、App 下载与微信小程序码。"
featured: false
---

## 整体内容结构

重做后的站点完全由静态文件驱动，构建输出到 `dist/`，无需数据库或后端管理界面，直接用 Git 管理全部内容：

- **博客文章**：`src/content/blog/*.md`
- **作品统一配置（游戏 / App / 小程序）**：`src/data/works.ts`
- **站内 Web 试玩游戏包**：`public/play/<slug>/index.html`
- **封面、截图与小程序码图片**：`public/images/works/` 与 `public/images/games/`
- **个人资料与社交链接**：`src/data/site.ts`

## 一、如何发布一篇新博客（或 Devlog / 产品复盘）

在 `src/content/blog/` 下新建一个 `.md` 文件，顶部按如下格式写好 Frontmatter 即可：

```yaml
---
title: "你的文章标题"
date: 2026-12-01
category: "Devlog"
tags: ["Godot", "玩法设计"]
work: "clockwork-archive" # 可选：填写任意作品的 slug（也兼容 game），会自动双向关联！
excerpt: "一句话摘要，显示在列表页和分享卡片里。"
featured: false
draft: false
---
```

保存后站点会自动完成这些事：

1. 自动编译 Markdown、提取 `H2 / H3 / H4` 生成右侧悬浮目录大纲；
2. 自动使用 Shiki 按当前明暗主题做代码高亮，并附带一键复制按钮；
3. 自动估算阅读时长，并把文章索引进博客全文搜索与 `/rss.xml` 订阅源；
4. 如果填了 `work`（或 `game`）字段，文章会自动出现在对应作品详情页的「开发日志与文章」区域，文章顶部也会显示所属作品卡片。

## 二、如何上架新作品（游戏 / App / 微信小程序）

打开 `src/data/works.ts`，在 `works` 数组里追加一条记录，通过 `type` 字段区分作品形态：

### 1. 独立游戏（`type: 'game'`）

- 支持配置 `playable.url` 启用站内 Web 试玩区：把 HTML5 / Godot Web / Unity WebGL 导出包放到 `public/play/你的游戏目录/`，然后配置 `playable.url = '/play/你的游戏目录/index.html'`（也支持 itch.io 外部嵌入地址）。
- 支持在 `downloads` 里配置 Steam / itch.io / GitHub 链接。

### 2. App / 桌面应用（`type: 'app'`）

- 在 `platforms` 中填写支持平台（如 `['iOS', 'macOS', 'Android']`）；
- 在 `downloads` 中填入多端下载入口（App Store、TestFlight、Android APK、macOS 安装包、官网或 GitHub），设置 `primary: true` 可高亮为主下载按钮。

### 3. 微信小程序（`type: 'miniprogram'`）

- 把真实的微信小程序码图片放到 `public/images/works/你的小程序码.png`；
- 在配置里填上 `miniprogram: { qrImage: '/images/works/你的小程序码.png', appName: '小程序名', tip: '微信扫一扫体验' }`；
- 作品列表卡片和详情页都会自动启用「微信扫码体验」弹窗！

## 三、本地预览与构建部署

```bash
# 本地开发预览
npm run dev

# 生成静态生产产物（输出到 dist/）
npm run build
```

部署脚本 `deploy.sh` 依然直接兼容，构建后的静态 `dist/` 目录可直接交给 Nginx 托管。
