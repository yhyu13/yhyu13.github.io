# Phase 0 Research & Architectural Decisions: Project M Interview OpenLLMWiki

**Feature**: `001-project-m-interview-wiki`  
**Date**: 2026-12-26  
**Status**: All clarifications & factual discrepancies resolved (`0` open unknowns)

---

## R1 · 早期阶段融资规模对账（`[金额已脱敏]` BP 基准 vs `[金额已脱敏]` 访谈纪要快照）

- **Decision**: 全仓对外与财务测算统一以 **`[金额已脱敏]人民币` 早期阶段**为主基准，资金用途严格按 **`[已脱敏]`（`[金额已脱敏]`）旗舰无人实验室与核心设备** + **`[已脱敏]`（`[金额已脱敏]`）核心团队建设与市场拓展**闭合；同时在原始对账层与商业报告中显式保留 `2026-10-14` 访谈纪要第 7 页“两家一线机构各给 `[金额已脱敏]` 投资意向书（共 `[金额已脱敏]`）及 4 家机构后期尽调”作为*融资安排谈判快照注释*。
- **Rationale**: 直接核对 `Project M Technology BP.pdf` 第 18 页原文确认正式募资诉求为 `[金额已脱敏]`（`[已脱敏] / [已脱敏]`），历史 `<WORKBUDDY_SPACE>` V3 稿曾因直接套用访谈口头融资安排总额 `[金额已脱敏]` 乘以 `[已脱敏] / [已脱敏]` 制造出 `[金额已脱敏]/ [金额已脱敏]` 的 P0 派生错误，已在 V4–V6 完成审计修复。双层透明记录既守住 BP 硬基准，又在面试中展现出候选人读透了融资融资安排动态。
- **Alternatives Considered**:
  - *仅写 `[金额已脱敏]` 而忽略访谈纪要 `[金额已脱敏]`*：会被深读过访谈纪要的评审质疑遗漏两家投资方 投资意向书 进展。
  - *以 `[金额已脱敏]` 替换 BP 基准*：直接违反历史 V6 审计决议并与正式 BP 第 18 页冲突。

---

## R2 · 创始团队学术头衔与 AI 代表作边界核验

- **Decision**:
  1. **创始人A（创始人，物理世界总负责人）**：锁定官方职称为某研究型大学物理系**助理教授、博士生导师（Assistant Professor）**（海外高校博士、海外高校博后、2024 青年学者计划），聚焦拓扑/磁性半金属与高迁移率二维范德瓦尔斯单晶（如 `GdTe3`、Kagome 体系）生长、微纳加工及极低温强磁场量子输运；严禁在任何文档或口播中误称为“副教授”。
  2. **联合创始人B（联合创始人，AI 大脑总架构师）**：锁定某研究型大学物理系助理教授、博导（海外高校博士、海外高校 海外博后项目 博后），明确其核心学术主线为**对称性与解析性能带拓扑理论**，其标志性 AI 论文为 *Topogivity: A Machine-Learned Chemical Rule for Discovering Topological Materials*（基于元素周期表化学组分快速估算拓扑亲和度的**可解释机器学习启发式规则**），绝非大模型训练或工业级多智能体工作流工程。
- **Rationale**: `Project M Technology BP.pdf` 第 9 页已白纸黑字印明两位均为某高校助理教授、博导；而将 *Topogivity* 精准界定为“昂贵 DFT 之前的零成本可解释化学初筛规则”，不仅避免在联合创始人B面前外行强行套大模型概念，更能顺理成章引出候选人在“多步异构管线确定性编排与非参数 RSI Harness”上的互补价值。
- **Alternatives Considered**:
  - *沿用 BP 笼统表述“AI 方法应用”不作细分*：无法区分科学启发式发现与生产级智能体软件工程，丧失候选人核心生态位论证支点。

---

## R3 · 北极星演进策略（VC 路演幻灯片 → 可复利面试作战知识库）

- **Decision**: 封存 `<WORKBUDDY_SPACE>` 面向投资人的 16 页路演 PPT 与配音网页作为只读事实基线，在 `Project M` 仓全新构建基于四层编译 DAG（`raw -> entity -> synthesis -> conclusion`）的面试作战系统与单文件交互工作台。
- **Rationale**: 投资人路演追求“3 分钟讲清宏大愿景”，而核心工程岗位面试追求“30 分钟经受住物理边界、炉台吞吐、软件架构与异常恢复的连续追问”。OpenLLMWiki 的不可变证据溯源、铁人反方辩护与波普尔证伪条件天然适配高强度面试攻防。
- **Alternatives Considered**:
  - *在旧路演 HTML 上增改几页面试备注*：叙事视角（卖股权 vs 谈架构落地）根本冲突，且无法承载 `>=10,000` 字专家语料蒸馏与 20 节点连通知识图谱。

---

## R4 · 统一 20 节点图谱契约与 Miller's Law 无向连通约束

- **Decision**: 采用统一的 9 字段 YAML Frontmatter（`id`, `title`, `layer`, `category`, `status`, `confidence`, `sources`, `related`, `falsification_condition`）与 4 大必填二级标题（`## 核心命题与定义`、`## 证据与溯源`、`## 铁人反方辩护与失效边界`、`## 面试与决策挂钩`），强制每卡 `3 <= related.length <= 7` 且全图在 `N > 1` 时构成单一无向连通分量（`0` 孤岛）。
- **Rationale**: 统一三层卡片的字段与章节模具可消除 4 路并行作者（`@founders-phys`、`@biz-4p-analyst`、`@wiki-distiller`、`@ue4-rsi-coach`）之间的跨层接口歧义；Miller's Law `3..7` 度约束既防止单节点沦为大杂烩索引，又保证面试中任意话题可在 2 跳之内串联物理、商业与 UE4-RSI 工程证据。
- **Alternatives Considered**:
  - *按 `entity / synthesis / conclusion` 设置三套完全不同的字段名*：增加并行写作字段拼写出错率，且不利于前端 `workbench.html` 统一渲染卡片检视器与证伪边界。

---

## R5 · 零依赖 ESM 图谱校验器与沙箱负例自检架构

- **Decision**: 使用纯 Node.js 标准库（`node:fs`, `node:path`）编写 `bin/wiki-lint.mjs`，内置支持单行标量、双引号转义、块标量（`|` / `>`）、行内数组与列表序列的容错 YAML 解析器，并暴露 `--root <dir>` 与 `--json` 参数；配套 `bin/test-negative-lint.mjs` 在 `os.tmpdir()` 中构造残缺夹具断言 Linter 返回退出码 `1`。
- **Rationale**: 零外部 npm 包依赖确保在任何离线 Windows/macOS 环境下开箱即跑；支持块标量与列表变体避免并行作者因合法 YAML 排版差异触发假阳性报错；`--root` 参数让负例测试完全在系统临时目录运行，零污染正式知识库目录。
- **Alternatives Considered**:
  - *引入 `js-yaml` 与 `ajv` 第三方依赖*：需要联网 `npm install`，增加离线环境脆弱性。
  - *用脆弱的单行正则拆分冒号解析 YAML*：遇到带冒号的中文标题或折行 `falsification_condition` 会静默截断。

---

## R6 · 八步专家思维蒸馏（`L1–L6`）与 `<150` 行精悍目标技能拆分

- **Decision**: 在 `reports/03-openllmwiki-expert-corpus-and-distillation.md` 中完整承载 `>= 10,000` 纯中文字符的 OpenLLMWiki + AgentOS-RSI 深度语料与 `expert-thinking-distiller` 八步萃取全记录，同时将产出技能 `skills/project-m-interview-strategist/SKILL.md` 严格压缩在 `150` 行以内，把详尽术语表与双盲评测集下沉至 `references/`，并将评测状态诚实标注为“结构就绪 · 能力增益未测（待独立匿名双盲运行后报告）”。
- **Rationale**: 同时满足用户对 `>= 10,000` 字专家知识库深度的硬要求、Rule §11“一个 skill 不超过 150 行”的反膨胀纪律，以及 `expert-thinking-distiller` 严禁伪造未经双盲实测提升数字的学术诚实红线。
- **Alternatives Considered**:
  - *把上万字语料直接塞进 `SKILL.md`*：严重违反技能精简准则并污染运行时上下文窗口。

---

## R7 · UE4 确定性打包管线 × 非技术操作员 RSI 与无人单晶实验室八维同构

- **Decision**: 建立从 UE4 大型项目打包治理（`179` 次构建日志分析、`62 min -> 45 min`、`7 -> 1` 进程启动合并、CL 变更集跳过、`8x` Shader 变体去重、`-iterate` 确定性白名单、非技术策划/QA 交互触发）加上双层 Agentic RSI（硬代码安全锁 × 软 `SKILL.md` 增量规则）到 Project M 干湿闭环（`Topogivity -> DFT -> u-Pro / 单晶炉阵列 -> XRD/输运表征 -> 失败负样本写回`）的 8 对 1 结构同构矩阵。
- **Rationale**: 物理学家与 `u-Pro` 架构师最警惕“只会调现成 LLM API 却不懂长耗时物理/计算流水线容错与硬件安全边界”的 AI 工程师。在无人实验室中，炉温上限、升温斜率与有毒气氛联锁必须锁死在不可被大模型覆写的硬代码底盘（Hard Chassis），而合成初始配方微调与文献经验提取则放入经回放消融验证的软技能层（Soft Skill）——这正是候选人最独特的工程壁垒。
- **Alternatives Considered**:
  - *泛谈通用多智能体编排框架（如 LangGraph / AutoGen 概念）*：工程负责人D本身具备多智能体与量化实盘经验，泛谈开源框架毫无差异化竞争力。

---

## R8 · 离线单文件可视化工作台、无头 Playwright 验机与三异构模型对抗评审

- **Decision**: `deliverables/v1.0.0/workbench.html` 采用零外部 CDN 的单文件内联 HTML/CSS/JS + 内联矢量图架构；由 `bin/verify-workbench-playwright.mjs` 调用本机 Chromium/Edge 在桌面 `1440×900` 与移动 `390×844` 下点击全标签验证零溢出零外链并截图；最后由 `Claude Sonnet 5.5`、`Gemini Hydrogen`、`Gemini Neon` 三席异构模型执行两轮盲审与同一批 Blocker 收敛。
- **Rationale**: 遵循 Rule §12（网页类产物必须用浏览器自动化跑关键交互再截图，不能只截首屏）与 Rule §13（同源模型存在共享盲区，必须用 3 个异构模型以同一批 Blocker 为收敛单位对账）。
- **Alternatives Considered**:
  - *依赖外部 Tailwind/Mermaid/ECharts CDN 渲染工作台*：离线或内网演示时直接白屏，违反零外部请求红线。
