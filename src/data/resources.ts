export type SiteId = 'framer' | 'awwwards' | 'recent' | 'thrine' | 'reactbits';

export type WorkflowStage =
  | 'all'
  | 'layout'
  | 'inspiration'
  | 'moodboard'
  | '3d'
  | 'components';

export interface SiteResource {
  id: SiteId;
  index: string;
  name: string;
  subtitle: string;
  tagline: string;
  url: string;
  secondaryUrl?: { label: string; url: string };
  stage: Exclude<WorkflowStage, 'all'>;
  stageLabel: string;
  metricValue: string;
  metricLabel: string;
  audioQuote: string;
  highlights: string[];
  tags: string[];
  accent: string;
  badgeStyle: string;
  aiPromptZh: string;
  aiPromptEn: string;
  usageTip: string;
}

export const WORKFLOW_STAGES: { id: WorkflowStage; label: string }[] = [
  { id: 'all', label: '全部 5 站' },
  { id: 'layout', label: '整站风格' },
  { id: 'inspiration', label: '创意交互' },
  { id: 'moodboard', label: '审美素材库' },
  { id: '3d', label: '交互 3D' },
  { id: 'components', label: '即用动效组件' },
];

export const SITE_RESOURCES: SiteResource[] = [
  {
    id: 'framer',
    index: '01',
    name: 'Framer Gallery',
    subtitle: '高质量动态网站案例精选',
    tagline: '上百套高审美动态案例，覆盖 8 大类别与 24 个细分场景，看中风格直接交给 AI Agent 复刻。',
    url: 'https://www.framer.com/gallery/',
    secondaryUrl: { label: 'Framer Templates', url: 'https://www.framer.com/marketplace/templates/' },
    stage: 'layout',
    stageLabel: '整站风格参考',
    metricValue: '8类 / 24场景',
    metricLabel: '上百套动态案例',
    audioQuote:
      '这里精选了上百套高质量动态网站案例，覆盖 8 大类别、24 个细分场景，个人作品集、品牌官网、产品落地页全都有。3D 首屏、滚动穿梭、粒子流光，看中喜欢的风格直接复制给你的 AI Agent。',
    highlights: [
      '覆盖个人作品集、品牌官网、SaaS 与产品落地页 24 个细分场景',
      '自带 3D 首屏、滚动穿梭视差、粒子流光等热门动态结构参考',
      '结构极简克制，适合作为 Vibe Coding 开工前的整站布局基线',
    ],
    tags: ['3D 首屏', '滚动穿梭', '粒子流光', '落地页', '作品集'],
    accent: '#2563EB',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200/80',
    aiPromptZh:
      '参考 Framer Gallery 顶级产品官网审美：采用极简大留白排版与高对比字阶，首屏内置轻量化 3D 透视焦点舞台与细腻粒子流光背景，随滚动触发平滑视差穿梭与分层显现，避免廉价渐变和冗余卡片边框。',
    aiPromptEn:
      'Follow Framer Gallery flagship landing-page aesthetics: clean editorial typography, generous whitespace, an interactive 3D hero focal stage with subtle ambient particle shimmer, and smooth scroll-driven depth parallax transitions.',
    usageTip: '开工前花 3 分钟按场景筛选同品类案例，截一张首屏图 + 复制下方提示词直接喂给 AI Agent。',
  },
  {
    id: 'awwwards',
    index: '02',
    name: 'Awwwards',
    subtitle: '网页设计界的奥斯卡',
    tagline: '收录 4 万+ 全球获奖网页，直看月度最佳榜单，快速捕捉滚动视差与沉浸式交互灵感。',
    url: 'https://www.awwwards.com/',
    secondaryUrl: {
      label: '直达月度最佳榜单 (SOTM)',
      url: 'https://www.awwwards.com/websites/sites_of_the_month/',
    },
    stage: 'inspiration',
    stageLabel: '创意交互天花板',
    metricValue: '40,000+',
    metricLabel: '全球获奖作品',
    audioQuote:
      '网页设计界的奥斯卡，收录了 4 万多个全球优秀网页和获奖作品。直接看它的月度最佳榜单，滚动视差、创意转场、沉浸式交互全都有，特别适合找眼前一亮的设计灵感。',
    highlights: [
      '直奔 Sites of the Month 月度最佳榜单，过滤掉平庸模板直接看顶尖水平',
      '聚合滚动视差、创意页面转场、沉浸式叙事与实验性动效',
      '拆解 Design / Usability / Creativity / Dev 四维标准校准产品质感',
    ],
    tags: ['月度最佳', '滚动视差', '创意转场', '沉浸式交互'],
    accent: '#18181B',
    badgeStyle: 'bg-zinc-100 text-zinc-800 border-zinc-300/80',
    aiPromptZh:
      '注入 Awwwards 月度最佳级别的设计细节：引入分层鼠标/滚动视差、自定义非线性缓动（cubic-bezier(0.22, 1, 0.36, 1)）与连贯页面转场，用克制的网格比例和微交互营造画廊级沉浸感。',
    aiPromptEn:
      'Elevate visual craft to Awwwards Site of the Month caliber: layered parallax depth, cohesive page transitions with expo-out easing (cubic-bezier(0.22, 1, 0.36, 1)), strong Swiss grid hierarchy, and purposeful micro-interactions.',
    usageTip: '别在首页漫无目的刷，直接点上方「月度最佳榜单 (SOTM)」，专注挑 1 个记忆点交互融入项目。',
  },
  {
    id: 'recent',
    index: '03',
    name: 'Recent',
    subtitle: '设计师精选版 Pinterest',
    tagline: '聚合社交平台高审美设计，覆盖网页、UI 动效、品牌与图标，打好标签一键收藏建库。',
    url: 'https://recent.design/',
    stage: 'moodboard',
    stageLabel: '审美素材库',
    metricValue: '全品类标签',
    metricLabel: '一键收藏灵感库',
    audioQuote:
      '就像一个精选版的 Pinterest，把社交平台上的优质设计作品整理成了灵感库，网页、UI 动效、品牌视觉、App、图标全都有，每个作品都打好了标签，还能一键收藏打造自己的审美素材库。',
    highlights: [
      '人工精选过滤低质杂讯，把 X / 社媒上的宝藏 UI 与动效沉淀成结构化瀑布流',
      '覆盖网页、UI 动效、品牌视觉、App 界面与精致图标，标签分类清晰',
      '支持一键收藏沉淀个人 Moodboard，长期积累审美词典',
    ],
    tags: ['网页', 'UI 动效', '品牌视觉', 'App', '图标', '一键收藏'],
    accent: '#EA580C',
    badgeStyle: 'bg-orange-50 text-orange-700 border-orange-200/80',
    aiPromptZh:
      '保持 Recent 精选设计库级别的视觉克制：统一主辅色板与圆角体系，使用细腻微阴影、清晰的留白呼吸感与定制化图标/微动效，确保卡片、排版与品牌视觉高度统一。',
    aiPromptEn:
      'Maintain curated moodboard visual discipline like Recent.design: cohesive color tokens, refined border-radius rhythm, crisp custom iconography, subtle elevation hierarchy, and unified typography across every UI block.',
    usageTip: '平时刷到好看的配色、图标或微动效直接收藏进下方「个人审美库」，写新项目时按标签秒调出。',
  },
  {
    id: 'thrine',
    index: '04',
    name: 'Thrine',
    subtitle: '免费可交互 3D 模板工坊',
    tagline: '内置 80+ 免费 3D 模板，支持输入文字与上传图标，调完材质灯光直接复制代码嵌入网站。',
    url: 'https://thrine.app/',
    stage: '3d',
    stageLabel: '交互 3D 场景',
    metricValue: '80+ 免费',
    metricLabel: '可定制 3D 模板',
    audioQuote:
      '内置了 80 多个完全免费的 3D 模板，还能输入文字、上传图标做出自己的立体设计，材质、灯光、背景和动画都能调整。做好之后直接复制代码，就可以把可交互的 3D 场景放进自己的网站。',
    highlights: [
      '80+ 免费高质量 3D 模板开箱即用，零建模门槛快速提升首屏高级感',
      '支持输入文字或上传 SVG/图标即时挤出立体模型',
      '在线微调材质、灯光、背景色与交互动画，一键导出代码嵌入网页',
    ],
    tags: ['80+ 3D 模板', '文字/图标立体化', '材质灯光', '复制嵌入代码'],
    accent: '#059669',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    aiPromptZh:
      '在首屏右侧嵌入一个轻量级可交互 3D 视觉焦点（参考 Thrine 立体质感）：支持鼠标拖拽/悬浮视角联动，材质采用磨砂玻璃或液态金属高光，配柔和工作室边缘光，并保证 60fps 流畅渲染。',
    aiPromptEn:
      'Embed a lightweight interactive 3D focal object (Thrine-style): smooth pointer-reactive rotation, glassmorphic or brushed-chrome shading with soft studio rim lighting, and crisp responsive framing without hurting LCP.',
    usageTip: '先在右侧「3D 材质工坊模拟器」里试好材质与文字风格，再去 thrine.app 一键导出真 3D 嵌入代码。',
  },
  {
    id: 'reactbits',
    index: '05',
    name: 'React Bits',
    subtitle: '高频必用动效组件与背景库',
    tagline: '内置 200+ 免费动效组件与动态背景，支持实时预览，直接复制代码或提示词粘贴即用。',
    url: 'https://reactbits.dev/',
    secondaryUrl: { label: 'GitHub 开源仓库', url: 'https://github.com/DavidHDev/react-bits' },
    stage: 'components',
    stageLabel: '即用动效组件',
    metricValue: '200+ 免费',
    metricLabel: '动效组件 & 背景',
    audioQuote:
      '这是我本人使用频率最高的网站，内置了 200 多个免费动效组件和动态背景，轮播画廊、无限菜单、鼠标特效、交互卡片都有，每个组件都能实时预览，看中哪一个直接复制代码或者提示词就能使用。',
    highlights: [
      '200+ 零黑盒 copy-paste 组件，支持 TypeScript / Tailwind / Framer Motion / GSAP',
      '涵盖轮播画廊、无限菜单、鼠标交互特效、交互光晕卡片与动态着色器背景',
      '内置参数滑杆实时调优，支持直接复制源码、CLI 命令或 AI 提示词',
    ],
    tags: ['轮播画廊', '无限菜单', '鼠标特效', '交互卡片', '动态背景'],
    accent: '#7C3AED',
    badgeStyle: 'bg-violet-50 text-violet-700 border-violet-200/80',
    aiPromptZh:
      '融入 React Bits 风格的精致交互组件：为卡片加入鼠标追踪光晕（Spotlight Card），背景采用低干扰交互式点阵/流光层，展示区配无缝悬停暂停轮播画廊，所有动效走 GPU 合成层保持丝滑。',
    aiPromptEn:
      'Integrate React Bits–style interactive primitives: cursor-tracking spotlight cards, a subtle pointer-reactive dot/aurora canvas background, seamless marquee gallery with hover pause, and GPU-composited spring motion.',
    usageTip: 'Vibe Coding 最提效的一站：不要手写复杂动画公式，直接挑组件复制源码或 `npx shadcn` 命令。',
  },
];

export interface MoodboardItem {
  id: string;
  title: string;
  category: '网页' | 'UI 动效' | '品牌视觉' | 'App' | '图标';
  source: string;
  url: string;
  palette: [string, string, string];
  note: string;
  tags: string[];
}

export const CURATED_MOODBOARD: MoodboardItem[] = [
  {
    id: 'mb-1',
    title: '极简陶土白编辑体官网',
    category: '网页',
    source: 'Recent · Web',
    url: 'https://recent.design/',
    palette: ['#F5F4F0', '#141418', '#EA580C'],
    note: '大标题负字距 + 1px 细腻边框 + 瑞士网格留白',
    tags: ['Editorial', 'Warm Light', 'Grid'],
  },
  {
    id: 'mb-2',
    title: '液态弹簧微交互动效集',
    category: 'UI 动效',
    source: 'Recent · Motion',
    url: 'https://recent.design/',
    palette: ['#0F172A', '#38BDF8', '#818CF8'],
    note: '阻尼 28 / 刚度 380 弹簧反馈，切换无生硬跳变',
    tags: ['Spring', 'Micro-UI', '60fps'],
  },
  {
    id: 'mb-3',
    title: '精密硬件风格品牌视觉系统',
    category: '品牌视觉',
    source: 'Recent · Branding',
    url: 'https://recent.design/',
    palette: ['#E7E5E0', '#18181B', '#10B981'],
    note: '等宽数据标签 + 工业指示灯圆点 + 纸感颗粒',
    tags: ['Hardware', 'Mono', 'Swiss'],
  },
  {
    id: 'mb-4',
    title: '手势驱动卡片流移动端 App',
    category: 'App',
    source: 'Recent · Mobile',
    url: 'https://recent.design/',
    palette: ['#FFFFFF', '#6366F1', '#F4F4F5'],
    note: '底部浮岛导航 + 叠卡景深 + 橡皮筋越界阻尼',
    tags: ['iOS HIG', 'Gesture', 'Cards'],
  },
  {
    id: 'mb-5',
    title: '玻璃拟态双层微光图标套件',
    category: '图标',
    source: 'Recent · Icons',
    url: 'https://recent.design/',
    palette: ['#18181B', '#F59E0B', '#FDE68A'],
    note: '2px 光学统一描边 + 内部柔和高光渐变层',
    tags: ['Icons', 'Glass', 'Vector'],
  },
  {
    id: 'mb-6',
    title: '沉浸式 3D 产品叙事落地页',
    category: '网页',
    source: 'Framer × Awwwards',
    url: 'https://www.framer.com/gallery/',
    palette: ['#09090B', '#2563EB', '#A855F7'],
    note: '首屏可旋转 3D 模型 + 滚动驱动章节视差穿梭',
    tags: ['3D Hero', 'Scroll', 'Dark'],
  },
];
