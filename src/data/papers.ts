export type PaperDocument = {
  id: "main" | "supplement";
  label: string;
  shortLabel: string;
  subtitle: string;
  href: string;
  pages: number;
  sizeLabel: string;
};

export type PaperMetric = {
  value: string;
  label: string;
  detail: string;
};

export type PaperPlate = {
  id: string;
  tabLabel: string;
  title: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  takeaway: string;
};

export type GlossaryTerm = {
  term: string;
  zh: string;
  plain: string;
  inProject: string;
};

export type GlossaryModule = {
  id: string;
  title: string;
  subtitle: string;
  terms: GlossaryTerm[];
};

export type Paper = {
  slug: string;
  callNumber: string;
  year: string;
  horizonBadge: string;
  title: string;
  subtitle: string;
  authors: string;
  affiliation: string;
  domains: string[];
  coverColor: string;
  banner: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  blurb: string;
  abstractPlain: string[];
  timeCapsuleNote: string;
  repoUrl: string;
  legacyRepoUrl?: string;
  documents: PaperDocument[];
  metrics: PaperMetric[];
  plates: PaperPlate[];
  dockerCommands: string;
  bibtex: string;
  glossary: GlossaryModule[];
};

export type ResearchBenchItem = {
  code: string;
  title: string;
  question: string;
  domain: string;
};

export const PAPERS: Paper[] = [
  {
    slug: "vmwm-2017-rewind",
    callNumber: "FM-P01",
    year: "Aug 2017 · 2027 Rewind",
    horizonBadge: "Aug 2017 Literature Cutoff × 2027 PyTorch 3DGS Stack",
    title: "How Do Deep Actor-Critic Networks Navigate a Virtual Water Maze?",
    subtitle: "Landmarks, Short-Term Memory, and Virtual Brain Lesions",
    authors: "Hang Yu",
    affiliation:
      "Department of Physics & Memory Systems Laboratory, Beckman Institute, University of Illinois at Urbana-Champaign",
    domains: ["NeuroAI", "Deep RL", "3D Gaussian Splatting", "Spatial Memory"],
    coverColor: "#633f48",
    banner: {
      src: "/papers/vmwm-2017-rewind/files/banner-3dgs-horizon.jpg",
      width: 1200,
      height: 260,
      alt: "Seamless 360-degree first-person 3D Gaussian Splatting panorama of the Beckman Virtual Morris Water Maze pool and seven distal landmarks",
    },
    blurb:
      "A completed August-2017 UIUC Beckman Institute undergraduate study rebuilt in pure-PyTorch 3D Gaussian Splatting inside Linux Docker: why always-visible landmarks let memoryless networks cheat via visual servoing, how brief-cue extinction and +90° room rotation prove spatial triangulation, and why virtual brain lesions reveal the need for a parallel striatal habit pathway.",
    abstractPlain: [
      "In neuroscience, the Morris Water Maze (MWM) is a classic test of spatial memory: a swimmer placed in a round pool of opaque water must find a hidden underwater platform by looking at distant landmarks around the room. Comparing a deep reinforcement learning (RL) agent trained for thousands of trials on one fixed goal against a human tested for 15 trials confuses two different mechanisms: slowly baking one coordinate into network weights versus rapidly holding a new place in short-term memory.",
      "Using a metric 3D Virtual Morris Water Maze modeled on the UIUC Beckman Institute human testing arena (37.2 m wide pool surrounded by seven asymmetric 3D landmark clusters), we interrogate raw-pixel Actor-Critic networks as controllable model organisms. After diagnosing and fixing four implementation bugs—including a 15-second elapsed-time reward formula that accidentally punished late escapes—we compare recurrent CNN+LSTM, memoryless CNN-Feedforward, and an exploratory June-2017 CNN+Self-Attention architecture (Vaswani et al., arXiv:1706.03762).",
      "We uncover a sharp behavioral split: when all seven landmarks stay visible, even a memoryless CNN-Feedforward network reaches 100.0% escape success via reactive visual servoing, proving that standard maze accuracy alone does not establish working memory. Extinguishing distal landmarks after a 1.5 s initial scan (plus a random ±90° turn) isolates true recurrent path integration (CNN+LSTM: 67.7 ± 2.1% vs. unstable memoryless rim-circling: 58.3 ± 23.9%). Zero-shot landmark-subset occlusion, +90° room rotation probes (shifting search from 79.2% SE to 76.2% NE), emergent Critic value hills (r = 0.96) and place/head-direction units, Guided Grad-CAM attribution, and three causal virtual lesion modes reveal both multi-landmark triangulation and why mammalian brains require a parallel dorsal-striatal shortcut alongside the hippocampus.",
    ],
    timeCapsuleNote:
      "Epistemic Time-Capsule Rule: Every scientific argument and all 34 bibliography entries in the main manuscript strictly obey an August 2017 cutoff (ending at July 2017 PPO and June 2017 Attention Is All You Need), while the simulator and reproducibility harness are rebuilt to 2027 engineering standards in vectorized PyTorch 3DGS + Linux Docker.",
    repoUrl: "https://github.com/yhyu13/VMWM-3DGS-ActorCritic-2017Rewind",
    legacyRepoUrl: "https://github.com/yhyu13/MSL-VirtualMorrisWaterMaze",
    documents: [
      {
        id: "main",
        label: "Main Manuscript (Plain-English Edition)",
        shortLabel: "Main Paper · 9 pp.",
        subtitle: "Two-column academic paper · 34 citations ≤ Aug 2017 · All 6 core empirical figures",
        href: "/papers/vmwm-2017-rewind/files/VMWM_2017_Rewind_Paper.pdf",
        pages: 9,
        sizeLabel: "566 KB",
      },
      {
        id: "supplement",
        label: "3DGS Visual & SIMD Reproducibility Supplement",
        shortLabel: "3DGS Supplement · 4 pp.",
        subtitle: "172-Gaussian arena blueprint · 7 Beckman landmark portraits · Docker AVX-512 vs. AVX2 FP32 benchmark",
        href: "/papers/vmwm-2017-rewind/files/VMWM_2017_Supplement.pdf",
        pages: 4,
        sizeLabel: "870 KB",
      },
    ],
    metrics: [
      {
        value: "100.0%",
        label: "3-Seed Hidden Escape",
        detail: "CNN+LSTM (6.24 s), CNN+Self-Attention (5.84 s), and reactive CNN-FF under 7 visible cues vs. 25.0% with the 2017 5(15−t) timer bug.",
      },
      {
        value: "80.3%",
        label: "30 s Probe Target Dwell",
        detail: "Unrewarded search time in Target SE quadrant when the underwater platform is secretly removed (chance = 25.0%, 4.67 crossings).",
      },
      {
        value: "76.2%",
        label: "+90° Cue-Rotation Shift",
        detail: "Rotating the outer 3D landmark ring +90° CCW shifts zero-shot probe search from SE into NE (virtual-goal crossings jump 23×: 0.18 → 4.20).",
      },
      {
        value: "67.7%",
        label: "Brief-Cue Dark Swim",
        detail: "Consistent working-memory escape (±2.1% SD) after landmarks vanish at 1.5 s + random ±90° spin, vs. ±23.9% SD memoryless rim-chaining.",
      },
      {
        value: "0.954",
        label: "Grad-CAM Action Split",
        detail: "Turn-Left vs. Turn-Right saliency discriminability for Guided Grad-CAM, versus 0.000 for 2017 VisualBackProp (stop_gradient).",
      },
      {
        value: "2.38e−7",
        label: "Docker CPU FP32 Drift",
        detail: "Max non-AVX scalar logit drift (0.0 between AVX-512 & AVX2); 3-seed escape stays locked at 100.0% across all CPU SIMD modes.",
      },
    ],
    plates: [
      {
        id: "panorama",
        tabLabel: "I · 3DGS Arena",
        title: "Plate I — 360° 3D Gaussian Splatting Horizon & 172-Ellipsoid Blueprint",
        src: "/papers/vmwm-2017-rewind/files/plate-1-3dgs-panorama.png",
        width: 3384,
        height: 2009,
        caption:
          "Stitched 360° first-person view from the center of the 37.2 m pool at 1.78 m eye height, paired with top-down 2σ Gaussian covariance ellipses and vertical height distribution.",
        takeaway:
          "One unified pure-PyTorch 3DGS renderer replaces the 2017 Windows Unity TCP bridge, rendering 32 parallel pools at >1,000 FPS inside headless Linux Docker with zero OpenGL driver dependencies.",
      },
      {
        id: "landmarks",
        tabLabel: "II · 7 Landmarks",
        title: "Plate II — Close-Up Portraits of All Seven Beckman Institute Landmarks",
        src: "/papers/vmwm-2017-rewind/files/plate-2-landmarks-gallery.png",
        width: 4050,
        height: 1924,
        caption:
          "Individual 240×180 camera renders isolating [0] Block Wall, [1] Corner Wall, [2] Tires, [3] Trees, [4] Columns, [5] Fountain, [6] Vases, and the Visible Beacon control.",
        takeaway:
          "Because the swimmer's 55° field of view spans less than one-sixth of the horizon, only 1–2 landmark clusters appear in any single frame—forcing active head-turning scan behavior.",
      },
      {
        id: "learning",
        tabLabel: "III · Timer Bug & Learning",
        title: "Plate III — Multi-Seed Acquisition, 15-Second Reward Bug Ablation & Swim Strategies",
        src: "/papers/vmwm-2017-rewind/files/plate-3-learning-rewards.png",
        width: 3203,
        height: 966,
        caption:
          "Escape learning curves across 3 random seeds, reward-formula ablation comparing clean +10 rewards against the legacy 5(15−t) bug, and Morris strategy progression.",
        takeaway:
          "Fixing the post-15 s negative reward inversion lifts escape accuracy from 25.0% to 100.0%, transitioning trajectories from 59.5% anxious wall-hugging (thigmotaxis) to 98.2% Direct Swim & Directed Search.",
      },
      {
        id: "triangulation",
        tabLabel: "IV · Probe & +90° Rotation",
        title: "Plate IV — Unrewarded Morris Probe Trial, Landmark Occlusion & +90° Room Rotation",
        src: "/papers/vmwm-2017-rewind/files/plate-4-probe-triangulation.png",
        width: 3217,
        height: 982,
        caption:
          "30 s unrewarded probe quadrant dwell distribution, zero-shot k-of-7 landmark-subset survival curves, and +90° counter-clockwise landmark-ring rotation.",
        takeaway:
          "Even when both southeast landmarks behind the goal (Block Wall + Fountain) are deleted simultaneously, CNN+LSTM reaches 100.0% escape by triangulating from opposite-rim landmarks.",
      },
      {
        id: "electrophysiology",
        tabLabel: "V · Place & Compass Cells",
        title: "Plate V — Virtual Electrophysiology: Critic Value Hill, Place Fields & Head-Direction Units",
        src: "/papers/vmwm-2017-rewind/files/plate-5-electrophysiology.png",
        width: 2940,
        height: 804,
        caption:
          "Heading-averaged Critic state-value map V(x,z) across the pool alongside emergent high-information LSTM spatial place-like units and polar compass-tuned units.",
        takeaway:
          "Without coordinate supervision, Critic V(x,z) forms a smooth radial hill over the hidden goal (goal-proximity correlation rising from r = 0.18 untrained to r = 0.96), while LSTM units develop 0.54-bit place fields and R_HD = 0.70 compass tuning.",
      },
      {
        id: "lesions",
        tabLabel: "VI · Grad-CAM & Brain Lesions",
        title: "Plate VI — VisualBackProp vs. Guided Grad-CAM & Three-Mode Virtual Brain Lesions",
        src: "/papers/vmwm-2017-rewind/files/plate-6-gradcam-lesions.png",
        width: 2672,
        height: 1235,
        caption:
          "Side-by-side saliency comparison on two pool viewpoints and progressive 0% → 90% silencing of recurrent temporal synapses (h_{t-1}), spatial LSTM cell bodies (h_t), and conv3 visual filters.",
        takeaway:
          "Cutting temporal memory wires (h_{t-1} → 0) completely spares visible-flag swimming (99.0%), whereas ablating LSTM cell bodies in a serial CNN→LSTM chain collapses both hidden and visible tasks—proving why real brains need a parallel striatal bypass.",
      },
      {
        id: "reproducibility",
        tabLabel: "VII · CPU SIMD Physics",
        title: "Plate VII — Docker CPU SIMD Floating-Point Drift vs. Multi-Seed Behavioral Invariance",
        src: "/papers/vmwm-2017-rewind/files/plate-7-simd-reproducibility.png",
        width: 3862,
        height: 1316,
        caption:
          "Single-step FP32 tensor drift across repeat runs, 1 vs. 16 OpenMP threads, AVX-512, forced AVX2, and non-AVX scalar mode versus closed-loop 288-episode navigation metrics.",
        takeaway:
          "Forcing non-FMA scalar math shifts single-step logits by 2.38×10⁻⁷ (2 ULPs), yet 3-seed escape accuracy remains locked at 100.0% (6.80 ± 1.05 s) across every CPU execution mode.",
      },
    ],
    dockerCommands: `git clone https://github.com/yhyu13/VMWM-3DGS-ActorCritic-2017Rewind.git
cd VMWM-3DGS-ActorCritic-2017Rewind
docker build -t msl-vmwm-3dgs:2027 .
docker run --rm -v "\${PWD}:/workspace" -w /workspace msl-vmwm-3dgs:2027 bash -lc \\
  "pytest tests/test_unit_vmwm.py -v && python -u tests/verify_deliverables.py --run-negative-self-test"`,
    bibtex: `@techreport{yu2017vmwm,
  author      = {Hang Yu},
  title       = {How Do Deep Actor-Critic Networks Navigate a Virtual Water Maze? Landmarks, Short-Term Memory, and Virtual Brain Lesions},
  institution = {Department of Physics and Memory Systems Laboratory, Beckman Institute, University of Illinois at Urbana-Champaign},
  year        = {2017},
  month       = aug,
  note        = {Plain-English completed edition rebuilt with reproducible PyTorch 3D Gaussian Splatting in Linux Docker (strictly constrained to August 2017 literature)},
  url         = {https://github.com/yhyu13/VMWM-3DGS-ActorCritic-2017Rewind}
}`,
    glossary: [
      {
        id: "neuro",
        title: "I · Water Maze & Brain Science (水迷宫与脑科学)",
        subtitle: "How neuroscientists separate mental maps from habits",
        terms: [
          {
            term: "Morris Water Maze (MWM)",
            zh: "莫里斯水迷宫",
            plain: "浑水大圆池底下藏一块看不见的救生踏板，逼着受试者只能看池外远景建筑认路。",
            inProject: "37.2 m 直径水池，救生台藏在东南象限 (5.0, −7.0) m 水面以下。",
          },
          {
            term: "Allocentric Navigation",
            zh: "异己中心导航（世界坐标脑地图）",
            plain: "脑子里建一张外部房间地图——不管从哪下水，看一眼罗马柱和喷泉就能算出台子在东南边（归海马体管）。",
            inProject: "每局随机起点、随机朝向出生，彻底封死“背按键顺序”作弊。",
          },
          {
            term: "Thigmotaxis",
            zh: "趋触性（贴墙乱转）",
            plain: "刚进水池不会认路时，一直贴着池壁蹭墙转圈的焦虑行为。",
            inProject: "未训练随机网络 59.5% 时间在贴墙转圈；训练收敛后降至 3.2%。",
          },
          {
            term: "Morris Probe Trial",
            zh: "撤台探索大考",
            plain: "训练好后偷偷拆掉水下救生台游 30 秒，看它是不是一直死守在原来放台子的地方打转。",
            inProject: "CNN+LSTM 在东南目标象限停留达 80.3%（随机瞎游仅 25.0%）。",
          },
          {
            term: "Spatial Triangulation",
            zh: "空间三角定位",
            plain: "同时结合多个方向的远端地标交叉定出自己的坐标，而不是死盯一块路牌。",
            inProject: "把东南台子背后的黑石墙和金喷泉同时删掉，靠对面地标依然 100% 找到目标。",
          },
          {
            term: "Path Integration",
            zh: "路径整合（盲走计步）",
            plain: "关灯看不到地标时，靠自己“刚转了几度、往前游了几步”的身体动作记忆推算当前位置。",
            inProject: "开局 1.5 s 后关掉全部地标并随机旋转 ±90°，检验真正的短期工作记忆。",
          },
        ],
      },
      {
        id: "rl",
        title: "II · Deep RL & Self-Attention (强化学习与注意力机制)",
        subtitle: "How pixels turn into value hills and motor choices",
        terms: [
          {
            term: "Actor-Critic & Value Hill",
            zh: "演员-评论家 & 价值山峰",
            plain: "评论家给水池每个位置打分（救生台正上方隆起一座平滑山峰），演员选转向和前进动作顺着山坡往上爬。",
            inProject: "训练后评论家打分与目标距离相关性从 r = 0.18 跃升至 r = 0.96。",
          },
          {
            term: "Visual Servoing",
            zh: "视觉伺服（无脑看图跟车）",
            plain: "不用任何记忆：原地转圈直到屏幕中间出现喷泉，然后保持它在屏幕正中一直往前游。",
            inProject: "解释了为什么完全没有记忆的 CNN-Feedforward 在常亮水迷宫也能拿到 100% 成功率。",
          },
          {
            term: "Place & Head-Direction Units",
            zh: "位置单元 & 头朝向指南针单元",
            plain: "网络内部自己长出来的“GPS 定位神经元”（到特定区域才亮）和“指南针神经元”（朝特定方向才亮）。",
            inProject: "LSTM 自动涌现出 0.54 Skaggs bits 的位置场与 R_HD = 0.70 的方向调谐。",
          },
          {
            term: "Causal Multi-Head Self-Attention",
            zh: "因果多头自注意力（2017年6月）",
            plain: "不用一步步传接力棒，而是开一个最近 16 帧的相册窗口，4 个探照灯同时翻看近处动作和远处地标。",
            inProject: "自动分化出盯眼前的局部头（回看 ~3 步）和记远景地标的长期头（Head 2 平均回看 9.34 步）。",
          },
        ],
      },
      {
        id: "lesions",
        title: "III · Interpretability & Brain Lesions (可解释性与虚拟脑损伤)",
        subtitle: "Opening the black box with gradients and virtual surgery",
        terms: [
          {
            term: "Guided Grad-CAM vs. VisualBackProp",
            zh: "引导梯度热力图 vs. 激活反传",
            plain: "VisualBackProp 只看哪里边缘亮，左右转热力图完全一样；Grad-CAM 顺着决策导数往回查，精准标出促成当前转向的地标。",
            inProject: "左右转区分度从 VisualBackProp 的 0.000 提升到 Guided Grad-CAM 的 0.954。",
          },
          {
            term: "Virtual Brain Lesion & Serial Bottleneck",
            zh: "虚拟脑损伤 & 串联瓶颈效应",
            plain: "不重训直接静音神经元：掐断跨时间记忆线（h_{t-1}）不影响游向红旗；但切掉串联 LSTM 细胞（h_t）会把唯一通道堵死。",
            inProject: "从计算上证明了为什么哺乳动物大脑必须在海马体旁进化出并联的“纹状体习惯捷径”。",
          },
        ],
      },
      {
        id: "systems",
        title: "IV · 3DGS & Floating-Point Physics (三维高斯渲染与浮点物理)",
        subtitle: "Fast pure-PyTorch rendering and cross-CPU determinism",
        terms: [
          {
            term: "3D Gaussian Splatting (3DGS)",
            zh: "三维高斯泼溅渲染",
            plain: "用 172 个带颜色、朝向和透明度的 3D 彩色椭球直接在 PyTorch 里投影合成 3D 世界，每秒超千帧。",
            inProject: "1:1 还原 Beckman 实验室水迷宫与 7 大地标，彻底摆脱 Windows Unity TCP 卡顿。",
          },
          {
            term: "SIMD (AVX-512 / AVX2) & FP32 ULP Drift",
            zh: "CPU 向量指令集与单精度尾数漂移",
            plain: "浮点数加法不满足结合律；不同 CPU 一次并排加 16 个数或 8 个数，最后一位小数会有 ~10⁻⁷ 舍入差，但多随机种子统计均值完全不变。",
            inProject: "Docker 内实测 AVX-512 与 AVX2 零差异，强制切标量仅漂移 2.38×10⁻⁷，3 种子成功率恒为 100.0%。",
          },
        ],
      },
    ],
  },
];

export const RESEARCH_BENCH: ResearchBenchItem[] = [
  {
    code: "Bench · 02",
    title: "Meta-RL for Fast 15-Trial Human-Like Episodic Place Learning",
    question:
      "Keeping recurrent / self-attention state alive across consecutive trials with frozen weights θ while relocating the hidden platform every 5-trial block (Wang et al. 2016 / RL²), enabling direct Trial 1→5 curve fitting against Beckman MSL human cohorts.",
    domain: "NeuroAI · Meta-RL",
  },
  {
    code: "Bench · 03",
    title: "Two-Pathway Hippocampal–Striatal Bypass & Continuous Motor Control",
    question:
      "Adding an explicit parallel dorsal-striatal skip pathway alongside the recurrent memory core under continuous angular/linear swimming control so full cell-body hippocampal lesions spare beacon guidance.",
    domain: "Systems Neuroscience · Continuous Control",
  },
];

export function getPaper(slug: string | undefined): Paper | undefined {
  return PAPERS.find((paper) => paper.slug === slug);
}
