# TwinCity Media Asset Catalog · 媒体资产账本索引

> **真相源文件**：`.media/manifest.jsonl` (Append-Only Ledger)
> **已登记资产总数**：25 项（图像资产 8 项，配音资产 17 项）
> **契约遵守**：全量素材本地冻结，禁止任何运行时动态远程请求 (Zero Remote Fetch)

## 1. 图像证据资产表 (Visual Evidence Assets)

| 账本 ID | 归属节拍 | 相对路径 | 资产描述与用途 | 来源 (Source) |
|---|---|---|---|---|
| `img_001` | Beat 1 | `let-agent-find-you-friends/final-submission/assets/01-pixel-city-v0.5.png` | Beat 1 核心视觉资产：36x26 像素星城大图、物理时空沙箱、居民漫游与四大场馆 | `bundled` |
| `img_002` | Beat 2 | `let-agent-find-you-friends/final-submission/assets/phase2-pitfalls/01-restaurant-30rounds-slop.png` | Beat 2 试错铁证：餐厅 19 轮废话复读与语义精确重复 89.5% 崩坏实测 | `bundled` |
| `img_003` | Beat 2 | `let-agent-find-you-friends/final-submission/assets/phase2-pitfalls/03-privacy-plaintext-form.png` | Beat 2 试错铁证：相亲表单敏感隐私明文裸奔、未设防直传公有云 | `bundled` |
| `img_004` | Beat 2 | `let-agent-find-you-friends/final-submission/assets/phase2-pitfalls/02-bazi-astrology-score.png` | Beat 2 试错铁证：八字算命玄学黑盒刷分、缺乏因果事实依据 | `bundled` |
| `img_005` | Beat 3 | `let-agent-find-you-friends/final-submission/assets/03-sensitive-blocked-audit.png` | Beat 3 架构实证：五类敏感词代码级硬拦截、[▓▓▓] 前置打码与 blocked 审计流水 | `bundled` |
| `img_006` | Beat 4 | `let-agent-find-you-friends/final-submission/assets/02-knowledge-graph-evidence.png` | Beat 4 核心产物：端侧六关系图谱与双向《破冰简报卡》原文摘录与避雷清单 | `bundled` |
| `img_007` | Beat 5 | `let-agent-find-you-friends/final-submission/assets/04-waffo-hmac-ledger.png` | Beat 5 商业闭环：Waffo 收银台、到场防爽约保证金与 HMAC-SHA256 验签总账流水 | `bundled` |
| `img_008` | Beat 1 | `let-agent-find-you-friends/final-submission/assets/05-simcity-venues-v0.1.3.png` | 星城四大生态场馆高清坐标全景图 (备用/扩展资产) | `bundled` |

## 2. 语音合成资产表 (Voiceover Audio Assets · Edge-TTS)

| 账本 ID | 节拍 | 角色与音色 | 目标时段 | 实测时长 | 配音台词提要 | 音频路径 |
|---|---|---|---|---|---|---|
| `voice_001` | Beat 1 | **云希** (YunxiNeural) | 0.0s~12.0s | 11.925s | 在快节奏的现代生活中，每个人都渴望找到同频的伙伴，... | `.media/audio/voice/voice_b1_01.mp3` |
| `voice_002` | Beat 1 | **晓晓** (XiaoxiaoNeural) | 12.0s~18.0s | 9.525s | 欢迎来到 Agent Networking 星城。... | `.media/audio/voice/voice_b1_02.mp3` |
| `voice_003` | Beat 1 | **云希** (YunxiNeural) | 18.0s~24.4s | 10.575s | 但真正的‘不在场’不是放任自流。我们构建的是物理时... | `.media/audio/voice/voice_b1_03.mp3` |
| `voice_004` | Beat 2 | **云希** (YunxiNeural) | 25.0s~36.0s | 12.548s | 我们没有一上来就做假大空的展示，而是先踩平了行业最... | `.media/audio/voice/voice_b2_01.mp3` |
| `voice_005` | Beat 2 | **晓晓** (XiaoxiaoNeural) | 36.0s~43.0s | 11.964s | 结果触目惊心：89.5% 的消息是‘要不要一起喝咖... | `.media/audio/voice/voice_b2_02.mp3` |
| `voice_006` | Beat 2 | **云希** (YunxiNeural) | 43.0s~49.5s | 8.202s | 这种假聊代聊是对社交的伪造！我们果断推翻所有黑盒闲... | `.media/audio/voice/voice_b2_03.mp3` |
| `voice_007` | Beat 3 | **云希** (YunxiNeural) | 50.0s~65.0s | 16.637s | 重构后的第三代系统，首先把星城定义为‘时空约束沙箱... | `.media/audio/voice/voice_b3_01.mp3` |
| `voice_008` | Beat 3 | **晓晓** (XiaoxiaoNeural) | 65.0s~78.0s | 12.838s | 更关键的是，我们设立了代码级的隐私硬护栏。无论是用... | `.media/audio/voice/voice_b3_02.mp3` |
| `voice_009` | Beat 3 | **云希** (YunxiNeural) | 78.0s~89.4s | 12.85s | 前置引擎全部毫秒级拦截，实时打码为墨块，原词绝不出... | `.media/audio/voice/voice_b3_03.mp3` |
| `voice_010` | Beat 4 | **云希** (YunxiNeural) | 90.0s~105.0s | 16.125s | 没有了虚假的云端代聊，Agent 怎么促成连接？答... | `.media/audio/voice/voice_b4_01.mp3` |
| `voice_011` | Beat 4 | **晓晓** (XiaoxiaoNeural) | 105.0s~118.0s | 12.475s | 每一分匹配度，都附带原文摘录与置信度。当两位用户契... | `.media/audio/voice/voice_b4_02.mp3` |
| `voice_012` | Beat 4 | **云希** (YunxiNeural) | 118.0s~129.5s | 13.775s | 提取共同引用的书籍，列出双方都感兴趣的深聊话题，并... | `.media/audio/voice/voice_b4_03.mp3` |
| `voice_013` | Beat 5 | **云希** (YunxiNeural) | 130.0s~142.0s | 16.863s | 社交产品如何盈利并走向现实？我们接入了 Waffo... | `.media/audio/voice/voice_b5_01.mp3` |
| `voice_014` | Beat 5 | **晓晓** (XiaoxiaoNeural) | 142.0s~150.0s | 10.55s | 这一机制不仅根治了高净值人群的放鸽子痛点，更为星城... | `.media/audio/voice/voice_b5_02.mp3` |
| `voice_015` | Beat 5 | **云希** (YunxiNeural) | 150.0s~154.5s | 9.95s | 全部订单均通过 HMAC-SHA256 密码学验签... | `.media/audio/voice/voice_b5_03.mp3` |
| `voice_016` | Beat 6 | **云希** (YunxiNeural) | 155.0s~161.0s | 11.075s | 全仓 18 个核心文件，135 项自动化单测在 4... | `.media/audio/voice/voice_b6_01.mp3` |
| `voice_017` | Beat 6 | **晓晓** (XiaoxiaoNeural) | 161.0s~164.2s | 8.113s | 不在场，却从不缺席。Agent Networkin... | `.media/audio/voice/voice_b6_02.mp3` |

## 3. 字幕与时间戳索引

- **全景时序字幕表**：`.media/subtitles/script-subtitles.json` (包含 17 组完整对齐条目)
- **逐条字幕 SRT**：`.media/subtitles/voice_b*.srt`
- **逐条时间戳元数据**：`.media/subtitles/voice_b*.json` (包含 SentenceBoundary 纳秒偏移量)
