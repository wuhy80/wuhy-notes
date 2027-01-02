---
tags:
  - 3D
  - Agent
  - 工具链
created: 2026-12-03
updated: 2026-12-03
status: active
type: 演示
---

# Forma 3D 沙盘 Demo

用 [wrong-nebula/forma](https://github.com/wrong-nebula/forma)（纯 Rust 无头 3D 建模引擎，`forma-3d@0.4.2`）生成的两个展台级 3D 场景：

| 场景 | 源文件 | 模型 | 四视图 | 工程图 |
| --- | --- | --- | --- | --- |
| 轨道之环 · 太空电梯 | `space-elevator.forma` | `space-elevator.glb` | `space-elevator-1024.png` | `space-elevator.svg` |
| 刀装工具 · 装配全景沙盘 | `knife-assembly.forma` | `knife-assembly.glb` | `knife-assembly-1024.png` | `knife-assembly.svg` |
| 刀装工具 · 装配爆炸图 | `knife-exploded.forma` | `knife-exploded.glb` | `knife-exploded-1024.png` | `knife-exploded.svg` |

站点上有两个交互页（源码在 `AI开发Demo/assets/`）：

- `forma-3d.html`：`<model-viewer>` 实时预览三个模型（可拖拽/缩放），CDN 不可用时回退为内嵌四视图
- `forma-3d-twin.html`：Three.js 把 GLB 当 CAD 底模，叠加轿厢运行、信标旋转、工序扫描与流向箭头动画

坐标约定：**Z 轴向上，单位米**，两个场景都是展台比例（约 8~10 m 见方），不是真实工程尺寸。

## 场景构成

### 轨道之环 · 太空电梯（约 8 × 8 × 12 m）

- 圆形混凝土底盘 + 钢制锚点平台，8 个放射状锚固座
- 锥形塔架、塔顶导缆环、分段锁扣主缆（13 组）
- 两台橙色轿厢（genus = 1，中间穿孔套在缆上）
- 同步轨道站：轮毂 + 圆环 + 四根辐条 + 两侧太阳能板
- 顶部配重锥

### 刀装工具 · 装配全景沙盘（约 10.4 × 6.4 × 2.8 m）

五个工位沿 X 轴排布，对应原 Demo 的五个环节：

| 工位 | X 位置 | 构成 |
| --- | --- | --- |
| 主轴接口 | -4 | 立柱 + 卧式主轴头 + 锥孔 |
| 刀柄 | -2 | 底座 + BT 法兰 + 锥柄 + 颈部 + 刀尖 |
| 夹持单元 | 0 | 基座 + 45° V 型槽 + 两侧橙色夹爪 |
| 装刀工装 | 2 | 门式立柱 + 横梁 + 夹持环 + 卧置刀具 |
| 预调量测 | 4 | C 型立柱 + 悬臂 + 测头 + 回转台 + 屏幕 |

另有双导轨、五个分区底板、五条工位标识条、散置刀具。

## 重新生成

```bash
# 0.4.2 走 npx，无需安装
npx -y forma-3d eval --strict \
  --out space-elevator.glb \
  --render space-elevator.png \
  --draw space-elevator.svg \
  space-elevator.forma

# 1024 四视图（gallery 用）
npx -y forma-3d render --size 1024 --out space-elevator-1024.png space-elevator.forma
```

`knife-assembly` 同理。输出说明：

- `--out *.glb`：glTF 2.0 二进制，可直接拖进 Blender / Three.js / model-viewer
- `--render *.png`：内置零 GPU 渲染器的四视图（Front / Right / Top / Iso）
- `--draw *.svg`：带尺寸标注的矢量工程图

## Forma-Pipe 使用备忘（0.4.2 实测）

- **注释会被解析器拒绝**：`//` 开头的行直接报 `unexpected character`，中文注释同样。设计说明写在 README，不写进 `.forma`
- **没有 text3d**：0.4.2 的图元只有 box / cyl / cone / sphere / torus / revolve / arc_tube / tube / extrude2d / pipe / loft / thread，无法放文字标签
- **`rot()` 绕世界原点**：已定位的部件再 `rot` 会被甩走。正确顺序是 `rot → move`，或直接用 `cyl(..., axis=x)` / `cone | rot | move`
- **`array(n, (dx,dy,dz))`**：从原位置开始按步长复制 n 份
- **`radial(n)`**：绕 Z 轴均分复制；中心对称的部件（如居中的长条）会成对重合，做 4 臂用 `radial(4)`
- **`at=` 只能出现在图元构造里**，管道里要用 `move(x,y,z)`
- **只有最后一个赋值会被导出**：中间变量只是便于阅读，不会进 GLB（但会在 `parts` 统计里出现）

## 与站点的关系

- 3D 源文件、GLB、SVG 留在本目录，作为可复现资产
- 站点发布的单文件画廊在 `AI开发Demo/assets/forma-3d-demos.html`，构建时复制为 `/static/demos/forma-3d.html`
- 与既有 demo 的关系：原 `space-elevator.html` / `刀装工具3D装配全景沙盘.html` 是 Three.js 手写场景；这里是同一主题的 **CAD 式可复现模型**（参数化脚本 → 水密网格 → GLB/工程图）
