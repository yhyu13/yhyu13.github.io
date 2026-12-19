import { useEffect } from "react";
import { Link } from "react-router-dom";

export function WeeklyPage() {
  useEffect(() => {
    document.title = "周报 · Hang Yu";
    document.body.dataset.mode = "gallery";
    return () => {
      document.title = "Hang Yu";
    };
  }, []);

  return (
    <article className="article-page">
      <div className="article-toolbar">
        <Link className="article-back" to="/identity">
          ← Identity
        </Link>
      </div>
      <div className="article-inner">
        <p className="article-kicker">Weekly note · 2026-12-14</p>
        <h1>这周能替你核对的三件事：成片、可玩切片、Agent 的回执</h1>
        <p className="article-meta">渲染调试、游戏引擎工具链、Agent 接真实工具 · 俞航</p>
        <div className="article-body">
          <p>
            截至 2026-12-14，公开仓库在 12 月 8 日到 13 日合入三批内容：八份 backlog deck 与 EditHere、DSH 插件知识库（#53，7baf7a7）；五份 deck、两个 skill 包与三个可玩切片（#54，0559d80）；以及 Agent Networking 决赛的成片、路演页面与交付矩阵（origin/master 到 2b9f43c）。下面只写渲染调试、游戏引擎工具链、Agent 接真实工具这三块里这批东西真正新增的部分。
          </p>
          <h2>一、渲染：成片先证明同秒同帧，再谈好不好看</h2>
          <p>
            <a href="/labs/agent-networking/">Agent Networking 决赛交付页</a>（e4ef236、8858a0b、6a1f03f）把 1 分钟开场、3 分钟主片、2 分钟路演、1 分钟收尾做成了四件可播产物。3 分钟主片不是屏录：5400 帧逐帧捕获，180.0 秒封顶，1920×1080@30fps、H.264/AAC；另外 494 帧序列随页面入库，避开 <code>video.seek</code> 在不同机器上的不确定性。
          </p>
          <ul>
            <li>D1 / D3 / D4 共用同一套 <code>window.seek(seconds)</code> 运行时；同一秒在任意机器上应渲染同一帧，用无损 PNG 抽帧比对验证（6a1f03f、eecae38）。</li>
            <li>修掉播放进入非首拍前的一瞬空白：媒体框在 <code>seek(0)</code> 时不会走 <code>seekLocal</code>，构造时先填入第 1 帧（6785660）。</li>
            <li>旁白不能按字数估时长。Edge-TTS 实测只有 3.7–4.0 字/秒，原先按 4.5 字/秒估算，D1-B4 给 3.432 秒音频只留 2.30 秒窗口，「验回执」三个字完全听不到；按音频实测时长重排后，最紧处留 0.46 秒余量（eecae38）。</li>
          </ul>
          <p>能替你核对的是：一个「看起来能播」的演示页，先量同秒抽帧是否一致、音频窗口是否够长；音画错位和首帧闪白通常出在时间轴和初始化顺序上，不在特效。</p>
          <h2>二、游戏引擎工具链：三个单文件 WebGL 切片，加一份 UE MCP 版本边界</h2>
          <p>#54（0559d80）新增三个单文件可玩切片，都不是拿截图充作品：</p>
          <ul>
            <li><a href="/labs/mech-dock/">潮界 07 · 机甲码头</a>（Three.js r169 / WebGL2，1.9 MB）：红圈锁定后不追踪，侧闪出圈再用飞拳短控反击；「泊位换模」只换泊位外观，玩法、边界、镜头和输入不变。</li>
            <li><a href="/labs/plaza-nights/">山镇夜市</a>（Three.js r169 / WebGL2，1.9 MB）：点街面寻路，封一条巷能绕行，两条都封则停等；20 名行人用固定种子，可回放 30 秒街网。</li>
            <li><a href="/labs/paper-rift/">纸裂岛</a>（单文件，1.2 MB）：云海是印在书页上的地面，群岛从中缝立起，挖、填、种树、翻页都会折纸。</li>
          </ul>
          <p>
            同一批还有两件给游戏工具链看的材料：<a href="/decks/ue-mcp-workbench">UE MCP Workbench</a>（#53，11 页）把 UE 5.8 已验收补丁做主线、5.9 Preview 2 放项目副本，先分清版本口径再盘 MCP 能力和实操验收；<a href="/decks/game-tools-agent-orchestration">游戏研发工具 Agent 编排</a>（#54）是一份 12 周、96 小时、三个逐级加难项目的课纲，从素材规范问答走到批量预检和候选包分诊。
          </p>
          <p>能替你核对的是：单文件 WebGL 原型能不能真离线跑、固定种子和封路绕行是否成立、换模型有没有动到玩法约束；以及 UE 工具链里每个 MCP 能力到底对应 5.8 还是 5.9 Preview 2。</p>
          <h2>三、Agent 接到真实工具：先看回执，再看它说了什么</h2>
          <p>
            Agent Networking（公开页 <a href="/labs/agent-networking/">/labs/agent-networking/</a>，我负责全栈、像素星城与端口自愈）是这批里最接近「Agent 接真实工具」的：外部 Agent 的移动指令按 1 秒同步周期进入 36×26 像素星城画布，走 BFS 寻路和指令队列；指令入库只是 <code>queued</code>，没有 <code>appliedCommandIds</code> 回执就不算到达（e4ef236、8858a0b、d4f6c80）。
          </p>
          <ul>
            <li>「假装做完了」被两道门拦住：未验签的 Waffo 回调直接 401 拒收；总账和事件时间线逐笔对账，订单可原子退款并冲正（README、index.html）。</li>
            <li>公开说明书给出的实测数字：18 个测试文件 / 135 个用例，478 ms 全绿；SQLite 实测记到 4 次 <code>blocked</code>、10 处脱敏，原词 0 残留；经济链路 27 项 HTTP 断言全通。</li>
            <li>另一条线是 <a href="/labs/edithere/">EditHere</a>（#53，7baf7a7）：把原图上的点、框、几何变化和视频时间点变成结构化反馈，附 1 分 43 秒口播、9 页拆解和 14 KB / 9 文件的 skill 包；页面写明工具本体以官方仓库为准，这里发布的是流程说明与自封装。</li>
            <li><a href="/archive/dsh-plugin-kb">DSH 插件知识库</a>（#53）逐项记了 14 个插件的安装版本、测试报告与坑位，并保留未收尾项。</li>
          </ul>
          <p>能替你核对的是：Agent 说「点对了」「做完了」「支付成功了」时，先查回执字段、验签和重复率，再看要不要信；哪些流程能交给 Agent、哪些必须留人，按这些边界划。</p>
          <h2>本周对自己不利的记录</h2>
          <ul>
            <li>Agent Networking 初赛库审计：1,473 场与同一 NPC 的对话里，67.9% 相邻消息同一发送者、89.5% 精确重复（同一句咖啡提问出现 683 次），9 段关系全被刷满 level 4；这才砍掉自由闲聊，改成确定性指令队列和可解释匹配（README、公开仓库）。</li>
            <li>成片旁白按 4.5 字/秒估算，实际语速只有 3.7–4.0 字/秒，导致 D1 1 处、D3 11 处、D4 3 处句子被截断，最严重的 D1-B4 只有 2.30 秒窗口却塞了 3.432 秒音频，「验回执」完全听不到（eecae38）。</li>
          </ul>
          <h2>找我，适合谈这些</h2>
          <ul>
            <li>成片或交互演示有音画错位、首帧闪白、<code>seek</code> 后画面不一致：给我页面或片子，我先量音频实测时长和同秒抽帧，再判断该改时间轴还是渲染路径。</li>
            <li>单文件 WebGL 切片或 UE MCP 工具链：我按离线可跑、固定种子、封路绕行和 5.8 / 5.9 Preview 2 的版本口径逐项核对，不只看截图。</li>
            <li>Agent 说「做完了」「点对了」「支付成功了」而你不信：我按 <code>appliedCommandIds</code> 回执、HMAC 验签、复读率和测试集帮你划清哪些能交给它、哪些必须留人。</li>
          </ul>
          <p>先写清你要核对的对象，以及你已经打开过的页面。再从 Identity 页的个人微信或公众号二维码联系。</p>
        </div>
      </div>
    </article>
  );
}