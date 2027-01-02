export type ManualId = "identity" | "craft" | "archive" | "decks" | "courses" | "papers";

export type ManualStep = {
  title: string;
  body: string;
};

export type ManualAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type Manual = {
  id: ManualId;
  kicker: string;
  coverTitle: string;
  subtitle: string;
  footer: string;
  coverColor: string;
  coverInk: string;
  year: string;
  description: string;
  stepsLabel: string;
  steps: ManualStep[];
  excerptLabel: string;
  excerpt: string;
  reviewLabel: string;
  review: string;
  actions: ManualAction[];
  photo?: string;
};

export const ZHIHU = "https://www.zhihu.com/people/ao-ta-kang-007";
export const BILIBILI = "https://space.bilibili.com/1526329479";

export const MANUALS: Manual[] = [
  {
    id: "identity",
    kicker: "Field Manual · I",
    coverTitle: "Hang Yu",
    subtitle: "躬行",
    footer: "Person · Links · Site",
    coverColor: "#363126",
    coverInk: "#31291e",
    year: "2026",
    description:
      "Hang (Yohan) Yu. This library is the public desk: who I am, where I write, and the 2017 notes I still keep.",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "Name the person",
        body: "Hang (Yohan) Yu. The motto on the cover is the whole method: 纸上得来终觉浅，绝知此事要躬行.",
      },
      {
        title: "Point to the public desks",
        body: "Zhihu and Bilibili are the live writing and teaching rooms. This site is the shelf, not a feed.",
      },
      {
        title: "Open a volume",
        body: "Craft is how the work is done in public. Archive is the 2017 field notes that remain.",
      },
    ],
    excerptLabel: "Motto",
    excerpt: "纸上得来终觉浅，绝知此事要躬行",
    reviewLabel: "Before you leave",
    review:
      "If a link does not open a real desk — Zhihu, Bilibili, or a volume on this shelf — it does not belong on this cover.",
    actions: [
      { label: "Zhihu", href: ZHIHU, external: true },
      { label: "Bilibili", href: BILIBILI, external: true },
    ],
    photo: "/uploads/me.jpg",
  },
  {
    id: "craft",
    kicker: "Field Manual · II",
    coverTitle: "Craft",
    subtitle: "Writing · Teaching",
    footer: "Zhihu · Bilibili · 躬行",
    coverColor: "#945a3e",
    coverInk: "#4b281a",
    year: "2026",
    description:
      "The craft is writing and teaching in public. Zhihu and Bilibili are the desks. Reading is shallow until the work is done by hand.",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "Start from a real question",
        body: "Pick a problem that still resists a clean answer. Do not start from a blank template.",
      },
      {
        title: "Write the argument",
        body: "Put the claim where a reader can check it. Keep the evidence next to the sentence that needs it.",
      },
      {
        title: "Teach it in public",
        body: "Zhihu and Bilibili are the rooms. A note that never leaves the draft folder is not craft on this shelf.",
      },
      {
        title: "Keep the loop visible",
        body: "The motto is the review: 躬行. If the work was only read, it is not finished.",
      },
    ],
    excerptLabel: "First note",
    excerpt: "纸上得来终觉浅，绝知此事要躬行",
    reviewLabel: "Before you publish",
    review: "A note that never leaves the draft folder is not craft on this shelf.",
    actions: [
      { label: "Zhihu", href: ZHIHU, external: true },
      { label: "Bilibili", href: BILIBILI, external: true },
    ],
  },
  {
    id: "archive",
    kicker: "Field Manual · III",
    coverTitle: "Archive",
    subtitle: "2017 · 2026",
    footer: "Eleven field notes",
    coverColor: "#566044",
    coverInk: "#293024",
    year: "2017–2026",
    description:
      "Two 2017 field notes and nine recent research notes: Matrix Capsules, DeepMind Rainbow, AI tutors versus human 1:1 tutoring (a long report and a companion literature review), an AI-driven 3D scene pipeline, a Stageshow agent-skill teardown, mutation testing, a UE5 lighting course map, a line-cited a16z deep read, a book summary of AI for Learning, and a blind-test protocol for writing skills.",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "Matrix Capsule with EM Routing",
        body: "2017-12-17. Hang Yu and Suofei Zhang. A capsule takes a tensor and outputs a pose; routing by agreement is the unsupervised walk between layers. Open the full report.",
      },
      {
        title: "DeepMind Rainbow: Review",
        body: "2017-12-16. Six DQN extensions stacked. The note’s claim: for a value-based method, having a better target to learn is generally more effective than learning the target better.",
      },
      {
        title: "AI 导师与人类导师的差距",
        body: "2026-10-01. Hang Yu. Four separable components of 1:1 tutoring, the evidence spectrum behind 2 sigma, and why the motivation component is the one AI cannot replace. Open the full review.",
      },
      {
        title: "AI 驱动的 3D 场景生成管线",
        body: "2026-11-07. Hang Yu. Which Blender bridges and asset MCPs are actually maintained, the 2,400-asset CC0 texture stack, and a one-sentence-to-scene pipeline design with an audit gate.",
      },
      {
        title: "Stageshow 技能拆解",
        body: "2026-11-12. Hang Yu. Reverse-engineering an agent skill from a video: what it actually does, and whether its advertised self-check loop holds up.",
      },
      {
        title: "变异测试（Mutation Testing）调研",
        body: "2026-11-12. Hang Yu. Three installable skills, one working MCP server and a 13-language install table — plus why mutation score is a diagnostic, not a target.",
      },
      {
        title: "UE5 游戏光照设计",
        body: "2026-11-12. Hang Yu. A course map for Vertex School’s lighting course plus three lecture transcripts: theory, exteriors, and what to measure.",
      },
      {
        title: "AI 如何接近人类 Tutor · 研究综述",
        body: "2026-10-01. Hang Yu. The companion literature review: du Boulay's three decades of AIED work plus the 2020–2026 controlled experiments, organised around three design variables — withhold the answer, scaffold, keep a human in the loop.",
      },
      {
        title: "《AI for Learning》总结",
        body: "2026-10-01. Hang Yu. A book summary built from the official table of contents, both authors' public essays and two professional reviews — no pirated text: what the book argues, chapter by chapter.",
      },
      {
        title: "中文写作 Skill 盲测方案",
        body: "2026-11-25. Hang Yu. A blind-test protocol for writing skills: six arms, paired tasks, two blind judges — and the sample-size arithmetic that says a 96-task budget cannot settle every comparison.",
      },
      {
        title: "深读切片 · Agent 架构",
        body: "2026-10-06. Hang Yu. Nineteen a16z posts read end to end, with line-number citations: what agents can and cannot do yet, where leaky abstractions actually bite, and one correction to the brief.",
      },
    ],
    excerptLabel: "Period notes",
    excerpt: "Capsule: tensor in, pose out. Rainbow: six DQN extensions. AI tutor: 2 sigma is mostly a misquote. 3D: one sentence to a scene, with an audit gate. Stageshow: read the skill, not the video.",
    reviewLabel: "Before you leave",
    review:
      "These are period notes, not a claim that the 2017 numbers still lead the field. Read the reports; do not treat the shelf cards as the papers.",
    actions: [
      { label: "Capsule", href: "/archive/capsule" },
      { label: "Rainbow", href: "/archive/rainbow" },
      { label: "AI Tutor", href: "/archive/ai-tutor" },
      { label: "3D Pipeline", href: "/archive/scene-3d-pipeline" },
      { label: "Stageshow", href: "/archive/stageshow-teardown" },
      { label: "Mutation", href: "/archive/mutation-testing" },
      { label: "UE5", href: "/archive/ue5-lighting" },
      { label: "Agent 切片", href: "/archive/a16z-agent-architecture" },
      { label: "Tutor 综述", href: "/archive/tutor-review" },
      { label: "AI for Learning", href: "/archive/ai-for-learning-notes" },
      { label: "Skill 盲测", href: "/archive/skill-eval-protocol" },
    ],
  },
  {
    id: "decks",
    kicker: "Field Manual · IV",
    coverTitle: "Video Slides",
    subtitle: "Slides read aloud",
    footer: "YouTube · Bilibili · 躬行",
    coverColor: "#4f5b4a",
    coverInk: "#26301f",
    year: "2026",
    description:
      "Beloved video collections from YouTube and Bilibili, as readable slides. Each opens in a reader, links back to the original, and downloads as a PDF.",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "Open a video's slides",
        body: "Each entry is a PDF of a video's slides. Arrow keys page through; select thumbnails to jump.",
      },
      {
        title: "Watch or download",
        body: "Follow the link to the original video, or download the PDF to keep.",
      },
    ],
    excerptLabel: "Source",
    excerpt: "Video → PDF → download, no rebuild needed",
    reviewLabel: "Before you leave",
    review: "If a video's slides do not open on this shelf, they are not here yet.",
    actions: [{ label: "Browse video slides", href: "/decks" }],
  },
  {
    id: "courses",
    kicker: "Field Manual · V",
    coverTitle: "Courses",
    subtitle: "网课 · 课件 · 视频",
    footer: "CS2680 · Networking · Notes · Clips",
    coverColor: "#3f5b63",
    coverInk: "#1c2c31",
    year: "2026",
    description:
      "网课学习包：可下载的讲义、带旁白与字幕的讲解视频、逐页笔记与摘要。CS2680 另带一个可交互的学习站；人脉课是一套六集讲解视频。",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "打开一门课",
        body: "每门课是一份打包的档案：讲义、视频、文字与摘要，有的还带学习站。",
      },
      {
        title: "先读，再下载",
        body: "有学习站的课，先读站——有概念索引和全文搜索；没有学习站的课，从讲义和逐页笔记读起。",
      },
      {
        title: "视频带旁白",
        body: "每段讲解都有旁白和可开关的中文字幕；导览片是引子，讲义才是可以拿走的东西。",
      },
    ],
    excerptLabel: "Courses",
    excerpt: "CS2680 · Harvard SEAS · Fall 2026 ｜ How to Network · University of Michigan · 2026",
    reviewLabel: "Before you leave",
    review:
      "课程材料版权归各课程的原作者所有：CS2680 归 Harvard SEAS 与授课教师，人脉课归 University of Michigan 与 Coursera。这里是个人学习的整理，不是原站的分发。",
    actions: [{ label: "Browse courses", href: "/courses" }],
  },
  {
    id: "papers",
    kicker: "Field Manual · VI",
    coverTitle: "Papers",
    subtitle: "Research · Preprints",
    footer: "Monographs · Code · PDF",
    coverColor: "#633f48",
    coverInk: "#2a151b",
    year: "2017–2027",
    description:
      "Reproducible research monographs and working papers. Every study ships with a plain-English manuscript PDF, a visual & numerical supplement, an isolated Docker container, and a bilingual field glossary.",
    stepsLabel: "How to read this volume",
    steps: [
      {
        title: "Open a monograph room",
        body: "Read the plain-English abstract, flip through the embedded manuscript or supplement PDF on the desk, and inspect high-resolution empirical plates.",
      },
      {
        title: "Reproduce from one container",
        body: "Every figure and metric comes with its public GitHub repository, Linux Docker command, and cross-CPU floating-point verification.",
      },
    ],
    excerptLabel: "Standard",
    excerpt: "Paper + Supplement + Docker + Plain-English Glossary",
    reviewLabel: "Before you leave",
    review:
      "A claim on this shelf must point to the exact script, seed count, and exit code that produced its figure.",
    actions: [{ label: "Enter Paper Room", href: "/papers" }],
  },
];

export function getManual(id: string | undefined): Manual | undefined {
  return MANUALS.find((manual) => manual.id === id);
}
