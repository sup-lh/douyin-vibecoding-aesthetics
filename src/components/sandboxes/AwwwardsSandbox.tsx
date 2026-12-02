import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ArrowRight, Sparkles } from 'lucide-react';

const SOTM_SHOWCASES = [
  {
    id: 'kinetics',
    month: 'SITE OF THE MONTH · 01',
    title: 'Kinetic Editorial Archive',
    subtitle: '分层视差 + 非线性切幕转场',
    bg: 'from-[#18181B] via-[#27272A] to-[#09090B]',
    accent: '#F59E0B',
    scores: [
      { label: 'DES', value: '9.4' },
      { label: 'UX', value: '9.1' },
      { label: 'DEV', value: '9.3' },
      { label: 'CRE', value: '9.6' },
    ],
  },
  {
    id: 'spatial',
    month: 'SITE OF THE MONTH · 02',
    title: 'Spatial Sound Observatory',
    subtitle: '沉浸式 WebGL 叙事 + 鼠标磁吸响应',
    bg: 'from-[#0C192C] via-[#172554] to-[#090D1A]',
    accent: '#38BDF8',
    scores: [
      { label: 'DES', value: '9.2' },
      { label: 'UX', value: '8.9' },
      { label: 'DEV', value: '9.5' },
      { label: 'CRE', value: '9.4' },
    ],
  },
  {
    id: 'atelier',
    month: 'SITE OF THE MONTH · 03',
    title: 'Atelier Monochrome 2026',
    subtitle: '高对比瑞士排版 + 丝滑遮罩揭示',
    bg: 'from-[#1C1917] via-[#292524] to-[#0C0A09]',
    accent: '#34D399',
    scores: [
      { label: 'DES', value: '9.6' },
      { label: 'UX', value: '9.2' },
      { label: 'DEV', value: '9.0' },
      { label: 'CRE', value: '9.5' },
    ],
  },
];

export const AwwwardsSandbox: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const current = SOTM_SHOWCASES[idx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setParallax({ x, y });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          月度最佳榜单（SOTM）创意转场与视差模拟
        </span>
        <button
          type="button"
          onClick={() => setIdx((v) => (v + 1) % SOTM_SHOWCASES.length)}
          className="inline-flex items-center gap-1 text-xs font-medium bg-zinc-900 text-white px-3 py-1 rounded-full hover:bg-zinc-800 transition cursor-pointer active:scale-95"
        >
          触发创意转场
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative h-[252px] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 select-none"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 0.96 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 bg-gradient-to-br ${current.bg} p-5 flex flex-col justify-between`}
          >
            {/* Parallax Depth Layer 1 (Background Typography Watermark) */}
            <div
              style={{
                transform: `translate3d(${-parallax.x * 0.9}px, ${-parallax.y * 0.9}px, 0)`,
              }}
              className="pointer-events-none absolute -right-4 top-8 text-[88px] font-black tracking-tighter text-white/[0.04] leading-none transition-transform duration-150"
            >
              SOTM
            </div>

            {/* Parallax Depth Layer 2 (Floating Luminous Geometric Ring) */}
            <div
              style={{
                transform: `translate3d(${parallax.x * 1.15}px, ${parallax.y * 1.15}px, 0)`,
                borderColor: `${current.accent}55`,
              }}
              className="pointer-events-none absolute right-8 top-10 w-28 h-28 rounded-full border transition-transform duration-150"
            />

            {/* Header row */}
            <div className="relative z-10 flex items-center justify-between">
              <span
                style={{ color: current.accent }}
                className="text-[10.5px] font-mono font-semibold tracking-widest"
              >
                {current.month}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-white/75 bg-white/10 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" style={{ color: current.accent }} />
                HONOREE 9.3
              </span>
            </div>

            {/* Parallax Foreground Title */}
            <div
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
              }}
              className="relative z-10 transition-transform duration-150"
            >
              <h4 className="text-2xl font-bold text-white tracking-tight leading-tight">
                {current.title}
              </h4>
              <p className="text-xs text-zinc-300 mt-1">{current.subtitle}</p>
            </div>

            {/* Awwwards 4-Dimension Jury Scores */}
            <div className="relative z-10 grid grid-cols-4 gap-2">
              {current.scores.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-white/[0.08] border border-white/10 px-2.5 py-2 backdrop-blur-xs"
                >
                  <div className="text-[9.5px] font-mono text-zinc-400">{s.label}</div>
                  <div className="text-sm font-bold text-white tabular-nums-strict">{s.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
