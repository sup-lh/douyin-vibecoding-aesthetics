import React, { useState, useRef } from 'react';
import { Copy, Check, Box, Sun, Play, Pause, Sparkles } from 'lucide-react';

type MaterialKey = 'glass' | 'chrome' | 'emerald' | 'aurora';
type LightPresetKey = 'obsidian' | 'cobalt' | 'studio';

const MATERIALS: Record<
  MaterialKey,
  { label: string; front: string; side: string; border: string; textColor: string; glow: string }
> = {
  glass: {
    label: '磨砂玻璃',
    front: 'linear-gradient(135deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.08) 100%)',
    side: 'rgba(255,255,255,0.16)',
    border: 'rgba(255,255,255,0.42)',
    textColor: '#FFFFFF',
    glow: 'rgba(148, 163, 184, 0.35)',
  },
  chrome: {
    label: '液态铬金',
    front: 'linear-gradient(135deg, #F8FAFC 0%, #94A3B8 42%, #1E293B 58%, #E2E8F0 100%)',
    side: '#475569',
    border: 'rgba(248, 250, 252, 0.72)',
    textColor: '#0F172A',
    glow: 'rgba(226, 232, 240, 0.4)',
  },
  emerald: {
    label: '翡翠釉面',
    front: 'linear-gradient(135deg, #34D399 0%, #059669 55%, #064E3B 100%)',
    side: '#047857',
    border: 'rgba(167, 243, 208, 0.55)',
    textColor: '#ECFDF5',
    glow: 'rgba(16, 185, 129, 0.45)',
  },
  aurora: {
    label: '极光渐变',
    front: 'linear-gradient(135deg, #38BDF8 0%, #6366F1 48%, #EC4899 100%)',
    side: '#4338CA',
    border: 'rgba(255, 255, 255, 0.45)',
    textColor: '#FFFFFF',
    glow: 'rgba(99, 102, 241, 0.48)',
  },
};

const LIGHTS: Record<LightPresetKey, { label: string; bg: string; spot: string }> = {
  obsidian: {
    label: '影棚暗夜',
    bg: 'radial-gradient(circle at 30% 20%, #27272A 0%, #09090B 72%)',
    spot: 'rgba(52, 211, 153, 0.25)',
  },
  cobalt: {
    label: '深海蓝光',
    bg: 'radial-gradient(circle at 70% 25%, #1E3A8A 0%, #090D1F 75%)',
    spot: 'rgba(56, 189, 248, 0.3)',
  },
  studio: {
    label: '柔光棚白',
    bg: 'radial-gradient(circle at 50% 20%, #E4E4E7 0%, #A1A1AA 95%)',
    spot: 'rgba(255, 255, 255, 0.6)',
  },
};

export const ThrineSandbox: React.FC = () => {
  const [text, setText] = useState('VIBE');
  const [material, setMaterial] = useState<MaterialKey>('emerald');
  const [light, setLight] = useState<LightPresetKey>('obsidian');
  const [autoSpin, setAutoSpin] = useState(true);
  const [rot, setRot] = useState({ x: -14, y: 20 });
  const [copied, setCopied] = useState(false);

  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const mat = MATERIALS[material];
  const bg = LIGHTS[light];

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setAutoSpin(false);
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setRot((prev) => ({
      x: Math.max(-45, Math.min(45, prev.x - dy * 0.55)),
      y: Math.max(-60, Math.min(60, prev.y + dx * 0.65)),
    }));
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const embedCode = `<!-- Thrine-style Interactive 3D Embed (${mat.label} / ${bg.label}) -->
<div class="thrine-stage" style="width:100%;height:420px;border-radius:24px;overflow:hidden;">
  <iframe
    src="https://thrine.app/embed/custom?text=${encodeURIComponent(text || 'VIBE')}&material=${material}&lighting=${light}"
    title="Thrine 3D Scene"
    style="width:100%;height:100%;border:0;"
    allowfullscreen
  ></iframe>
</div>`;

  const copyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-3">
      {/* Controls row: Text + Material + Lighting */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
        <div className="sm:col-span-3 flex items-center gap-1.5 bg-zinc-100 rounded-xl px-2.5 py-1.5">
          <Box className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <input
            type="text"
            maxLength={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="输入 3D 文字"
            aria-label="自定义立体文字"
            className="w-full bg-transparent text-xs font-semibold text-zinc-900 outline-none"
          />
        </div>

        <div className="sm:col-span-6 flex items-center gap-1 flex-wrap">
          {(Object.keys(MATERIALS) as MaterialKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMaterial(key)}
              className={`px-2 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition cursor-pointer ${
                material === key
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {MATERIALS[key].label}
            </button>
          ))}
        </div>

        <div className="sm:col-span-3 flex items-center justify-end gap-1">
          {(Object.keys(LIGHTS) as LightPresetKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setLight(k)}
              title={LIGHTS[k].label}
              className={`px-2 py-1 rounded-lg text-[10.5px] font-medium border transition cursor-pointer ${
                light === k
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300'
              }`}
            >
              {LIGHTS[k].label.slice(0, 2)}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ background: bg.bg }}
        className="relative h-[222px] rounded-2xl border border-zinc-800/80 overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none"
      >
        {/* Studio spotlight */}
        <div
          style={{
            background: `radial-gradient(circle, ${bg.spot} 0%, transparent 65%)`,
          }}
          className="pointer-events-none absolute w-72 h-72 -top-20 left-1/2 -translate-x-1/2 blur-2xl"
        />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10.5px] font-mono text-white/75 z-10">
          <span className="inline-flex items-center gap-1 bg-black/35 backdrop-blur-xs px-2 py-0.5 rounded-full">
            <Sun className="w-3 h-3 text-emerald-400" />
            拖拽旋转 3D 视角
          </span>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setAutoSpin((v) => !v)}
            className="inline-flex items-center gap-1 bg-black/40 hover:bg-black/60 text-white px-2.5 py-0.5 rounded-full cursor-pointer"
          >
            {autoSpin ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {autoSpin ? '动画中' : '已暂停'}
          </button>
        </div>

        {/* True CSS3D Layered Extruded Object */}
        <div style={{ perspective: '860px' }} className="relative flex items-center justify-center">
          <div
            className={autoSpin ? 'animate-float-3d' : ''}
            style={{
              transformStyle: 'preserve-3d',
              transform: autoSpin ? undefined : `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
              transition: autoSpin ? undefined : 'transform 60ms linear',
            }}
          >
            {/* Extruded depth layers */}
            {[...Array(7)].map((_, depthIdx) => (
              <div
                key={depthIdx}
                style={{
                  transform: `translateZ(${-depthIdx * 3}px)`,
                  background: mat.side,
                  opacity: 0.9 - depthIdx * 0.1,
                }}
                className="absolute inset-0 rounded-[26px]"
              />
            ))}

            {/* Front specular face */}
            <div
              style={{
                background: mat.front,
                border: `1.5px solid ${mat.border}`,
                boxShadow: `0 22px 46px -10px ${mat.glow}, inset 0 1px 1px rgba(255,255,255,0.55)`,
                transform: 'translateZ(2px)',
              }}
              className="relative w-[178px] h-[108px] rounded-[26px] backdrop-blur-md flex flex-col items-center justify-center px-4"
            >
              <Sparkles
                style={{ color: mat.textColor }}
                className="w-4 h-4 opacity-70 mb-1"
              />
              <span
                style={{ color: mat.textColor }}
                className="text-2xl font-black tracking-tight truncate max-w-full"
              >
                {text || 'VIBE'}
              </span>
              <span
                style={{ color: mat.textColor }}
                className="text-[9.5px] font-mono opacity-75 uppercase tracking-widest mt-0.5"
              >
                {mat.label} · 3D
              </span>
            </div>
          </div>
        </div>

        {/* Copy Embed Code CTA */}
        <div className="absolute bottom-3 right-3 z-10">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={copyEmbed}
            className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/95 text-zinc-900 hover:bg-white px-3 py-1.5 rounded-full shadow-md transition cursor-pointer active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                已复制 3D 嵌入代码
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                复制 3D 嵌入代码
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
