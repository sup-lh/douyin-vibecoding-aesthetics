import React, { useState } from 'react';
import { Bookmark, Check, Plus, Sparkles } from 'lucide-react';
import { CURATED_MOODBOARD, type MoodboardItem } from '../../data/resources';

interface RecentSandboxProps {
  savedMoodIds: string[];
  customItems: MoodboardItem[];
  onToggleSaveMood: (id: string) => void;
  onAddCustomMood: (item: MoodboardItem) => void;
}

const CATEGORIES = ['全部', '网页', 'UI 动效', '品牌视觉', 'App', '图标'] as const;

export const RecentSandbox: React.FC<RecentSandboxProps> = ({
  savedMoodIds,
  customItems,
  onToggleSaveMood,
  onAddCustomMood,
}) => {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('全部');
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCat, setNewCat] = useState<MoodboardItem['category']>('网页');

  const allItems = [...customItems, ...CURATED_MOODBOARD];
  const filtered = cat === '全部' ? allItems : allItems.filter((i) => i.category === cat);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: MoodboardItem = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCat,
      source: '个人收藏',
      url: newUrl.trim() || 'https://recent.design/',
      palette: ['#18181B', '#EA580C', '#F5F4F0'],
      note: '已存入本地个人审美素材库',
      tags: ['自定义', newCat],
    };
    onAddCustomMood(item);
    setNewTitle('');
    setNewUrl('');
    setAdding(false);
  };

  return (
    <div className="space-y-3">
      {/* Category tags + Add button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                cat === c
                  ? 'bg-orange-600 text-white shadow-2xs'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-300 px-2.5 py-1 rounded-full cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          收入新灵感
        </button>
      </div>

      {/* Inline quick-add to personal library */}
      {adding && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl bg-orange-50/70 border border-orange-200/80 p-3 grid grid-cols-1 sm:grid-cols-12 gap-2"
        >
          <input
            type="text"
            placeholder="灵感名称（如：极简 SaaS 渐变定价页）"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="sm:col-span-5 text-xs bg-white border border-zinc-200 rounded-xl px-3 py-1.5 outline-none focus:border-orange-500"
          />
          <input
            type="url"
            placeholder="参考链接（可选）"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="sm:col-span-4 text-xs bg-white border border-zinc-200 rounded-xl px-3 py-1.5 outline-none focus:border-orange-500"
          />
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value as MoodboardItem['category'])}
            className="sm:col-span-2 text-xs bg-white border border-zinc-200 rounded-xl px-2 py-1.5 outline-none"
          >
            {CATEGORIES.filter((c) => c !== '全部').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="sm:col-span-1 text-xs font-medium bg-zinc-900 text-white rounded-xl py-1.5 hover:bg-zinc-800 cursor-pointer"
          >
            存
          </button>
        </form>
      )}

      {/* Curated Pinterest-style Moodboard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[268px] overflow-y-auto pr-0.5">
        {filtered.map((item) => {
          const saved = savedMoodIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="group rounded-2xl bg-[#FAF9F6] border border-zinc-200/90 p-3 flex flex-col justify-between hover:border-zinc-300 transition"
            >
              <div>
                {/* Palette preview strip */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    {item.palette.map((hex, i) => (
                      <span
                        key={`${item.id}-${i}`}
                        style={{ backgroundColor: hex }}
                        className="w-4 h-4 rounded-full border border-black/10"
                        title={hex}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveMood(item.id)}
                    aria-label={saved ? '取消收藏' : '一键收藏'}
                    className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full transition cursor-pointer ${
                      saved
                        ? 'bg-orange-600 text-white'
                        : 'bg-white border border-zinc-200 text-zinc-600 hover:border-orange-300 hover:text-orange-600'
                    }`}
                  >
                    {saved ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                    {saved ? '已收藏' : '收藏'}
                  </button>
                </div>

                <h4 className="text-[13px] font-semibold text-zinc-900 leading-snug mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-zinc-500 leading-relaxed mb-2.5">{item.note}</p>
              </div>

              <div className="flex items-center justify-between gap-1 pt-2 border-t border-zinc-200/70">
                <div className="flex flex-wrap gap-1">
                  {item.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-1.5 py-0.5 rounded-md bg-zinc-200/60 text-zinc-600 font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-0.5 text-[10px] text-zinc-400 whitespace-nowrap shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  {item.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
