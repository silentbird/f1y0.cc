---
title: "《星轨漂流》Devlog #01：用 300 行纯 Canvas 做出擦弹爽感"
date: 2026-11-28
category: "Devlog"
tags: ["HTML5 Canvas", "游戏手感", "WebAudio", "原型开发"]
game: "star-drift"
excerpt: "从「30 秒极简爽感」出发，拆解如何用固定步长循环、擦弹判定环、微顿帧与 WebAudio 程序化音效，在纯浏览器环境里做出街机级别的操控反馈。"
featured: true
---

## 为什么先做一个纯 Web 街机原型？

每次启动大项目前，我都会习惯先做一个**一周内能上线给朋友试玩**的小原型。相比动辄几十 MB 的安装包，把链接丢进聊天窗口、点开即玩的反馈周期短得多。

《星轨漂流》（STAR DRIFT）的设计约束只有三条：

1. **零教程上手**：不需要任何说明文字，玩家动一下鼠标或方向键就知道怎么玩。
2. **风险即收益**：光靠躲避只能缓慢涨分，必须贴近弹幕边缘「擦弹」才能拉高连击倍率。
3. **零外部资源依赖**：所有画面由 Canvas 矢量绘制，所有音效由 WebAudio API 实时合成。

## 固定时间步长与手感稳定

高刷屏（120Hz / 144Hz）如今越来越常见，如果直接按 `requestAnimationFrame` 的帧回调去累加速度，不同显示器上的游戏速度会完全失真。

最稳妥的做法是把渲染帧率与逻辑更新解耦，用 `dt` 上限保护切后台回来时的瞬移问题：

```js
let lastTime = performance.now()

function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05)
  lastTime = now

  if (hitStopTimer > 0) {
    hitStopTimer -= dt
  } else {
    updateSimulation(dt)
  }

  renderScene()
  requestAnimationFrame(loop)
}
```

这里的 `hitStopTimer` 是街机手感里的老朋友——当玩家触发「擦弹充能」或「相位冲刺」穿过弹幕时，给画面塞入 `25ms ~ 40ms` 的极短顿帧，再叠加轻微屏幕震动，整个操控立刻会从「飘」变得「实」。

## 擦弹判定的双圈模型

真正让玩家肾上腺素飙升的不是撞上子弹，而是**差两个像素没撞上**。因此我给飞船设计了两个同心圆半径：

| 判定圈 | 半径 | 触发效果 |
| --- | --- | --- |
| 核心受击圈（Hitbox） | `8px` | 略小于飞船视觉外框，给玩家留出心理容错 |
| 擦弹感应圈（Graze） | `34px` | 陨石进入此环即触发火花、连击倍率 `+0.2x` 并回复冲刺冷却 |

> 视觉比实际碰撞盒略大一点，几乎是所有 STG 与动作游戏的潜规则——玩家不会抱怨「这居然没死」，但一定会痛恨「明明没碰到却判我死」。

## 用 WebAudio 合成零体积音效

为了避免加载一堆 `.mp3` 文件，我写了一个只有二十来行的合成器函数。不同事件只要改变波形和频率包络，就能得到清脆的复古街机听感：

```js
function playTone(freqStart, freqEnd, duration = 0.12, type = 'triangle') {
  if (muted || !audioCtx) return
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freqStart, audioCtx.currentTime)
  osc.frequency.exponentialRampToValueAtTime(freqEnd, audioCtx.currentTime + duration)

  gain.gain.setValueAtTime(0.14, audioCtx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)

  osc.connect(gain).connect(audioCtx.destination)
  osc.start()
  osc.stop(audioCtx.currentTime + duration)
}
```

## 下一步计划

目前你可以直接在《星轨漂流》作品页里在线试玩 `v0.8.2` 版本。接下来我打算补两件事：

- 加入每 30 秒一次的「太阳风暴」波次切换，拉高节奏起伏；
- 给冲刺路径加上残影拖尾，让擦弹连击高倍率时的视觉压迫感更强。
