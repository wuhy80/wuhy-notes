# Pelican Vice

> *Marigold Shores 出品 · 一只鹈鹕、一辆自行车和许多非常糟糕的决定。*

**Pelican Vice** 是一款原创的 3D 沙盒偷车喜剧游戏：在永远停留在 6:42 的落日海岸，Sonny Beaks 骑着 Guava Cruiser，从别的鹈鹕手里“借”走更快的车，把车主踢上天，再想办法甩掉 Bay Patrol。

![Pelican Vice desktop preview](preview-desktop.png)

## 立即开玩

- **直接打开**：双击 [index.html](index.html) 即可（经典脚本打包，无需服务器或联网）。
- **在线版本**（部署后）：<https://wuhy-notes.pages.dev/static/demos/pelican-vice/>
- 已内置 Three.js r169 与全部程序化资产，不依赖外部图片、模型、字体或音频文件。
- 推荐开启硬件加速；暂停菜单里可切换 **High shine / Smooth & sunny**。

## 操作

| 动作 | 键盘 | 触屏 |
|---|---|---|
| 前进 | `W` / `↑` | `PEDAL`（按住） |
| 刹车 / 倒车 | `S` / `↓` | `BRAKE`（按住） |
| 左 / 右转 | `A` / `←`、`D` / `→` | `TURN ‹` / `TURN ›`（按住） |
| 海风加速 | `Space`（按住，消耗 BREEZE） | `BOOST`（按住） |
| 踢飞骑手 | `Shift` / `K` | `KICK` |
| 抢车 / 跳上空车 | `E` | `GRAB`（靠近时发光） |
| 暂停 / 继续 | `Esc` / `P` | 右上角暂停键 |
| 音乐开关 | `M` | 开启声音后点右上角音符 |

转向始终以骑手视角为准：屏幕左就是左，车头跟相机一起转。无障碍设置与完整按键表在暂停菜单右侧。

## 这趟海岸线能做什么

- **从第一秒就在车上**：开场已经骑着 Guava Cruiser 滑行，Mildred Beakley 和她的 Seafoam Step-Thru 就在前方 28 米；HUD 标签会标出名字、车款和稀有度。
- **抢车而不只是蹭车**：与目标同速、并排，按 `E` 直接腾空换车；旧车会滑到一边。按 `Shift` 先把人踢飞，再按 `E` 骑走还在滚的空车。
- **14 位原创鹈鹕 + 11 款车**：Guava Cruiser、Banana Bolt、Flamingo Express、Manta 9000、Don Pescado 的纯金 Marlin Mach 5、Bay Patrol Interceptor…… 每只鸟有不同花衬衫、帽子、墨镜、围巾或金链，配不同的车筐、冲浪板、尾旗、电池与霓虹灯条。
- **Vice List 合约链**：Fresh Meat → Feathers Fly → Heat Check → The Big One → 可无限重复、每次奖金 +$1,000 的 Vice Legend。
- **Bay Patrol 追捕**：偷车、踢人（包括踢警察）会涨星；警用摩托会闪着红蓝灯、鸣着按距离渐入的警笛追你。贴近警察时 BUSTED 表会涨。
- **两种甩掉追捕的方法**：躲进侧街/建筑后断开视线，撑过倒计时（1★ 约 2.4 秒，星越多越久）；或者减速滚进亮着霓虹的 **Spray & Pray** 洗车房，1.65 秒后花 $150 重新做“鸟”。
- **真实后果**：被逮到会扣押当前自行车、扣保释金（至少 $200 或 20%）、清空连击并回到起点重新领一辆 Guava Cruiser；Vice List 进度与个人纪录会保留。暂停菜单可随时 Restart Run。
- **再来一圈的理由**：连抢连乘（最高 ×2.00）、车款稀有度奖金、把别人踢进海里 +$150、Vice Rank 晋升、本地保存的个人最高银行余额与生涯统计。
- **海岸不是布景**：可骑进 Flamingo Park（喷泉火烈鸟、音乐亭、花圃）、Pier 9（木栈道、Tiki Scoop、Vinyl & Vice、摩天轮、过山车）和数条带公交站、路灯、棕榈、酒店招牌的侧街。
- **手机 / 桌面同一套内容**：响应式 HUD、竖屏与横屏触控布局、不遮挡视野的情境提示与边缘合约指引；手机横屏时速度表会移到小地图下方。

![Mobile preview](preview-mobile.png)

## 声音与美术

- **原创配乐《Marigold Shores Shuffle》**（104 BPM，D 大调，32 小节，A-A2-B-A3）：pad、三角/锯齿贝斯、marimba/拨弦、电钢 lead、鼓、沙锤、conga、合成铜管 stabs。0 级闲逛、1 级追逐层、2 级高星热度层会随通缉等级平滑切换。
- **全程序化音效**：双响车铃、不同稀有度的抢车乐句、踢击命中/落空、羽毛、落水、碰撞、升星、合同完成、脱身、被捕滑音、界面点击；连续风噪、胎噪、链条、加速与警笛也全部实时合成。音频引擎在首次点击/按键后才创建 `AudioContext`。
- **无外部美术资产**：天空、海面、建筑立面、霓虹招牌、地面贴花、鹈鹕、自行车、摩天轮、摩天楼与 UI 图标全部由代码生成。

## 工程与验证

- 运行时文件：`index.html` + `style.css` + `game.mjs`（约 724 KB，已内联 Three.js 与音频/世界/模型/主循环）。
- 源码位于 `src/`：`world.mjs`（地面/建筑/天空/海）、`scenery-pier.mjs`、`scenery-nature.mjs`、`models.mjs`、`audio.mjs`、`merge-utils.mjs`、`main.mjs`、`build.mjs`。
- 重新打包：

  ```powershell
  node AI开发Demo/assets/pelican-vice/src/build.mjs
  ```

- 为在手机上更顺滑：静态场景按材质签名合并、角色在静态子组内合并（约 150 → 65 个 mesh/角色）、远处角色隐藏、支持 High shine（高分辨率 + 实时阴影）与 Smooth & sunny。
- 已用 Playwright + Chromium 实测：键鼠与触屏前进/刹车/倒车/转向/加速/踢击/抢车、空车接管、警车追逐/自然被捕、断视线脱身、洗车完成 Heat Check、The Big One、Vice Legend 二次重复奖励、骑手与警察重生、暂停/恢复（音频上下文恢复）、设置与本地记录持久化；同时检查了 1440×900 桌面、390×844 竖屏手机与 844×390 横屏手机截图。
- Three.js r169 版权归 three.js authors 所有（MIT License），从本仓库 `scripts/site-assets/pv-factory-3d/vendor/three.module.js` 打入。

## 角色表（部分）

| 鹈鹕 | 座驾 | 备注 |
|---|---|---|
| Sonny Beaks（你） | Guava Cruiser | 花衬衫、飞行员墨镜、珊瑚色围巾，永远在赶时间 |
| Mildred Beakley | Seafoam Step-Thru | 刚打过蜡的退休花样游泳选手 |
| Chad Tidewater | Banana Bolt | 冲浪兄弟，碳纤维原教旨主义者 |
| Trixie Marlin | Marlin Mach 3 | 轮滑德比女王，22.5 m/s 的挑衅 |
| Kai Manta | Manta 9000 | 25 m/s 的电蓝海风猛兽，追他请按空格 |
| Bianca La Plume | Flamingo Express | 会问“你知道我会计师是谁吗” |
| Captain Kelp | Kelp Hauler | 字面意义的海盐老头，车后有冲浪板 |
| Don Pescado | Marlin Mach 5（传说金色） | Casa Pescado 的主人，The Big One 的目标 |
| Officer Pearl / Barnacle / Pelicano | Bay Patrol Interceptor | 闪灯、警笛、手铐，和非常糟糕的幽默感 |

更完整的设定直接写在各角色的台词与车款描述里——去街上把他们一个个踢飞就知道了。
