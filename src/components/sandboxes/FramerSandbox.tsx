import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Move3d, Compass } from 'lucide-react';

const SCENARIOS = [
  { id: 'portfolio', label: '个人作品集', accent: '#38BDF8', headline: 'Creative Technologist', tag: '3D 首屏 · 粒子流光' },
  { id: 'brand', label: '品牌官网', accent: '#A78BFA', headline: 'Quiet Precision Studio', tag: '滚动穿梭 · 空间视差' },
  { id: 'landing', label: '产品落地页', accent: '#34D399', headline: 'Ship 10× Craft UI', tag: '交互演示 · 微光卡片' },
  { id: 'ai', label: 'AI 工具站', accent: '#FB923C', headline: 'Autonomous Design OS', tag: '动态网格 · 实时预览' },
];

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 23) % 84)}%`,
  top: `${12 + ((i * 31) % 76)}%`,
  size: i % 3 === 0 ? 4 : 2.5,
  duration: 3.4 + (i % 4) * 1.1,
  delay: (i % 5) * 0.35,
}));

export const FramerSandbox: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scrollDepth, setScrollDepth] = useState(38);
  const [tilt, setTilt] = useState({ rx: -4, ry: 6 });
  const stageRef = useRef<HTMLDivElement>(null);

  const active = SCENARIOS[scenarioIdx];

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 18, ry: nx * 22 });
  };

  const depthFactor = scrollDepth / 100;

  return (
    <div className="space-y-3">
      {/* 24-scenario style filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {SCENARIOS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                idx === scenarioIdx
                  ? 'bg-zinc-900 text-white shadow-2xs'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-zinc-400">8 大类别 · 24 细分场景模拟</span>
      </div>

      {/* Interactive 3D Hero + Scroll Tunnel + Particle Shimmer Stage */}
      <div
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: -4, ry: 6 })}
        className="relative h-[252px] rounded-2xl bg-[#0B0C10] border border-zinc-800 overflow-hidden p-5 flex flex-col justify-between select-none"
      >
        {/* Ambient radial glow */}
        <div
          style={{
            background: `radial-gradient(circle at 50% 45%, ${active.accent}35 0%, transparent 66%)`,
            transform: `scale(${0.85 + depthFactor * 0.45})`,
          }}
          className="pointer-events-none absolute inset-0 transition-transform duration-300"
        />

        {/* Floating particle shimmer */}
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            animate={{
              y: [-6, 8, -6],
              opacity: [0.22, 0.85, 0.22],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: active.accent,
            }}
            className="pointer-events-none absolute rounded-full blur-[0.3px]"
          />
        ))}

        {/* Perspective tunnel grid rings driven by scrollDepth */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[0, 1, 2].map((ring) => {
            const s = 0.52 + ring * 0.28 + depthFactor * 0.28;
            return (
              <div
                key={ring}
                style={{
                  transform: `scale(${s}) rotateX(${tilt.rx * 0.5}deg) rotateY(${tilt.ry * 0.5}deg)`,
                  borderColor: `${active.accent}2A`,
                }}
                className="absolute w-48 h-28 rounded-2xl border transition-transform duration-150"
              />
            );
          })}
        </div>

        {/* Top mini browser bar */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Sparkles className="w-3 h-3" style={{ color: active.accent }} />
            framer.com/gallery · {active.label}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/8 text-zinc-300 text-[10px]">
            {active.tag}
          </span>
        </div>

        {/* 3D Tilted Floating Hero Card */}
        <div className="relative z-10 flex items-center justify-center my-auto">
          <div
            style={{
              transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${depthFactor * 26}px) scale(${0.92 + depthFactor * 0.14})`,
            }}
            className="w-[260px] rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15 p-4 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-150"
          >
            <div className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-zinc-300 mb-1.5">
              <Move3d className="w-3 h-3" style={{ color: active.accent }} />
              3D HERO STAGE
            </div>
            <h4 className="text-lg font-semibold text-white tracking-tight">{active.headline}</h4>
            <p className="text-[11px] text-zinc-400 mt-1">
              移动鼠标体验 3D 透视，拖动下方滑杆模拟滚动穿梭
            </p>
          </div>
        </div>

        {/* Scroll-depth shuttle control */}
        <div className="relative z-10 flex items-center gap-3 bg-black/45 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-1.5">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-zinc-300 shrink-0">
            <Layers className="w-3 h-3" style={{ color: active.accent }} />
            穿梭深度 {scrollDepth}%
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={scrollDepth}
            onChange={(e) => setScrollDepth(Number(e.target.value))}
            aria-label="滚动穿梭深度"
            className="w-full accent-blue-500 h-1 cursor-pointer"
          />
          <Compass className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
        </div>
      </div>
    </div>
  );
};
