---
tags:
  - Palantir
  - Ontology
  - Foundry
  - 数据建模
  - 检查清单
aliases:
  - Ontology 建模规范
  - Ontology 建模方法
  - Ontology 建模校验清单
created: 2026-12-12
updated: 2026-12-12
source:
  - https://www.palantir.com/docs/foundry/ontology/ontology-best-practices/
  - https://www.palantir.com/docs/foundry/ontology/ontology-structural-guidance/
  - https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns/
  - https://www.palantir.com/docs/foundry/ontology/ontology-design-validation/
status: 初稿
---

# Palantir Ontology 建模方法与规范

> [!summary] 一句话
> Palantir 官方用四份文档讲 Ontology 设计：有优先级的四条设计原则、结构规范、八个反模式、验证方法。落到操作上是两件事：按「先理解领域、再设计对象模型、最后映射数据」的顺序建模，并且用真实业务问题而不是结构审查来验收。对象、Link、Action、Function 的平台规则在各节的「平台规则」小节，怎么检查模型建对了见第 12 节。

## 官方的四份设计文档

| 文档 | 回答什么问题 |
|---|---|
| [Ontology design: Best practices](https://www.palantir.com/docs/foundry/ontology/ontology-best-practices/) | 四条设计原则及优先级、九条设计指南、怎么权衡 |
| [Ontology design: Structural guidance](https://www.palantir.com/docs/foundry/ontology/ontology-structural-guidance/) | 属性、struct、接口、link、命名、安全各自怎么组织 |
| [Ontology design: Anti-patterns](https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns/) | 八个常见错误：成因、表现、后果、解法 |
| [Ontology design: Validation](https://www.palantir.com/docs/foundry/ontology/ontology-design-validation/) | 怎么验证模型可用：结构审查的边界与任务型验证 |

> [!note] 口径
> 标「官方」的是文档原文的翻译或转述，依据是 2026-12-12 抓取的页面。标「归纳」的是把几份文档串成流程时本库的整理，不是 Palantir 原话。平台层面的硬性规则（命名长度、限制数值等）放在各元素的「平台规则」小节，出处见文末。

## 1. 设计原则（有优先级）

官方的四条原则来自政府与商业项目的现场经验，**按优先级排列，冲突时高优先级优先**。

| 优先级 | 原则 | 一句话 |
|---|---|---|
| 1 | Domain-driven design（面向领域建模） | 建模真实世界，而不是源数据 |
| 2 | Do not repeat yourself（不要重复） | 同一个东西建了三遍，就该重构 |
| 3 | Open for extension, closed for modification | 保护核心模型，让别人能扩展它 |
| 4 | Composition over deep hierarchies | 用接口做多重继承，保持可插拔 |

### 1.1 面向领域建模

- 对象表示有语义的真实概念（`Patient`、`WorkOrder`、`Vessel`），不是数据库表、API 响应或电子表格的页签。link 表示真实关系（「这个病人去过这家医院」），不是 join key 或外键。
- 「把数据集本体化」不等于把列一一映射成属性，那只是把源系统的怪癖照搬了一遍。
- **把身份和观测分开**：一行如果表示「关于某个实体的一次测量或事件」，实体和这次观测大概率是两个对象类型。
- **先理解领域，再设计对象模型，最后才把源数据映射进去。** 不要看着数据把它的形状抄一遍。
- **命名给人看**：API 名要直觉、自解释，`person.children` 优于 `person.linkedChildPersonObjects`，`equipment.lastInspectionDate` 优于 `equipment.dtLastInspMod`。
- **非语义类型设为 hidden**：只服务技术流程、不建模领域实体的类型，标记为隐藏，默认视图保持干净，构建者仍可以使用。

官方的例子：一张 CSV 有 `order_id`、`customer_name`、`customer_email`、`product_sku`、`quantity` 五列，描述的至少是三个实体（Order、Customer、Product），不是一个。

### 1.2 不要重复（三次法则）

- 目标是每个概念只有一个权威表示，每个操作只有一个权威流程。一次是巧合，两次是苗头，三次就该重构。
- 多个对象类型形状相同（属性、link、动作相似）时，评估是合成一个类型加区分属性，还是实现同一个接口。
- 同一段派生逻辑或动作逻辑出现在多个类型上时，抽到接口或共享函数里。
- 不同团队各建了一份近似类型时，统一成一个权威表示，用安全策略或过滤来区分。

### 1.3 对扩展开放，对修改封闭

- 已上生产、经过现场验证的对象类型、接口、流程，核心结构应当稳定。别人应能在其上新增（实现接口的新类型、消费既有对象的新流程），而不必改核心模型。
- 新需求出现时，先判断新增内容属于核心类型，还是属于扩展：新的关联对象类型、新的接口实现、新的属性命名空间。
- 官方的例子：核心类型 `Equipment` 不动，新建关联类型 `Equipment Certification` 和接口 `Certifiable`，来承载认证数据。
- 核心模型要有清晰的安全边界，扩展 Ontology 时不至于意外放大访问面。

### 1.4 组合优于深继承

- Ontology 通过接口支持多重继承，一个实体可以组合多个小而专注的抽象，而不是排在一条单继承链上。
- 接口围绕**能力或角色**设计：`Inspectable`、`Schedulable`、`Billable`、`Depreciable`。
- **分类接口**用于聚合：`MilitaryAsset` 由 `Aircraft`、`Vessel`、`GroundVehicle` 实现，适合下钻调查。
- 动作、函数、应用尽量面向接口构建：建在 `SchedulableResource` 上的流程，对体育馆、会议室、车辆都能直接用。

## 2. 九条设计指南

Best practices 页面给出的清单，每条都落在某条原则或后文某个小节：

1. **建模现实，而不是系统**：对象类型表示真实世界的实体，不按源系统或部门各建一份。（1.1）
2. **有意识地筛选**：每个属性都要有明确的业务或技术价值。（第 5 节）
3. **优先呈现用户要看的**：用 visibility 突出核心对象类型和关键属性，隐藏技术资源。Object Views、Object Explorer、Quicksearch 靠它决定先展示什么。
4. **跨团队协作**：设计要有多个部门的干系人参与，各自为战是重复的头号成因。（1.2）
5. **保持对象类型聚焦**：一个对象类型只表示一种实体。（1.1）
6. **选对工具**：人或 agent 的决策用 action type，自动转换用 pipeline。（第 7 节）
7. **用接口做抽象**：实体有共性时建接口，不要造出宽而稀疏的对象类型。（1.4）
8. **记录决策**：在 Ontology Manager 里给对象类型、属性、link 写文档。
9. **用真实业务问题验证**：跑任务型的分析练习，确认人和 agent 能在 Ontology 里导航，并用它支持重要决策。（第 12 节）

## 3. 建模流程（归纳）

官方没有给流程图，但写明了顺序：*"Understand the domain, then design the object model, then map source data into that model."* 把四份文档按这个顺序排开，得到八步：

| 步骤 | 做什么 | 详见 |
|---|---|---|
| 1 定概念 | 和领域干系人一起列出真实世界的实体与关系，先不看源系统 schema | 1.1 |
| 2 定对象与属性 | 一个类型一个实体；逐列筛选；多字段值用 struct | 第 5 节 |
| 3 定关系 | 关系自带数据就用 object-backed link；两侧各起一个名字 | 第 6 节 |
| 4 抽象与复用 | 共性抽成接口；每个事实只存一处 | 1.2、1.4、第 5 节 |
| 5 定动作与逻辑 | 人的决策用 action，数据处理用 pipeline，事件响应用 automation，复杂实时逻辑用 function | 第 7、8 节 |
| 6 定安全 | 行级加列级，从最严开始再逐步放开 | 第 9 节 |
| 7 写文档 | 给每个元素写 description，说明含义与合法取值 | 第 4 节 |
| 8 验证 | 结构审查之后，用真实业务问题做练习 | 第 12 节 |

> [!warning] 顺序不能反
> 官方在两处点名了「从数据倒推」：「看着数据设计模型」是面向领域建模原则下的反模式，「从现有 Ontology 反推验证问题」是验证阶段的反模式，后者只能验证已覆盖的部分，会系统性地漏掉没进入设计的概念。

## 4. 命名规范

官方把命名列为 Ontology 质量上回报最高的投入之一，理由是名字在投入使用之后很难改。

### 4.1 约定

| 元素 | 约定 | 好例 | 反例 |
|---|---|---|---|
| 对象类型 | 单数、具体的名词，领域专家认得 | `Patient`、`WorkOrder`、`FlightSegment` | `Data`、`Item`、`Record` |
| 属性 | 简洁、自明，不编码类型信息或实现细节 | `age`、`status`、`lastInspectionDate` | `dtLastInspMod`、`nVAL01`、`fieldX` |
| Link | 从每个方向读都自然 | `department`（员工视角）、`employees`（部门视角） | `relatedItems`、`link1` |
| 日期 | 全库只用一种写法 | `createdDate`、`updatedDate`、`effectiveDate` | `createdDate` 与 `dateOfCreation` 混用 |
| 含糊词 | 限定到具体含义 | `monetaryValue`、`quantityOnHand`、`riskScore` | `value`、`quantity`、`score` |

- 动手之前先定约定：日期、状态、标识符、link 各用什么模式。之后跟随 Ontology 里已有的约定。
- 名字要请终端用户复核。建模者觉得清楚的名字，对使用者可能是含糊的；练习里观察用户搜什么词、期望找到什么关系。
- 给所有元素写 description，说明含义与合法取值。

### 4.2 平台规则

- 对象类型的 API 名：大写字母开头，只能含字母和数字，PascalCase，在所有对象类型中唯一，长度 1 到 100 个字符。
- 属性的 API 名：小写字母开头，只能含字母和数字，camelCase，在同一对象类型的所有属性中唯一，长度 1 到 100 个字符。
- 对象类型的 ID：小写字母、数字和连字符，字母开头，全局唯一。
- 保留字不能作 API 名：`ontology`、`object`、`property`、`link`、`relation`、`rid`、`primaryKey`、`typeId`、`ontologyObject`。
- link type 的 API 名按侧配置，规则见 6.2。
- 对象类型的 status 有三种取值：`active`、`experimental`、`deprecated`。

## 5. 对象、属性与接口

### 5.1 对象类型

- 一个对象类型只表示一种实体。God Object 的信号：大量属性经常为空；属性的含义随另一个属性的取值而变；看对象时要先问「这是哪一种 X」；业务规则要按「类型」写大量条件分支。
- 真实实体只有一个，就不要按源系统或部门各建一份。合并做法：定跨系统的主键 → 在 pipeline 里 join 各源数据 → 定冲突值的优先级（如职位以 HR 系统为准）→ 建一个对象类型背书合并后的数据集。
- 历史版本不要建成一堆对象或对象类型。一个实体一个对象放当前状态，变更历史放到关联的历史或修订对象类型，频繁变化的值用时序属性，审计用 backing dataset 或 edits history。
- 安全也不要靠拆类型实现：一个类型配好行级、列级策略，好过两个 schema 重复的类型。

### 5.2 属性：有意识地筛选

| 纳入 | 排除 |
|---|---|
| 业务标识（客户 ID、订单号） | Pipeline 元数据 |
| 人可读的属性（名称、描述） | 没有业务含义的内部系统 ID |
| 业务流程相关的日期 | 只对数据工程有意义的 timestamp |
| 过滤或动作需要的状态字段 | 调试 pipeline 用的审计列 |

- 逐列自问：「有人需要看、搜或按它过滤吗？」
- 技术元数据留在 backing dataset 里用于调试，不暴露成属性。必须保留但很少用的，用 visibility 隐藏。
- 给每个属性写清为什么存在、谁在用。

### 5.3 属性：每个事实只存一处

把关联对象的值复制到本对象上（反规范化）有风险：源头一变，所有副本都要更新。

| 值的类型 | 特征 | 该用 | 例子 |
|---|---|---|---|
| 预计算值 | 由同一对象上的属性算出，输入很少变，或只随 pipeline 入库而变 | Pipeline transform | `fullName` = `firstName` + `lastName` |
| 动态派生值 | 依赖关联对象，或会随 action、automation 等 Ontology 层操作而变 | Derived property | `directReportCount`，查询时数关联的 `Employee` |

- 一个值如果依赖 action 带来的变化，每个可能影响它的 action 都得顺手更新它，漏一个就错到被发现为止。
- 单次查询的对象数在约 1 万以下时可以放心用派生属性。超过约 1 万时派生属性可能带来延迟，反规范化可以是合理取舍，但必须是写进文档的决定，不能是默认做法。
- 反规范化要记录三件事：理由、事实来源、保持副本同步的更新策略。

### 5.4 Struct

多字段的值用 struct，不要拆成一群只靠命名前缀联系起来的属性。

| 场景 | 例子 |
|---|---|
| 多字段值 | 地址（街道、城市、州、邮编）、坐标（经纬度、海拔） |
| 带元数据的值 | AI 生成的结果，连同置信度、来源引用和推理过程 |
| 多值且要挑一个主值 | 多个电话号码，按规则选出主要号码 |

要点：指定 main field，让 struct 在大多数场合表现得像普通属性；多值时用 reducer 选出最相关的一个；把来源、置信度、时间戳和主值放在一起。

### 5.5 接口

接口是实现「不要重复」和「对扩展开放」的主要工具：它定义一组共享的形状（属性、link、动作），多个对象类型可以实现它，工作流就可以面向接口而不是面向具体类型。

| 场景 | 例子 |
|---|---|
| 多个类型有共同属性 | `Inspectable` 带 `lastInspectionDate` 和 `inspectionStatus`，由 `Vehicle`、`Equipment`、`Facility` 实现 |
| 共享工作流 | 面向 `SchedulableResource` 的排程流程，对体育馆、会议室、车辆通用 |
| 分类分组 | `MilitaryAsset` 由 `Aircraft`、`Vessel`、`GroundVehicle` 实现 |
| 多层抽象 | `SchedulableResource` 继承 `Trackable` |

平台对接口的支持并不处处齐全。官方的态度是**先搭架子，日后再合并**：接口被支持的地方直接面向它构建；暂时不支持的地方先按类型各复制一份工作流，这并不比不用接口更费事，却给日后的整合留好了路。

### 5.6 平台规则

- **主键**：每个对象的取值必须唯一，并且应当是确定的。主键随构建变化，edits 会丢失、link 会消失，所以不要用行号或随机键；指定主键之前先查重。Geopoint、Geoshapes、数组、时序属性和实数类型不能作主键。
- **主键重复的后果**：OSv2 下 pipeline 构建直接失败；OSv1 下更新显示成功，但可能引起意外变化。
- **不绑数据源的对象类型**：所有属性都由 action 填充时，可以不绑数据源建类型。仍然需要主键；要放进 project 以使用项目权限模型；要配对象安全策略，决定谁能看 action 创建出来的对象。OSv1 不支持这种方式。
- **数据源**：backing datasource 不能含 MapType 或 StructType 类型的列；一个数据源只能背书一个对象类型。
- **数据不合规的后果**：批数据源的违规会让索引任务失败；流数据源的违规记录会被丢弃。
- **必填**：required 属性必须有值。检查发生在数据源被索引进 Object Storage 时，backing 列上有 null 会导致重建索引失败；action 往 required 属性写 null，action 会执行失败。
- **值类型**：value type 是字段类型外加元数据和约束的语义包装，约束类型有 Enum、Range、Regex、RID、UUID、Uniqueness、Nested。约束在 Builder pipeline 和 Ontology 中都会强制执行。value type 只能在定义它的 space 内使用。
- **规模上限**：单个对象最大 50 MB；字符串属性 10 MB；数组属性最多 100,000 个元素且合计 10 MB。超限会让索引任务失败。
- **其它约束**：数组元素不能为 null；不支持嵌套数组；struct 不能嵌套，字段也不能是数组；不允许 NaN 或正负无穷。
- **派生属性**：最多沿 link 遍历三跳，每多一跳都会降低查询性能；链路上任一 link 能到达多个对象时必须选聚合，聚合条数默认 10、最多 100。派生属性不能引用另一个派生属性。主键、必填属性、值类型、显示格式以及用 OSv1 索引的对象类型上另有限制。

## 6. Link（关系）

### 6.1 设计规范

- **每个 link type 都要回答一个明确的领域问题**：这个病人去了哪家医院？这个员工属于哪个团队？这张工单用了哪台设备？
- **只因为两张表共享外键而存在的 link 不要建**，它只会给 Ontology 增加噪声。
- **关系自带数据时用 object-backed link type**：

| 类型 | 什么时候用 | 例子 |
|---|---|---|
| 直接 link | 关系有意义，但自身不带元数据 | `Employee` → `Department` |
| Object-backed link | 关系自带元数据：日期、角色、状态、分配比例 | `Employee` → `VentureStaffing` → `Venture`，中间对象带 `role`、`startDate`、`allocation` |

- 把关系属性放在端点对象上（如 `Employee.ventureRole`），在实体参与多个关系时会变得含糊。
- 工作流可以按需要暴露两种视图：只要直接连线的用直接关系，要元数据的走中间对象。
- **命名从两个方向读起来都要自然**：`Employee` 到 `Department` 的 link，从员工看是 `department`，从部门看是 `employees`。

更细的选型（三种背书方式、关系对象的判断条件、创建顺序、产线与 BOM 两个案例）见 [[Ontology/02-资源模型/关系建模：Link、关系对象与 Object-backed Link|关系建模]]。

### 6.2 平台规则

- **定义**：link type 是两个对象类型之间关系的 schema 定义，link 是这个关系在两个对象之间的一个实例。一个 link type 恰好有两侧，两侧是一起配置的，所以可以双向遍历，不用为反方向另建 link type。
- **两侧各有一套名字**：display name、复数 display name、API name 都按侧配置。API 名供代码遍历使用，例如 `Aircraft` 一侧的 API 名是 `assignedAircraft`，`Flight.assignedAircraft.get()` 返回与这些 `Flight` 关联的 `Aircraft`。
- **API 名**：小写字母开头，只能含字母和数字，长度 1 到 100 个字符，需 NFKC 规范化，不能是保留字，并且在同一对象类型关联的所有 link type 中唯一。
- **基数**：基数告诉应用，每个对象类型上有一个还是多个对象。一对一只是意图的声明，平台不强制。非多对多的 link type，创建时要求其中一侧的 key 映射到该对象类型的主键，以保证「一」侧唯一。
- **数据来源有三种**：外键属性，支持一对一和一对多；join table 数据集，用于多对多；背书的对象类型，用于多对一，也就是 object-backed link。
- **外键**：是本对象类型上的一个属性，存的是另一个对象类型的主键值。外键与被链接对象类型的主键匹配、且两边的属性类型一致时，会被自动识别。
- **join table 数据集**：要含有与两侧主键匹配的列，一列只能映射到一个主键。
- **类型必须匹配**：主键属性的类型与数据源里被映射列的类型不一致时，保存会报错。
- **可编辑性**：要让用户能编辑或写回 link type，基数必须是多对多，这需要一个 backing datasource。
- **Object-backed link**：在多对一 link type 的基础上扩展，把对象类型作为 link 的存储方式，可以在 link 上附带元数据，并支持受限视图。目前可以在 Object Explorer、Vertex、Workshop 里查看。
- **自关联**：同一类型的两个对象之间也可以建 link，例如 `Employee` 与它自身之间的 `Direct Report ↔ Manager`。
- **跨 Ontology**：不支持在不同 Ontology 的对象类型之间建 link，这种情况官方建议考虑 shared Ontology。
- **数据源不能复用**：一个数据源只能背书一个 link type，否则报 `Phonograph2:DatasetAndBranchAlreadyRegistered`。
- **改动限制**：active 状态的 link type 不能删除，也不能改 API 名。
- **有破坏性的改动**：以下四种改动保存时会注销并重新注册（或删除）link type 的 backing datasource：更换多对多 link type 的数据源、改基数、改外键、删除 link type。数据源从 Object Storage v1 注销后，上面的编辑历史会被删除，writeback 数据集之后的构建也会失败。只有换成 schema 相同的新数据源，key 才会自动重新映射。
- **接口上的 link 约束**（interface link type constraint）：定义所有实现该接口的对象类型共有的一种对象间关系。约束指定三样：link 的目标类型（接口或对象类型）、基数（一对一或一对多）、是否必需。标为必需时，所有实现该接口的对象类型都必须有一条满足约束的 link。两个抽象对象类型之间的关系，目标选接口；关系是具体的、并且要靠约束来强制其特异性时，目标选对象类型。接口页面的支持程度表里写着 *"Support for interface link types is in development."*，采用前先在目标环境确认。

## 7. Action

### 7.1 设计规范

- **Action 表示业务操作，不表示数据库更新。** Action Sprawl 的信号：一个对象类型上有超过 10 个 action type；多个 action 总是按固定顺序执行；名字读起来像 `Set [Property]`、`Update [Property]`；用户抱怨完成一件事步骤太多。
- 把相关的属性变更打包进一个 action，用参数承接可选字段，用业务操作命名：`Transfer Employee`、`Approve Purchase Order`、`Escalate Support Ticket`。
- 业务约束用 action 的规则和校验逻辑在 action 内部强制。

### 7.2 选对工具

| 工具 | 适合 | 不适合 |
|---|---|---|
| Action type | 人的决策；用户发起的、对一两个对象的编辑；需要立即生效的输入驱动变更 | 批量计算、定时更新、无人参与的事件响应 |
| Pipeline（批） | 批处理、聚合、清洗、补全、按计划或数据到达时预计算派生值 | 对单个对象变化的实时响应；需要人工输入的逻辑 |
| Pipeline（流） | 持续低延迟处理，结果要随源数据到达保持最新 | 批就够用的低频更新；需要人工输入；响应 Ontology 层事件 |
| Automation | 对 Ontology 变化的事件响应（对象创建、属性更新、定时触发）；无人参与地编排 action 或通知 | 重数据处理；复杂多数据集 join；需要人的判断 |
| Function | 跨多个对象的复杂实时计算；校验逻辑；依赖 Ontology 实时状态、无法预计算的派生值 | pipeline 里一行表达式就能算的简单派生；大数据集批处理 |
| Schedule | 周期性 pipeline 构建；按时间或事件编排数据刷新 | 实时响应单个对象级的变化 |

动手之前先问三句：建 action 之前问「这需要人的判断或用户输入吗」，不需要就归 pipeline 或 automation；往 pipeline 里加逻辑之前问「这是数据转换还是运营流程」；写函数之前问「这能在上游预计算吗」。

### 7.3 平台规则

- **事务性**：一次 action 是一个事务，对 Ontology 的 edits 以全有或全无的批次应用。原子性不覆盖通知、webhook 这些副作用。
- **并发**：两个 action 并发写同一个对象，即使写的是不同属性，也会有一个以冲突错误失败，整笔 edit 被丢弃。只被读取的对象不参与冲突检测，所以 snapshot isolation 发现不了读写冲突。
- **重试**：失败的 action 会从头重新执行，最多尝试五次。重试时外部调用可能被重复执行，比如已经成功的预订被再建一次。
- **隔离级别**：Legacy、Snapshot isolation、Read committed 三种。使用批量写入的新 action type 默认是 snapshot isolation，官方建议没有特别理由就用它。使用 staged writes 的 action type 目前只支持 legacy 模式。
- **规则的种类**：创建对象、修改对象、删除对象、创建 link、删除 link（多对多）、Function rule。
- **规则的顺序约束**：对象不能在创建或修改之前被删除，也不能在创建之前被修改；一次表单提交里同一个对象不能创建两次；规则的顺序会影响最终的对象 edit。配置了 Function rule，就不能再配置其它规则。
- **外键型 link**：要通过修改对象规则显式改动外键属性，不走创建或删除 link。
- **参数**：参数是 action 的输入，可以用 value type 约束，以便跨 Foundry 复用校验规则。默认值用于预填表单，只能取输入列表里排在自己上方的对象引用参数的属性。
- **Submission criteria**（旧称 validations）：决定 action 能否提交的条件，全部满足才能提交。不满足时的失败消息会在 Object Explorer、Workshop、Quiver 里显示给用户。附件和对象集类型的参数不能用于 submission criteria。
- **副作用**：只有通知和 webhook 两类。webhook 在其它规则求值之后执行，副作用可能在成功消息显示之后才发生。通知的任一收件人缺少所需权限时，action 报错，既不改数据也不发通知。
- **接口上的 action**：不能与函数一起使用；尚不支持 action log；submission criteria 对实现该接口的所有对象类型统一生效。
- **主键**：任何 action 都不能修改主键。
- **规模上限**（单次提交）：可编辑的对象类型不超过 50 个，对象不超过 10,000 个。原始类型列表参数不超过 10,000 个元素，对象引用列表参数不超过 1,000 个。批量调用不超过 10,000 次，函数支持且未配置批量执行时是 20 次。单个对象的 edit 大小上限是 32KB（OSv1）或 3MB（OSv2）。通知收件人不超过 500 人，通知内容由函数渲染时是 50 人。
- **不支持的属性类型**：Mandatory control 的单值形式，以及 media reference、time series reference、vector、geotemporal series reference 的数组形式。
- **Action log**：只记录成功的提交，不记录失败。在 action type 之外做的 edits 不产生 action log 对象。
- **权限**：对象类型或 link type 由数据集背书时，用户还需要该 writeback 数据集的编辑权限。因此用户可能创建出自己看不到的对象。

## 8. Function

### 8.1 设计规范

- Function 用于三件事：跨多个对象的复杂实时计算、校验逻辑、依赖 Ontology 实时状态而无法预计算的派生值。
- 能在 pipeline 里预计算的就别写函数。官方的反例是用函数列算 `fullName` = `firstName` + `lastName`，多出运行时开销和一个要维护的代码仓库，而 pipeline 里一个表达式就够。
- 校验不通过时抛 `UserFacingError`，让用户看到具体消息。消息要说清哪里错了、应该改什么。

### 8.2 平台规则

- **写回的唯一途径是被 action 调用。** 直接运行一个会返回 edits 的函数不会更新对象，所以在 Authoring 的函数助手里可以放心运行来验证结果。
- **Automation 不会应用 edits。** 被 automation 当作 effect 使用的函数，它返回的 edits 不会被应用；要在 automation 里写回，改用 function-backed action。
- **edits 的生效时机**：对对象和 link 的修改在函数执行结束之后才传播到 object set API。函数内依赖搜索或聚合的逻辑用的是旧数据，需要自己处理。
- **声明要编辑的实体**：TypeScript 函数必须用 `Edits` 类型显式声明；Python 函数里的对象默认只读，需要 `@function(edits=[...])` 装饰器和显式的 `list[OntologyEdit]` 返回类型。已有对象的主键不能更新。
- **双重限制**：function-backed action 同时受 action type 的限制和函数执行的限制。
- **权限**：执行函数的用户需要对该函数发布所在仓库有 Viewer 角色；能加载哪些对象由最终用户的权限决定。
- **版本**：版本号由发布者选择，创建后不可变。不向后兼容的变更应升主版本，因为稳定版本可能被下游生产应用直接消费。

## 9. 安全设计

- 用领域语言表达安全，让人看一眼配置就明白保护了什么、为什么。
- **行级与列级组合**，得到单元格级的访问控制：

| 层 | 控制什么 | 例子 |
|---|---|---|
| 行级 | 用户能看哪些对象 | VIP 病人仅限高级别员工 |
| 列级 | 在可见对象上能看哪些属性 | 临床笔记仅限护理团队 |
| 单元格级 | 两者的交集 | VIP 病人的临床笔记仅限高级别护理团队 |

- **从严开始，再逐步放开**。先全开再收紧，会在收紧完成之前暴露敏感数据。
- **安全边界对齐领域边界**，用 Ontology 的关系和安全策略表达，而不是在应用代码里做临时过滤。
- **不要为了安全复制对象类型**，否则给一个类型加了属性，很容易忘记给另一个加。
- **新增 link、类型、属性时复查访问控制**，确认没有破坏原有受限数据的保护。

## 10. 八个反模式

| 反模式 | 表现 | 解法 |
|---|---|---|
| System Silos | 每个源系统各建一套对象类型 | 在 pipeline 里合并数据，建统一的对象类型 |
| The Kitchen Sink | 把技术性的列也留作属性 | 有意识地筛选，排除 ETL 元数据 |
| Department Silos | 每个部门各建一版共享实体 | 建共享对象类型，部门特有的数据放属性和 link 上 |
| The God Object | 一个对象类型表示多种实体 | 拆成不同对象类型，共性用接口 |
| The Golden Hammer | 什么问题都用同一个工具解决 | 按任务选工具，见 7.2 |
| Action Sprawl | 大量只改一个属性的 action | 围绕业务操作设计 action，把相关变更打包 |
| The Time Machine | 把历史版本建成单独的对象或对象类型 | 一个实体一个对象，历史放关联对象、时序属性或 edits history |
| The Misnomer | 名字含糊、笼统或有误导 | 用具体、自解释的名字；限定含糊的属性；按关系给 link 命名 |

## 11. 原则不是法律

官方的原话是这几条原则是向导，不是法律。现实里的工期、遗留系统、平台支持不完整、用户水平，都让理想设计难以一步到位。

| 准则 | 含义 |
|---|---|
| 引导好设计，但别当拦路石 | 工期紧就先做一个合理的版本，留好改进的路 |
| 把取舍说清楚 | 推荐捷径时，讲明牺牲了什么、什么时候会出问题 |
| 小步改进优于推倒重来 | 一个略有不完美但已在用的 Ontology，好过一个还在设计中的完美 Ontology |
| 守住关键的不变量 | 命名质量、语义清晰、安全设计很难事后补救；要省就省实现细节 |

官方的收尾一句是：Ontology 是驱动组织的软件，要像对待生产代码库一样对待它，但把业务价值放在完美之前。

## 12. 如何检查模型建对了

检查分三层：**结构审查**（对着模型就能查，成本低）、**任务型验证**（用真实业务问题做练习，官方认定的验收方式）、**平台自带的检查**（查定义是否合法、数据是否合规、变更是否安全）。平台检查不了语义是否合理，更检查不了模型是否好用。

怎么用：

1. 建模者或评审会先过 12.1 的结构审查。全过只说明结构自洽，**不保证可用**。官方的结论是：*"Structural correctness does not guarantee operational usability."*
2. 12.2 起的任务型验证必须有没参与建模的人参加，builder 一个人验证不了设计。
3. 每条不通过都记下现象、走过的路径、耗时，按 12.4 的表反查原因。同一个对象类型或关系上**反复**出现困惑才算系统性问题，单次失败可能只是边缘案例。
4. 先修影响多个问题、或卡住高价值流程的项。改完用一部分老问题测改进，再引入没见过的问题测泛化。

官方在 Validation 页面总结了五条经验：真实业务问题是最好的验收测试；新用户提供关键证据；答题时间是设计信号；人和 agent 暴露的弱点不同；builder 往往能凭记忆绕开这些弱点，但 builder 一个人验证不了设计。

> [!note] 口径
> 12.1 的条目是把官方设计文档里的原则、反模式信号和各元素的平台规则改写成可打勾的问题，属于本库归纳。12.2 到 12.8 是官方 Validation 页面的做法，12.9 是平台文档里分散在各页的检查手段，12.10 是把三层串起来的归纳。

### 12.1 结构审查

结构审查能判断对象类型是不是连贯的实体、link 的基数是否合理、多个类型是否应当共享接口。它判断不了「只带着一个业务问题接近 Ontology 是什么体验」。

#### 对象类型

- [ ] 每个对象类型对应领域专家认可的一个真实实体或事件，不是某张表、某个 API 响应
- [ ] 一行源数据里含多个实体时，已拆成多个对象类型
- [ ] 「实体」和「关于实体的观测或事件」是分开的类型
- [ ] 同一个现实实体只有一个权威对象类型，没有按源系统或部门各建一份
- [ ] 没有大量属性长期为空、属性含义随类别漂移的「万能类型」
- [ ] 历史版本没有建成重复对象，也没有按年份另建对象类型
- [ ] 没有为了安全而复制的对象类型（Public X 与 Restricted X）
- [ ] 只服务技术流程的类型已设为 hidden

#### 属性

- [ ] 每个属性都能说明谁会用它来看、搜或过滤
- [ ] 没有 pipeline 元数据、没有业务含义的内部 ID、只对数据工程有意义的 timestamp
- [ ] 同一个事实只存一处，没有靠复制维持的副本；确有反规范化的，记录了理由、事实来源和同步策略
- [ ] 预计算值放在 pipeline；依赖关联对象或 action 结果的值用派生属性；没有手工维护的计数
- [ ] 多字段值（地址、带置信度的 AI 输出）用了 struct，并指定了 main field
- [ ] 日期命名全库一致

#### Link

- [ ] 每个 link 都能用一句领域话说出它回答的问题
- [ ] 没有仅因两张表共享外键而存在的 link
- [ ] 关系自带数据（日期、角色、状态、数量、顺序）的，已用 object-backed link 或关系对象承载
- [ ] link 两侧的名称从各自方向读都自然
- [ ] 基数与数据一致。平台不强制一对一，声明成一对一的 link 要自己查数据里有没有一对多
- [ ] 需要用户编辑或写回的 link，基数是多对多并配了 backing datasource
- [ ] 一个数据源只背书一个 link type；映射到主键的列与主键属性类型一致
- [ ] 没有跨 Ontology 的 link；接口上标为必需的 link 约束，每个实现类型都满足
- [ ] link 能支撑从组织级一路下钻到细节的调查，中间不断链

关系粒度的细查（关系对象、object-backed link 的判断条件与创建顺序）另见 [[Ontology/02-资源模型/关系建模：Link、关系对象与 Object-backed Link|关系建模]] 里的小清单。

#### 接口与复用

- [ ] 形状相同的多个类型，已评估合并或抽接口
- [ ] 接口围绕能力或分类设计，没有为组合能力而造的中间类型
- [ ] 同一段派生逻辑或动作逻辑没有复制到多个类型上
- [ ] 新需求通过扩展接入（新的关联类型、新的接口实现），没有改动核心类型

#### Action

- [ ] 每个 action 对应一个业务操作，名字是动词加业务对象
- [ ] 没有单属性 action 堆积。官方给的信号：单个对象类型上超过 10 个 action type，或名字读起来像 `Set [Property]`
- [ ] 相关变更被打包在同一个 action 里，可选字段用参数承接
- [ ] 不需要人判断的变更没有做成 action，而是在 pipeline 或 automation 里
- [ ] 业务约束由 action 的规则和校验强制，不只靠应用层表单

#### Function

- [ ] 只用于复杂实时计算、校验逻辑、依赖 Ontology 实时状态的派生值
- [ ] 能在 pipeline 里预计算的计算没有写成函数
- [ ] 校验不通过时，函数会向用户返回可读的错误
- [ ] 依赖的类型或接口变更后，函数仍然兼容

#### 命名

约定和好例、反例见第 4 节，这里只列要打勾的项：

- [ ] 对象类型、属性、link 都写了 description，说明含义与合法取值
- [ ] 用户经常问「这个属性什么意思」或「这是哪一种 X」的地方，已改名或补描述
- [ ] 名称请终端用户复核过，而不只是建模者自己觉得清楚

#### 安全

- [ ] 行级与列级策略组合使用，没有靠拆对象类型或应用层过滤来实现
- [ ] 默认最小权限，是逐步放开，而不是先全开再收紧
- [ ] 安全边界与领域边界一致（区域经理看本区域，护理团队看自己的病人）
- [ ] 新增的 link、类型、属性没有放大受限数据的访问面

### 12.2 任务型验证：出题

12.2 到 12.8 是任务型验证的做法。Palantir 内部的做法是：给团队一批从未见过的业务问题，从简单计数到多步调查；参与者只能用通用分析应用，不能用为任务定制的工作流或仪表板。

- 不要从现有 Ontology 反推问题。那样只能验证已覆盖的部分，会系统性地漏掉没进入设计的概念。
- 题目来自组织的运营节奏。官方给的五个来源问题：
  1. 领导反复问团队什么？
  2. 团队做决策前彼此需要什么信息？
  3. 哪项调查依赖某位知道所有信息位置的资深人员？
  4. 哪些重复报表之所以存在，是因为底层答案难以拼装？
  5. 用户希望不找技术团队就能拿到什么信息？
- 最好的问题既常见又有后果：反复出现的决策，真实的约束，延误或出错有实际代价。
- 调查的起点是运营状况（产量下降、发货延迟、库存丢失），不是 schema 图。
- 每道题走三段：建立局面（该关注哪个客户、设施、资产、组合）→ 追溯因素（沿关系查到订单、事件、物料、观测）→ 评估影响（还影响什么、危及什么、能在哪干预）。
- 重要问题在 Ontology 里表达不出来时，保留这道题，把失败本身当结果，去查缺的是概念、关系还是业务逻辑。

### 12.3 任务型验证：练习设计与记录

| 决定 | 官方做法 | 原因 |
|---|---|---|
| 工具 | 只用通用分析应用（Insight、Contour、Quiver），排除定制的 Workshop 应用和 AI 辅助 | 定制应用可以给出优秀的流程，却说明不了模型本身好不好 |
| 参与者 | 至少有未参与建模的领域专家，最好再有新用户 | 测的是名称、描述、关系能不能自己把意思讲清楚 |
| 个人还是团队 | 先各自无协助作答，再允许辅导；团队形式让最不熟悉 Ontology 的人操作 | 避免集体的专长掩盖个人的困惑 |

练习测的是 Ontology 替参与者完成了多少工作。观察记录和答案同样有价值。

每道题记下：是否答对、耗时、在哪里犹豫、搜了哪些词、试了哪些对象类型和 link、是否需要协助。**路径比答案更有信息量**。用户卡住时问一句「你期望在这里找到什么」，往往能直接暴露缺的 alias、没写清的描述，或者领域里有而模型里没有的关系。

### 12.4 任务型验证：看到什么，查什么

| 观察 | 该查什么 |
|---|---|
| 用户找不到起始对象类型 | 名称不清、alias 不足、可见类型过多、缺描述（反模式 The Misnomer） |
| 同一概念，不同用户选了不同对象类型 | 概念重复、重叠或区分不足（反模式 Department Silos） |
| 用户无法在相关概念之间移动 | link 缺失、命名错、方向错或不可用 |
| 用户导出数据或手工 join | 缺有意义的关系，或缺可复用的分析概念 |
| 不同合理路径得出不同答案 | 细节层级不清（order、order line、shipment），或身份、单位、日期、聚合逻辑含糊 |
| 只有构建者或深度技术用户能答出 | 源系统术语、隐藏约定、文档不足（反模式 System Silos） |
| 合理路径一直很慢 | 查询、索引、数据量，或建模带来的性能约束 |
| 没有任何合理路径能答出 | 缺数据、领域覆盖缺口，或不支持的分析操作 |

排查时先判断约束在哪一层：模型、底层数据、权限、分析应用，还是用户培训。要区分「模型问题」和「知识问题」，把人拿掉，用同样的问题再跑一遍（见 12.5）。

### 12.5 任务型验证：人和 agent 对比

人的 drill 结束后，把同样的问题交给 agent（官方提到 AIP Analyst、AI FDE），只给问题和 Ontology 访问权限，不给人的路径。

| 人 | Agent | 结论 |
|---|---|---|
| 成功 | 成功 | 模型为这个问题提供了可发现、可表达的路径 |
| 困难 | 成功 | 查面向人的名称、alias、描述、默认视图；或者任务天然适合自动化分析 |
| 成功 | 困难 | 有人凭经验补上了、但 Ontology 没有显式化的业务逻辑或领域知识 |
| 困难 | 困难 | 缺数据、link、语义，或可复用的业务逻辑 |

只用 agent 测不能替代用人的测试，它测的是另一件事：agent 能不能不靠团队没写下来的知识做推理。如果人能答对只是因为熟悉业务，这部分知识就难以自动化，也难以传承。

### 12.6 任务型验证：两种练习形式

两种互补：竞答测广度，下钻测深度。

**Quiz 式竞答**

1. 题目事先保密。团队可以熟悉 Ontology，但不能预演特定分析。
2. 难题给高分：低分题是直接查找、计数、单对象调查；高分题是跨多个对象类型和 link 的多步分析。
3. 每队指定一人操作应用，提名「最不熟悉 Ontology 的参与者」，其他人可以辅导。
4. 只允许通用分析应用。
5. 必须演示推理过程。第一个给出答案并向裁判展示分析路径的队伍得分，不接受没有依据的数字。

**限时下钻**

1. 构建一条前后依赖的问题序列，每题依赖上一题的答案或上下文。
2. 从组织级视图一路下钻到细粒度，测 link 能否支撑跨层级、跨领域的调查。
3. 记录总完成时间。最快的队伍获胜，但每队的时间和路径都是设计证据。

竞赛是可选的，价值在于制造紧迫感和专注，不在排名。

### 12.7 任务型验证：示例题

官方为七个领域各写了 5–6 道题，都是从总到细。摘四个领域的完整链条：

- **制造**：今年订货量最大的客户 → 占其订单量最大份额的产品 → 生产该产品的工单 → 工单所需组件（含多级 BOM）→ 哪些制造地点缺这些组件 → 哪个供应商的延误危及最多已排产的工单
- **医疗**：本季预约取消率最高的设施 → 贡献最大的专科 → 占取消最多的预约类型 → 主要取消原因 → 哪些设施有能力重新安排 → 多少即将到来的预约仍有取消风险
- **物流**：本月延迟交付最多的区域 → 贡献最大的配送中心 → 占最大份额的客户订单 → 履行这些订单的货运 → 贡献延误最多的路线段或处理事件 → 即将到来、走相同路线或相同瓶颈的交付
- **金融**：集中度风险最高的组合 → 贡献最大的行业 → 对应的发行方和仓位 → 增加敞口的近期交易 → 相关风险事件 → 哪些拟议交易会超出组合的风险限额

另外三个领域是传感分析、国防情报、国防作战，原页各有一条同结构的链条。

### 12.8 任务型验证：怎么判定

- 单次失败可能是边缘案例；**同一个对象类型或关系上反复出现困惑**，才是系统性设计问题的证据。
- 「一整套想要的对象类型」和「一位最终能拼出答案的专家」，都不能证明 Ontology 合格。人和 agent 要能反复从重要问题走到可信答案，而且路径反映组织的真实运作方式。
- 验证是持续进行的。起步只需要三样东西：一小批重要问题、几位没参与建模的代表性参与者、一个通用分析应用，外加一名记录准确性、时间、困惑和协助情况的引导员。问题集会逐渐演变成 Ontology 的评估套件，用来评估新增的对象类型、link、数据源和业务逻辑。

### 12.9 平台自带的检查

平台能查的是「定义是否合法、数据是否合规、变更是否安全」，查不了「模型是否好用」。

| 手段 | 能查什么 | 查不了什么 |
|---|---|---|
| Ontology Manager 保存时的校验 | 保存前打开 Review edits 对话框，看 Errors 和 Warnings 两个标签：error 不处理就不能保存，warning 不阻止保存。可能破坏应用的编辑要输入实体名确认 | 语义是否合理 |
| 分支上索引对象类型 | 在分支里给对象类型建索引，不动 main 就能用真实数据预览和测试 | 使用体验 |
| Proposal 评审与合并检查 | proposal 类似 pull request，由评审人逐项批准或驳回；创建时自动跑合并检查，冲突可以逐个资源选择用 main 还是当前分支 | 设计取舍 |
| 索引期的强制约束 | 必填属性为 null、主键重复、数据超限，都会让索引失败 | 业务规则 |
| 值类型约束 | 给属性或 action 参数配 value type，Enum、Range、Regex 等约束在 pipeline 和 Ontology 中强制执行 | 取值之外的逻辑 |
| Health checks | 数据集等资源的状态、时间、大小、内容和 schema | 对象类型的语义 |

- 保存按钮变灰，要么是有 error，要么是别人已经先保存过。后一种情况用 Update 合并对方的改动。错误名以 `OntologyMetadata:` 或 `Phonograph2:` 开头，可以拿去文档里查有没有对应的处理办法。
- 开了 writeback 的对象类型，编辑时要格外小心别删掉编辑历史。
- 评审人默认必须是底层资源的 editor 或 owner。
- 没有找到官方的「模型正确性」一键检查或成熟度评估页面，最接近的是设计验证的演练，也就是 12.2 到 12.8。Object Monitors 已进入 sunset 阶段，官方建议迁移到 Automate。

### 12.10 把一个模型走查一遍的顺序（归纳）

1. 在分支上改，对着 12.1 过一遍结构审查。
2. 保存前清掉 error，逐条看 warning。
3. 在分支上索引对象类型，用真实数据预览：对象数量对不对，标题属性是否可读，必填属性有没有 null，主键有没有重复。
4. 提 proposal，请资源的 owner 或 editor 评审。
5. 做 12.2 到 12.8 的任务型验证。前四步全过，也只说明结构自洽。

## 与本库其它笔记的关系

- [[Ontology/02-资源模型/Ontology 资源模型|Ontology 资源模型]]：对象、属性、link、接口、共享属性的基本概念。
- [[Ontology/02-资源模型/关系建模：Link、关系对象与 Object-backed Link|关系建模]]：关系建模的深入案例，本文 6.1 的展开，也包含 12.1 里 Link 部分的细查。
- [[Ontology/03-动作与函数/Actions、Functions 与写回机制|Actions、Functions 与写回机制]]：为什么需要 action、action log、与 AI agent 的关系。
- [[Ontology/04-安全治理/安全治理与权限|安全治理与权限]]：第 9 节的配置细节。
- [[Ontology/07-能力全景/Palantir Ontology 能力全景|Palantir Ontology 能力全景]]：按十个能力域看平台提供了什么，其中 A9、J2 提到的四份设计文档就是本文的出处。
- [[Ontology/07-能力全景/Ontology 能力核对清单|Ontology 能力核对清单]]：评的是平台能力有没有；本文第 12 节评的是一个具体模型建得对不对。

## 待核实

- [ ] Submission criteria 在客户端还是服务端执行，文档没有明说
- [ ] Webhook 副作用失败时，action 的编辑是否回滚，文档没有明说
- [ ] 「超过 10 个 action type」是官方给的经验信号，是否应随对象类型的复杂度调整
- [ ] 对象类型和属性的 API 名在创建之后能否修改，没有找到明确说明。link type 已查到：active 状态下不能改
- [ ] 对象类型数量、属性数量有没有平台上限，没有找到专门页面
- [ ] 同一对对象类型之间能建几个 link type、有没有上限，文档没有明确条款
- [ ] Health checks 能否直接监控对象类型的数据质量，目前文档只写了数据集等资源

## 参考资料

设计文档（Ontology building 分区）：

- [Ontology design: Best practices](https://www.palantir.com/docs/foundry/ontology/ontology-best-practices/)
- [Ontology design: Structural guidance](https://www.palantir.com/docs/foundry/ontology/ontology-structural-guidance/)
- [Ontology design: Anti-patterns](https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns/)
- [Ontology design: Validation](https://www.palantir.com/docs/foundry/ontology/ontology-design-validation/)

对象与属性（平台规则）：

- [Create an object type](https://www.palantir.com/docs/foundry/object-link-types/create-object-type/)
- [Object type metadata](https://www.palantir.com/docs/foundry/object-link-types/object-type-metadata/)
- [Required properties](https://www.palantir.com/docs/foundry/object-link-types/required-properties/)
- [Value types overview](https://www.palantir.com/docs/foundry/object-link-types/value-types-overview/)
- [Data restrictions](https://www.palantir.com/docs/foundry/object-indexing/data-restrictions/)

Link（平台规则）：

- [Link types overview](https://www.palantir.com/docs/foundry/object-link-types/link-types-overview/)
- [Create a link type](https://www.palantir.com/docs/foundry/object-link-types/create-link-type/)
- [Edit link types](https://www.palantir.com/docs/foundry/object-link-types/edit-link-types/)
- [Link type metadata](https://www.palantir.com/docs/foundry/object-link-types/link-type-metadata/)
- [Interface link types](https://www.palantir.com/docs/foundry/interfaces/interface-link-types-overview/)
- [Interfaces（含各服务的支持程度）](https://www.palantir.com/docs/foundry/interfaces/interface-overview/)

Action 与 Function（平台规则）：

- [Action types overview](https://www.palantir.com/docs/foundry/action-types/overview/)
- [Consistency guarantees](https://www.palantir.com/docs/foundry/action-types/consistency-guarantees/)
- [Rules](https://www.palantir.com/docs/foundry/action-types/rules/)
- [Submission criteria](https://www.palantir.com/docs/foundry/action-types/submission-criteria/)
- [Scale and property limits](https://www.palantir.com/docs/foundry/action-types/scale-property-limits/)
- [Actions on interfaces](https://www.palantir.com/docs/foundry/action-types/actions-on-interfaces/)
- [Ontology edits（Functions）](https://www.palantir.com/docs/foundry/functions/edits-overview/)
- [User-facing errors](https://www.palantir.com/docs/foundry/functions/user-facing-error/)
- [Function versioning](https://www.palantir.com/docs/foundry/functions/functions-versioning/)

平台检查手段：

- [Save changes（Ontology Manager）](https://www.palantir.com/docs/foundry/ontology-manager/save-changes/)
- [Branching the Ontology](https://www.palantir.com/docs/foundry/ontologies/branching-ontology/)
- [Review Ontology proposals](https://www.palantir.com/docs/foundry/ontologies/review-ontology-proposals/)
- [Health checks](https://www.palantir.com/docs/foundry/health-checks/overview/)
