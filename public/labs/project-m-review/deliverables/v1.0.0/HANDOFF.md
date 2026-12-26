# Project M OpenLLMWiki · v1.0.0 统一交付交接总览手册（产品战略精要 + 工程技术精要 + 全仓可点击资产清点）

- *交付版本*：`v1.0.0`（对应 Spec-Kit 特性 `001-project-m-interview-wiki`；封版后目录锁定只读，下一轮迭代路由至 `deliverables/v1.1.0/`）
- *单文件离线交互工作台*：[workbench.html](./workbench.html)（`278,874 B` · `4,062` 行 · `28,808` 纯中文字 · 零外部 CDN 依赖，经无头 Playwright `5/5 PASS` 验证桌面 `1440×900` 与移动 `390×844` 零溢出）
- *分册深度手册、终审与提案*：[PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md)（可读性优先产品、4P、全球 SDL 与面试决策手册） · [TECHNICAL_MANUAL.md](./TECHNICAL_MANUAL.md)（OpenLLMWiki 架构、UE4-to-SDL 受控 RSI 与复现验机手册） · [COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)（三席异构模型两轮对抗盲审 `3/3 PASS` 终审收敛账本） · [WORKING_TRIAL_PROPOSAL_CANDIDATE.md](./WORKING_TRIAL_PROPOSAL_CANDIDATE.md)（面向工程负责人D的 14 天有界联合试做与高主权实习双轨提案）
- *仓库治理与评审入口*：[README.md](../../README.md) · [AGENTS.md](../../AGENTS.md) · [DECISION_LOG.tsv](../../DECISION_LOG.tsv) · [lanes.md](../../lanes.md) · [spec.md](../../specs/001-project-m-interview-wiki/spec.md) · [plan.md](../../specs/001-project-m-interview-wiki/plan.md) · [tasks.md](../../specs/001-project-m-interview-wiki/tasks.md) · [COUNCIL.md](../../specs/001-project-m-interview-wiki/COUNCIL.md)
- *证据与双轨进度口径（`v1.0.0` 已封版）*：全文严格区分 `[measured]`（源码、构建遥测与校验脚本实测）、`[documented]`（原始 BP、访谈纪要与同行评审 DOI 文献）与 `[inferred]`（显式假设推演）；截至 `S4` 封版节点，**任务清单交付完成度 `19 / 19 (100.0%)`**、**独立机器门禁与三异构模型终审验收完成度 `19 / 19 (100.0%)`**（`G1–G6` 严格全量模式 `25 / 25 PASS`、`0 fail / 0 skip`；三席异构模型在 Round 2 `#47 / #48 / #52` 对统一 `7` 项 Blocker 达成 **`3/3 PASS` [`7/7 已解决`]** 收敛签收）。

---

## 第一部分 · 产品、商业 4P、全球 SDL 对标与面试战略精要（Executive Product Summary）

> 完整业务推导、术语映射与分面试官作战预案见 [PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md) 及五大专题报告 [01](../../reports/01-founders-knowledge-tree.md) · [02](../../reports/02-business-4p-and-metrics.md) · [04](../../reports/04-ue4-rsi-interview-playbook.md) · [05](../../reports/05-candidate-sdl-and-global-benchmark.md)。

### 1.1 北极星演进与三大面试生死线校准

1. *北极星切换*：封存早期面向投资机构的「3 分钟路演 PPT 数字校对」旧北极星，全面升级为面向 Project M 创始科学家与工程高管深度面试的**「可复利四层 OpenLLMWiki 知识图谱 + 商业 4P 与死亡漏斗审计 + 全球五大自驾驶实验室（SDL）六维对标 + UE4-RSI 干湿闭环生产控制面作战室」**。
2. *三条绝对不可触犯的领域事实红线*：
   - **早期阶段法定融资与预算拆分（`GR-FIN-3000W`）**：对外商业计划书第 18 页与 V6 审计对齐的唯一法定基准为 **`[金额已脱敏]人民币` 早期阶段**——其中 **`[已脱敏]`（`[金额已脱敏]`）** 投向深圳/上海旗舰无人实验室建设（单晶炉阵列、协作机械臂、自动配料、合成与表征设备），**`[已脱敏]`（`[金额已脱敏]`）** 投向核心研发团队与市场拓展 `[documented]`。`2026-10-14` 访谈纪要第 7 页记录的 `[金额已脱敏]`（两家一线机构各给 `[金额已脱敏]` 投资意向书、另约 4 家各 `[金额已脱敏]` 后期尽调）属于*融资安排投资方谈判快照*，严禁混写或派生 `[金额已脱敏]/ [金额已脱敏]` 历史错误拆分。
   - **创始人职称校准（`GR-TITLE-FOUNDER-A`）**：物理世界总负责人**创始人A**官方职称为某研究型大学物理系**助理教授、博士生导师（Assistant Professor）**（海外高校博士 → 海外高校 Leslie M. 海外课题组 组博后 → 莱斯大学 Emilia Morosan 组研究科学家 → 某高校物理系独立 PI、2024 青年学者计划计划 RGC Early Career Scheme [ECS] 得主，代表作二维反铁磁高迁移率单晶 $\text{GdTe}_3$），当面尊称「创始人A/创始人A」，书面与复述**严禁误称「副教授」** `[documented]` [来源: 1级-内部BP Page 9; 2级-论文通讯单位核验]。
   - **AI 理论边界与某研究机构受限期校准（`GR-AI-TOPOGIVITY`）**：AI 大脑总架构师**联合创始人B**（国际学术署名 **Advisor**，某高校物理系**助理教授、博导**，海外高校博士、海外高校 海外博后项目 博后）核心学术主线为 `230/1651` 空间群**对称性指示器**与脆弱拓扑理论，AI 代表作为 *Topogivity*（*Nano Letters* 2023，基于 54 种元素拓扑亲和度线性加权符号判据 $g_M > 0$ 的**可解释机器学习化学启发式规则**）及耦合目标约束的 **MCMC 条件生成（`>5x` 效率）**，绝非通用 LLM 训练或工业级多智能体运行时 Harness 工程；数字世界总设计师**计算顾问C**（某研究机构**研究员、博导**，`TaAs` 外尔半金属预言者、2024 国家自然科学奖一等奖、`Materiae`/`WannierTools`/`PXRDGen`）团队 `550 万种` 总库与 `20 万种` 高精全能带集享有前 **2 年**某研究机构商业受限许可，须在 **2028 年底**切换至公司自有可开放数据库 `[documented]`。

### 1.2 商业 4P、死亡漏斗、工程负责人D `Project M Agent` 与全球五大 SDL 对标速览

- *4P 与首期毛利现金流逻辑*：依托某高校沉淀的 **`20+` 种**高端单晶扩向 `100+` 种（粉体线验 `0->1` 新相，单晶线 `7N 级 Bi2Te3` 碲化物验 `1->10` 高纯与本征反位/空位缺陷控制），以 **`[金额已脱敏]/课题组/年`** 定价直达某研究机构与某高校生态内 **`若干个`** 前沿课题组，锁定首期 **`[金额已脱敏]/年`** 顶线营收；按 `~[已脱敏]` 基准毛利率折算，满产稳态**毛利现金贡献为 `[金额已脱敏]/年`**（首年计入 M4–M6 爬坡约贡献 `[金额已脱敏]`），可覆盖核心研发人力薪酬（`~[金额已脱敏]/年`）或抵消基准年度毛运营开支（`[金额已脱敏]/年`）的 **`[已脱敏]`**，将 `[金额已脱敏]` 早期阶段综合跑道延伸至 `18–24 个月` `[inferred]`。供给侧通过**模块化并联单晶炉阵列**规避吨级粉体放大死谷；单通道单晶炉受 `0.5–2 °C/h` 慢冷时间常数约束年产上限约 `36.5` 炉，故 MVP 年产 **`[已脱敏]` 样本**必为 `~[已脱敏] 粉体快筛 + ~[已脱敏] 单晶精长` 混排 `[inferred]`，且生产全过程失败边界数据 `100%` 留存内部。
- *工程负责人D方向与全球五大 SDL 坐标*：AI 工程负责人**工程负责人D**（海外高校 本科 + 美国量化实盘与多智能体工业评测背景）统管 `Project M Agent` 四环排产与**快慢双节奏回流**（失败及工艺窗口按批次实时快更子模型 vs 成功单晶约 6 个月慢更基座）。横向对标全球四大标杆：
  1. **Lila Sciences**（Flagship 孵化，累计融资 **`$550M`** = `$200M` 早期阶段 + `$235M` A 轮首笔 + `$115M` NVentures 等参投 A 轮扩募；**Geoffrey von Maltzahn** 任联创兼 CEO、**George Church** 任首席科学家、**Kenneth O. Stanley [Ken Stanley]** 任 **SVP of Open-Endedness** 而非单一 CEO）：无目标 Novelty Search 在单炉 8 天的单晶上会烧穿现金流，但可在局部副相死区引入安全包络内「工艺踏脚石采样」；
  2. **Periodic Labs**（Liam Fedus + GNoME 一作 Cubuk，**`$300M`** 早期阶段）：硅谷镜像度最高（大自然即 RL 环境、主攻超导/散热），但早期纯烧钱零产品收入且以多晶粉末为主；
  3. **Berkeley A-Lab & Radical AI**（Gerbrand Ceder 阵营，`$55M` 早期阶段）：创始人A海外高校博后导师 **Leslie M. 海外课题组 与 Robert Palgrave 在 *PRX Energy*（2024）证伪 A-Lab 自动粉末 XRD 将高温无序固溶体误判为有序新相**（促成 *Nature* 2026 官方更正 `41 -> 36 种`），从物理根源确立 **多晶粉末固相烧结 $\neq$ 毫米级 Flux/CVT 拓扑单晶生长**；
  4. **Orbital Materials / Orbital Industries**（Jonathan Godwin，`$66M+`）：开源 `Orb` 势函数引流，果断转向 AI 数据中心无氟液冷实体硬件变现。
- *双轨高主权入职卡位*：靶定 **工程负责人D（`Project M Agent`）× 团队成员E（`Mu-PRO / u-Pro`）交叉线**，拒绝被动打杂的普通实习生降维，提供 **Track A（带 60 天转正与 `[已脱敏]` [股权事项已脱敏]里程碑的高主权 Agent/RSI 架构实习生）** 与 **Track B（占用工程负责人D `≤ 4 人时`、上限 `¥500`、去重盲测 `≥ 4` 名独立湿法实验员且 `≥ 3` 人主动复用命中的 `14 天` 有界联合试做直通核心平台工程师）** 双套可执行契约。

---

## 第二部分 · 四层 OpenLLMWiki 架构、UE4-to-SDL 受控 RSI 与可视化图谱（Executive Technical Summary）

> 完整 AST 规则、接口规范与验机命令手册见 [TECHNICAL_MANUAL.md](./TECHNICAL_MANUAL.md) 及 [03-openllmwiki-expert-corpus-and-distillation.md](../../reports/03-openllmwiki-expert-corpus-and-distillation.md)。

### 2.1 四层编译知识引擎与八维 UE4-RSI 生产控制面同构（含湿法随机性边界）

1. *单向四层 OpenLLMWiki 与精悍技能蒸馏*：底层 `Layer 0` 锁定原始 PDF/DOCX 的 SHA-256 指纹与字节数分毫未改；向上编译为 **20 张连通知识卡片**（`11 entity + 3 synthesis + 6 conclusion`），由零依赖 `[bin/wiki-lint.mjs](../../bin/wiki-lint.mjs)` 强制米勒定律（`3..7` 外链度）、单连通分量（`0` 孤岛）、4 大必填 H2 章节与 `>= 20` 字符波普尔证伪条件；`03` 号报告以 **`27,284` 纯中文字符**（达 `10,000` 门限 **`2.73x`**）按 `expert-thinking-distiller` 八步法萃取出 **`48` 行有效正文**（含末尾换行 `49` 行，`<= 150` 行上限）的 `[SKILL.md](../../skills/project-m-interview-strategist/SKILL.md)`，其 L6 迁移盲评状态诚实披露为 **`结构就绪 · 能力增益未测（待独立匿名双盲运行后报告）`**。
2. *UE4 出包确定性 DAG × 双层受控 RSI 架构蓝图*：将候选人经过 **`179` 次**大型商业 UE4 出包遥测验证的八大机制（均值 **`62m -> 45m`** 削峰、**`7 -> 1`** `cmdlet` 冷启动融合省 `3m`、CL 差异前置短路省 `5m` 且防空表假绿、**`8 倍`** 着色器去重与集合守恒式审计、`-iterate` 双层白名单防线程数 `16 -> 17` 静默清库、`FrozenSec > 900s` 双轴熔断、`incomplete(20)` 压制 `needs_approval(11)`）与 **`Hard Chassis × Soft SKILL.md`** 双层受控 RSI 一对一映射至 `Project M Agent` 与 `Mu-PRO (u-Pro)` 产线，并严守三项湿法物理边界：① 承认 Flux/CVT 成核与孪晶的内禀偶然随机性，单炉失败先入观察池，满 **$k \ge 2$ 独立复现炉次**方可进必拒负样本集；② 硬底盘对 `(前驱体, 坩埚/衬管, 气氛, 温压曲线)` 执行 **Default-Deny 已认证安全白名单包络**；③ 底盘私钥独占签发的 **`HMAC-SHA256 run_replay`** 严格界定为开炉前的**回溯安全合规与历史正负批次非矛盾校验**（不冒充未开炉新温区的物理良率证明，实炉良率由 `shadow` 影子排产裁决），配合实验室局域网受控 HTTPS（`mTLS/OIDC`）或本地 `127.0.0.1` 鉴权下的 **`< 30 秒` 湿法实验员四要素带外确认卡**闭环。

### 2.2 四组高清架构与知识树可视化图表（`1600×960` 落盘实图嵌入）

以下 4 组图表均同时落盘矢量 `.svg` 与高清位图 `.png`（`1600×960 px`，通过 PNG `IHDR` 二进制头校验，清单见 `[diagrams-manifest.json](./assets/diagrams-manifest.json)`）。注：冻结渲染于 `S1` 的四组架构图完整映射 `18` 项基线 Spec-Kit 节点（`T001..T018` 横跨 `S0..S4`），而 `S1` 增量扩展的工程负责人D与全球 SDL 对标任务 `T019`（与 `T011` 同属 `US4`）已并入下方 §3.1 全量 `19` 任务实时执行拓扑图：

#### 图 1 · Spec-Kit 基线任务依赖有向无环图（`fig1-spec-dependency-dag` · `1600×960` · `437,656 B`）
![图1 Spec依赖有向无环图](./assets/fig1-spec-dependency-dag.png)

#### 图 2 · 会话并行泳道编排计划（`fig2-session-parallel-plan` · `1600×960` · `336,271 B`）
![图2 会话并行泳道编排计划](./assets/fig2-session-parallel-plan.png)

#### 图 3 · 四层数据编译与确定性门禁验证流（`fig3-data-verification-flow` · `1600×960` · `451,137 B`）
![图3 四层数据编译与确定性门禁验证流](./assets/fig3-data-verification-flow.png)

#### 图 4 · Project M 凝聚态物理主干、四大团队分支与 UE4-RSI 切入知识树（`fig4-founder-knowledge-tree` · `1600×960` · `396,606 B`）
![图4 创始团队主干分支叶片知识树](./assets/fig4-founder-knowledge-tree.png)

---

## 第三部分 · 会话执行拓扑、双口径进度对齐与四象限看板（Rule §14 & §16）

### 3.1 `S0..S4` 全量 19 任务实际执行依赖有向无环图（`T001..T019`）

```mermaid
flowchart LR
  subgraph S0["S0 · Prompt-Pro 锚定 (1/1 Verified)"]
    T001["T001 5+1提纲 & 五槽任务包"]
  end

  subgraph S1["S1 · 9工位13任务零冲突并行构建 (13/13 Verified)"]
    T002["T002 Layer-0 抽取 & SHA-256"]
    T003["T003 20-Slug 契约 & wiki-lint"]
    T004["T004 Spec-Kit 10件套"]
    T005["T005 团队与物理7卡"]
    T006["T006 报告01: 知识树(10.3k字)"]
    T007["T007 商业4P与漏斗6卡"]
    T008["T008 报告02: [金额已脱敏]与4P(10.4k字)"]
    T009["T009 OpenLLMWiki 4卡 & 报告03(27.3k字)"]
    T010["T010 L1-L6 蒸馏技能(48L正文)"]
    T011["T011 UE4-RSI 3卡 & 报告04(24.5k字)"]
    T012["T012 verify-all + 负例 + Playwright脚本"]
    T013["T013 4组 1600x960 SVG/PNG图"]
    T019["T019 报告05: 工程负责人DSDL对标 & 14天试做契约"]
  end

  subgraph S2["S2 · 工作台、双手册与 G1-G5 统验 (3/3 Verified)"]
    T014["T014 离线 workbench.html (278.9KB, 5/5 PASS)"]
    T015["T015 HANDOFF + 双手册 + README + 决策台账"]
    T016["T016 G1-G5 全绿验机 & 8张无头浏览器截图"]
  end

  subgraph S3S4["S3-S4 · 三异构模型盲审与收敛封版 (2/2 Verified · 3/3 PASS)"]
    T017["T017 3异构模型 R1 盲审 (7 Blockers 汇总)"]
    T018["T018 Wave 4A 修复 -> R2 3/3 PASS 收敛 & v1.0.0封版"]
    T017 --> T018
  end

  T001 --> T002 & T003 & T004 & T005 & T006 & T007 & T008 & T009 & T010 & T011 & T012 & T013 & T019
  T002 & T003 & T005 & T006 & T007 & T008 & T009 & T011 & T013 & T019 --> T014
  T004 & T010 & T019 --> T015
  T012 & T014 & T015 --> T016
  T016 --> T017
```

### 3.2 双口径进度前后对比表（Previous vs Current · Delivered vs Verified）

| 统计维度 | 上一轮快照（`S4 Wave 4A 修复完成节点`） | 当前封版快照（`S4 Wave 4C · Round 2 3/3 PASS & v1.0.0 Sealed`） | 净增量（Before $\rightarrow$ After）与实测凭证 |
|---|---|---|---|
| **任务清单交付完成度（Delivered）** | `18 / 19 (94.7%)`（仅 `T018` 待 Round 2 签收） | **`19 / 19 (100.0%)`**（`T001`–`T019` 全量勾选 `[x]`，同步落盘 `[COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)` 与 `[COUNCIL.md](../../specs/001-project-m-interview-wiki/COUNCIL.md)`） | `+1` 项终审封版闭环，全仓正式定格 **86 个受控文件** |
| **机器与盲审验收完成度（Verified）** | `18 / 19 (94.7%)`（`--wave 3` `23/23` 激活项通过） | **`19 / 19 (100.0%)`**（严格全量 `verify-all.mjs` **`25 / 25 PASS`、`0 fail / 0 skip`**，`G1–G6` 全绿；三席异构模型 Round 2 **`3/3 PASS`**） | `+1` 项终审签收闭环：`#47`（`Gemini Hydrogen High`）、`#48`（`Gemini Neon High`）、`#52`（`Gemini Helium High` 接续 `Claude Sonnet 5.5 High`）对 `7/7` Blocker 一致确认 `已解决` |

### 3.3 目标—当前证据—差距对齐表与三异构模型终审收敛摘要（Rule §13 & §16）

| 阶段目标 | 当前实测证据 | 剩余差距（可执行动作） |
|---|---|---|
| **G1–G4 知识图谱、万字语料、事实护栏与高清图表** | `wiki-lint.mjs` 退出码 `0`（20 卡连通 `0` 孤岛）；`test-negative-lint.mjs` 退出码 `0`；`03` 号报告 **`27,284`** 中文字；`BP.pdf`/`访谈纪要.docx` SHA-256 零改动；4 对 `1600×960` SVG/PNG 齐备 | **差距 = 0（已封版闭环）** |
| **G5 离线工作台双视口交互验机（`T014` + `T016`）** | `workbench.html` 经 `[playwright-report.json](./playwright-report.json)` 实测 `5/5 PASS`：桌面 `1440×900` 全 `6` 标签与搜索过滤 `max_scroll_width=1440`、移动 `390×844` `scroll_width=390`、`0` 外部请求、`0` 报错，落盘 `8` 张 PNG 截图并经人工视觉核验（`#30`） | **差距 = 0（已封版闭环）** |
| **G6 三异构模型两轮对抗盲审收敛（`T017` + `T018`）** | 3 席异构模型完成 R1 盲审（`#28/#29/#31`）→ Wave 4A 修复（`#38–#43`）→ R2 逐条复核（`#47/#48/#52`），`PHYS-B1..B3`、`BIZ-B1..B2`、`ARCH-B1..B2` 共 **`7/7 全部确认已解决`（`3/3 PASS`，`0` 未决 Blocker）**，完整记录于 `[COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)` | **差距 = 0（已封版闭环；后续试做实测数据转入 `v1.1.0/`）** |

### 3.4 执行四象限看板：Done / Next Sprint (`v1.1.0`) / Blocking / Open Questions

| 象限 | 任务与事项清单 | 状态与责任归属 |
|---|---|---|
| **Done & Verified（全量交付且独立验通封版）** | `T001`（Prompt-Pro 提纲）；`T002`–`T013` & `T019`（`S1` 全量 `13` 项：Layer-0 抽取、20 卡图谱、5 大专题报告 `86,686` 中文字、`48` 行正文 `SKILL.md`、验证三脚本、4 对 `1600×960` 图表、14 天试做契约）；`T014`–`T016`（离线 `workbench.html`、三手册 + `README.md` + `DECISION_LOG.tsv`、`G1–G5` 全绿验机与 `8` 张截图）；`T017`–`T018`（3 异构模型两轮盲审 `7/7` Blocker 收敛 **`3/3 PASS`**，`COUNCIL.md` & `COUNCIL_REVIEW.md` 封版） | **`19 / 19 (100.0%)` 全量完成并封版**（`S0`–`S4` 全绿） |
| **Next Sprint（`v1.0.0` 封版后下一步实战动作）** | 1) 候选人携离线 `[workbench.html](./workbench.html)` 与 `[WORKING_TRIAL_PROPOSAL_CANDIDATE.md](./WORKING_TRIAL_PROPOSAL_CANDIDATE.md)` 发起与工程负责人D & 团队成员E的技术深聊；<br>2) 若启动 14 天有界联合试做或运行 `project-m-interview-strategist` 匿名双盲实测，按版本隔离规范在 `deliverables/v1.1.0/` 开辟新快照回填实测账本，绝不覆写 `v1.0.0` | 候选人（Yuhang）与下游 `v1.1.0` 特性分支 |
| **Blocking（硬阻断红线）** | 1) 严禁触碰根目录原始 PDF（`2,778,491 B`）与 DOCX（`1,741,854 B`）及 `raw/`；2) 严禁在全仓任何文件写入本机用户目录绝对路径或真实密钥；3) `workbench.html` 必须保持 `0` 外部 HTTP 请求与双视口 `0` 横向溢出；4) 三模型评审中单条可验证反例优先级高于 `2:1` 多数票 | 全会话硬约束（由 `verify-all.mjs` 机械拦截） |
| **Open Questions（面试/试做 D0 待向团队核实的 3 问）** | **Q1（向工程负责人D核实编制轨道）**：当前阶段团队更倾向直接走 **Track B（14 天有界试做直通核心平台/Agent 工程师）**，还是先走 **Track A（带 60 天转正与 `[已脱敏]` [股权事项已脱敏]锁定条款的高主权架构实习生）**？<br>**Q2（向创始人A核实排产物理卡点）**：MVP 年产 `[已脱敏]` 样本规划中，固相粉体探相与多温区单晶炉精长的精确炉道配比是多少？头号人力瓶颈在手套箱配料封管、慢冷占槽还是后段表征排队？<br>**Q3（向团队成员E核实设备网关协议）**：首批进场单晶炉阵列与 XRD 上位机采用开放工业协议（Modbus-TCP / OPC-UA）还是厂商封闭文件导入导出？ | 已内置于 `[PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md)` 反问清单与 `[WORKING_TRIAL_PROPOSAL_CANDIDATE.md](./WORKING_TRIAL_PROPOSAL_CANDIDATE.md)` D0 启动核对项 |

---

## 第四部分 · 全仓可点击交付物清点与实测四维指标总表（Complete Clickable File Inventory）

> 以下全部 **86 个仓内文件**（72 个 UTF-8 文本产物 + 2 个 Layer-0 原始二进制凭证 + 4 个 `1600×960` 架构 PNG 位图 + 8 个无头 Playwright 实测 PNG 截图）均经本地 Node.js 脚本实测字节数、行数、纯中文字符数（正则 `[\u4e00-\u9fff]`）及 UTF-8 编码合法性（`0` 个 `\uFFFD` 损坏字符、`0` 处宿主用户路径泄漏）。

### 4.1 分层规模汇总表（`v1.0.0` Sealed 86 文件实测基线）

| 架构分层 | 物理目录范围 | 文件数 | 纯中文字符数 (字) | 总字节数 (Bytes) | 总行数 (Lines) | 状态与校验说明 |
|---|---|---:|---:|---:|---:|---|
| **Layer 0 · 原始二进制与抽取基线** | 根 `*.pdf/*.docx` + `raw/**` | 6（2 二进制 + 4 文本） | 15,937 | 4,599,226（文本 78,881） | 798（文本） | 原始 PDF/DOCX SHA-256 100% 匹配，零字节改动 |
| **Layer 1 · 领域与工程实体卡** | `entity/*.md` | 11 | 22,988 | 100,730 | 608 | `status: solid`，`3..7` 外链度，含 Wave 4A 物理/随机性加固 |
| **Layer 2 · 米勒定律中观综合卡** | `synthesis/*.md` | 3 | 6,586 | 30,318 | 208 | `status: solid`，严守米勒定律度约束 |
| **Layer 3 · 波普尔可证伪推论卡** | `conclusion/*.md` | 6 | 11,752 | 49,836 | 335 | `falsification_condition >= 20` 字符，全图单连通 |
| **Derived · 五大深度专题报告** | `reports/01..05.md` | 5 | **86,686** | 365,665 | 1,451 | `03` 号单篇 **`27,284` 字**（达 `10,000` 门限 `2.73x`） |
| **Derived · 蒸馏策略技能包** | `skills/project-m-interview-strategist/**` | 4 | 11,909 | 51,398 | 268 | `SKILL.md` `48` 行有效正文；L6 标 `结构就绪 · 能力增益未测` |
| **Governance · 根契约、Spec-Kit、Council 与验证器** | 根配置 + `.specify/**` + `specs/**` + `bin/**` | 24 | 17,327 | 275,573 | 5,107 | 含 `COUNCIL.md` (`3/3 PASS`)、`tasks.md` (`19/19`)、`D01..D14` |
| **Release `v1.0.0` · 工作台、手册、终审、图表与截图** | `deliverables/v1.0.0/**` | 27（15 文本 + 12 PNG） | **64,194** | 4,807,120（文本 722,685） | 10,233（文本） | 含 `workbench.html`、`COUNCIL_REVIEW.md`、三手册、4 图与 8 截图 |
| **全仓封版总计（86 文件）** | 全仓（不含 `.git`） | **86** | **237,379**（`.md+.html` **229,623**） | **10,279,866**（文本 1,675,086） | **19,008** | **`25/25` 门禁全绿 · `3/3` Council PASS · `100%` 链接有效** |

### 4.2 全仓逐文件可点击链接与实测四维明细表

| 分层 | 可点击文件相对链接 | 角色 / 置信度 / 规格 | 纯中文字数 (字) | 字节数 (Bytes) | 行数 (Lines) |
|---|---|---|---:|---:|---:|
| Layer 0 | [Project M Technology BP.pdf](../../Project M%20Technology%20BP.pdf) | 原始 19 页 BP 二进制（只读 SHA-256 锁定） | — | 2,778,491 | — |
| Layer 0 | [Project M_访谈纪要_20261014.docx](../../Project M_访谈纪要_20261014.docx) | 原始 8 页尽调纪要二进制（只读 SHA-256 锁定） | — | 1,741,854 | — |
| Layer 0 | [raw/[已脱敏]](#withheld-raw-document) | Layer-0 指纹与 `[金额已脱敏]` 对账清单 | 79 | 5,052 | 115 |
| Layer 0 | [raw/documents/[已脱敏原始凭证]](#withheld-raw-document) | `[documented]` BP 逐页结构化抽取稿 | 5,773 | 26,201 | 357 |
| Layer 0 | [raw/documents/[已脱敏原始凭证]](#withheld-raw-document) | `[documented]` 访谈纪要完整抽取稿 | 4,467 | 19,678 | 159 |
| Layer 0 | [raw/documents/[已脱敏原始凭证]](#withheld-raw-document) | `[documented]` V6 一致性审计与北极星切换基线 | 5,618 | 27,950 | 167 |
| Layer 1 | [entity/trunk-symmetry-band-topology.md](../../entity/trunk-symmetry-band-topology.md) | `physics` · `solid` · 凝聚态四阶主干 | 2,333 | 10,068 | 58 |
| Layer 1 | [entity/branch-founder-a-experiment.md](../../entity/branch-founder-a-experiment.md) | `founder` · `solid` · 创始人A（某高校助理教授） | 1,896 | 8,647 | 51 |
| Layer 1 | [entity/branch-researcher-c-dft-computation.md](../../entity/branch-researcher-c-dft-computation.md) | `founder` · `solid` · 计算顾问C（某研究机构研究员） | 1,688 | 7,666 | 50 |
| Layer 1 | [entity/branch-founder-b-topogivity-theory.md](../../entity/branch-founder-b-topogivity-theory.md) | `founder` · `solid` · 联合创始人B（*Topogivity*） | 1,920 | 8,880 | 50 |
| Layer 1 | [entity/branch-engineering-team-upro-execution.md](../../entity/branch-engineering-team-upro-execution.md) | `founder` · `solid` · 运营负责人F/工程负责人D/团队成员E | 2,029 | 8,715 | 59 |
| Layer 1 | [entity/project-m-4p-marketing-mix.md](../../entity/project-m-4p-marketing-mix.md) | `business` · `solid` · 4P 营销组合 | 1,866 | 7,713 | 56 |
| Layer 1 | [entity/crystal-conversion-death-funnel.md](../../entity/crystal-conversion-death-funnel.md) | `business` · `solid` · `[金额已脱敏]->[已脱敏]` 死亡漏斗 | 1,717 | 7,426 | 58 |
| Layer 1 | [entity/three-stage-rocket-commercialization.md](../../entity/three-stage-rocket-commercialization.md) | `business` · `solid` · 三级火箭商业路径 | 2,054 | 9,035 | 57 |
| Layer 1 | [entity/openllmwiki-walk-forward-epistemology.md](../../entity/openllmwiki-walk-forward-epistemology.md) | `rsi` · `solid` · 前向滚动回测认识论 | 2,321 | 10,136 | 55 |
| Layer 1 | [entity/two-layer-hard-chassis-soft-skill-rsi.md](../../entity/two-layer-hard-chassis-soft-skill-rsi.md) | `rsi` · `solid` · 硬底盘 × 软技能双层 RSI | 2,288 | 10,276 | 53 |
| Layer 1 | [entity/ue4-packaging-deterministic-dag.md](../../entity/ue4-packaging-deterministic-dag.md) | `engineering` · `solid` · UE4 179 次构建确定性 DAG | 2,876 | 12,168 | 61 |
| Layer 2 | [synthesis/project-m-4p-and-unit-economics-moc.md](../../synthesis/project-m-4p-and-unit-economics-moc.md) | `synthesis` · `solid` · 4P 与 `[金额已脱敏]` 单位经济 MOC | 1,546 | 8,035 | 79 |
| Layer 2 | [synthesis/openllmwiki-to-project-m-knowledge-engine-moc.md](../../synthesis/openllmwiki-to-project-m-knowledge-engine-moc.md) | `synthesis` · `solid` · OpenLLMWiki 材料知识引擎 MOC | 2,371 | 10,572 | 59 |
| Layer 2 | [synthesis/ue4-rsi-to-self-driving-crystal-lab-moc.md](../../synthesis/ue4-rsi-to-self-driving-crystal-lab-moc.md) | `synthesis` · `solid` · UE4-RSI 到无人单晶实验室 MOC | 2,669 | 11,711 | 70 |
| Layer 3 | [conclusion/physics-trunk-dominates-interview-vocabulary.md](../../conclusion/physics-trunk-dominates-interview-vocabulary.md) | `conclusion` · `solid` · 物理主干主导词汇推论 | 1,665 | 7,497 | 54 |
| Layer 3 | [conclusion/topogivity-is-ml-rule-not-llm-engineering.md](../../conclusion/topogivity-is-ml-rule-not-llm-engineering.md) | `conclusion` · `solid` · *Topogivity* 互补边界推论 | 1,793 | 7,898 | 53 |
| Layer 3 | [conclusion/academic-flywheel-lowers-stage1-cac-but-caps-tam.md](../../conclusion/academic-flywheel-lowers-stage1-cac-but-caps-tam.md) | `conclusion` · `solid` · 学术飞轮低 CAC 与 TAM 推论 | 1,875 | 7,439 | 55 |
| Layer 3 | [conclusion/negative-synthesis-data-is-true-defensible-moat.md](../../conclusion/negative-synthesis-data-is-true-defensible-moat.md) | `conclusion` · `solid` · 失败合成负样本护城河推论 | 1,802 | 7,519 | 55 |
| Layer 3 | [conclusion/walk-forward-backtesting-prevents-materials-hallucination.md](../../conclusion/walk-forward-backtesting-prevents-materials-hallucination.md) | `conclusion` · `solid` · 前向回测阻断晶格幻觉推论 | 2,244 | 9,165 | 54 |
| Layer 3 | [conclusion/non-technical-operator-rsi-bridges-wetlab-automation.md](../../conclusion/non-technical-operator-rsi-bridges-wetlab-automation.md) | `conclusion` · `solid` · 非编程操作员 RSI 桥梁推论 | 2,373 | 10,318 | 64 |
| Report | [reports/01-founders-knowledge-tree.md](../../reports/01-founders-knowledge-tree.md) | 创始团队知识树与 12 词生存表（`T006` + `PHYS-B1..B3` 加固） | 10,280 | 45,017 | 195 |
| Report | [reports/02-business-4p-and-metrics.md](../../reports/02-business-4p-and-metrics.md) | 商业 4P、`[金额已脱敏]` 对账与风险审计（`T008` + `BIZ-B1` 加固） | 10,360 | 44,204 | 243 |
| Report | [reports/03-openllmwiki-expert-corpus-and-distillation.md](../../reports/03-openllmwiki-expert-corpus-and-distillation.md) | `>=10,000` 字专家语料与 L1–L6 蒸馏（`T009` + `ARCH-B1` 加固） | **27,284** | 119,305 | 434 |
| Report | [reports/04-ue4-rsi-interview-playbook.md](../../reports/04-ue4-rsi-interview-playbook.md) | UE4-RSI 同构与 12 题作战手册（`T011` + `ARCH-B1` 加固） | 24,659 | 96,301 | 367 |
| Report | [reports/05-candidate-sdl-and-global-benchmark.md](../../reports/05-candidate-sdl-and-global-benchmark.md) | 工程负责人D无人实验室与全球五大 SDL 对标（`T019` + `BIZ-B2` 加固） | 14,103 | 60,838 | 212 |
| Skill | [skills/project-m-interview-strategist/SKILL.md](../../skills/project-m-interview-strategist/SKILL.md) | `<150` 行精悍目标策略技能（`48` 行有效正文 / `49` 行含尾换行） | 1,957 | 7,949 | 49 |
| Skill | [skills/project-m-interview-strategist/references/expert-glossary-and-decisions.md](../../skills/project-m-interview-strategist/references/expert-glossary-and-decisions.md) | L1 跨界术语表与 L4 9 条决策规则 | 3,461 | 15,103 | 62 |
| Skill | [skills/project-m-interview-strategist/references/blind-eval-cases.md](../../skills/project-m-interview-strategist/references/blind-eval-cases.md) | 物理隔离 L6 双盲迁移题库与错账回归表（禁运行态加载） | 3,474 | 14,386 | 92 |
| Skill | [skills/project-m-interview-strategist/references/sdl-global-benchmark-and-intern-pitch.md](../../skills/project-m-interview-strategist/references/sdl-global-benchmark-and-intern-pitch.md) | 全球 SDL 对标与双轨试做面试参谋卡（`T019`） | 3,017 | 13,960 | 65 |
| Release | [workbench.html](./workbench.html) | 离线单文件交互工作台与面试模拟器（`T014`, `5/5` Playwright PASS） | 28,808 | 278,874 | 4,062 |
| Release | [HANDOFF.md](./HANDOFF.md) | 统一交付交接总览手册（本文件，`v1.0.0` 封版） | 6,039 | 44,542 | 264 |
| Release | [PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md) | 产品、4P、全球 SDL 与面试决策手册（`T015` + Wave 4A 对齐） | 9,007 | 41,352 | 199 |
| Release | [TECHNICAL_MANUAL.md](./TECHNICAL_MANUAL.md) | 技术架构、UE4-RSI 规范与验机手册（`T015` + Wave 4C 对齐） | 5,455 | 30,827 | 192 |
| Release | [COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md) | 三席异构模型两轮对抗盲审终审账本（`3/3 PASS`，`T018`） | 245 | 10,871 | 47 |
| Release | [WORKING_TRIAL_PROPOSAL_CANDIDATE.md](./WORKING_TRIAL_PROPOSAL_CANDIDATE.md) | 面向工程负责人D 14 天有界试做与高主权实习提案（`T019`） | 3,908 | 19,419 | 217 |
| Release | [PROMPT_PRO_BRIEF.md](./PROMPT_PRO_BRIEF.md) | `S0` Prompt-Pro 5+1 提纲与五槽任务包（`T001`） | 3,140 | 15,478 | 77 |
| Release | [PROMPT_PRO_DELTA_SDL.md](./PROMPT_PRO_DELTA_SDL.md) | `T019` 工程负责人D与全球 SDL 增量任务包契约 | 2,973 | 15,456 | 74 |
| Release | [playwright-report.json](./playwright-report.json) · [verification-report.json](./verification-report.json) | `T016` 无头浏览器验机报告（`13,483 B`）与 Wave 2 门禁账本（`96,799 B`） | 1,575 | 110,282 | 3,580 |
| Diagram | [assets/diagrams-manifest.json](./assets/diagrams-manifest.json) | 4 组 `1600×960` SVG/PNG 哈希与尺寸清单（`T013`） | 0 | 3,835 | 131 |
| Diagram | [assets/fig1-spec-dependency-dag.svg](./assets/fig1-spec-dependency-dag.svg) · [PNG](./assets/fig1-spec-dependency-dag.png) | 图 1：Spec 基线任务依赖 DAG（PNG `437,656 B`） | 423 | 39,045 | 340 |
| Diagram | [assets/fig2-session-parallel-plan.svg](./assets/fig2-session-parallel-plan.svg) · [PNG](./assets/fig2-session-parallel-plan.png) | 图 2：会话并行泳道图（PNG `336,271 B`） | 465 | 40,465 | 397 |
| Diagram | [assets/fig3-data-verification-flow.svg](./assets/fig3-data-verification-flow.svg) · [PNG](./assets/fig3-data-verification-flow.png) | 图 3：数据编译与门禁验证流（PNG `451,137 B`） | 778 | 40,046 | 340 |
| Diagram | [assets/fig4-founder-knowledge-tree.svg](./assets/fig4-founder-knowledge-tree.svg) · [PNG](./assets/fig4-founder-knowledge-tree.png) | 图 4：创始团队知识结构树（PNG `396,606 B`） | 1,378 | 32,193 | 313 |
| Screen | [workbench-overview-desktop.png](./assets/screenshots/workbench-overview-desktop.png) · [workbench-mobile.png](./assets/screenshots/workbench-mobile.png) | `G5` 桌面总览（`1440×900`, `355,293 B`）与移动视口（`390×844`, `205,942 B`） | — | 561,235 | — |
| Screen | [tab-1](./assets/screenshots/workbench-tab-1-overview.png) · [tab-2](./assets/screenshots/workbench-tab-2-founders.png) · [tab-3](./assets/screenshots/workbench-tab-3-business-4p.png) · [tab-4](./assets/screenshots/workbench-tab-4-sdl-benchmark.png) · [tab-5](./assets/screenshots/workbench-tab-5-interview-rsi.png) · [tab-6](./assets/screenshots/workbench-tab-6-wiki-governance.png) | `G5` 六大功能标签页 `1440×900` 实测截图集（共 6 张 PNG） | — | 1,901,530 | — |
| Gov | [README.md](../../README.md) | 仓库根门户与 20 卡快速导航（`v1.0.0` 封版） | 1,936 | 13,452 | 91 |
| Gov | [AGENTS.md](../../AGENTS.md) | 智能体认识论宪法与三大领域防翻车红线（`T003`） | 1,746 | 7,952 | 74 |
| Gov | [DECISION_LOG.tsv](../../DECISION_LOG.tsv) | `D01..D14` 决策与首次成功率度量账本（`v1.0.0` 封版） | 1,456 | 8,147 | 16 |
| Gov | [lanes.md](../../lanes.md) | 三条活跃道并发治理与熔断台账（`T003`） | 923 | 5,200 | 42 |
| Gov | [design.md](../../design.md) | 四层 OpenLLMWiki × UE4-RSI 架构设计原理（`T003`） | 931 | 3,978 | 25 |
| Gov | [schema.md](../../schema.md) · [schema.json](../../schema.json) | 20 卡元数据与拓扑契约（`schema.json`: `3,103 B / 117 L`） | 1,274 | 6,893 | 93 |
| Gov | [canonical-terms.json](../../canonical-terms.json) | 冻结 20 标准 Slug 与三大强制护栏注册表 | 996 | 11,655 | 229 |
| Gov | [package.json](../../package.json) | Node ESM 清单与快捷验收脚本入口 | 0 | 770 | 28 |
| Spec-Kit | [.specify/feature.json](../../.specify/feature.json) · [constitution.md](../../.specify/memory/constitution.md) | 活动特性指针（`63 B / 4 L`）与 7 大宪法原则 | 42 | 5,491 | 43 |
| Spec-Kit | [specs/001-project-m-interview-wiki/spec.md](../../specs/001-project-m-interview-wiki/spec.md) | 特性需求规范（US1–US5, FR-001..015, SC-001..006） | 4,613 | 20,404 | 161 |
| Spec-Kit | [specs/001-project-m-interview-wiki/plan.md](../../specs/001-project-m-interview-wiki/plan.md) | 架构计划、Mermaid 拓扑与零冲突写权限矩阵 | 281 | 16,873 | 242 |
| Spec-Kit | [specs/001-project-m-interview-wiki/tasks.md](../../specs/001-project-m-interview-wiki/tasks.md) | `S0..S4` 任务清单（**`19/19 [100%]` 全量完成封版**） | 189 | 15,265 | 107 |
| Spec-Kit | [specs/001-project-m-interview-wiki/COUNCIL.md](../../specs/001-project-m-interview-wiki/COUNCIL.md) | 三异构模型盲审与收敛总账（R1 `7` Blocker $\rightarrow$ R2 **`3/3 PASS`**） | 245 | 11,019 | 47 |
| Spec-Kit | [specs/001-project-m-interview-wiki/research.md](../../specs/001-project-m-interview-wiki/research.md) | Phase 0 架构与领域事实消歧档案 | 1,978 | 9,608 | 82 |
| Spec-Kit | [specs/001-project-m-interview-wiki/data-model.md](../../specs/001-project-m-interview-wiki/data-model.md) | 实体 Schema、状态机与 20 卡注册映射 | 58 | 8,484 | 107 |
| Spec-Kit | [specs/001-project-m-interview-wiki/quickstart.md](../../specs/001-project-m-interview-wiki/quickstart.md) | 端到端离线验证运行手册 | 31 | 3,788 | 72 |
| Spec-Kit | [checklists/requirements.md](../../specs/001-project-m-interview-wiki/checklists/requirements.md) · [deliverable-schema.json](../../specs/001-project-m-interview-wiki/contracts/deliverable-schema.json) | 需求核对单（`2,932 B`）与交付物机器契约（`5,970 B`） | 22 | 8,902 | 286 |
| QA Bin | [bin/wiki-lint.mjs](../../bin/wiki-lint.mjs) | 零依赖 AST 与米勒定律单连通图校验器（`T003`） | 36 | 21,442 | 653 |
| QA Bin | [bin/test-negative-lint.mjs](../../bin/test-negative-lint.mjs) | 隔离临时目录故意失败负例自检器（`T012`） | 126 | 6,596 | 213 |
| QA Bin | [bin/verify-all.mjs](../../bin/verify-all.mjs) | 全仓四维指标、事实护栏与二进制 SHA-256 校验器 | 412 | 62,336 | 1,714 |
| QA Bin | [bin/verify-workbench-playwright.mjs](../../bin/verify-workbench-playwright.mjs) | 离线无头 Chromium/Edge 双视口交互验机器 | 2 | 24,152 | 661 |

---

## 第五部分 · 长期目标与短期行动矩阵、Prompt-Pro ROI 对照表及免责声明（Rule §9 & §6）

### 5.1 长期目标与短期行动双表

| 长期目标编号与定义 | 完成标准（Measurable Outcome） | 当前所处阶段 | 硬核依据 |
|---|---|---|---|
| **LT-1 · 零事实硬伤的跨界面试作战知识库** | `[金额已脱敏]`（`[金额已脱敏]/ [金额已脱敏]`）、创始人A**助理教授**、联合创始人B **Topogivity** 边界与某研究机构 `2 年` 受限期全仓 `100%` 一致，`20` 卡单连通 `0` 孤岛 | **`v1.0.0` 已封版（`G1–G6` 全绿，`3/3` Council PASS）** | `[canonical-terms.json](../../canonical-terms.json)` · `[COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)` |
| **LT-2 · 切入工程负责人D × 团队成员E干湿闭环生产控制面核心席位** | 以离线可演示 `workbench.html` + `14 天` 有界联合试做契约（或高主权转正架构实习提案）跳过低杠杆打杂通道，锁定核心工程所有权与 `[已脱敏]` [股权事项已脱敏]锚点 | **`v1.0.0` 弹药 100% 就绪（即刻发起 D0 技术约谈）** | `[WORKING_TRIAL_PROPOSAL_CANDIDATE.md](./WORKING_TRIAL_PROPOSAL_CANDIDATE.md)` · `04/05` 报告 |
| **LT-3 · 可向 `v1.1.0+` 复利演进的自主材料知识与受控 RSI 引擎原型** | 试做期实测批次与湿法实验员 `< 30 秒` 行为日志可直接编译入 `deliverables/v1.1.0/`，不破坏 `v1.0.0` 基线 | **架构、门禁与版本隔离契约已封版就绪** | `[TECHNICAL_MANUAL.md](./TECHNICAL_MANUAL.md)` §3–§4 |

| 短期行动编号与内容 | 服务的长期目标 | 确定性验收命令 / 判据 | 当前状态 |
|---|---|---|---|
| **SA-1 · 完成 `T014–T016` 工作台、双手册/总览与无头 Playwright `G1–G5` 统验** | `LT-1`, `LT-2`, `LT-3` | `verify-workbench-playwright.mjs` `5/5 PASS` + `verify-all.mjs` `G1–G5 PASS` | **已完成并独立验通 (`#30`)** |
| **SA-2 · 完成 `T017` 三异构模型 R1 盲审汇总与 Wave 4A 统一 7 项 Blocker 修复** | `LT-1`, `LT-3` | `COUNCIL.md` 登记 `PHYS-B1..B3`/`BIZ-B1..B2`/`ARCH-B1..B2` 并全量修复 | **已完成并验通 (`#38–#43`)** |
| **SA-3 · 完成 `T018` 三异构模型同一批 Blocker Round 2 复核与 `v1.0.0` 封版** | `LT-1`, `LT-3` | `COUNCIL_REVIEW.md` Round 2 **`3/3 PASS`** + 严格模式 `verify-all.mjs` **`25/25 PASS`** | **已完成并正式封版 (`#47/#48/#52`)** |

### 5.2 Prompt-Pro 路线取舍与 ROI 四列对照表（固定标签：`我1 / 我2 / 你1 / 你2`）

| 选项 | 代价（时间与算力开销，估算） | 影响（面试抗压度与议价能力） | ROI 综合评估 |
|---|---|---|---|
| **我1：交付四层 OpenLLMWiki（20 卡）+ 五大万字报告（`[金额已脱敏]` 纯中文字）+ 全球五大 SDL 对标 + 14 天试做契约 + 离线 `workbench.html` 与确定性门禁（当前执行方案）** | 约 `3.0–4.0 小时` 多智能体零冲突编排、AST/Playwright 自动化验机与 `3` 席异构模型两轮盲审算力开销（估算） | 彻底锁死 `[金额已脱敏]` / 助理教授 / *Topogivity* / Ken Stanley SVP / 海外课题组 *PRX Energy* 批判等全部高精度谈资，交付可直接向工程负责人D、团队成员E、创始人A现场离线演示的活系统作品 | **极高**（一次性沉淀逾 `[金额已脱敏]` 纯中文字可复利资产，将非物理跨界背景转化为稀缺的生产控制面工程壁垒，估算核心岗位破局胜率增益 `3×–4×`） |
| **我2：仅生成一份静态单页问答速查表与泛泛海外行业新闻摘要（省力退化方案）** | 约 `25–40 分钟` 单轮文本拼凑，零代码门禁、零负例自证、零可交互原型（估算） | 面对顶刊物理学者与量化/`Mu-PRO` 架构师追问 `[金额已脱敏]` Capex 排产极限、HMAC 防自评旁路或 A-Lab PXRD 无序相教训时迅速露怯，沦为普通海投简历 | **低**（虽省 `~3 小时` 构建成本，但丧失差异化系统作品锚点，极高概率错失一号平台工程席位） |
| **你1：吃透双手册核心生存词表 + 携离线 `workbench.html` 与「14 天有界联合试做契约（或高主权转正架构实习提案）」主动约谈工程负责人D & 团队成员E** | 面试前投入 `90–120 分钟` 演练三档自述稿与 12 道攻防问答；若启动 14 天试做投入 `40–56 人时`、费用上限 `¥500`（估算） | 完美避开凝聚态公式推导短板，用量化同源无泄漏前向回测、UE4 `179` 次构建确定性 DAG 与 `< 30 秒` 湿法实验员防呆台精准击中 M1–M6 产线最痛断层，直指核心编制与 `[已脱敏]` [股权事项已脱敏] | **最高（强烈推荐首选路径）**（试做风险受 `14 天` 硬上限封顶，一旦双门达标即确立准创始工程骨干地位） |
| **你2：临时突击硬啃固体物理推导，或按普通校招/社招投递「常规打杂实习生」被动等派活** | 啃物理教材沉没 `20–40 小时` 或入职后陷入 `3–6 个月` 低主权外围清洗脚本打杂（估算） | 在三位顶刊科学家面前物理推导仍处业余水位，或被归入净消耗工程负责人D带教带宽的辅助学生人力池，彻底丧失架构定义权与早期[股权事项已脱敏]议价权 | **极低（负收益）**（放大短板、掩盖核心工业管线与受控 RSI 长板，已在 `D01/D08/D11` 决策中明确否决） |

---

## 第六部分 · 来源分级免责声明与核心交付总结

> 免责声明（依据方法论 §6）：本文档引用的 Project M 融资计划（[金额已脱敏]早期阶段及 [金额已脱敏]/ [金额已脱敏]分配、[金额已脱敏]融资安排 投资意向书 快照）、股权结构、数据库受限期及团队履历均溯源至一级项目原始档案；凝聚态代表作与 A-Lab / Novelty Search 学术批判均溯源至二级同行评审 DOI 文献；海外未上市企业（Lila Sciences、Periodic Labs、Radical AI、Orbital Industries）公开融资额、高管头衔及市场设备/单晶目录价格均经多源交叉核验并标为三级来源仅供参考；凡标注 `[inferred]` 或“估算”之单位经济、炉道混排比例与面试胜率增益均基于显式物理与工程假设推演，不构成任何投资建议或法律承诺。

- **`v1.0.0` 全链路 `19/19 (100%)` 交付与三异构模型 `3/3 PASS` 封版完成**：已全面同步封版 **[HANDOFF.md](./HANDOFF.md)**、**[PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md)**、**[TECHNICAL_MANUAL.md](./TECHNICAL_MANUAL.md)**、**[COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)**、**[README.md](../../README.md)**、**[DECISION_LOG.tsv](../../DECISION_LOG.tsv)**（`D01..D14`）、**[tasks.md](../../specs/001-project-m-interview-wiki/tasks.md)**（`19/19 = 100%` 全勾选）及 **[COUNCIL.md](../../specs/001-project-m-interview-wiki/COUNCIL.md)**（`7/7` Blocker `已解决` · `3/3 PASS`）。
- **核心事实与学术红线 100% 焊死**：全仓严守 **`[金额已脱敏]` 早期阶段法定基准（`[金额已脱敏][已脱敏]` 无人实验室 / `[金额已脱敏][已脱敏]` 团队市场；消歧 `[金额已脱敏]` 投资意向书 快照；厘清 `[金额已脱敏]/年` 毛利现金贡献）**、**创始人A某高校物理系助理教授（博导，2024 RGC ECS）职称**、**联合创始人B（Advisor）*Topogivity* 54 元素线性符号判据（$g_M > 0$）可解释机器学习化学规则边界**以及**计算顾问C团队某研究机构数据库 2 年商业受限与 2028 自建切换窗口**。
- **跨界王牌与湿法物理边界严密咬合**：以 **UE4 `179` 次构建确定性 DAG（`62m -> 45m`）+ `Hard Chassis × Soft SKILL.md` 受控 RSI** 对齐工程负责人D量化实盘母语与团队成员E `Mu-PRO (u-Pro)` 管线，显式划清**湿法成核内禀随机性（$k \ge 2$ 复现拉黑）**、**Default-Deny 已认证化学-容器安全包络**与**离线 `HMAC-SHA256 run_replay` 回溯安全/历史非矛盾校验边界**，配合 **14 天有界联合试做双轨提案**构建零破绽面试壁垒。
