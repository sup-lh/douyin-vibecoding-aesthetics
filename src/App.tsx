import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Copy,
  Check,
  Bookmark,
  Wand2,
  Headphones,
  Sparkles,
  ArrowUpRight,
  Layers,
  Search,
} from 'lucide-react';
import {
  SITE_RESOURCES,
  WORKFLOW_STAGES,
  CURATED_MOODBOARD,
  type SiteId,
  type WorkflowStage,
  type MoodboardItem,
} from './data/resources';
import { FramerSandbox } from './components/sandboxes/FramerSandbox';
import { AwwwardsSandbox } from './components/sandboxes/AwwwardsSandbox';
import { RecentSandbox } from './components/sandboxes/RecentSandbox';
import { ThrineSandbox } from './components/sandboxes/ThrineSandbox';
import { ReactBitsSandbox } from './components/sandboxes/ReactBitsSandbox';
import { VibeBriefDrawer } from './components/VibeBriefDrawer';

const STORAGE_SITES_KEY = 'vibeatlas_bookmarked_sites_v1';
const STORAGE_MOODS_KEY = 'vibeatlas_saved_moods_v1';
const STORAGE_CUSTOM_KEY = 'vibeatlas_custom_moods_v1';

export const App: React.FC = () => {
  const [activeId, setActiveId] = useState<SiteId>('framer');
  const [stageFilter, setStageFilter] = useState<WorkflowStage>('all');
  const [query, setQuery] = useState('');
  const [briefOpen, setBriefOpen] = useState(false);
  const [copiedPromptId, setCopiedPromptId] = useState<SiteId | null>(null);

  const [selectedBriefSites, setSelectedBriefSites] = useState<SiteId[]>([
    'framer',
    'awwwards',
    'reactbits',
  ]);

  const [bookmarkedSites, setBookmarkedSites] = useState<SiteId[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SITES_KEY);
      return raw ? (JSON.parse(raw) as SiteId[]) : ['framer', 'reactbits'];
    } catch {
      return ['framer', 'reactbits'];
    }
  });

  const [savedMoodIds, setSavedMoodIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MOODS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : ['mb-1', 'mb-2'];
    } catch {
      return ['mb-1', 'mb-2'];
    }
  });

  const [customMoods, setCustomMoods] = useState<MoodboardItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
      return raw ? (JSON.parse(raw) as MoodboardItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SITES_KEY, JSON.stringify(bookmarkedSites));
      localStorage.setItem(STORAGE_MOODS_KEY, JSON.stringify(savedMoodIds));
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customMoods));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedSites, savedMoodIds, customMoods]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= '1' && e.key <= '5') {
        setActiveId(SITE_RESOURCES[Number(e.key) - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredSites = SITE_RESOURCES.filter((site) => {
    const matchStage = stageFilter === 'all' || site.stage === stageFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      site.name.toLowerCase().includes(q) ||
      site.subtitle.toLowerCase().includes(q) ||
      site.tagline.toLowerCase().includes(q) ||
      site.tags.some((t) => t.toLowerCase().includes(q));
    return matchStage && matchQuery;
  });

  const activeSite =
    SITE_RESOURCES.find((s) => s.id === activeId) ?? SITE_RESOURCES[0];

  const toggleSiteBookmark = (id: SiteId) => {
    setBookmarkedSites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleBriefSite = (id: SiteId) => {
    setSelectedBriefSites((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const toggleSaveMood = (id: string) => {
    setSavedMoodIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addCustomMood = (item: MoodboardItem) => {
    setCustomMoods((prev) => [item, ...prev]);
    setSavedMoodIds((prev) => [item.id, ...prev]);
  };

  const copySitePrompt = async (site: (typeof SITE_RESOURCES)[number]) => {
    try {
      await navigator.clipboard.writeText(site.aiPromptZh);
    } catch {
      // ignore
    }
    setCopiedPromptId(site.id);
    window.setTimeout(() => setCopiedPromptId(null), 1800);
  };

  const allMoods = [...customMoods, ...CURATED_MOODBOARD];
  const savedMoodObjects = allMoods.filter((m) => savedMoodIds.includes(m.id));

  const renderSandbox = (id: SiteId) => {
    switch (id) {
      case 'framer':
        return <FramerSandbox />;
      case 'awwwards':
        return <AwwwardsSandbox />;
      case 'recent':
        return (
          <RecentSandbox
            savedMoodIds={savedMoodIds}
            customItems={customMoods}
            onToggleSaveMood={toggleSaveMood}
            onAddCustomMood={addCustomMood}
          />
        );
      case 'thrine':
        return <ThrineSandbox />;
      case 'reactbits':
        return <ReactBitsSandbox />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141418]">
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,20,24,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,24,0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-9">
        {/* Editorial Top Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#141418] text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-zinc-950">VibeAtlas</h1>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-zinc-200/90 text-zinc-600">
                  Vibe Coding 审美救星 · 5 站工作台
                </span>
              </div>
              <p className="text-xs text-zinc-500">
                打开 AI 写网页前先逛一圈：整站参考、创意灵感、素材收藏、交互 3D 与动效组件一站式配齐
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-zinc-500 bg-white/90 border border-zinc-200/80 px-3 py-1.5 rounded-full">
              <Headphones className="w-3.5 h-3.5 text-blue-600" />
              抖音音频解析落地 · 按 1–5 速切
            </span>

            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#141418] hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-sm transition cursor-pointer active:scale-95"
            >
              <Wand2 className="w-3.5 h-3.5 text-amber-300" />
              生成 AI 审美 Prompt
              <span className="ml-0.5 text-[10px] font-mono bg-white/15 px-1.5 py-0.5 rounded-full">
                {selectedBriefSites.length}
              </span>
            </button>
          </div>
        </header>

        {/* 5-Step Vibe Coding Aesthetic Pipeline Strip */}
        <div className="bg-white/90 backdrop-blur-xs rounded-2xl border border-zinc-200/90 px-4 py-3 mb-6 shadow-[0_6px_24px_-16px_rgba(0,0,0,0.1)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800">
              <Layers className="w-4 h-4 text-zinc-500" />
              <span>开工前 5 步审美提效链路</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {SITE_RESOURCES.map((s, idx) => {
                const isCurrent = s.id === activeId;
                return (
                  <React.Fragment key={s.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(s.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition cursor-pointer ${
                        isCurrent
                          ? 'bg-zinc-900 text-white font-semibold'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-70">{s.index}</span>
                      <span>{s.name}</span>
                    </button>
                    {idx < SITE_RESOURCES.length - 1 && (
                      <span className="text-zinc-300 select-none">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 12-Col Workbench */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Search + Stage Filter + 5 Curated Site Cards */}
          <section className="lg:col-span-5 space-y-3.5">
            {/* Search & Workflow Stage Filter */}
            <div className="bg-white rounded-2xl border border-zinc-200/90 p-3 space-y-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索网站、场景或效果（如 3D、视差、轮播、图标）"
                  className="w-full text-xs bg-[#F6F5F1] border border-zinc-200/70 rounded-xl pl-8 pr-3 py-2 outline-none focus:border-zinc-900 transition"
                />
              </div>
              <div className="flex flex-wrap gap-1">
                {WORKFLOW_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageFilter(st.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                      stageFilter === st.id
                        ? 'bg-zinc-900 text-white'
                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Curated Site List */}
            <div className="space-y-2.5">
              {filteredSites.map((site) => {
                const selected = site.id === activeId;
                const bookmarked = bookmarkedSites.includes(site.id);
                return (
                  <div
                    key={site.id}
                    onClick={() => setActiveId(site.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveId(site.id);
                    }}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-white border-zinc-900 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.28)]'
                        : 'bg-white/80 border-zinc-200/80 hover:bg-white hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          style={{
                            backgroundColor: selected ? site.accent : '#F4F4F5',
                            color: selected ? '#FFFFFF' : '#71717A',
                          }}
                          className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 transition-colors"
                        >
                          {site.index}
                        </span>
                        <h2 className="text-[15px] font-bold text-zinc-950 truncate">
                          {site.name}
                        </h2>
                        <span className="text-[11px] text-zinc-400 truncate hidden sm:inline">
                          {site.subtitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSiteBookmark(site.id);
                          }}
                          aria-label={`收藏 ${site.name}`}
                          className={`w-7 h-7 rounded-full flex items-center justify-center border transition cursor-pointer ${
                            bookmarked
                              ? 'bg-amber-50 border-amber-300 text-amber-600'
                              : 'bg-white border-zinc-200 text-zinc-400 hover:text-zinc-700'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-500' : ''}`} />
                        </button>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`访问 ${site.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center border border-zinc-200 bg-white text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 transition"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed mb-2.5">{site.tagline}</p>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {site.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10.5px] px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-zinc-500 shrink-0">
                        {site.metricValue}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredSites.length === 0 && (
                <div className="rounded-2xl bg-white border border-dashed border-zinc-300 p-8 text-center">
                  <p className="text-sm font-medium text-zinc-700">没有匹配的参考网站</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setStageFilter('all');
                    }}
                    className="mt-2 text-xs text-blue-600 font-medium hover:underline cursor-pointer"
                  >
                    重置筛选条件
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Right Column: Deep Site Dossier + Live Interactive Sandbox */}
          <section className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeSite.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl border border-zinc-200/90 p-5 sm:p-6 shadow-[0_18px_46px_-24px_rgba(0,0,0,0.12)] space-y-5"
              >
                {/* Site Header & Direct Official Links */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${activeSite.badgeStyle}`}
                      >
                        {activeSite.index} · {activeSite.stageLabel}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {activeSite.metricValue} · {activeSite.metricLabel}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
                      {activeSite.name}
                      <span className="text-sm font-medium text-zinc-400 ml-2">
                        {activeSite.subtitle}
                      </span>
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {activeSite.secondaryUrl && (
                      <a
                        href={activeSite.secondaryUrl.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 px-3 py-2 rounded-full transition"
                      >
                        {activeSite.secondaryUrl.label}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={activeSite.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#141418] hover:bg-zinc-800 text-white px-4 py-2 rounded-full shadow-xs transition"
                    >
                      打开官网
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Live Interactive Sandbox demonstrating THIS site's signature aesthetic */}
                <div className="rounded-2xl bg-[#F7F6F2] border border-zinc-200/80 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      在线能力演练台 · LIVE INTERACTIVE PREVIEW
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {activeSite.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                  {renderSandbox(activeSite.id)}
                </div>

                {/* Verbatim Audio Quote + Key Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-6 rounded-2xl bg-[#FAF9F6] border border-zinc-200/80 p-4">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                      原视频口播要点
                    </p>
                    <p className="text-xs text-zinc-700 leading-relaxed">
                      「{activeSite.audioQuote}」
                    </p>
                  </div>

                  <div className="md:col-span-6 rounded-2xl bg-[#FAF9F6] border border-zinc-200/80 p-4">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Vibe Coding 提效用法
                    </p>
                    <ul className="space-y-1.5">
                      {activeSite.highlights.map((item) => (
                        <li key={item} className="text-xs text-zinc-700 flex items-start gap-2 leading-snug">
                          <span
                            style={{ backgroundColor: activeSite.accent }}
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Instant Copyable AI Agent Prompt for this site */}
                <div className="rounded-2xl bg-[#141418] text-zinc-100 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider bg-white/12 text-amber-300 px-2 py-0.5 rounded-md">
                        AI AGENT PROMPT
                      </span>
                      <span className="text-xs font-medium text-zinc-300">
                        一键复刻 {activeSite.name} 视觉质感
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (!selectedBriefSites.includes(activeSite.id)) {
                            toggleBriefSite(activeSite.id);
                          }
                          setBriefOpen(true);
                        }}
                        className="text-[11px] font-medium bg-white/10 hover:bg-white/18 text-zinc-200 px-2.5 py-1 rounded-lg transition cursor-pointer"
                      >
                        加入多站组合
                      </button>
                      <button
                        type="button"
                        onClick={() => copySitePrompt(activeSite)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-zinc-950 hover:bg-zinc-200 px-3 py-1 rounded-lg transition cursor-pointer"
                      >
                        {copiedPromptId === activeSite.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            复制提示词
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{activeSite.aiPromptZh}</p>
                  <p className="text-[11px] text-zinc-400 border-t border-white/10 pt-2">
                    实战技巧：{activeSite.usageTip}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </section>
        </main>
      </div>

      {/* Slide-over AI Brief Composer */}
      <VibeBriefDrawer
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        selectedSites={selectedBriefSites}
        onToggleSite={toggleBriefSite}
        savedMoods={savedMoodObjects}
      />
    </div>
  );
};

export default App;
