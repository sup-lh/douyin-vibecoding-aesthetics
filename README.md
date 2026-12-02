# VibeAtlas · Vibe Coding 审美救星｜5 大参考网站交互式工作台

> 本项目基于抖音作品音频解析自动分析并落地（原视频：`https://v.douyin.com/H6OQVZejxTw/`，作者：发发华）。

## 项目亮点

在做 Vibe Coding 写网页之前，先花 3 分钟逛一遍这 **5 个高审美参考网站**，可以帮 AI 快速锁定视觉基准、省下一半反复调样式的时间。

本项目将音频推荐的 5 大宝藏网站打造为一个**可交互的 Vibe Coding 审美工作台**：不仅收录了真实直达链接与使用技巧，还为**每一个网站内置了对应能力的在线演练台**，并提供**多站融合 AI 审美简报生成器（Prompt Composer）**与本地持久化个人素材库。

| 编号 | 网站名称 | 官方入口 | 核心定位 | 内置在线演练台 |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Framer Gallery** | [framer.com/gallery](https://www.framer.com/gallery/) | 上百套高质量动态案例（8 大类 / 24 细分场景） | 3D 首屏透视 + 粒子流光 + 滚动穿梭深度滑杆 |
| **02** | **Awwwards** | [awwwards.com](https://www.awwwards.com/websites/sites_of_the_month/) | 网页设计界奥斯卡（40,000+ 获奖作品 / 月度最佳） | SOTM 视差层叠 + 非线性切幕创意转场 |
| **03** | **Recent** | [recent.design](https://recent.design/) | 设计师精选版 Pinterest（全品类标签一键收藏） | 分类筛选审美瀑布流 + `localStorage` 一键收藏与自定义入库 |
| **04** | **Thrine** | [thrine.app](https://thrine.app/) | 80+ 免费 3D 模板，支持文字/图标立体化与导出代码 | 交互 3D 工坊（自定义文字 / 材质 / 灯光 / 拖拽旋转 / 复制嵌入代码） |
| **05** | **React Bits** | [reactbits.dev](https://reactbits.dev/) | 200+ 免费动效组件与动态背景，复制代码/提示词即用 | 光晕卡片 / 鼠标引力点阵 Canvas / 无限轮播画廊 / 弹性菜单 + JSX/CLI 一键复制 |

## 核心工作流功能

- **5 步开工链路速切**：支持顶部工作流链路与键盘数字键 `1`–`5` 快速切换。
- **单站 & 多站 AI Prompt 生成器**：右上角打开「Vibe Coding 审美简报生成器」，自由组合 5 站审美基因 + 你收藏的个人灵感素材，支持中英文 Prompt 一键复制喂给 Cursor / Claude Code / Codex / Antigravity。
- **个人审美素材库持久化**：网站收藏、素材收藏与自定义灵感链接均保存在浏览器 `localStorage` 中。

## 本地运行

```bash
npm install
npm run dev
```

生产构建与预览：

```bash
npm run build
npm run preview
```

## 文档

- 原音频逐项解析与产品拆解：[docs/audio-analysis.md](./docs/audio-analysis.md)
