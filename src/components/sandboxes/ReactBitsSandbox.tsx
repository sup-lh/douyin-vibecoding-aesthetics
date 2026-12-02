import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Code2, Sparkles } from 'lucide-react';

type BitDemoKey = 'spotlight' | 'dotfield' | 'marquee' | 'menu';

const BIT_DEMOS: Record<
  BitDemoKey,
  { label: string; cli: string; code: string }
> = {
  spotlight: {
    label: '交互光晕卡片',
    cli: 'npx shadcn@latest add @react-bits/SpotlightCard-TS-TW',
    code: `<SpotlightCard spotlightColor="rgba(124, 58, 237, 0.35)">
  <h3>鼠标追踪光晕反馈</h3>
</SpotlightCard>`,
  },
  dotfield: {
    label: '鼠标点阵背景',
    cli: 'npx shadcn@latest add @react-bits/DotGrid-TS-TW',
    code: `<DotGrid dotSize={4} gap={24} activeColor="#8B5CF6" proximity={120} />`,
  },
  marquee: {
    label: '无限轮播画廊',
    cli: 'npx shadcn@latest add @react-bits/CircularGallery-TS-TW',
    code: `<InfiniteGallery items={showcaseItems} speed="smooth" pauseOnHover />`,
  },
  menu: {
    label: '弹性无限菜单',
    cli: 'npx shadcn@latest add @react-bits/FlowingMenu-TS-TW',
    code: `<KineticMenu items={['Framer', 'Awwwards', 'Recent', 'Thrine', 'React Bits']} />`,
  },
};

const InteractiveDotCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const width = 520;
    const height = 188;
    canvas.width = width;
    canvas.height = height;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const gap = 22;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (let x = gap; x < width; x += gap) {
        for (let y = gap; y < height; y += gap) {
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.hypot(dx, dy);
          const radius = 92;
          const influence = Math.max(0, 1 - dist / radius);
          const ox = dist > 0 ? (dx / dist) * influence * 9 : 0;
          const oy = dist > 0 ? (dy / dist) * influence * 9 : 0;
          const r = 1.6 + influence * 3.1;

          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fillStyle =
            influence > 0.05
              ? `rgba(167, 139, 250, ${0.35 + influence * 0.65})`
              : 'rgba(161, 161, 170, 0.28)';
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = {
          x: ((e.clientX - rect.left) / rect.width) * 520,
          y: ((e.clientY - rect.top) / rect.height) * 188,
        };
      }}
      onMouseLeave={() => {
        mouseRef.current = { x: -999, y: -999 };
      }}
      className="relative w-full h-full flex items-center justify-center"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <span className="pointer-events-none absolute bottom-2.5 text-[11px] font-mono text-violet-300/80 bg-black/45 px-2.5 py-0.5 rounded-full">
        移动鼠标触发动态点阵引力波
      </span>
    </div>
  );
};

export const ReactBitsSandbox: React.FC = () => {
  const [active, setActive] = useState<BitDemoKey>('spotlight');
  const [spotPos, setSpotPos] = useState({ x: 140, y: 70 });
  const [hoveredMenu, setHoveredMenu] = useState(0);
  const [copyMode, setCopyMode] = useState<'code' | 'cli'>('code');
  const [copied, setCopied] = useState(false);

  const spec = BIT_DEMOS[active];

  const handleCopy = async () => {
    const payload = copyMode === 'code' ? spec.code : spec.cli;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // Fallback ignored in sandboxed iframe
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-3">
      {/* Component switcher */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(BIT_DEMOS) as BitDemoKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActive(key)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
              active === key
                ? 'bg-violet-600 text-white shadow-2xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80'
            }`}
          >
            {BIT_DEMOS[key].label}
          </button>
        ))}
      </div>

      {/* Live Preview Stage */}
      <div className="relative h-[188px] rounded-2xl bg-[#0D0B14] border border-zinc-800 overflow-hidden flex items-center justify-center select-none">
        {active === 'spotlight' && (
          <div className="grid grid-cols-2 gap-3 w-full px-5">
            {[
              { title: 'Spotlight Card', desc: '指针追踪高光，层次清晰' },
              { title: 'Copy & Prompt', desc: '200+ 免费组件即拿即用' },
            ].map((card) => (
              <div
                key={card.title}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setSpotPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                }}
                style={{
                  backgroundImage: `radial-gradient(150px circle at ${spotPos.x}px ${spotPos.y}px, rgba(139, 92, 246, 0.36), transparent 72%)`,
                }}
                className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 transition-colors hover:border-violet-400/50"
              >
                <Sparkles className="w-4 h-4 text-violet-400 mb-2" />
                <h4 className="text-sm font-semibold text-white">{card.title}</h4>
                <p className="text-[11px] text-zinc-400 mt-1">{card.desc}</p>
              </div>
            ))}
          </div>
        )}

        {active === 'dotfield' && <InteractiveDotCanvas />}

        {active === 'marquee' && (
          <div className="w-full overflow-hidden py-4">
            <div className="flex gap-3 w-max animate-marquee">
              {[...Array(2)].flatMap((_, loop) =>
                [
                  { name: 'Aurora BG', color: 'from-violet-500/30 to-indigo-500/10' },
                  { name: 'Tilted Card', color: 'from-sky-500/30 to-cyan-500/10' },
                  { name: 'Magnet Dock', color: 'from-emerald-500/30 to-teal-500/10' },
                  { name: 'Split Text', color: 'from-amber-500/30 to-orange-500/10' },
                  { name: 'Liquid Orb', color: 'from-pink-500/30 to-rose-500/10' },
                ].map((item) => (
                  <div
                    key={`${loop}-${item.name}`}
                    className={`w-36 h-24 rounded-2xl bg-gradient-to-br ${item.color} border border-white/15 p-3 flex flex-col justify-between shrink-0`}
                  >
                    <span className="text-[10px] font-mono text-white/60">REACT BITS</span>
                    <span className="text-xs font-semibold text-white">{item.name}</span>
                  </div>
                ))
              )}
            </div>
            <p className="text-center text-[10.5px] font-mono text-zinc-400 mt-3">
              悬停画廊自动暂停 · 无限无缝轮播
            </p>
          </div>
        )}

        {active === 'menu' && (
          <div className="w-full max-w-[360px] px-4 space-y-1">
            {['01 · 3D 英雄首屏', '02 · 鼠标磁吸导航', '03 · 流光背景着色器', '04 · 弹性抽屉菜单'].map(
              (label, i) => (
                <button
                  key={label}
                  type="button"
                  onMouseEnter={() => setHoveredMenu(i)}
                  onClick={() => setHoveredMenu(i)}
                  className="relative w-full text-left px-3.5 py-2 rounded-xl flex items-center justify-between text-xs font-medium cursor-pointer"
                >
                  {hoveredMenu === i && (
                    <motion.span
                      layoutId="kinetic-menu-pill"
                      transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-violet-600/90"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      hoveredMenu === i ? 'text-white' : 'text-zinc-400'
                    }`}
                  >
                    {label}
                  </span>
                  <span
                    className={`relative z-10 text-[10px] font-mono ${
                      hoveredMenu === i ? 'text-violet-100' : 'text-zinc-600'
                    }`}
                  >
                    PREVIEW →
                  </span>
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Copy Code / CLI Bar */}
      <div className="rounded-xl bg-zinc-900 text-zinc-100 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="flex rounded-lg bg-white/10 p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setCopyMode('code')}
              className={`px-2 py-0.5 rounded-md text-[10.5px] font-medium cursor-pointer ${
                copyMode === 'code' ? 'bg-violet-500 text-white' : 'text-zinc-300'
              }`}
            >
              JSX
            </button>
            <button
              type="button"
              onClick={() => setCopyMode('cli')}
              className={`px-2 py-0.5 rounded-md text-[10.5px] font-medium cursor-pointer ${
                copyMode === 'cli' ? 'bg-violet-500 text-white' : 'text-zinc-300'
              }`}
            >
              CLI
            </button>
          </div>
          <code className="text-[11px] font-mono text-zinc-300 truncate flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            {copyMode === 'code' ? spec.code.replace(/\n/g, ' ') : spec.cli}
          </code>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] font-medium bg-white/12 hover:bg-white/20 text-white px-2.5 py-1 rounded-lg transition cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
    </div>
  );
};
