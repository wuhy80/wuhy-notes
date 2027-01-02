---
tags:
  - 大模型/模型卡片
  - 大模型/Qwen
  - 大模型/开源模型
  - 大模型/MoE
type: model-card
model: Qwen4-35B-A3B
vendor: 阿里云百炼 / 千问
model_family: Qwen4
tier: 35B-A3B
release_date: 2026-12-04
open_weights: true
license: Apache-2.0
context_window: 1000000
max_output: 256000
total_params_b: 35
active_params_b: 3
input_modalities:
  - 文本
  - 图像
  - 视频
currency: USD
price_input: 0.06
price_output: 0.36
price_cache_hit: 0.003
local_deploy: true
agent_ready: 待验证
params_display: 35B / 3B
context_display: 1M / 输出 128K（思考 256K）
verdict: Qwen4 首款开源权重模型，单卡可跑的「甜点级」多模态 MoE；榜单以厂商自报为主，独立评测待补
status: 初稿
created: 2026-12-05
updated: 2026-12-05
aliases:
  - Qwen4 35B A3B
  - qwen4-35b-a3b
  - 千问4 35B
source:
  - https://zhuanlan.zhihu.com/p/2112132896379114757
  - https://www.alibabacloud.com/help/zh/model-studio/qwen4-35b-a3b
  - https://modelscope.cn/models/Qwen/Qwen4-35B-A3B
  - https://huggingface.co/Qwen/Qwen4-35B-A3B
  - https://www.alibabagroup.com/zh-HK/document-2060139246777270272
  - https://www.163.com/dy/article/LDA2H0LJ0511B8LM.html
  - https://gigazine.net/gsc_news/en/20261204-qwen4-35b-a3b/
  - https://www.bilibili.com/video/BV1t3kHzYEhz
---

# Qwen4-35B-A3B

> [!summary] 一句话
> Qwen4 系列**首款开源权重模型**：35B 总参 / 3B 激活的稀疏 MoE，原生多模态、100 万 token 上下文、Apache 2.0；官方定位是「量化后单卡可跑的甜点级模型」。榜单目前以厂商自报为主，独立 harness 复现还没看到。

## 发布背景

- **2026-11-17**：Qwen4-Max 发布，2.4 万亿总参 / 710 亿激活、原生视觉、100 万上下文，闭源 API（[阿里集团公告](https://www.alibabagroup.com/zh-HK/document-2060139246777270272)）。
- **2026-12-04**：Qwen4-35B-A3B 开源，成为 Qwen4 系列第一个开放权重的模型；权重同步上线魔搭与 Hugging Face。

所以 B 站视频标题里的「首款开源模型」是准确的，但要和 Qwen4-Max 区分：**Max 闭源、35B-A3B 开源**。

## 规格

| 项目 | 值 |
|---|---|
| 发布时间 | 2026-12-04 |
| 架构 | Qwen4 新一代架构，稀疏 MoE |
| 总参数 / 激活 | 350 亿 / 约 30 亿 |
| 上下文 | 1,000,000 tokens（非思考最大输入 991K，思考模式 983K） |
| 最大输出 | 128K（非思考）/ 256K（思考），思维链上限 256K |
| 输入模态 | 文本、图像、视频；输出文本 |
| 开源协议 | **Apache 2.0**（可免费下载、部署、商用） |
| 权重地址 | [ModelScope](https://modelscope.cn/models/Qwen/Qwen4-35B-A3B) · [Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B) |
| 能力开关 | 流式、Function Calling、结构化输出、联网搜索、深度思考、显式/隐式缓存、批量推理、模型调优 |

## 能力：官方口径

> [!warning] 口径提醒
> 以下均为千问官方公告与阿里云文档的说法，**没有附完整评测脚本与第三方复现**；跨模型比较时先确认 harness、思考模式、工具开关是否一致。

- **12 项核心基准中 10 项**超过稠密模型 Qwen3.8-27B。
- 在 **DeepSWE、NL2Repo、HealthBench Professional、VideoIndex** 等智能体/专业场景上超过千亿参数的 Qwen3.8-Flash。
- 官方称领先 Thinking Machines Lab 的 **Inkling2 Mini**（同参数规模档）。
- 定位场景：长文档分析、高并发在线服务、企业知识库、私有化与端侧部署。
- **量化版可直接跑在单张显卡上**（官方原话；具体显存/速度取决于量化位宽与框架）。

## 部署与生态

- 官方称以下框架/引擎**已提前适配**：SGLang、vLLM、TokenSpeed、LiteRT-LM、llama.cpp、MLX-VLM、Ollama、Unsloth。
- 同时上架千问 AI 平台，基座为平头哥**真武**芯片，对外提供推理服务。
- 本地部署的现实约束：
  - 35B 总参即便只激活 3B，**权重仍需按 35B 存**；4-bit 量化约 18–20 GB，加上 1M 上下文的 KV Cache，长上下文会迅速吃显存。
  - 建议先用短上下文验证质量，再按 [[Qwen3.8-27B 显存与 KV Cache 预算]] 的方法估算目标硬件的可用上下文。
  - 具体 Ollama tag / vLLM 参数以各框架仓库当天说明为准，官方公告没有给统一命令。

## 价格（阿里云百炼，新加坡地域，USD / 百万 tokens）

| 计费项 | 价格 |
|---|---:|
| 输入 | 0.06 |
| 输出 | 0.36 |
| 输入（缓存命中） | 0.003 |
| 显式缓存创建（5 分钟） | 0.075 |
| 显式缓存创建（1 小时） | 0.12 |

北京、法兰克福、弗吉尼亚、东京、香港等地域价格不同，且常有活动价；以[百炼模型页](https://www.alibabacloud.com/help/zh/model-studio/qwen4-35b-a3b)控制台为准。开源权重本地部署则只有硬件成本。

## 同门定位

| 模型 | 总参 / 激活 | 上下文 | 权重 | 定位 |
|---|---|---|---|---|
| Qwen4-Max | 2.4T / 71B | 1M | 闭源 API | 旗舰，编程/智能体/视觉推理 |
| **Qwen4-35B-A3B** | **35B / 3B** | **1M** | **Apache 2.0** | 开源甜点，多模态 + 单卡可跑 |
| Qwen3.8-Flash | 125B（+51B Embedding +4B MTP）/ 6B | 1M（开源 Next 版 256K） | Qwen 社区许可，附条件 | 上一代效率旗舰 |
| Qwen3.8-27B | 27B 稠密 | — | 见模型卡 | 上一代稠密中尺寸 |
| Inkling2 Mini | 未核实 | — | 未核实 | 海外同档竞品 |

对比时注意：Qwen3.8-Flash 的「125B」是主模型，AA 口径把 Embedding 与 MTP 一起算成 180B；本表不混用两种口径。

## 视频资料卡（B 站）

| 项目 | 内容 |
|---|---|
| 标题 | Qwen4 首款开源模型：Qwen4-35B-A3B 来袭！ |
| UP 主 | 黑鸦Heya |
| 发布 | 2026-12-04 11:10（北京时间） |
| 时长 | 2 分 35 秒 |
| 数据 | 播放 8.67 万 · 点赞 2273 · 投币 92 · 收藏 681 · 转发 733 · 评论 1062（2026-12-05 抓取） |
| 简介 | 空 |
| 字幕 | 无 |
| 平台标识 | **含 AI 生成内容** |
| 链接 | <https://www.bilibili.com/video/BV1t3kHzYEhz> |

> [!note] 为什么只做成「资料卡」
> 1. 视频只有 2 分 35 秒，简介为空、没有字幕，可提取的信息量接近标题本身；
> 2. UP 主简介自述「营销号&标题党，不对信息内容负责」，且视频被平台标注含 AI 生成内容；
> 3. 因此它的价值是**记录发布事件的传播形态**（短平快、标题党、AI 生成封面/口播），不是技术依据。技术结论以上面的官方文档与模型卡为准。

## 待核实

- Artificial Analysis / LMArena / 独立 harness 的复现分数（目前没有）。
- 真实激活参数、是否使用 MTP 加速、注意力与残差的具体改动（官方公告未展开）。
- 量化版在单卡上的实际显存占用、tok/s、1M 上下文可用性。
- 「超过 Qwen3.8-Flash」的具体基准分数与测试条件。
- 视频口播中的数字与官方公告是否一致（当前无法逐条核对，因为没有字幕）。

## 参考资料

- 千问官方发布（知乎）：<https://zhuanlan.zhihu.com/p/2112132896379114757>
- 阿里云百炼模型文档：<https://www.alibabacloud.com/help/zh/model-studio/qwen4-35b-a3b>
- 魔搭模型页：<https://modelscope.cn/models/Qwen/Qwen4-35B-A3B>
- Hugging Face：<https://huggingface.co/Qwen/Qwen4-35B-A3B>
- IT之家报道：<https://www.163.com/dy/article/LDA2H0LJ0511B8LM.html>
- Gigazine 英文报道：<https://gigazine.net/gsc_news/en/20261204-qwen4-35b-a3b/>
- B 站视频：<https://www.bilibili.com/video/BV1t3kHzYEhz>

## 相关笔记

- [[Qwen3.8-Flash]]
- [[Qwen3.8-27B 部署现状与容量说明]]
- [[Qwen3.8-27B 显存与 KV Cache 预算]]
- [[Gemma 4 与 Qwen3.6-27B 对比]]
- [[2026-10 四家 Flash 级模型对比]]
