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
updated: 2026-12-20
status: active
---

# AI 开发 Demo

一组浏览器直接打开即可运行的 Demo：单文件 HTML 离线可玩，其余目录含源码与资源。

| Demo | 在线查看 | 本地文件 |
| --- | --- | --- |
| 刀装工具 · 3D 装配全景沙盘 | <https://wuhy-notes.pages.dev/static/demos/knife-assembly.html> | `assets/刀装工具3D装配全景沙盘.html` |
| 伺服轴数字孪生 · CNC-012 实时镜像 | <https://wuhy-notes.pages.dev/static/demos/cnc-twin.html> | `assets/demo-twin.html` |
| 轨道之环 · 太空电梯 3D 模型 | <https://wuhy-notes.pages.dev/static/demos/space-elevator.html> | `assets/space-elevator.html` |
| Forma 参数化沙盘（太空电梯 + 刀装工具 + 爆炸图） | <https://wuhy-notes.pages.dev/static/demos/forma-3d.html> | `assets/forma-3d.html` |
| Forma 3D 孪生（CAD 底模 + 实时动画） | <https://wuhy-notes.pages.dev/static/demos/forma-3d-twin.html> | `assets/forma-3d-twin.html` |
| 13 道编程题横评 · 模型对比台 | <https://wuhy-notes.pages.dev/static/demos/arena-13/> | `assets/arena-13/index.html` |
| AI 十项全能 · 6 道网页题复现 | <https://wuhy-notes.pages.dev/static/demos/arena-decathlon/> | `assets/arena-decathlon/index.html` |
| Pelican Vice · 鹈鹕偷车 3D 游戏 | <https://wuhy-notes.pages.dev/static/demos/pelican-vice/> | `assets/pelican-vice/index.html` |
| 事件视界 · 原生 WebGL 黑洞着色器 | <https://wuhy-notes.pages.dev/static/demos/black-hole.html> | `assets/black-hole.html` |
| 热，有迹可循 · iPhone 内部结构与散热系统（30 秒 HTML 短片） | <https://wuhy-notes.pages.dev/static/demos/iphone-thermal-film.html> | `assets/iphone-thermal-film.html` |
| 冷静的核心 · iPhone 内部结构与散热系统（30 秒 HTML 短片，重制版） | <https://wuhy-notes.pages.dev/static/demos/iphone-calm-core.html> | `assets/iphone-calm-core.html` |
| 半坡 · 原创歌曲（演唱 + 口白 + 歌词视频） | <https://wuhy-notes.pages.dev/static/demos/banpo/> | `assets/banpo/index.html` |

> [!note] 模型对比台
> 2026-12 横评的产物：13 道题，每个模型一个子目录（现有 GLM-5.4 与 deepseek-flash），左右方向键切题，各模型的单文件产出并排原样运行。题目、视频数据和加入新模型的方法见 [[2026-12 GPT-5.3-Codex 对 GPT-6.3-Astra（13 道编程题）]]。

> [!note] AI 十项全能网页复现
> 2026-12 整理 B 站视频 [[2026-12 AI十项全能 · DeepSeek flash 1214 视频整理与网页复现]] 时，把其中 6 道网页设计题（AE 动效编辑器、动态路由塔防、果冻冲击与造浪水槽、太阳雨渔港 3D、星际战舰编队、操作系统嵌套）做成了可交互单文件网页，放在 `assets/arena-decathlon/`，入口为对比台；为简化复现，非官方提交。

> [!note] Pelican Vice · 原创 3D 游戏
> 2026-12 新增的完整可玩 3D 游戏：在原创城市 Marigold Shores 的海岸大道上，骑自行车的鹈鹕 Sonny Beaks 抢车、踢飞其他鹈鹕并甩掉 Bay Patrol。支持键鼠与触屏，含 5 段循环 Vice List 合约、断视线和 Spray & Pray 两种脱身方式、被捕/暂停/重开流程、本地纪录，以及原创程序化配乐《Marigold Shores Shuffle》。全部资产由代码生成，无外部依赖；双击 `assets/pelican-vice/index.html` 即可游玩，说明见 `assets/pelican-vice/README.md`。

> [!note] 事件视界 · 原生 WebGL 黑洞着色器
> 2026-12 新增的零依赖单文件演示：不用任何库，一个全屏片元着色器在史瓦西度规中逐步积分零测地线，发光的吸积盘与背景星空一起被引力透镜弯折；盘的背面在阴影上方和下方各形成一道弧，靠近侧因多普勒集束明显更亮，相机缓慢环绕。双击 `assets/black-hole.html` 即可观看，说明、公式与截图见 [[事件视界 — 原生 WebGL 黑洞着色器]]。

> [!note] 热，有迹可循 · iPhone 内部结构与散热系统
> 2026-12 新增的 30 秒单文件 HTML 概念短片：五个镜头一镜到底，实时 3D 呈现磨砂玻璃/钛金属材质、七层拆解、A 系列 SoC 发热、冷却流线与 X 光芯片内部结构；支持拖动时间轴、1080P/900P/720P 三档渲染、全屏与可选程序化环境声。双击 `assets/iphone-thermal-film.html` 即可离线观看（约 0.9 MB，全部内联，无网络依赖）；分镜、实现说明与六格分镜见 [[热，有迹可循 — iPhone 内部结构与散热系统]]。

> [!note] 冷静的核心 · iPhone 内部结构与散热系统（重制版）
> 2026-12-20 按同一份镜头脚本重做的 30 秒单文件 HTML 概念短片，与上一条旧版并存：产品摄影式影棚光（程序化灯光房烘成环境贴图 + 主光 / 轮廓光 / 补光）、不锈钢边框各向异性高光、磨砂玻璃背板、七层沿轴拆解配导轨虚线与防重叠标注、dolly zoom 推进到 A-SERIES 芯片发热、蓝→青→白雾状冷却流与中框升温、末镜正对裸片的 X 光版图与辉光呼吸定格。抗锯齿按显卡自适应（独显 2× MSAA + FXAA，Intel 核显仅 FXAA），帧率不足时自动逐档降低渲染分辨率。双击 `assets/iphone-calm-core.html` 即可离线观看（约 0.62 MB）；源码在 `assets/iphone-calm-core/`，`node build.mjs` 可重新构建。分镜、剧照与踩坑记录见 [[冷静的核心 — iPhone 内部结构与散热系统]]。

> [!note] 半坡 · 原创歌曲
> 2026-12-20 新增的原创叙事民谣：词 / 制作 DeepSeek，曲 / 编曲 / AI 主唱 ACE-Step 1.5。包含完整版（演唱 + 开场/尾声口白）、纯享演唱版、独白配音版、纯伴奏版，以及 720p 歌词视频；播放页支持四种版本切换与同步歌词，点歌词可跳转。故事、措辞与旋律均为原创，气质上向《山丘》的回望与宽厚致意；说明与歌词见 [[半坡 — 一首关于中途停下来的歌]]。

> [!note] 两种 Demo 的区别
> 前三个是 Three.js 手写场景（带交互与动画）；Forma 系列是**参数化建模**产物——声明式脚本生成水密网格、GLB 模型、四视图渲染和 SVG 工程图，源码在 `forma-3d/`，可用 `npx forma-3d` 复现。`forma-3d.html` 用 `<model-viewer>` 提供可拖拽的实时预览，`forma-3d-twin.html` 把同一批 GLB 接进 Three.js，叠加轿厢运行、信标旋转、工序扫描与流向箭头动画。
