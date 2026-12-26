---
id: "two-layer-hard-chassis-soft-skill-rsi"
title: "硬代码底盘与软元技能双层解耦的非参数自改进架构 (Two-Layer Hard-Chassis x Soft-Skill Non-Parametric RSI)"
layer: "entity"
category: "rsi"
status: "solid"
confidence: "[documented]"
sources:
  - "raw/documents/[已脱敏原始凭证]"
  - "raw/documents/[已脱敏原始凭证]"
  - "raw/documents/[已脱敏原始凭证]"
related:
  - "openllmwiki-walk-forward-epistemology"
  - "ue4-packaging-deterministic-dag"
  - "branch-engineering-team-upro-execution"
  - "openllmwiki-to-project-m-knowledge-engine-moc"
  - "ue4-rsi-to-self-driving-crystal-lab-moc"
  - "non-technical-operator-rsi-bridges-wetlab-automation"
falsification_condition: "在≥100次含对抗性日志注入与异常设备参数的自动化排产回放测试中，若无硬代码底盘保护的纯文本SKILL.md实现0次安全联锁越界、0次伪造消融过关且长期规则零坍缩，则双层刚柔分离的必要性证伪"
---

# 硬代码底盘与软元技能双层解耦的非参数自改进架构 (Two-Layer Hard-Chassis x Soft-Skill Non-Parametric RSI)

## 核心命题与定义

*硬代码底盘与软元技能双层解耦的非参数自改进架构（Two-Layer Hard-Chassis × Soft-Skill RSI）*是一种在不微调基座大模型参数权重的前提下，让智能体系统通过经验反馈安全实现跨周期能力复利进化的生产级系统架构。用通俗工程语言概括：它把“负责诊断失败、起草增量规则与动态分配搜索预算的灵活大脑”装进可编辑的标准 `SKILL.md` 软元技能层，同时把“物理与安全联锁、信号防毒隔离、确定性回放计分、带外人类签批令牌与故障秒级回滚”锁死在不可被大模型绕过的确定性代码硬底盘（Hard Chassis）之中。

该架构直接吸收了元技能递归自优化范式 `Skill^∞`（`arXiv:2610.35434`）、增量上下文工程 ACE（`arXiv:2510.04618`）、达尔文哥德尔机 DGM（`arXiv:2505.22954`）与离线睡眠计算（Sleep-Time Compute，`arXiv:2504.13171`）的前沿成果，并针对真实生产环境的四大脆弱点实施刚柔切分：

1. *软认知与元过程规划层（Soft Editable Meta-Skill Plane）*：以宿主可原生加载的 `SKILL.md` 承载四阶段离线演进循环——① *轨迹聚类诊断（Diagnosis）*：从高信噪比失败与纠偏轨迹中定位规则缺口；② *结构化增量提案（Delta Proposal）*：严禁整篇重写提示词以防“简洁偏见”与“上下文坍缩”，仅输出 `ADD` / `PATCH` / `MERGE_DEDUP` / `DEPRECATE` 原子补丁；③ *物理隔离独立盲审打包（Isolated Review Packaging）*：剥离生成者内部推理链，送交独立评审席与级联异构风控席；④ *自适应搜索预算与低噪审阅卡交付（Adaptive Budget & Review Card）*：根据问题复杂度动态分配 $k \in \{1, 2, 3\}$ 候选分支，向人类输出 4 项硬证据摘要卡。
2. *不可绕过的硬编码执行底盘（Hard Deterministic Chassis）*：
   - *信号源三层防毒隔离闸*：严格分离认证人类通道（`human-ui-verified`）与被动运行探针（`passive-auto`）及模型自提工具调用，过滤超 `96%` 的原始执行过程噪音，彻底阻断“把模型顽固违规或设备瞬时通信抖动误判为规则太严、进而自动放宽护栏”的自毒化闭环。
   - *底盘独占 HMAC-SHA256 确定性回放门禁（Trace-to-Replay Ablation Gate）*：剥夺大模型手填消融分数的权限，由底盘回放器在“70% 开发回归集 + 30% 不可见留出集 + 必拒对抗负样本集”上自动执行 `WITHOUT` vs `WITH` 配对消融，并用仅底盘可读密钥签发 `HMAC-SHA256 replayDigest`。
   - *Fail-Closed 双锁与带外人类主权令牌（OOB `humanApprovalToken`）*：任何持久规则晋升必须在代码层同时验明合法 HMAC 回放签名与认证人类 UI/CLI 带外签发的一次性令牌；新规则默认进入 `shadow` 影子观察期（如满 `10` 轮真实评估且跨 `≥ 2` 独立会话），转入 `enforced` 后仍受“前 10 轮异常拦截率自动降级回 `shadow`”及内嵌 `previousEntrySnapshot` 秒级回滚保护。
   - *在线执行与离线演化异步解耦 + 4 维预算熔断*：在线主循环严禁实时改写全局持久规则；离线演化运行在只读受限沙箱内，并受硬编码时长、连续 3 次同错、最大轮次与最大 Token 熔断器（`PersistentGuard`）兜底。

## 证据与溯源

1. *学术基准与实机账本双重实证* `[documented]` / `[measured]`：在 `<REPO_VAULT>/YuHang-AgentOS-RSI-OpenLLMWiki` 核验档案中，`Skill^∞` 在 83 项跨领域任务基准 SkillsBench 上以 `60.7%` 通过率超越人工专家技能（`56.4%`）与 SkillEvolver（`54.5%`），在 KernelBench Level-3 取得 `1.62x` 加速比；ACE 增量规则手册在智能体基准上实现 `+10.6%` 净提升；DGM 借沙箱经验验证与演化档案树将 SWE-bench 通过率从 `20.0%` 推升至 `50.0%`。同时，在 `@vibe-x/agentos-dsh v2.15.0` 的实机运行账本中（`14,050` 行 `events.jsonl` 含 `96.6%` 工具回执噪音与 `488` 条有效治理事件；`94` 条 `feedback.jsonl` 中含 `20` 条被动 `bluff_fail_open` 顽固吹牛记录与仅 `5` 条真误拦），实测暴露出若无来源隔离，4:1 的被动噪音会直接诱导系统自我解除门禁武装；经双层加固设计后，该架构在固定 `12/12` 工具零膨胀约束下通过了三席异构模型（Claude Sonnet 5.5 / Gemini Carbon / Gemini Hydrogen）Round 2 `3/3 PASS` 对抗盲审。
2. *同源模型回音室与级联异构成本实证* `[documented]`：基于 Panickssery（`arXiv:2404.13076`）自偏好偏差定理、Estornell & Liu（NeurIPS 2024）同质辩论共享误解收敛证明及 RouteLLM（`arXiv:2406.18665`）超 `2x` 降本路由实证，硬底盘以 Tier 0 零 Token 程序校验打底，日常约 `85%` 低危流量维持轻量快模型隔离盲审，仅在约 `[已脱敏]` 高危/分歧/连续两次同错场景按需升舱单席异构风控位，兼顾零打扰与高危破盲。
3. *与 Project M 无人实验室架构的精确锚定* `[documented]`：据 `raw/documents/[已脱敏原始凭证]`（第 6、8、10、18 页）及 `raw/documents/[已脱敏原始凭证]`（第 2–6 页），Project M 拟投入早期阶段 `[金额已脱敏]`（BP 基线口径，其中 `[已脱敏]` 即 `[金额已脱敏]`建设自动化单晶/粉体实验室，采购机器人、合成炉与表征设备），由前大型相场模拟软件 `u-Pro` 首席架构师团队成员E负责软硬件管线集成，由具备量化交易策略与多智能体评测经验的工程负责人D负责 `Project M Agent`“将复杂物理判据深度转化为机器可执行约束，保障无人实验室连续排产”。双层刚柔解耦架构恰好为 `u-Pro` + `Project M Agent` 提供了工业级安全控制面。

## 铁人反方辩护与失效边界

- *铁人反方辩护（Steel-man Argument）*：反对“非参数双层 RSI”的有力观点来自两个相反方向：其一，*纯文本元技能派*认为硬编码底盘锁死了状态机与工具枚举，限制了智能体像 Gödel Agent（`arXiv:2410.04444`）那样在运行时动态发明全新工具与控制流的演化上限，且牺牲了纯 Markdown 跨宿主零代码迁移的轻便性；其二，*端到端参数微调派（RL/SFT）*认为在晶体结构生成与合成参数寻优中，把经验写成离散 `SKILL.md` 与 JSON 规则无法改变生成式扩散模型或能量势函数（MLIP）内部的连续潜空间分布，真正决定材料发现上限的仍是底层物理模型权重的微调。
- *回应与折中边界*：在操纵高温炉台、腐蚀性/挥发性前驱体与昂贵高纯原料（如 `7N级 Bi2Te3` 碲化物管线）的自主材料实验室（Self-Driving Lab）中，运行时自改控制流代码的爆破半径完全不可接受——最高炉温上限、升降温斜率、真空/惰性气氛联锁与预算熔断*必须*作为 Tier-0 物理宪法锁死在硬代码底盘与 PLC 校验层中，绝不允许任何大模型概率性覆写。与此同时，在湿实验年样本量仅约 `[已脱敏]` 个、单一材料族系初期仅有十余炉失败样本的小样本区间（见访谈纪要第 3 页），端到端微调大型模型极易过拟合崩溃，而按批次沉淀“同类工艺温度梯度与副相抑制增量 Playbook”的非参数 RSI 恰恰具备最高的小样本利用效率，并与半年一次的底层结构模型重训形成完美的快慢双环互补。
- *失效边界*：当底层物理场模型已拥有百万级同构湿实验在线闭环数据、且完全无需人类科学家审阅工艺假设即可在封闭微流控芯片内零风险试错时，符号化增量 Playbook 的边际价值将让位于端到端贝叶斯主动学习。

## 面试与决策挂钩

1. *面向工程负责人D（AI 工程负责人）的量化系统共鸣话术*：工程负责人D具备量化实盘交易系统策略开发与多智能体评测背景（BP 第 10 页）。面试时可直接点破量化交易与自主实验室的深层同构：在量化实盘中，策略信号层（Alpha Model）可以高频迭代，但风控柜台（Risk Engine：仓位上限、最大回撤熔断、防乌龙指校验、样本外回测门禁）必须是硬编码 Fail-Closed 代码；同理，`Project M Agent` 的文献工艺推理与主动学习提案应做在软 `SKILL.md` 与增量规则层，而物理判据约束、炉台参数安全包络、热电偶/机械臂被动故障隔离与历史批次离线回放消融必须做成硬代码底盘。
2. *面向团队成员E博士（硬件工程负责人，`u-Pro` 首席架构师）的软硬解耦方案*：针对设备传感器噪声与湿法故障混淆痛点，提出借鉴 AgentOS 信号源隔离铁律——将“石英管破损、热电偶断偶、机械臂抓取超时、VASP 节点 OOM”归入硬件/算力基础设施异常桶（严禁污染化学相图记忆），唯有经设备自检确认为“物理执行忠实完成但 XRD 检出杂相/未成核”的样本，才经脱敏归一化进入工艺增量规则候选池，并以 4 项硬证据审阅卡供实验科学家在 30 秒内一键签批进入下一批影子排产。
