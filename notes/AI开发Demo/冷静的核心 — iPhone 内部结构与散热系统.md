---
title: "冷静的核心 — iPhone 内部结构与散热系统"
aliases:
  - 冷静的核心
  - A Calm Core
  - iPhone 散热短片（重制版）
tags:
  - AI开发Demo
  - Demo/3D
  - WebGL
  - 动画短片
  - 硬件
type: demo
created: 2026-12-20
updated: 2026-12-20
status: done
source: 对话式开发（ZCode）
---

# 冷静的核心 — iPhone 内部结构与散热系统

> [!summary] 一句话
> 按 [[热，有迹可循 — iPhone 内部结构与散热系统|热，有迹可循]] 的同一份镜头脚本重做的 **30 秒、五镜头、一镜到底** HTML 概念短片：产品摄影式的影棚光与材质、七层沿轴拆解、dolly zoom 推进到 A 系列 SoC 发热、蓝→青→白的雾状冷却流、末镜正对裸片的 X 光版图与一次辉光呼吸。整部片是一个离线可播放的单文件 HTML（约 0.62 MB，全部内联），与旧版并存。

**在线预览**：<https://wuhy-notes.pages.dev/static/demos/iphone-calm-core.html>  
**本地文件**：`AI开发Demo/assets/iphone-calm-core.html`（双击即可，无需联网或服务）  
**源码**：`AI开发Demo/assets/iphone-calm-core/`（`src/` 十二个模块 + `build.mjs`；`node build.mjs` 重新打包，加 `--dev` 输出带 source map 的调试版）  
**预览视频**：`_reports/iphone-calm-core-preview.mp4`（1920×1080 / 30fps / 30s，工作区本地核对节奏用，未入库）

<img class="site-img" src="ai开发demo/iphone-calm-core-storyboard.jpg" alt="iphone-calm-core-storyboard.jpg">


*六格分镜：01 整机 · 1.9s → 01 转台 · 6.3s → 02 逐层拆解 · 11.6s → 03 核心起势 · 17.8s → 04 热有去处 · 22.6s → 05 内核透视 · 30.0s。*

> [!warning] 非官方概念演示
> 粉丝向 / 概念向的硬表面与散热可视化短片，与 Apple 无关联。电池标贴、热负载百分比、温度读数、芯片内部布局（核心数、缓存分层）与气流形态均为视觉示意，不是真实产品规格、拆解指南或工程数据。

## 五个镜头

| 时间 | 镜头 | 画面与运动 | 衔接方式（无硬切） |
| --- | --- | --- | --- |
| 0–6.4s | 01 整机 | 深色无限背景，机身自下方带焦升起，3/4 视角转台：先看亮屏正面（锁屏 9:41），经侧面不锈钢长高光，转到磨砂玻璃背板与三摄模组 | 屏幕熄灭的同时第一层（屏幕总成）沿轴滑出，转台减速停住 |
| 6.4–12.2s | 02 逐层拆解 | 七层沿 Z 轴依次弹出：屏幕总成 → 不锈钢中框 → 电池 → 逻辑主板 → Taptic Engine → 摄像头模组 → 背板玻璃；每件缓出带回弹，层间距 5 cm；机身轮廓外有导轨虚线与逐层刻线，标注按锚点排序、互不压字 | 标注淡出；前排三层合拢回主板，摄像头与背板飞离淡出，相机顺势推入 |
| 12.2–18.2s | 03 核心起势 | 推轨 + 变焦（dolly zoom）聚焦 SoC：距离 49 → 5.6 cm，FOV 30° → 56° → 36°；芯片表面由暗红烧到橙红，"A-SERIES" 丝印保持可读，热沿 PCB 铜走线扩散；右侧热负载 014% → 098% | 相机后撤拉高，冷色灯组与冷却流同帧淡入 |
| 18.2–25.2s | 04 热有去处 | 雾状冷却流从 SoC 沿七条风道流向中框与边框散热区，蓝 → 青 → 白；中框由上至下转暖发橙；中框温度读数 44 → 37°C | 气流平息、石墨烯层淡出，相机沿弧线推回芯片并微微下潜 |
| 25.2–30s | 05 内核透视 | 正对裸片（机位接近主板法线）：SoC 表面转为半透明，X 光版图逐块点亮——2 个性能核（叠 L1）、4 个能效核、L2、GPU 3×2、NPU 8×2、系统级缓存；六条标注依次接入；28.2s 机位锁死，28.3–29.8s 辉光呼吸一次，片尾字卡淡入 | 定格到最后一帧 |

<img class="site-img" src="ai开发demo/iphone-calm-core-hero.jpg" alt="iphone-calm-core-hero.jpg">


*01 整机 · 1.9s：亮屏正面、片名，以及熄屏转向背板之前的最后一次注视。*

## 画面里有什么

- **机身**：7.19 × 14.69 × 0.83 cm。不锈钢中框由闭合圆角轮廓扫掠截面得到；屏幕总成、电池、逻辑主板、Taptic Engine、摄像头模组、背板玻璃各为独立图层。全片以厘米为单位，方便用真实摄影的距离与光圈直觉去调景深。
- **材质**：磨砂玻璃背板 = 噪声粗糙度贴图 + 法线贴图 + clearcoat 0.55 + sheen；不锈钢中框 = 拉丝粗糙度 / 金属度贴图 + 各向异性 0.72；屏幕 = clearcoat 玻璃叠自发光锁屏贴图（9:41、灵动岛、热流环壁纸）；摄像头 = 多层金属环、镜片 clearcoat 与虹彩膜（`iridescence`）。排线是自写的扁平带状几何——Three 的 `extrudePath` 用 Frenet 标架，截面会在拐角翻面，怼穿背板。
- **影棚光**：先搭一间程序化“灯光房”（柔光箱、条灯、反弹板按产品摄影的习惯摆放），用 `PMREMGenerator` 烘成环境贴图；再叠加一盏带阴影的主光、一盏轮廓光与半球补光。剧情光是芯片热光与两盏冷却青光。竖直玻璃面在转台过程中会镜像“方位角 = 2 × 偏航”的环境方向，所以近地平线只放大而暗的柔光板，亮条灯一律抬到仰角 10° 以上。
- **发热**：通过 `onBeforeCompile` 往标准材质里注入自发光。芯片表面是双层噪声热斑 + 暗红 → 橙红的热色渐变，丝印处压暗保证 "A-SERIES" 读得出来；PCB 按到芯片的距离做热扩散，铜走线掩膜处导热更快，叠加向外扩散的同心热波；中框受热自发光，外加一层菲涅尔光晕。
- **冷却**：七条流道曲线烘焙成纹理，2600 个粒子全部在顶点着色器里沿曲线推进并叠加慢变扰流；18 个雾团公告板与两条体积光条带补出“水汽”的体积感。颜色按流程从蓝到青到白。
- **X 光**：芯片表面淡到 10% 不透明度，露出按版图关系排布的功能块。每块是带圆角的 SDF 盒子着色器（半透明填充 + 亮边 + 晶格 + 扫描线 + 沿边流动的高光），自底向上逐层点亮；画面在芯片位置收拢成一束亮区，周围器件退暗。
- **摄影与后期**：HalfFloat HDR 管线 → 自写景深（黄金角螺旋 48 次采样，按物距算弥散圆，亮部加权出 bokeh）→ `UnrealBloomPass` → 调色（ACES、冷暖分离、暗角、径向色散）→ FXAA + 颗粒 + 抖动。

## 怎么玩

页面打开后自动播放（初始化约 5–9 秒，取决于显卡与冷启动）。移动鼠标唤出底部控制条，2.6 秒无操作后自动隐藏。

| 操作 | 效果 |
| --- | --- |
| 画面单击 / `Space` / `K` | 播放 / 暂停；片尾后变成“重播” |
| 底部时间轴（可点击、可拖动） | 30 秒内任意跳转，五个章节的切点标在轨道上 |
| `←` / `→` | 后退 / 前进 0.5 秒；按住 `Shift` 步进 1 秒 |
| `1`–`5` | 跳到对应章节 |
| `R` / `Home` / `End` | 从头播放 / 回到 0 秒 / 跳到片尾 |
| `F` / 全屏按钮 | 进入 / 退出浏览器全屏 |
| `Q` / 分辨率按钮 | 1080P → 900P → 720P 循环，选择会记住；手动选过之后不再自动降档 |

> [!note] 关于渲染器
> 需求里提到 Cycles 或 Eevee Next，但最终载体是**浏览器内离线 HTML 短片**，因此统一使用 **Three.js r169 的 PBR + 实时后处理**来模拟产品摄影质感，没有调用 Blender。景深是散景风格后处理，不是光线追踪。若之后要做真正的 Blender 成片，这套镜头轨道、分镜时间轴和材质方案可以直接当 animatic 用。

## 核心实现备忘

- **单文件**：esbuild 打包 Three.js r169（仓库内置 `scripts/site-assets/pv-factory-3d/vendor/`，MIT）与全部应用代码并内联，HTML 约 0.62 MB，运行时不发任何网络请求；字体用系统字体栈（Bahnschrift / Segoe UI / PingFang SC / Microsoft YaHei）。
- **时间轴**：所有动画都是片内时间 t 的纯函数——`track(keys)` 分段缓动，转台用 Hermite 保证速度连续。相机是环绕目标点的球坐标轨道 + 视角 + 画面平移（`setViewOffset`），跨镜头端点连续。全程没有线性插值：缓入缓出用 cubic / quart / quint / sine，拆解弹出用 out-back。
- **设计空间**：版式、标注与引线按 1920×1080 设计坐标写，再用 CSS transform 等比缩放。标注位置用“本帧”的相机矩阵投影，`camera.updateMatrixWorld()` 必须在投影前显式调用。
- **抗锯齿与性能**：独显默认 2× MSAA + 后期 FXAA；Intel 核显从一开始就只用 FXAA（同一轮实测，2× MSAA 让帧时间从 23.3 ms 涨到 31.8 ms）。播放中若平均帧时长仍超过 31 ms，先关 MSAA，再把渲染分辨率 1080P → 900P → 720P 逐档降。本机 Intel UHD Graphics 770（Chrome / D3D11）1080P 档在机器空载时约 40 fps，系统负载高（WSL / Docker 同时在跑）时会掉到 25 fps 上下，此时自适应逻辑会自动降到 720P。
- **验证**：Playwright 驱动 Chromium 走本机 GPU，逐时间点截图核对全片 30 余帧（含五镜头、交接、峰值、终幕）；回归项覆盖控制台零错误、自动播放、时间轴拖动、键盘步进、画质切换、播放到 30s 结束、重播、控制条自动隐藏。
- **捕获 API**：`window.__film` 暴露 `play() / pause() / seek(t) / renderAt(t) / time / DURATION / samples / setSamples(n) / rendererName() / info()`。`?capture=1&t=21.6&q=1080` 为无控件纯画面定格（截图用，`q` 指定渲染高度）；另有 `?q=720`（指定画质，仅本次生效）、`?autoq=0`（关闭自适应降档）、`?pause=1`（打开后不自动播放），可组合。

## 踩过的坑

都是实测出来的，换台机器大概率还会再遇到。

- **HUD 用了上一帧的相机矩阵**。`update()` 里改了相机位置却没调 `camera.updateMatrixWorld()`，标注投影用的是上一次 render 留下的矩阵。实时播放只差一帧看不出来，截图跳时间点时标注全飞。
- **GLSL `smoothstep` 的两个边界必须从小到大**。写成 `smoothstep(0.012, 0.0, x)` 属于未定义行为，多数驱动按字面公式算出相反的结果——X 光块的内部填充因此恒为 0，整块裸片只剩边框，一度被误判成 Bloom 太弱。
- **Three.js r169 的 `RenderTarget.clone()` 让两个渲染目标共用同一张深度纹理**。`Texture.copy()` 共享 `Source`，而 GL 纹理名按 `Source` 缓存。0× MSAA 时景深 pass 一边采样深度纹理、一边往挂着它的帧缓冲里画，构成反馈环，驱动直接丢弃绘制（`INVALID_OPERATION`，画面全黑）。给第二个目标单独 `new DepthTexture()` 解决；同时把末个 pass 设为 `needsSwap = false`，保证每帧交换次数为偶数。
- **加法混合里 alpha 会被乘两遍**。`vec4(color * a, a)` 配 `AdditiveBlending` 的实际亮度是 a²，不透明度 0.6 的细导轨虚线只剩 0.36，细到看不见。
- **`pow` 的底数为负在 Intel GPU 上产生 NaN**，被 Bloom 扩散成整屏黑。底数先 clamp，或者改用乘法。
- **核显上 MSAA 的代价比直觉大，而且帧率测量会被系统负载带偏**：HalfFloat + 深度纹理的渲染目标开 2× MSAA 就多出约 8.5 ms。更隐蔽的是测量本身——有一次“关掉 MSAA 快了一倍”的结论，事后发现是画面全黑（什么都没画当然快）；同一天不同时段的帧率也会因为 WSL、杀毒等后台负载差出近一倍。量性能必须同时核对画面没坏，并在同一轮里做对比。

## 其余剧照

<img class="site-img" src="ai开发demo/iphone-calm-core-exploded.jpg" alt="iphone-calm-core-exploded.jpg">


*02 逐层拆解 · 11.6s：七层沿同一根轴展开，导轨虚线贯穿上下，近处的背板与摄像头模组被景深虚化。*

<img class="site-img" src="ai开发demo/iphone-calm-core-heat.jpg" alt="iphone-calm-core-heat.jpg">


*03 核心起势 · 17.8s：98% 概念热负载，芯片烧到橙红而丝印仍可读，热沿铜走线在 PCB 上扩散。*

<img class="site-img" src="ai开发demo/iphone-calm-core-cooling.jpg" alt="iphone-calm-core-cooling.jpg">


*04 热有去处 · 22.6s：雾状冷却流从 SoC 辐射到四边，中框整体转暖。气流与体积雾是 shader 可视化，不模拟真实相变。*

<img class="site-img" src="ai开发demo/iphone-calm-core-xray.jpg" alt="iphone-calm-core-xray.jpg">


*05 内核透视 · 28.4s：裸片边框内的功能区块——橙色的性能核（叠浅色 L1）、琥珀色能效核与 L2、青色 GPU、紫色 NPU、金色系统级缓存。*

<img class="site-img" src="ai开发demo/iphone-calm-core-final.jpg" alt="iphone-calm-core-final.jpg">


*05 定格 · 30.0s：辉光呼吸之后，片尾字卡落定。*
