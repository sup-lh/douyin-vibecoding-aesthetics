import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Sparkles, Wand2 } from 'lucide-react';
import { SITE_RESOURCES, type SiteId, type MoodboardItem } from '../data/resources';

interface VibeBriefDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedSites: SiteId[];
  onToggleSite: (id: SiteId) => void;
  savedMoods: MoodboardItem[];
}

const PROJECT_TYPES = [
  { id: 'landing', zh: '产品落地页 (Landing Page)', en: 'Flagship Product Landing Page' },
  { id: 'portfolio', zh: '个人作品集 (Portfolio)', en: 'Creative Developer Portfolio' },
  { id: 'saas', zh: 'AI 工具 / SaaS 工作台', en: 'AI Tool / SaaS Web App' },
  { id: 'brand', zh: '品牌视觉官网 (Brand Site)', en: 'Editorial Brand Showcase' },
];

export const VibeBriefDrawer: React.FC<VibeBriefDrawerProps> = ({
  open,
  onClose,
  selectedSites,
  onToggleSite,
  savedMoods,
}) => {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0].id);
  const [copied, setCopied] = useState(false);

  const activeSites = SITE_RESOURCES.filter((s) => selectedSites.includes(s.id));
  const typeObj = PROJECT_TYPES.find((t) => t.id === projectType) ?? PROJECT_TYPES[0];

  const compiledPrompt =
    lang === 'zh'
      ? [
          `请为我设计并实现一个高质感「${typeObj.zh}」，杜绝廉价 AI 模板感，严格遵循以下视觉与交互基准：`,
          '',
          ...activeSites.map((s, idx) => `${idx + 1}. 【${s.name} · ${s.stageLabel}】${s.aiPromptZh}`),
          ...(savedMoods.length > 0
            ? [
                '',
                `个人收藏审美参考（共 ${savedMoods.length} 条）：`,
                ...savedMoods.map((m) => `- ${m.title}（${m.category}）：${m.note}`),
              ]
            : []),
          '',
          '工程约束：优先使用 React + TypeScript + Tailwind CSS + Framer Motion，保证 60fps 流畅动效与移动端自适应。',
        ].join('\n')
      : [
          `Design and build a flagship "${typeObj.en}" with zero generic AI template look. Follow these curated aesthetic directives:`,
          '',
          ...activeSites.map((s, idx) => `${idx + 1}. [${s.name} — ${s.subtitle}] ${s.aiPromptEn}`),
          ...(savedMoods.length > 0
            ? [
                '',
                `Bookmarked Moodboard References (${savedMoods.length}):`,
                ...savedMoods.map((m) => `- ${m.title} (${m.category}): ${m.note}`),
              ]
            : []),
          '',
          'Engineering bar: React + TypeScript + Tailwind CSS + Framer Motion, GPU-composited 60fps transitions, clean responsive layout.',
        ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledPrompt);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-[540px] h-full bg-[#FAF9F6] border-l border-zinc-200 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-white border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                  <Wand2 className="w-4 h-4 text-amber-300" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">Vibe Coding 审美简报生成器</h2>
                  <p className="text-xs text-zinc-500">组合 5 站审美基因，一键粘贴给你的 AI Agent</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭生成器"
                className="w-8 h-8 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Target project type */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  1. 目标网站类型
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PROJECT_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setProjectType(t.id)}
                      className={`text-left px-3 py-2 rounded-xl border text-xs font-medium transition cursor-pointer ${
                        projectType === t.id
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      {t.zh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Site modules to blend */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  2. 注入参考网站风格（已选 {activeSites.length}/5）
                </label>
                <div className="flex flex-wrap gap-2">
                  {SITE_RESOURCES.map((s) => {
                    const checked = selectedSites.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onToggleSite(s.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                          checked
                            ? 'bg-zinc-900 text-white border-zinc-900'
                            : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-70">{s.index}</span>
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generated prompt preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    3. 可直接粘贴的 AI Prompt
                  </label>
                  <div className="inline-flex bg-zinc-200/70 p-0.5 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setLang('zh')}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer ${
                        lang === 'zh' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                      }`}
                    >
                      中文
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer ${
                        lang === 'en' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#131317] text-zinc-200 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap border border-zinc-800 max-h-[310px] overflow-y-auto">
                  {compiledPrompt}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-white border-t border-zinc-200 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                已融合 {savedMoods.length} 条收藏素材
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-sm transition cursor-pointer active:scale-95"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? '已复制到剪贴板' : '一键复制完整 Prompt'}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
