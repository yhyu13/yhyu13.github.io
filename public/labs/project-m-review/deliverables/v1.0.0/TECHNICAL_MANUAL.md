# Project M OpenLLMWiki · v1.0.0 技术架构、Spec-Kit 治理、UE4-to-SDL 受控 RSI 规范与确定性验收手册

- *文档定位*：面向知识库维护开发者、自动化验机审计员及后续迭代智能体的**工程架构与确定性复现规范手册（Maintainer & Architect Technical Manual）**
- *适用版本*：`v1.0.0`（对应规范 `[plan.md](../../specs/001-project-m-interview-wiki/plan.md)` · 统一交接总览见 `[HANDOFF.md](./HANDOFF.md)` · 产品与面试战略手册见 `[PRODUCT_MANUAL.md](./PRODUCT_MANUAL.md)`）
- *运行时与依赖约束*：Node.js ESM（`>= 18.x`，`"type": "module"`）；核心校验器 `bin/wiki-lint.mjs`、`bin/test-negative-lint.mjs` 与 `bin/verify-all.mjs` 坚持**零外部 npm 依赖**（纯 Node 内置模块实现），无头浏览器验机脚本 `bin/verify-workbench-playwright.mjs` 动态解析本地已安装 Playwright 与 Chromium / Microsoft Edge，全程 `100%` 离线可执行。

---

## 一、四层 OpenLLMWiki 编译架构与 AST 图谱不变量契约

### 1.1 单向四层编译有向无环图（4-Layer Knowledge Compilation DAG）

为根治长上下文直塞导致的*上下文腐烂（Context Rot）*、多轮自回归缺乏硬锚导致的*认知漂移（Epistemic Drift）*，以及双边连接文件引发的 $O(N^2)$ *毛球图谱爆炸*，本仓严格执行单向四层知识编译流水线（架构详述见 `[design.md](../../design.md)` 与 `[reports/03-openllmwiki-expert-corpus-and-distillation.md](../../reports/03-openllmwiki-expert-corpus-and-distillation.md)`）：

```text
[Layer 0 · Immutable Raw Evidence]
  ├── Project M Technology BP.pdf (2,778,491 B | SHA-256: 3a9921b0...0e37 | 严格只读)
  ├── Project M_访谈纪要_20261014.docx (1,741,854 B | SHA-256: 0a13de7d...6013 | 严格只读)
  └── raw/[已脱敏] + raw/documents/{project-m-bp-extracted,project-m-interview-20261014-extracted,workbuddy-v6-baseline-and-northstar}.md
         │  (单向溯源引用 sources[]，严禁反向覆写；源文本一律按不可信 Data-Only 隔离防二阶注入)
         ▼
[Layer 1 · Domain & Engineering Ontology Entities] (entity/*.md — 11 张原子实体卡)
  ├── 凝聚态主干与四分支 (5 卡): trunk-symmetry-band-topology, branch-founder-a-experiment,
  │   branch-researcher-c-dft-computation, branch-founder-b-topogivity-theory, branch-engineering-team-upro-execution
  ├── 商业 4P 与转化漏斗 (3 卡): project-m-4p-marketing-mix, crystal-conversion-death-funnel, three-stage-rocket-commercialization
  └── 认识论与确定性工程 (3 卡): openllmwiki-walk-forward-epistemology, two-layer-hard-chassis-soft-skill-rsi, ue4-packaging-deterministic-dag
         │  (概念奥卡姆剃刀：全仓卡片严格锁定在 canonical-terms.json 注册的 20 个标准 Slug)
         ▼
[Layer 2 · Miller's Law Mesoscopic Synthesis MOCs] (synthesis/*.md — 3 张中观综合枢纽卡)
  ├── project-m-4p-and-unit-economics-moc.md
  ├── openllmwiki-to-project-m-knowledge-engine-moc.md
  └── ue4-rsi-to-self-driving-crystal-lab-moc.md
         │  (严守米勒定律 3 <= related.length <= 7，剖析多实体交叉时的资本、物理与工程张力)
         ▼
[Layer 3 · Popperian Falsifiable Atomic Conclusions] (conclusion/*.md — 6 张可证伪原子推论卡)
  ├── physics-trunk-dominates-interview-vocabulary.md
  ├── topogivity-is-ml-rule-not-llm-engineering.md
  ├── academic-flywheel-lowers-stage1-cac-but-caps-tam.md
  ├── negative-synthesis-data-is-true-defensible-moat.md
  ├── walk-forward-backtesting-prevents-materials-hallucination.md
  └── non-technical-operator-rsi-bridges-wetlab-automation.md
         │  (一卡一核心决断 + falsification_condition >= 20 字符有限可检验失效边界 + 铁人反方辩护)
         ▼
[Derived Read-Only Deliverables] (严禁从派生视图反向污染 Canonical 卡片)
  ├── reports/01..05.md (合计 86,686 纯中文字符；其中 03 号报告单篇 27,284 纯中文字符 >= 10,000 门限)
  ├── skills/project-m-interview-strategist/ (SKILL.md 48 行有效正文 / 49 行含末尾换行 <= 150 行上限 + 3 份 references/)
  └── deliverables/v1.0.0/ (workbench.html + HANDOFF/PRODUCT/TECHNICAL 手册 + 4 组 1600×960 SVG/PNG 图表)
```

### 1.2 知识卡片 AST 结构与无向图拓扑硬契约（`schema.md` & `schema.json`）

`[bin/wiki-lint.mjs](../../bin/wiki-lint.mjs)` 对 `entity/`、`synthesis/`、`conclusion/` 下全部 20 张卡片执行零容忍静态语法与图论检查：

1. *9 项必填 YAML Frontmatter 字段*：
   - `id`：必须与文件名（去 `.md`）完全一致，且存在于 `[canonical-terms.json](../../canonical-terms.json)` 的 20 个冻结 Slug 清单内；
   - `title`：非空中文/中英标准标题；
   - `layer`：严格枚举 `"entity" | "synthesis" | "conclusion"` 且与所在物理子目录一致；
   - `category`：严格枚举 `"physics" | "founder" | "business" | "rsi" | "engineering" | "synthesis" | "conclusion"`；
   - `status`：严格枚举 `"solid" | "contested" | "archived"`；
   - `confidence`：三态置信度标签，严格枚举 `"[measured]" | "[documented]" | "[inferred]"`；
   - `sources`：非空数组，至少引用 1 份磁盘真实存在的 `raw/documents/*.md` 锚点或经核验的一/二级文献标识；
   - `related`：标准 Slug 数组，**长度必须满足米勒定律 `3 <= related.length <= 7`**，无重复项、无指向自身的自环（Self-loop）、无指向未注册/不存在文件的悬空边（Dangling edge）；
   - `falsification_condition`：长度 **`>= 20` 字符**的有限样本可检验波普尔证伪条件（严禁填写“待验证”“永不失败”等不可证伪空话）。
2. *4 大精确必填二级章节（H2 Headings）与非空正文校验*：
   - `## 核心命题与定义`
   - `## 证据与溯源`
   - `## 铁人反方辩护与失效边界`（强制执行 Steel-man Dissent，替反方构建最强物理/商业/工程反驳）
   - `## 面试与决策挂钩`
3. *全图单连通分量校验（Undirected BFS Connectivity）*：
   - 将 20 个节点与所有 `related` 边构造为无向邻接表，从首节点执行广度优先搜索（BFS），断言访问节点数 `visited.size === 20`（无向连通分量数 `= 1`，孤岛节点数 `= 0`）。

### 1.3 L1–L6 八步专家思维蒸馏技能包架构与诚实状态披露

遵循 `expert-thinking-distiller` 八步法（`L5 逐段解剖 -> L1 跨界术语表 -> L2/L3 价值不变量与求解依赖图 -> L4 触发-动作-停止决策规则 -> 目标技能封装 -> 人工抽检协议 -> L6 迁移双盲评测设计 -> 错账回归台账`），`[reports/03-openllmwiki-expert-corpus-and-distillation.md](../../reports/03-openllmwiki-expert-corpus-and-distillation.md)`（实测 `119,305 B`、`434` 行、**`27,284` 纯中文字符**）产出了可直接挂载的策略技能包 `[skills/project-m-interview-strategist/SKILL.md](../../skills/project-m-interview-strategist/SKILL.md)`：

- *精悍度与分层装载*：主技能文件 `SKILL.md` 严格压缩至 **`48` 行有效正文**（含末尾换行符 `split('\n')` 计 `49` 行，`7,949 B`，远低于 Rule §11 `<= 150` 行上限，契合 `scouting-agent` 回测证实的“40 行高信噪比提示词 `95.6%` 通过率优于 59 行膨胀版 `75.0%`”倒 U 型定律）；详尽术语消歧与 9 条 L4 规则拆分至 `[expert-glossary-and-decisions.md](../../skills/project-m-interview-strategist/references/expert-glossary-and-decisions.md)`，全球 SDL 对标与双轨试做速查卡挂载于 `[sdl-global-benchmark-and-intern-pitch.md](../../skills/project-m-interview-strategist/references/sdl-global-benchmark-and-intern-pitch.md)`。
- *评分器物理隔离与诚实评测状态*：留出集双盲评测题库与六维评分量表存放于 `[blind-eval-cases.md](../../skills/project-m-interview-strategist/references/blind-eval-cases.md)`，在 `SKILL.md` 与文件头部均声明**实验组运行态严禁加载禁令**（在启动真实自动通配扫描 `references/*.md` 的宿主双盲实测前，须将该文件移出活动技能 `references/` 目录至协调人隔离路径以彻底杜绝自动 Glob 泄漏）。当前 L6 评测状态如实标注为 **`结构就绪 · 能力增益未测（待独立匿名双盲运行后报告）`**——严守零伪造跑分铁律。

---

## 二、Spec-Kit 全生命周期契约与三道并发治理

### 2.1 Spec-Kit 规范体系与会话写权限互斥矩阵

本特性在 `[.specify/feature.json](../../.specify/feature.json)` 绑定活动特性 `001-project-m-interview-wiki`，由 `[constitution.md](../../.specify/memory/constitution.md)` 确立七条不可协商治理原则（Layer-0 不可变、波普尔可证伪、米勒定律连通图、三大事实护栏、正负双向确定性验机、零隐私离线自包含、三异构模型对抗收敛），并在 `specs/001-project-m-interview-wiki/` 下完整落盘：
- `[spec.md](../../specs/001-project-m-interview-wiki/spec.md)`（US1–US5、FR-001..015、SC-001..006）与 `[checklists/requirements.md](../../specs/001-project-m-interview-wiki/checklists/requirements.md)`；
- `[plan.md](../../specs/001-project-m-interview-wiki/plan.md)`、`[research.md](../../specs/001-project-m-interview-wiki/research.md)`、`[data-model.md](../../specs/001-project-m-interview-wiki/data-model.md)`、`[quickstart.md](../../specs/001-project-m-interview-wiki/quickstart.md)`、`[contracts/deliverable-schema.json](../../specs/001-project-m-interview-wiki/contracts/deliverable-schema.json)`；
- `[tasks.md](../../specs/001-project-m-interview-wiki/tasks.md)`（按 `S0 -> S1 -> S2 -> S3 -> S4` 编排 `T001..T019`，并行 Worker 之间可写路径集合交集严格为空集 $\emptyset$，从根源消除多智能体写写竞态）。

### 2.2 三条活跃道（`lanes.md`）与决策度量台账（`DECISION_LOG.tsv`）

- `[lanes.md](../../lanes.md)` 严格限制同一时刻最多 3 条活跃道：**Lane 1 主攻道**（卡片、报告、工作台与手册）、**Lane 2 评审道**（只消费产出的三异构模型对抗 Council）、**Lane 3 维护道**（Linter、负例自检与 Playwright 验机脚本）；任意子任务连续 3 次未过验收即触发熔断并写入三行诊断。
- `[DECISION_LOG.tsv](../../DECISION_LOG.tsv)` 按制表符分隔（TSV）逐行记录 `D01..D12` 关键架构与事实决策的 `decision_id, session, task_id, what, why, evidence, attempts, first_try_success, status`，支撑首次成功率审计与跨会话零漂移复盘。

---

## 三、UE4 出包确定性管线 × 受控 Agentic RSI 到 `Project M Agent` & `u-Pro` 工程架构蓝图

### 3.1 八维确定性管线同构技术规范表（UE4 Production DAG $\leftrightarrow$ Project M Self-Driving Crystal Lab）

> 详细源码级排障案例与面试白板推演脚本见 `[reports/04-ue4-rsi-interview-playbook.md](../../reports/04-ue4-rsi-interview-playbook.md)` 及卡片 `[ue4-packaging-deterministic-dag.md](../../entity/ue4-packaging-deterministic-dag.md)`、`[ue4-rsi-to-self-driving-crystal-lab-moc.md](../../synthesis/ue4-rsi-to-self-driving-crystal-lab-moc.md)`。

| 机制编号 | UE4 生产出包与 AgentOS 实测工程基线 (`[measured]` / `[documented]`) | `Project M Agent` × `Mu-PRO (u-Pro)` × 无人单晶炉群工程规范 (`[inferred]`) | 确定性不变量与防退化断言 |
|---|---|---|---|
| **M1 · 五态结果契约与唯一运行句柄** | 解决 `CookCommand` 提前报喜与跨秒日志张冠李戴：绑定 `-abslog` 进程内嵌命令行双向核验与五态退出契约 | 串联 `Topogivity -> VASP/OpenMX -> WannierTools -> 多温区炉 -> PXRD/PPMS`；每个算子强制输出 `pass / fail / invalid / unsupported / not_run` | 进程 `exit 0` 不等于成功：VASP 触及 `NELM` 未真收敛或 XRD 装样偏心一律判 `invalid`（派硬件检修单），严禁混入 `fail` 污染化学负样本相图 |
| **M2 · 工单遥测归因与瓶颈削峰** | 采集连续 **`179` 次**真实构建日志拆解双路径分布，定位美术出包均值 **`62 分钟`**（超 `60m` SLA）及老旧构建机拖慢 `15 分钟`，5 项改造压向 **`45 分钟`** | 建立年产 **`[已脱敏]` 样本**（周均 `~100` 管）端到端工单遥测账本，按粉体 `0->1` 与单晶 `1->10` 拆分排队耗时（Queue）与纯执行耗时（Exec） | 用实测分位数指导 **`[金额已脱敏]`** 硬件预算增购优先级（识别手套箱配料、炉道占槽或 XRD/PPMS 队列的真实卡点） |
| **M3 · 冷启动摊销与热曲线拼炉装箱** | 将热更阶段 **`7 -> 1`** 引擎 `cmdlet` 启动合并入单生命周期连跑，每次零硬件成本净省 **`3 分钟`** | **HPC 侧**：同晶系弛豫/静态/Wannier 节点内 `WAVECAR` 热接力；**湿法侧**：开发多温区炉热曲线兼容度装箱调度器（Thermal-Profile Bin Packing） | 将最高均温、保温平台与跨越包晶降温斜率兼容的多支石英安瓿拼入同一炉次/多温区槽位，摊销 `50–200 小时` 升降温空窗 |
| **M4 · 廉价不变量前置短路与防空表假绿** | 纯 Lua/配表改动依据 CL 差异直接跳过 **`5 分钟`** C++ 编译；拆分「过滤前原始变更数」与「过滤后阶段无变更证明」，防 `files=[]` 空表假阳性漏包 | **Tier 0** 毫秒级电中性 + 禁用贵金属/毒性过滤 + **Topogivity** 评分；**Tier 1** Non-SOC $E_{\text{hull}}$ + 对称性指示器；**Tier 2** 昂贵 `SOC-DFT` 与实炉排产 | 对称性指示器遇到非高对称点偶然简并外尔态盲区时显式输出 `unsupported` 转交 *Topogivity* 互补通道，严禁静默当成非拓扑材料淘汰 |
| **M5 · 高维变体规范化去重与集合守恒** | 证实底层着色器哈希去重率已达 **`8 倍`**，转向削减上游材质球变体开关；以 `14,472 = 2,200 + 12,272`（交集 `0`）守恒式消除 `14,383` 条门禁假红 | 对 MCMC 条件生成晶格执行 **Niggli 约化晶胞 -> `spglib` 多容差对称归一 -> 空间群与 Wyckoff 原型签名哈希**判重 | 每次批次流转强制断言 `N_in === N_dedup + N_rejected + N_invalid + N_promoted` 且两两交集为 $\emptyset$，阻断等价超胞重复算 DFT 或重复进炉 |
| **M6 · `-iterate` 双层白名单与批次全血缘** | 捕获线程数 `16 -> 17` 在第 `7,194` 行静默触发 `clearing all cooked content`、内外层白名单键名分裂及三层间接硬引用漏写 `29 字节` | **参数双白名单**：`NCORE/KPAR` 并行参数改动不废缓存；泛函/`ENCUT`/PAW 哈希微改强制向下游传递重算。<br>**湿法全血缘（Provenance Hash）**：绑定 `7N` 原料 ICP-MS 杂质谱、封管真空度、热电偶校准偏移及**温控仪实测回读曲线** | 绝不用外层下发的「设定温控配方」冒充炉膛内真实发生的「物理热历史回执」；某研究机构 2 年受限底座与自有增量数据通过血缘标签硬隔离 |
| **M7 · 面向非编程操作员的 `20 vs 11` 交互契约** | 服务非技术策划/QA 自助出包：以「用户点头能否凭空变出物理事实」划分 `incomplete(20)` 与 `needs_approval(11)`，且 `20` 绝对压制 `11` | 湿法材料博后与技术员零 Python/YAML 操作平面：缺天平称量、原料扫码或封管真空度时判 `incomplete(20)` 置灰开炉钮并一次性列全缺项；证据与安全全绿判 `needs_approval(11)` | 支持口语/拍照录入拆管观察（如「内壁白雾、针状富碲副相」）后台自动解析为强类型失败模态标签反显确认 |
| **M8 · 硬底盘 × 软 `SKILL.md` 双层受控 RSI** | 硬 TypeScript 底盘 + HMAC-SHA256 `run_replay` + 被动探针隔离 + 带外一次性令牌 × 软 `SKILL.md` 原子增量演化 | 硬代码/PLC 物理安全底盘（Default-Deny 认证元组包络）× 按「材料族 × 合成法」分治的软工艺增量剧本演进 | 显式划清「数字烘焙确定性 vs 湿法成核内禀随机性」边界：单炉真失败先入观察池，满 **$k \ge 2$ 独立复现炉次**方可进必拒负样本集；离线回放仅验安全与历史无冲突，不冒充实炉良率证明 |

> [!IMPORTANT]
> **跨界同构的物理边界声明（数字编译确定性 vs 湿法成核随机性）**：UE4 资产烘焙在锁定输入哈希后具备比特级确定性（`CookedHash` 恒等），但助熔剂法（Flux）与气相输运（CVT）单晶生长受异相成核势垒涨落、局部过冷度微扰与孪晶竞争支配，存在不可消除的**内禀偶然随机性（Aleatoric Nucleation Stochasticity）**——即完全相同的已核验遥测曲线仍可能产生成晶尺寸或副相比例涨落。因此，管线确定性治理在湿法端的目标是**100% 消灭人为配置漂移、传感器故障污染与越界安全事故（Epistemic & Operational Noise）**，而在负样本淘汰上严禁单炉一票拉黑（强制要求 **$k \ge 2$ 独立炉次复现失败**方可晋升硬拉黑禁区，单次异常暂存观察缓冲池并保留正交探索预算）。

### 3.2 `Project M Agent` 受控 Agentic RSI 四大安全与防自毒接口规范

在将自进化智能体接入含高温多温区炉及高挥发硫族/碲/砷前驱体的湿法实验室时，严禁采用纯自然语言提示词裸奔，必须执行以下经过三模型安全对抗验证的四道硬边界（溯源见 `[two-layer-hard-chassis-soft-skill-rsi.md](../../entity/two-layer-hard-chassis-soft-skill-rsi.md)` 与 `[non-technical-operator-rsi-bridges-wetlab-automation.md](../../conclusion/non-technical-operator-rsi-bridges-wetlab-automation.md)`）：

1. *硬安全底盘（Default-Deny 认证化学-容器包络）与软工艺剧本物理拆离（Hard Chassis × Soft `SKILL.md`）*：
   - **硬底盘（LLM 工具绝对不可写、不可绕过）**：摒弃仅对少数已知挥发元素（`Te/Se/S/P/As`）做被动黑名单抽查的脆弱模式，改为执行 **Default-Deny（默认拒止）已认证四元组安全白名单包络** `(precursor_elements, crucible_or_liner_material, sealing_atmosphere, max_temp_ramp_pressure_envelope)`——任何未经安全工程师签字注册的前驱体-坩埚/石英管相容性组合（如腐蚀 $\text{SiO}_2$ 石英管的碱金属/氟化物助熔剂或强放热失控配比）一律在底盘直接 Fail-Closed 拦截；同时硬锁冷却水流量与负压排风 PLC 联锁、单批次原料预算上限及未知动作硬抛 `UNKNOWN_ACTION`。离线 RSI 诊断会话运行于对生产工艺目录与数据库**只读**的受限沙箱内。
   - **软工艺剧本（ACE 原子增量演进）**：每个材料亚族维护人类专家可读的工艺剧本（如 `flux-rare-earth-telluride/SKILL.md`），严禁整篇全量重写（防简洁偏见洗丢低频防炸管特例），仅接受 `ADD | PATCH | MERGE_DEDUP | DEPRECATE` 四类带源批次 ID 与 `previousEntrySnapshot` 的原子补丁。
2. *被动设备探针防毒隔离闸与 $k \ge 2$ 复现升级门禁（Passive-Probe Quarantine & Replicate Threshold）*：
   - 借鉴 AgentOS 从 `14,050` 行事件流中滤除 `96.6%` 回执噪音、阻断 `20:5` 被动 `bluff_fail_open` 探针误导门禁自松绑的实测机制，架构上物理隔离认证实验员交互通道（`human-ui-verified`）与底层设备/模型工具日志通道（`agent-tool-call`）。凡热电偶断偶、停电、机械臂超时、VASP 节点 OOM 等基础设施被动异常，在采集层直接硬拒进入化学工艺演化种子池（抛 `PASSIVE_INFRA_FAULT_FORBIDDEN_IN_RECIPE_RSI`）；即便遥测确认无硬件故障，单炉合成失败亦先进入观察池，唯有经 **$k \ge 2$ 次独立炉次复现同一失败模态**后方可写入 Tier-1 必拒废炉回归集。
3. *底盘独占 `HMAC-SHA256` 确定性回放门禁的精确认识论边界（Retrospective Safety & Consistency `run_replay`）*：
   - 从 LLM 可调用工具集中彻底移除自填分数的 `record_ablation` 接口；任何候选工艺补丁（例如提议将离心甩滤温度下限由 `550 °C` 调整至 `585 °C`）必须由硬底盘进程亲自调用 `run_replay`，在**① 同族历史正样本无冲突回归集、② `30%` 双轴无未来泄漏留出集（时间截断 + `Leave-Crystal-Family-Out` 整族留出）、③ 已满 $k \ge 2$ 复现确认的历史炸管/严重副相必拒负样本集、④ 吸纳 海外课题组 *PRX Energy* 批判的「单张低信噪比 PXRD 无序固溶体灰区禁自动判新相」对抗集**上完成校验，并用存放在 LLM 不可达区域的底盘私钥签发 `HMAC-SHA256 replayDigest`。
   - **严格能力边界声明**：0-Token 离线历史回放**不能凭空证明尚未开炉的新温度点物理良率一定提升**——它的作用是在开炉前提供不可伪造的**回溯安全包络合规性、既有成功批次非退化一致性与已知废炉陷阱拦截证明**；真正的物理良率增益必须交由下游 `shadow` 影子排产与实炉对照实验裁决。
4. *事件驱动影子排产、实验室局域网 `mTLS/OIDC` 鉴权与 `< 30 秒` 湿法操作员四要素确认卡*：
   - 新工艺补丁默认进入 `shadow` 影子模式（仅后台对比预测与实炉结果，不接管排产），必须累计满规定真实出炉批次（严禁纯 `24h` 挂钟空转解锁）后方可申请转正；
   - 单机桌面审阅绑定 `127.0.0.1`（每启动随机 `Bearer/CSRF` + `Origin / Host` 校验），而在多操作员湿法车间手持平板场景下，带外签批服务端强制走**实验室隔离局域网受控 HTTPS（`mTLS` 设备双向证书或 `OIDC` 短时身份会话绑定 + CSRF 令牌）**，向实验科学家与一线博后呈现 **`< 30 秒` 可读完的四要素决策卡**：
     1. **脱敏失败血缘源**：触发本次修订的真实杂相批次 ID、实测温控残差与 XRD 副相峰摘要；
     2. **原子工艺 Delta Diff**：精确到单行温区、降温速率或离心甩滤温度的前后对比（附 `previousEntrySnapshot` 回滚锚点）；
     3. **底盘 HMAC 回放账单**：同族历史正样本无退化通过率与必拒废炉负样本拦截率（附 `replayDigest` 校验绿标，严守诚实分母，绝不把离线回放冒充实炉良率承诺）；
     4. **安全包络余量与炉时影响**：距石英管临界温压红线的安全裕度及对本周期拼炉排产耗时的净影响。
   - 科学家点击批准签发一次性带外 `humanApprovalToken` 后补丁方可晋升 `enforced`，且晋升后若连续出现预期外反例即自动熔断降级回 `shadow` 或 `< 5 秒` 一键回滚。

---

## 四、确定性机器验收命令、门禁矩阵（G1–G6）与版本隔离策略

### 4.1 完整本地复现与自验命令手册

在仓库根目录下按顺序执行以下四组命令，无需联网即可复现全部机器验收证据（已在 `[package.json](../../package.json)` 注册快捷脚本）：

```powershell
# 1. G1 正向图谱契约校验：核验 20 张卡片、9 项 Frontmatter、Miller's Law (3..7 度)、单连通 0 孤岛与 4 大 H2 章节
node bin/wiki-lint.mjs
# 如需输出机器可读 JSON 拓扑诊断：
node bin/wiki-lint.mjs --json

# 2. G1 负向自检证明（Rule §12 验收脚本自身的验收）：在系统临时目录隔离构造缺 falsification_condition、度数越界与悬空引用的坏卡，断言 wiki-lint 必须以退出码 1 拒绝，成功后本测试退出码为 0
node bin/test-negative-lint.mjs

# 3. 全仓校验器自身正负沙箱自测 + 全仓四维文本指标（字节/行数/关键字段/UTF-8 零 \uFFFD）、>=10,000 中文字数（G2）、[金额已脱敏]/助理教授/Topogivity 事实护栏与原始 PDF/DOCX SHA-256 零篡改核验（G3）及 4 组 SVG/PNG IHDR 二进制头核验（G4）
node bin/verify-all.mjs --self-test
# 分波次核验（例如仅验 Wave 1 基座与语料时显式传 --wave 1；全量发布封版不传 --wave，要求 0 fail & 0 skip）：
node bin/verify-all.mjs --wave 1
node bin/verify-all.mjs --out deliverables/v1.0.0/verification-report.json

# 4. G5 离线单文件工作台无头 Chromium/Edge 双视口真机交互验机：拦截一切 http/https 外链请求，验证 1440×900 桌面与 390×844 移动视口 scrollWidth 零横向溢出、点击全部 [data-tab] 与搜索过滤控件、0 console.error / 0 pageerror，并落盘截图与报告
node bin/verify-workbench-playwright.mjs
```

### 4.2 G1–G6 六大发布门禁判定契约表

| 门禁编号 | 绑定脚本 / 审计载体 | 确定性通过判据（Pass Criteria） | 典型阻断失败场景与排障指引 |
|---|---|---|---|
| **G1 · 图谱契约与负例自证** | `[bin/wiki-lint.mjs](../../bin/wiki-lint.mjs)` + `[bin/test-negative-lint.mjs](../../bin/test-negative-lint.mjs)` | 正式仓 `exit 0`（20 卡齐备、`3..7` 度、连通分量 `= 1`、`falsification_condition >= 20` 字符）；负例夹具触发 Linter `exit 1` 使自检脚本 `exit 0` | YAML 多行标量缩进错误、私自新增第 21 个未注册 Slug、单向引用造成度越界 → 运行 `node bin/wiki-lint.mjs --json` 定位具体卡片与字段 |
| **G2 · 语料规模与文本四维核验** | `[bin/verify-all.mjs](../../bin/verify-all.mjs)` | `03` 号报告单篇纯中文字符 `[\u4e00-\u9fff] >= 10,000`（实测 **`27,284`**）；全仓被检文本产物均打印字节、行数、关键字段与合法 UTF-8（`0` 个 `\uFFFD`） | GBK/带损编码写入引发 `\uFFFD` 替换符，或关键章节标题被误删 → 检查 `verification-report.json` 中 `key_fields_missing` 列表 |
| **G3 · 领域事实护栏与二进制零篡改** | `[bin/verify-all.mjs](../../bin/verify-all.mjs)` | `BP.pdf === 2,778,491 B` 且 SHA-256 精确匹配；`访谈纪要.docx === 1,741,854 B` 且 SHA-256 精确匹配；`[金额已脱敏]`、`[已脱敏]`、`[已脱敏]`、`助理教授`、`Topogivity` 断言全命中；全仓 `0` 本机用户主目录绝对路径泄漏 | 误写宿主绝对路径或混入 `[金额已脱敏]/ [金额已脱敏]` 旧错数 → 全局正则检索宿主机用户名并替换为相对路径或 `<REPO_VAULT>` 占位符 |
| **G4 · 高清矢量/位图架构图落盘** | `[bin/verify-all.mjs](../../bin/verify-all.mjs)` + `[diagrams-manifest.json](./assets/diagrams-manifest.json)` | `fig1..fig4` 共 4 对 `.svg` + `.png` 全部在位，PNG 二进制 `IHDR` 解析宽高 `1600×960`、文件体积 `> [已脱敏] B`（实测均在 `336 KB–451 KB`），节点编号与 `S0..S4` / `T001..T018` 一致 | 仅产出 Mermaid 源码未渲染落盘或中文渲染方框乱码 → 重新渲染 PNG 并通过视觉读取逐图核验文字无裁切 |
| **G5 · 离线工作台无头浏览器交互验机** | `[bin/verify-workbench-playwright.mjs](../../bin/verify-workbench-playwright.mjs)` | `0` 外部 HTTP(S) 请求、`0` `console.error`、`0` `pageerror`；桌面 `1440×900`（`scrollWidth <= 1440`）与移动 `390×844`（`scrollWidth <= 390`）全标签点击零横向溢出；`>= 2` 张 PNG 截图通过 `IHDR` 校验 | 引入 CDN 字体/脚本导致离线阻塞，或宽表格/长代码块在 `390px` 视口撑破容器 → 改用内联系统字体栈并为表格/代码块添加 `overflow-x: auto` 与 `max-width: 100%` |
| **G6 · 三异构模型两轮对抗盲审收敛** | `[COUNCIL_REVIEW.md](./COUNCIL_REVIEW.md)` & `[COUNCIL.md](../../specs/001-project-m-interview-wiki/COUNCIL.md)` | 3 席异构模型 Round 1 物理隔离盲审提取统一 `7` 项 Blocker 编号 → Wave 4A 修复重验 `G1–G5` → Round 2 对**同一批 Blocker** 逐项确认 **`7/7 已解决 · 3/3 PASS`**（`0` 未决反例） | 以 `2:1` 投票强压可复现反例，或三模型各提各话未在同一 Blocker 清单上做二轮核对 → 严格按编号闭环并重跑全套自动化门禁 |

### 4.3 交付物版本不可变隔离策略（Immutable Release Versioning Policy）

为保证面试复盘、多模型评审对账与后续试做期演进的可审计性，本仓库执行严格的版本目录隔离制度：

1. *Layer-0 永久冻结*：仓库根目录两份原始二进制文件（`Project M Technology BP.pdf` 与 `Project M_访谈纪要_20261014.docx`）及 `raw/` 目录下的抽取基线与 `manifest.json` 属于永久不可变证据层，任何后续版本严禁修改。
2. *`deliverables/v1.0.0/` 封版只读快照*：`deliverables/v1.0.0/` 承载 `001-project-m-interview-wiki` 特性（`S0..S4`）的完整交付物、图表资产、机器验收 JSON 与三模型评审账本。一旦 `S4`（`T018`）完成 `3/3` 异构模型收敛签收，整个 `deliverables/v1.0.0/` 目录即锁定为**不可变历史发布快照（Immutable Release Snapshot）**，禁止在后续迭代中就地静默覆写。
3. *下一代演进路由（`v1.1.0+`）*：当候选人进入面试后复盘、启动与工程负责人D团队的 14 天有界联合试做（回填真实湿法实验员盲测 `trial-record.json`），或需扩展第 21+ 张新材料族系知识卡时，必须：① 在 `specs/` 下新建增量特性目录（如 `specs/002-matteragent-working-trial/`）；② 将新版本工作台、手册与实测报告输出至全新版本目录 **`deliverables/v1.1.0/`**；③ 在 `[DECISION_LOG.tsv](../../DECISION_LOG.tsv)` 追加新会话决策行并保持向后可追溯。

---

## 五、核心技术要点总结

- **四层单向编译与零依赖 AST 门禁**：通过 **`raw/ -> 11 entity/ -> 3 synthesis/ -> 6 conclusion/`** 单向有向无环图与零外部依赖的 **`bin/wiki-lint.mjs`**（叠加 **`bin/test-negative-lint.mjs`** 故意失败负例自证），在代码层硬性锁死米勒定律（`3..7` 外链度）、单连通无孤岛、波普尔有限可证伪条件（`>= 20` 字符）与三大领域事实护栏。
- **高信噪比专家蒸馏与诚实评测披露**：基于 **`27,284` 纯中文字符**的 `03` 号报告蒸馏出仅 **`48` 行有效正文**（`49` 行含末尾换行，`<= 150` 行上限）的 **`skills/project-m-interview-strategist/SKILL.md`**，实现运行时词表与盲评留出集物理隔离，并如实标注 L6 状态为 **`结构就绪 · 能力增益未测`**。
- **UE4 确定性 DAG × 双层受控 RSI 工业级蓝图**：将 **`179` 次 UE4 构建遥测归因（`62m -> 45m`）**、**`7 -> 1` 冷启动融合**、**CL 差异短路防空表假绿**、**`8 倍` 去重与集合守恒**、**`-iterate` 双白名单**与 **`Hard Chassis × Soft SKILL.md`**（底盘独占 **`HMAC-SHA256 run_replay`**、被动设备故障防毒隔离、**`< 30 秒` 湿法实验员四要素带外确认卡**）无缝转化为 `Project M Agent` 与 `Mu-PRO (u-Pro)` 的生产控制面规范。
- **离线可复现 G1–G6 门禁与版本不可变隔离**：全套校验命令支持 `100%` 离线复跑，且严格执行 **`deliverables/v1.0.0/` 封版冻结、后续演进迁入 `deliverables/v1.1.0/`** 的工程基线治理。
