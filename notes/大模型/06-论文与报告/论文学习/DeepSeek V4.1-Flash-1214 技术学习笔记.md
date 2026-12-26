---
tags:
  - 大模型/论文解读
  - 大模型/DeepSeek
  - 大模型/MoE
  - 大模型/长上下文
aliases:
  - DeepSeek V4.1-Flash-1214 技术解读
  - DeepSeek 1214 用了哪些技术
type: 论文精读
created: 2026-12-15
updated: 2026-12-15
status: 初稿
source:
  - https://api-docs.deepseek.com/zh-cn/news/news261214/
  - https://api-docs.deepseek.com/zh-cn/news/news261017/
  - https://api-docs.deepseek.com/zh-cn/news/news260910/
  - https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash
  - https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214
  - https://www.c114.net.cn/industry/122840.html
  - https://sebastianraschka.com/llm-architecture-gallery/models/deepseek-v4-1-flash-1214/
  - https://github.com/huggingface/transformers/issues/48755
---

# DeepSeek V4.1-Flash-1214 技术学习笔记

> [!summary] 一句话
> **1214 不是换架构，而是在 0910 同一副 CED + CSA2 + MoE + Engram 骨架上做的大规模后训练迭代。** 值得学的有两条线：基座如何用 CED、CSA2、FP4 QAT、Engram、mHC、DSpark 把百万上下文做便宜；1214 又如何靠后训练、并行工具调用、CUA 与 RSI，把长程 Agent 做得更快更稳。

> [!warning] 先校准三个事实
> - 按官方时间线，**CED 与 CSA2 是 0910 的 V4.1-Flash 引入的**；1017、1214 都沿用同一骨架。把“不对称编解码 + CSA2”说成 1017 新引入并不准确，更准确的说法是：1017 是这套基座的一次后训练版本，1214 是同一基座的又一次后训练。
> - 官方规格一直是 **1M 上下文 / 384K 最大输出**。所谓“1017 高效上下文只有 128K”是使用体感或有效上下文观察，不是官方参数；局部 SWA 的 `n_win=128 tokens` 也不是 128K。
> - 1214 官方只发了更新公告，没有单独发新架构报告；架构细节来自 0910 技术报告、开源权重与第三方分析。
> - 口述稿/论坛帖里的大量细粒度数字（范数收缩 3.8%–4.3%、参数幅度 22 倍、思考耗时降 52%–86%、DSpark 重训 2.5–3.5 倍等）属于**社区对权重和行为的逆向观察**，官方发布稿没有确认。适合当研究假设，不宜直接当论文结论。

## 一、先看全貌：1214 改了什么，没改什么

| 层面 | 0910 / 1017 / 1214 的关系 | 1214 的已知变化 | 证据强度 |
| --- | --- | --- | --- |
| 模型骨架 | 40 层、20 层因果编码器 + 20 层解码器，CSA2 + SWA，384 路由专家 + 1 共享专家，Engram | 未换架构；config 的结构参数一致 | 官方 + 权重 diff |
| 参数量 | 官方口径 552B 主干 + 196B Engram；第三方按全部张量计数约 763B（还含草稿模块、视觉塔等） | 不变 | 官方 + 第三方 |
| 预训练基座 | 负载均衡偏置、张量名/形状/精度高度一致，说明挂在同一基座上 | 主要做后训练 | 社区权重比对（可信度较高） |
| 后训练目标 | 更强 Agent、长程任务、CUA、并行工具调用、RSI | 1214 的主要增量 | 官方 |
| 训练硬件 | 英伟达 GPU + 昇腾 950DT 联合训练 | 官方明确写明 1214 采用双平台联合训练 | 官方；配比未披露 |
| 接口与价格 | 模型 ID 仍为 `deepseek-flash`，价格不变 | 无变化 | 官方 |

## 二、基座架构：七个必须搞懂的名词

### 1. CED：Causal Encoder-Decoder，砍掉近一半 prefill

常规 Transformer 的每一层都从本层隐藏状态算自己的 K、V，所以一段 prompt 要走完 40 层。CED 把 40 层切成：

- 前 20 层：**因果编码器**，把整段上下文读一遍，产出最终隐藏状态；
- 后 20 层：**解码器**，全局 K/V 不再从各层自己重算，而是用各自独立的投影矩阵，直接从第 20 层编码器的最终隐藏状态投影出来。

所以输入侧每 token 只激活约 8B 参数，输出侧激活约 16B；长序列的 prefill 计算近似减半，同时仍是因果注意力，不是 BERT 那种双向编码器。它受微软 YoCo「只缓存一次」启发，但给每层独立的 KV 投影，保留了更大的 KV 容量和生成深度。

> [!note] 代价与补丁
> 解码器的滑动窗口注意力（SWA）仍要逐层维护局部 K/V。V4.1 Flash 用 **SWA Bounded Replay**：只回放最近 `n_win=128` 个 token 近似重建局部状态，而不是精确回放几十层 × 窗口长度。它把“昂贵的缓存未命中”变成“廉价的近似重算”。

### 2. CSA2：Compressed Sparse Attention 2，沿三个维度压缩 KV

长程 Agent 的负载是 input-heavy：每次工具返回都要重做 prefill，算力已不是唯一瓶颈，HBM、SSD 容量和搬运带宽才是。CSA2 同时在三个方向压缩：

1. **条目大小**：MLA 式低秩 latent、FP8/FP4 量化，减少每个 KV 条目的字节数；
2. **序列维度**：每 `r` 个 token 压成一条压缩 KV；
3. **层维度**：不同层共享压缩 KV 和 Top-K 索引，不必层层保存、层层打分。

每层静态分配三种模式：

| 模式 | 做什么 | 直观理解 |
| --- | --- | --- |
| Full | 自己生成压缩 KV、算索引器 Q，跑完整索引，产出 Top-K | 全量建索引 |
| Reindex | 复用前层的压缩 KV 与索引器 K，但用自己的 Q 重新打分选 Top-K | 共用资料，自己划重点 |
| Reuse | 连 Top-K 索引也沿用前层，直接做稀疏注意力 | 完全搭便车，最省 |

另外还有 **两级/分层稀疏索引器**：由一个候选源层先粗筛 block，后续索引层再在候选池里精排；每 query 看 128 个原始局部 token + Top-K=512 个压缩条目。CSA2 解决的是「存得少、打得准」，SWA 负责「最近细节看得清」。

### 3. FP4 QAT：把压缩 KV 放进 4-bit，而不是上线后硬压

V4.1 Flash 在 forward 里直接做量化感知训练：窗口 KV 用 FP8，压缩 KV 和索引器 q/k 用 FP4。压缩 KV 采用 E2M1 格式，每 16 个通道配一个 E4M3 缩放因子（近似 NVFP4，但省掉二级全局缩放）。

**为什么有效**：低比特量化怕离群值拉大量化步长。训练时让模型适应这种舍入误差，再配合分块/分通道 scale，就能在同样 4-bit 下保留更高的信噪比。口述稿说的「进 4-bit 前整体放大、后续汇集权重统一压低」在原理上属于**等价重参数化 / 动态范围整形**：实数运算不变，但舍入网格用得更满，量化噪声更小。这是量化里很通用的思想。

### 4. 稀疏 MoE + 无辅助损失负载均衡

- 40 层、每层 384 个路由专家 + 1 个共享专家，每个 token 选 6 个路由专家；
- 552B 主干里每个 token 只激活约 8B（prefill）/16B（decode），这是「小成本大智能」的来源；
- 负载均衡用 **无辅助损失（auxiliary-loss-free）偏置**：给每个专家一个可调 bias，根据负载统计更新，不把辅助均衡 loss 混进主目标。口述稿观察到这些 bias 在 0910、1017、1214 之间逐比特一致，说明预训练结束后没有重新学路由均衡，1214 是在同一套路由底座上做后训练。

### 5. Engram：把“背事实”从 MoE 里分出来

Engram 是模型里除注意力、MoE 外的第三类参数：**N-gram 哈希查表记忆**，放在第 1 层和第 14 层，共约 196B 参数。它把 tokenizer 相关的 2/3/4-gram 做多哈希头查表，O(1) 取出若干行 embedding，注入残差流；表存主机内存并靠 RDMA 预取，不要求整张表常驻 GPU。

分工可以这样理解：**Engram 负责「见过、背得住」的静态事实；MoE 负责组合推理、规则和技能。** 因此后训练若把整张记忆表大改，容易遗忘冷门知识；若完全不动，只看词头又容易抢答。口述帖称 1214 把表基本冻住、主要调第 1 层匹配门控与长上下文融合后的放行门控，就是在学「先看上下文，再决定要不要信记忆」。这一机制解释合理，但具体幅度属于社区观察。

### 6. Single-Pass mHC：四路残差流的稳定混合

mHC（Manifold-Constrained Hyper-Connections）把普通 Transformer 的一条残差流扩成多条（此处为 4 条），学习如何在 attention/MoE 子层周围混合它们；流形约束用于超大规模训练的数值稳定。V4.1 的 Single-Pass 版本把混合系数预测错开一个 block，使三个原先串行的 kernel 融成一个 Mega-mHC kernel，激活访存量约减半。

对学习者的抓手：它属于**训练稳定性 + 系统融合**技术，不是注意力本身。看到“多路残差流的动态混合收稳”，指的就是这类模块。

### 7. DSpark：半自回归投机解码

DSpark 是 checkpoint 里的草稿模块：3 个 Transformer block，滑动窗口 128，一次前向并行给出 5 个草稿位置的 base logits；再用轻量 Markov 头建模草稿 token 之间的依赖，用置信度头预测逐位置接受概率，由调度器决定本轮验证多长。它在预训练后单独训练，后训练阶段跟随主干但不回传梯度。

> [!important] 不要把两件事混在一起
> 1214 官方说的端到端提速，主要来自**并行工具调用减少等工具返回的墙钟时间**；官方 1214 稿并没有宣布「DSpark 重训 2.5–3.5 倍、速度翻倍」。DSpark 本身是 0910 架构就含的投机解码技术，口述稿的幅度是另一层社区推断。

## 三、1214 这次更新：围绕长程 Agent 的后训练

### 1. 同一基座上的全参数后训练

权重比对显示张量名、形状、精度没有新增，负载均衡偏置逐比特一致，说明不是换基座，也不是接一个 LoRA 适配器。口述稿用更新向量步长（1017→1214 约是 0910→1017 的 1.5–2.5 倍）和有效秩很高，推断「任务分布很广、全参数优化步数更多」。这属于间接的模型考古：方向可信，但不能据此精确反推 FLOPs。

0910 技术报告披露的后训练配方是 SFT + RL + on-policy distillation，并引入 `reasoning_effort` 标量（API 的 low/high/max 对应不同思考预算）；1214 未公开新配方，只说明重点补 Agent、CUA、长程任务与 RSI。

### 2. 并行工具调用（Parallel Tool Calls）

这是 1214 最容易理解、也最实用的技术点。官方说明：总输出长度与 1017 接近，但模型会在单轮里一次性发出多个互相独立的工具调用；DeepSeek Harness 等框架再对调用做并发安全判定——读文件、搜索、抓网页这类只读且互不干扰的调用并发执行；写文件、bash、依赖前序结果的调用单独成组串行。结果是一样的 token 预算，少等了很多轮工具返回。**这是模型行为（后训练）+ harness 调度共同做出的系统优化。**

### 3. CUA：Computer Use Agent 与 GUI 视觉定位

官方说 1214 专门强化了在后台读取屏幕、操作电脑、完成长程复杂任务的能力，并明确只有 1214 及以后版本针对 CUA 训过。对学习者，拆成四层看：

- **视觉输入**：高分辨率截图/屏幕流，读小字、按钮边界、图标与布局；
- **Grounding**：把自然语言意图落成坐标，点、框、多边形区域，输出与动作空间绑定；
- **长程 RL**：多轮试错、工具返回、失败恢复，学会“看屏幕—决策—执行—核对”；
- **Harness**：权限、前后台、并发与验证。

口述稿观察到的「32 层视觉编码器全部解冻、低频亮度/底色偏置降 11.4%、高频纹理与细边缘更新过半、关注从四角向屏幕中央和横向阅读带收、坐标/多边形参数大涨」很符合 **面向屏幕截图的 GUI 后训练** 的直觉：显示器内容横排、居中、文字高频、按钮边缘细。但这些具体数字仍是社区逆向，官方只确认了 CUA 能力与训练重点。

### 4. RSI：为“模型自我训练”修的工程能力

1214 官方新增两个内部评测：

- `Internal-RSI-Infra-Bench`：分布式并行与通信、RL 基础设施、Agent Harness、容错存储、大规模集群故障与性能排查；
- `Internal-Ascend-Kernel-Bench`：在昇腾 950DT 上写复杂算子。

媒体转述的成绩是 1214 两项 48.1 / 65.3，高于 1017 的 41.5 / 50.0。把它当技术路线看，而不是当新层/新算子：DeepSeek 在训练模型去写训练框架和国产芯片 kernel，目的是让下一轮训练基础设施更省、更快、更可用国产算力。

### 5. 英伟达 + 昇腾 950DT 联合训练

官方只确认「联合训练」，未披露配比。异构混训真正难的是数值精度对齐、算子一致、通信拓扑、负载均衡与容错恢复。口述稿用「权重范数收缩约 4%、离群大值被拉平、9% 权重块落到更细量化档位」解释异构芯片更好收敛，逻辑上属于 **weight decay 改善量化动态范围/稳定性** 的一种可能机制，但因果与数字都未被官方证实。

## 四、怎样读懂那篇逆向帖：观察 → 技术概念 → 证据等级

| 帖中观察 | 对应的技术概念 | 怎么理解 / 可信度 |
| --- | --- | --- |
| 负载均衡 bias 逐比特一致；96085 个张量名/形/精度无新增 | 同一预训练基座；后训练只改数值 | 权重比对事实，可信度高 |
| 更新步长 1.5–2.5 倍、有效秩拉满 | 全参数 SFT/RL；任务分布广、步数多 | 间接推断；不能精确换算算力 |
| 主干/专家/视觉/输出范数全线收缩 3.8%–4.3% | weight decay、优化器隐含正则 | 观察到的事实；对硬件效率的因果解释是假设 |
| 进 FP4 前放大特征、后续权重统一压低 | 等价重参数化、量化动态范围整形、QAT | 原理成立且常见；具体做法待官方确认 |
| RoPE 幅度、两轮检索、80%+ 头压低占位符/attention sink、写回幅度 −8% | 长上下文后训练、位置编码、注意力汇抑制、残差/输出尺度控制 | 可能的行为机制；数字未核实。架构层已知的是 CSA2 + SWA + FP4 QAT |
| 32 层视觉全解冻、低频 −11.4%、中心/横向偏置、多边形参数 22 倍 | GUI 多模态后训练、视觉 grounding | 与 CUA 方向一致；细节作为假设 |
| 38/40 层路由分散度上升、31 层专家相似度下降、约 5% 专家转岗 | MoE 专家专业化、路由重排 | 后训练重塑 MoE 的合理解释；幅度未核实 |
| Engram 表几乎不动、重调两层阀门；冷门知识零遗忘、思考耗时降 52%–86% | 静态记忆冻结、门控/输入匹配适配、记忆与上下文冲突 | 机制合理；具体数字未核实。可联系“参数记忆 vs 上下文规则冲突”学习 |
| 异常控制符/空行/客套词/小语种乱码大幅减少；思考停止符被强化 | RL 输出塑形、stop token、工具/搜索边界 | 行为观察；属于后训练收益 |
| DSpark 重训 2.5–3.5 倍、速度近乎翻倍 | 投机解码草稿模块重训 | DSpark 存在且可跟随主干更新；但 1214 官方把提速归因于并行工具调用，此条最容易混淆 |

## 五、学习路线：按这个顺序看最省力

1. **官方一手材料**：先读 1214 更新公告与 0910 技术报告（以及 1017 公告），建立「0910 换骨架，1017/1214 在同一骨架上做后训练」的时间线。
2. **KV Cache 基础**：Prefill vs Decode、MHA/MQA/GQA/MLA、SWA、KV 显存公式。可先看 [[26-KV 缓存、稀疏注意力与 FlashAttention]]。
3. **CED + CSA2**：手画一张 40 层图，标出编码器/解码器、Full/Reindex/Reuse、局部 SWA 与全局压缩 KV；理解 input-heavy Agent 为什么瓶颈从算力转到 HBM/SSD/IO。
4. **量化**：FP8、FP4 E2M1、分块/分通道 scale、QAT；再回头看帖子的「放大—压低」为何是重参数化。
5. **MoE**：Top-K 路由、共享专家、负载均衡 bias、专家并行。可看 [[27-MoE 混合专家架构]] 与 [[MOE专家选择与路由机制]]。
6. **Engram 与 mHC**：Engram 记住「查表记忆 vs 注意力/FFN 分工」；mHC 记住「多路残差 + 流形约束 + kernel 融合」，不必一上来抠公式。
7. **DSpark 与推理系统**：先理解投机解码的 draft→verify→accept 循环，再看 DSpark 的半自回归、Markov 头、置信度头；同时把「模型算得快」与「任务墙钟时间短」分开。
8. **Agent 后训练**：并行工具调用、CUA/GUI grounding、长程 RL、reasoning effort、RSI。最后再读社区权重逆向帖，用第四节表格逐条判断证据等级。

## 六、参考与延伸

- [DeepSeek-V4.1-Flash-1214 官方更新：自主执行，一步到位](https://api-docs.deepseek.com/zh-cn/news/news261214/)
- [DeepSeek V4.1 Flash 发布（0910）：CED / 非对称结构 / CV 压缩](https://api-docs.deepseek.com/zh-cn/news/news260910/)
- [DeepSeek-V4.1-Flash-1017 官方更新](https://api-docs.deepseek.com/zh-cn/news/news261017/)
- [DeepSeek-V4.1-Flash 技术报告（Hugging Face）](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)
- [DeepSeek-V4.1-Flash-1214 权重（Hugging Face）](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [36氪：DeepSeek V4.1 Flash 用了哪些黑科技？——CED、CSA2、FP4、Engram、DSpark 详解](https://www.c114.net.cn/industry/122840.html)
- [Sebastian Raschka：DeepSeek-V4.1-Flash-1214 Architecture](https://sebastianraschka.com/llm-architecture-gallery/models/deepseek-v4-1-flash-1214/)
- [NVIDIA NeMo AutoModel：DeepSeek-V4.1-Flash 架构参考](https://docs.nvidia.com/nemo/automodel/nightly/model-coverage/large-language-models/deepseek-ai/DeepSeek-V4.1-Flash)
- [Hugging Face Transformers：DeepSeek-V4.1-Flash 接入 issue（CSA2 / Engram / QAT 细节）](https://github.com/huggingface/transformers/issues/48755)
- [[deepseek-flash]]
- [[DeepSeek 昇腾生产级推理与国产算力进展（2026-12）]]
