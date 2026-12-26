---
title: "热，有迹可循 — iPhone 内部结构与散热系统"
aliases:
  - 热有迹可循
  - iPhone 散热短片
  - Thermal Within
tags:
  - AI开发Demo
  - Demo/3D
  - WebGL
  - 动画短片
  - 硬件
type: demo
created: 2026-12-19
updated: 2026-12-19
status: done
source: 对话式开发（DSH）
---

# 热，有迹可循 — iPhone 内部结构与散热系统

> [!summary] 一句话
> 一支 **30 秒、五镜头、一镜到底** 的 HTML 概念短片：从 iPhone 的磨砂玻璃背板与钛金属边框出发，逐层拆到 A 系列 SoC 的发热、冷却流线与 X 光内部结构，最后以一次芯片辉光的呼吸定格收束。整部片是一个离线可播放的单文件 HTML（约 0.9 MB，全部内联）。

**在线预览**：<https://wuhy-notes.pages.dev/static/demos/iphone-thermal-film.html>  
**本地文件**：`AI开发Demo/assets/iphone-thermal-film.html`（双击即可，无需联网或服务）  
**预览视频**：`_reports/iphone-thermal-film-preview.mp4`（1920×1080 / 30fps / 30s，工作区本地验证用，未入库）

<img class="site-img" src="ai开发demo/iphone-thermal-film-storyboard.jpg" alt="iphone-thermal-film-storyboard.jpg">


*六个定格：01 整机展示 · 02 逐层拆解 · 03 核心起势 · 04 热有去路 · 05 秩序可见 · 05 呼吸收束。*

> [!warning] 非官方概念演示
> 这是粉丝向/概念向的硬表面与散热可视化短片，与 Apple 无关联。电池标贴、概念负载百分比、芯片内部布局与容量数字均为视觉示意，不是真实产品规格、维修指南或工程数据。

## 五个镜头

| 时间 | 镜头 | 画面与运动 | 衔接方式（无硬切） |
| --- | --- | --- | --- |
| 0–6s | 01 整机展示 | 深色无限影棚，3/4 视角缓慢转台：先看磨砂玻璃背板（粗糙度云图）与三摄模组，经过侧边钛金属高光，再转到写有 9:41 的屏幕正面 | 相机持续环绕并后撤，机位抬升进入下一镜 |
| 6–12s | 02 逐层拆解 | 7 层沿 Z 轴依次弹出：屏幕总成 → 钛金属中框 → 电池 → 逻辑主板/SoC → Taptic Engine → 摄像头模组 → 背板；带轻微 ease-out 回弹与虚线导轨 | 屏幕层先变为半透明；标签淡出，相机由宽景一镜推入主板 |
| 12–18s | 03 核心起势 | 快速推轨 + 变焦（dolly zoom）聚焦 A 系列 SoC；表面由暗红过渡到橙红，热晕与 PCB 热扩散波纹增强；右侧概念热负载从 14% 涨到 98% | 相机后撤并拉高，冷色灯组与冷却层同帧淡入，无需切镜 |
| 18–25s | 04 热有去路 | 冷却流线自 SoC 起势，沿石墨烯导热层流向中框；蓝→青→白的粒子与带状体积雾、轻微 bloom 与体积光；“非真实蒸汽”的示意图注 | 气流渐息、相机拉回 SoC，蓝光与流线在推进中淡出 |
| 25–30s | 05 秩序可见 | X 光模式揭示 CPU 核心簇、GPU、NPU 与 L1/L2/SLC 三层缓存；标注卡依次出现；镜头收束后定格，芯片辉光呼吸一次 | 相机在 29.1s 前减速停稳，最后一帧保持完整终幕 |

<img class="site-img" src="ai开发demo/iphone-thermal-film-cooling.jpg" alt="iphone-thermal-film-cooling.jpg">


*04 冷却：石墨烯层、四条导热流线、SoC 热源与钛金属中框的同框。画面中的流体与蒸汽效果是程序化 shader 可视化，不模拟真实相变。*

## 画面里有什么

- **程序化产品材质**：磨砂玻璃背板用噪声粗糙度贴图与 physical clearcoat；钛金属边框用拉丝粗糙度贴图 + 各向异性 `MeshPhysicalMaterial`；屏幕是带 clearcoat 的自发光贴图，显示锁屏 9:41 与抽象“热流环”壁纸；三枚摄像头由多层圆环、镜片 clearcoat、虹彩膜与闪光灯/雷达孔组成。
- **影棚光**：4 盏 `RectAreaLight`（主光、补光、背光、轮廓条灯）+ 由程序化软箱/色带经 `PMREMGenerator` 生成的暗场环境贴图。
- **拆解**：7 个独立图层沿 Z 轴分层展开；每层有短暂 ease-out + 轻微 overshoot。为了让 16:9 画幅读得清楚，另有受控的横向/纵向“陈列偏移”，在推近时自动收回装配轴。主板含 6 个屏蔽罩、外露封装芯片、3 条铜色柔性排线、SoC 焊盘环与密集走线。
- **SoC 发热**：GLSL 程序化 shader 把芯片表面贴图、噪声热斑、流动纹理组合为从暗红到橙红的自发光；PCB 有独立热掩膜纹理与同心扩散弧线，热光会随镜头推进而增强。
- **冷却**：4 条 `CatmullRomCurve3` 流道，叠加 940 个 CPU 更新的粒子（自写点精灵 shader，三层 FBM 流体纹理）与 4 条带状流线；另有低透明度体积雾、径向光晕 Sprite 与石墨烯六边形网格 shader，共同构成蓝 → 青 → 白的冷却梯度。
- **X 光**：芯片外壳与表面材质淡出，露出半透明基板与四组装甲式功能块：CPU（4×3 网格）、GPU（3×2）、NPU（8×4）与 SLC/L2/L1 三层错落的缓存台阶。每个模块有自写 SDF 描边/内网格 shader，扫描线扫过两层后进入定格。
- **摄影与后期**：1920×1080 HDR 管线；2× MSAA；13-tap 自写景深（模拟 f/2.8 的浅景深观感，按当前相机到焦点的距离更新）；`UnrealBloomPass`；ACES Filmic tone mapping；最后一层自写调色（轻微径向色散、S 曲线、暖/冷分离、暗角与动态颗粒）。

<img class="site-img" src="ai开发demo/iphone-thermal-film-xray.jpg" alt="iphone-thermal-film-xray.jpg">


*05 X 光：CPU 核心簇、GPU、NPU 与三层缓存。缓存采用自上而下逐级放大的“台阶”叠层，避免在正投影下糊成一块。*

## 怎么玩

页面打开后会自动播放（约 4–9 秒初始化，取决于显卡与冷启动）。移动鼠标唤出底部控制条，2.6 秒无操作后自动隐藏。

| 操作 | 效果 |
| --- | --- |
| 画面单击 / `Space` | 播放 / 暂停；片尾后变成“重播” |
| 底部时间轴（可拖动） | 在 30 秒内任意跳转，五段章节按 6 / 6 / 6 / 7 / 5 秒比例排列 |
| `←` / `→` | 后退 / 前进 0.5 秒；按住 `Shift` 步进 1 秒 |
| `R` | 从头播放 |
| `F` / 全屏按钮 | 进入 / 退出浏览器全屏 |
| `Q` / 分辨率按钮 | 1080P → 900P → 720P 循环切换，方便集成显卡 |
| `M` / 喇叭按钮 | 开关可选程序化环境声（WebAudio 实时合成，默认关闭） |
| `?capture=1&t=21.6` | 无控件纯画面捕获模式，在指定秒数定格，便于截图/录制 |

> [!note] 关于渲染器
> 需求里提到 Cycles 或 Eevee Next，但最终载体是**浏览器内离线 HTML 短片**，因此统一使用 **Three.js r170 的 PBR + 实时后处理** 来模拟产品摄影质感，没有调用 Blender 渲染器。景深是 Bokeh 风格后处理（13-tap 景深核），降噪由 2× MSAA 与轻微颗粒/色散遮盖，不宣称是 Cycles 路径追踪。若之后要做真正的 Blender 成片，这套镜头轨道、分镜时间轴和材质方案可直接当 animatic 用。

## 核心实现备忘

- **单文件**：esbuild 打包 Three.js（MIT，r170）与全部应用代码并内联；HTML 约 0.9 MB，运行时不发任何网络请求，字体用系统字体栈（Bahnschrift / Segoe UI / PingFang SC / Microsoft YaHei）。
- **设计空间**：所有版式、标注与引线都按 1920×1080 设计坐标写，再用 CSS transform 等比缩放；canvas 后缓冲在 1080P 档固定 1920×1080。捕获模式在 1920×1080 视口下与设计坐标 1:1。
- **缓动**：`ease.inOutCubic / inOutSine / inOutQuart` 用于相机与淡入淡出，`ease.outBackSoft` 专用于拆解弹出；没有对关键帧使用线性插值（粒子相位的连续流动属于模拟，不是关键帧插值）。
- **相机**：一份 18 个关键点的轨道（方位角、仰角、距离、目标点 xyz、FOV、画面水平偏移）；逐段 ease-in-out，跨镜头端点连续，无 cuts。推近 CPU 段把距离 14.8→1.88 与 FOV 29.5°→46° 同步做反向变化，形成 dolly zoom 的压缩感。
- **性能**：在本机 Intel UHD Graphics 770（Chrome D3D11）跑 1080P 档约 26.5 fps，整段 30.06 秒实时播完；900P/720P 更流畅。主要成本在 PBR 材质、Bloom 与景深；通过 2× MSAA、13-tap 景深核、合并动态点光源、启动时 `compileAsync` 预编译来压低卡顿。
- **验证**：Playwright 驱动 Chrome 逐帧截图检查约 50 个时间点（含五镜头、交接、峰值、终幕）；覆盖控制台零错误、时间轴拖动、键盘步进、播放到 30s 结束、重播与按钮焦点回归等回归项。
- **捕获 API**：`window.__film` 暴露 `seek(t) / renderAt(t) / play() / pause() / setQuality('900P') / info()`；`?capture=1` 不启动实时 rAF。调试句柄在 `window.__film.debug`。

## 其余剧照

<img class="site-img" src="ai开发demo/iphone-thermal-film-hero.jpg" alt="iphone-thermal-film-hero.jpg">


*01 整机展示 · 1.6s：磨砂玻璃背板、三摄模组、钛金属边框与长条轮廓高光。*

<img class="site-img" src="ai开发demo/iphone-thermal-film-exploded.jpg" alt="iphone-thermal-film-exploded.jpg">


*02 逐层拆解 · 10.4s：背板、摄像头、Taptic Engine、主板、电池、中框、半透明屏幕总成与虚线导轨。*

<img class="site-img" src="ai开发demo/iphone-thermal-film-heat.jpg" alt="iphone-thermal-film-heat.jpg">


*03 核心起势 · 16.8s：98% 概念热负载，芯片表面从暗红烧到橙红，热纹理在 PCB 上扩散。*

<img class="site-img" src="ai开发demo/iphone-thermal-film-final.jpg" alt="iphone-thermal-film-final.jpg">


*05 呼吸收束 · 30.0s：三层缓存台阶、CPU/GPU/NPU 与终幕字样。*

> [!note] 本地视频预览
> `_reports/iphone-thermal-film-preview.mp4` 是由 `?capture=1` 模式按 900 帧逐帧截图、ffmpeg 合成为 1920×1080 / 30fps / H.264 的无声预览，仅用于离线核对节奏；按仓库发布约定，视频不入库，正式交付以 HTML 为准。
