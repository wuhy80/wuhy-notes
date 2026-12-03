---
title: "AI 开发 Demo"
aliases:
  - AI开发Demo
  - Demo 专题
tags:
  - AI开发Demo
  - 专题
type: moc
created: 2026-11-22
updated: 2026-12-03
status: active
---

# AI 开发 Demo

三个单文件 HTML Demo，外加一个 Forma 参数化 3D 沙盘，浏览器直接打开即可：

| Demo | 在线查看 | 本地文件 |
| --- | --- | --- |
| 刀装工具 · 3D 装配全景沙盘 | <https://wuhy-notes.pages.dev/static/demos/knife-assembly.html> | `assets/刀装工具3D装配全景沙盘.html` |
| 伺服轴数字孪生 · CNC-012 实时镜像 | <https://wuhy-notes.pages.dev/static/demos/cnc-twin.html> | `assets/demo-twin.html` |
| 轨道之环 · 太空电梯 3D 模型 | <https://wuhy-notes.pages.dev/static/demos/space-elevator.html> | `assets/space-elevator.html` |
| Forma 参数化沙盘（太空电梯 + 刀装工具） | <https://wuhy-notes.pages.dev/static/demos/forma-3d.html> | `assets/forma-3d-demos.html` |

> [!note] 两种 Demo 的区别
> 前三个是 Three.js 手写场景（带交互与动画）；Forma 沙盘是**参数化建模**产物——声明式脚本生成水密网格、GLB 模型、四视图渲染和 SVG 工程图，源码在 `forma-3d/`，可用 `npx forma-3d` 复现。
