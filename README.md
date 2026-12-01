# flyo.fun — F1Y0 个人作品展厅与博客

基于 **Astro + Tailwind CSS v4 + Vue 3 交互岛** 构建的独立开发者个人站，聚焦「个人作品集（独立游戏 / App / 微信小程序）+ 本地 Markdown 博客 / Devlog」。

## 核心特性

- **统一作品展厅 (`/works`)**：支持按作品类型（独立游戏 / App 应用 / 微信小程序）、开发状态与技术栈筛选。
  - **独立游戏**：支持 Web 在线试玩区（iframe 沙盒 + 重开 + 全屏 + 操控说明）、Steam / itch.io 外链与开发进度条；内置可玩 HTML5 Canvas 街机原型《星轨漂流》。
  - **App 应用**：支持 iOS / Android / macOS / Windows 平台标识与多端下载按钮组（App Store / TestFlight / APK / GitHub）。
  - **微信小程序**：支持列表卡片与详情页一键弹窗展示微信小程序码（放二维码图片即可扫码体验）。
- **本地 Markdown 博客 (`/blog`)**：使用 Astro Content Collections 自动加载 `src/content/blog/*.md`，自带 Shiki 双主题代码高亮 + 一键复制、目录大纲滚动监听、前端全文检索与 RSS (`/rss.xml`) / Sitemap。
- **作品 ↔ 博客双向关联**：在博客 Frontmatter 填写 `work: "<slug>"`（兼容 `game`），文章自动归入对应作品详情页，文章页顶部也展示所属作品卡片与快捷入口（试玩 / 下载 / 扫码）。
- **明暗双主题**：支持跟随系统与手动切换，无首屏闪烁。

## 日常内容维护

1. **新增博客 / Devlog**：在 `src/content/blog/` 新建 `.md` 文件并填写 Frontmatter（`title`, `date`, `category`, `tags`, 可选 `work`, `excerpt`）。
2. **新增作品**：编辑 `src/data/works.ts`，图片与小程序码放到 `public/images/works/`；若游戏支持 Web 试玩，将静态包放到 `public/play/<slug>/` 并配置 `playable.url`。
3. **更新个人资料**：编辑 `src/data/site.ts`。

## 本地开发与部署

```bash
npm install
npm run dev
npm run build
```
