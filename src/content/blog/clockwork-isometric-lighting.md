---
title: "《发条档案馆》Devlog #03：Godot 4 等距视角下的 2D 暖光与法线实验"
date: 2026-11-12
category: "Devlog"
tags: ["Godot 4", "2D 光照", "Shader", "等距视角"]
game: "clockwork-archive"
excerpt: "在 2D 等距书库中引入法线贴图与多点动态提灯光源，记录踩过的 Y-Sort 遮挡坑以及最终落地的轻量 Shader 方案。"
featured: true
---

## 为什么选择 2D 等距 + 法线贴图？

《发条档案馆》的场景是一座停摆的巨型钟楼书库。纯手绘平涂虽然干净，但在「提着油灯走过书架」这件事上缺少空间纵深；而直接转全 3D 的资产制作成本对单人开发又太高。

折中下来，**Godot 4 的 `CanvasTexture`（漫反射 + 法线贴图）搭配 `PointLight2D`** 是性价比极高的方案：书脊的凹凸、黄铜齿轮的斜角都能在提灯掠过时泛出真实的暖色高光。

## 踩过的两个典型坑

### 1. LightOccluder2D 与 Y-Sort 的遮挡穿帮

在等距视角里，角色走到书架背后时应当被书架遮挡，同时书架也应该投射阴影。但如果把阴影遮挡多边形直接画满整个书架轮廓，角色从书架前面经过时，提灯的光也会被「书架底部」挡死，画面会黑得非常不自然。

解决办法是**拆层**：

- 阴影遮挡器只放在书架的「底座接地投影」区域；
- 开启 `Cull Mode = Clockwise`（或按光源相对高度动态切换 `Light Mask`），保证靠近正面的书架受光、背面自然落入暗部。

### 2. 油灯抖动不要用纯随机噪声

最初我直接用 `randf_range` 每帧改 `PointLight2D.energy`，结果像接触不良的日光灯，看久了非常刺眼。后来改成**双频正弦叠加 + 慢速 Perlin 漂移**，立刻有了温暖呼吸感：

```gdscript
extends PointLight2D

@export var base_energy := 1.15
@export var flicker_amp := 0.08
var _t := 0.0

func _process(delta: float) -> void:
	_t += delta
	var breath := sin(_t * 2.3) * 0.6 + sin(_t * 6.7) * 0.4
	energy = base_energy + breath * flicker_amp
	texture_scale = 1.0 + breath * 0.02
```

## 局部时间倒带的状态快照

除了画面，这周还跑通了「发条倒带」的核心原型。每个可交互机关都实现了一个极简的环形缓冲快照表，每 `0.1s` 记录一次旋转角度与开关状态：

```gdscript
class_name RewindableGear
extends Node2D

const MAX_FRAMES := 60 # 最多回溯 6 秒
var _history: Array[float] = []

func record_state() -> void:
	_history.push_back(rotation)
	if _history.size() > MAX_FRAMES:
		_history.pop_front()

func step_rewind() -> bool:
	if _history.is_empty():
		return false
	rotation = _history.pop_back()
	return true
```

目前这套机制已经在 3 个测试房间里跑顺，下一篇 Devlog 会重点聊如何设计「玩家自己回溯 vs 机关局部回溯」的谜题规则，避免出现逻辑死锁。
