import React, { useEffect } from 'react';
import { LOOT_ITEMS } from './lootData';

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

export default function LootOverlay({
  sceneProgress = 0,
  selectedId = null,
  onSelectObject,
  onCloseObject,
  reducedMotion = false,
  canRender3D = true,
}) {
  const isLootActive = sceneProgress >= 0.78 && sceneProgress < 0.86;
  const headingEnter = clamp01((sceneProgress - 0.78) / 0.03);
  const headingExit = 1 - clamp01((sceneProgress - 0.84) / 0.02);
  const headingOpacity = headingEnter * headingExit;

  const selectedItem = LOOT_ITEMS.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseObject?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, onCloseObject]);

  if (!isLootActive && canRender3D) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-5 sm:p-10">
      {/* LOOT Heading */}
      <div
        className="mt-12 sm:mt-14 text-center transition-transform duration-300"
        style={{
          opacity: headingOpacity,
          transform: reducedMotion ? 'none' : `translateY(${(1 - headingEnter) * 16}px)`,
        }}
      >
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-sky-400/85 uppercase mb-2">
          04 // LOOT
        </p>
        <h2 className="font-display font-black tracking-[0.06em] text-white text-4xl sm:text-6xl leading-none select-none">
          LOOT
        </h2>
      </div>

      {/* Selected Object Inspection Panel */}
      {selectedItem && (
        <div
          role="dialog"
          aria-label={selectedItem.title}
          className="pointer-events-auto max-w-md mx-auto w-full rounded-xl bg-slate-950/90 backdrop-blur-md border border-sky-400/30 p-5 text-left shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-sky-400 uppercase">
                {selectedItem.category}
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                {selectedItem.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onCloseObject}
              className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
            >
              ESC
            </button>
          </div>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {selectedItem.description}
          </p>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {selectedItem.skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/25 font-mono text-[10px] text-sky-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Accessible Keyboard & Touch Object Selector */}
      {isLootActive && (
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-10">
          {LOOT_ITEMS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (active ? onCloseObject?.() : onSelectObject?.(item.id))}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wider transition-all border ${
                  active
                    ? 'bg-sky-500/30 border-sky-400 text-white'
                    : 'bg-slate-950/75 border-white/15 text-slate-300 hover:border-sky-400/50 hover:text-white'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
