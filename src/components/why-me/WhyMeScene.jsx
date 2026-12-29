import React from 'react';
import { WHY_ME_CONFIG } from './whyMeConfig';

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

export default function WhyMeScene({
  sceneProgress = 0,
  reducedMotion = false,
  canRender3D = true,
}) {
  // WHY ME enters at 0.44 -> 0.54, stays visible, fades out as AI Intro takes focus at 0.72 -> 0.80
  const whyMeEnter = clamp01((sceneProgress - 0.44) / 0.1);
  const whyMeExit = 1 - clamp01((sceneProgress - 0.7) / 0.08);
  const whyMeOpacity = whyMeEnter * whyMeExit;

  // AI Introduction enters at 0.68 -> 0.78, dims slightly at Phase 5 boundary (0.94 -> 1.0)
  const aiEnter = clamp01((sceneProgress - 0.68) / 0.1);
  const aiExit = 1 - clamp01((sceneProgress - 0.94) / 0.06) * 0.45;
  const aiOpacity = aiEnter * aiExit;

  if (whyMeOpacity <= 0.01 && aiOpacity <= 0.01) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-6 sm:px-10 text-center"
      aria-live="polite"
    >
      {/* WebGL-unavailable subtle backdrop */}
      {!canRender3D && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#020510] via-[#061128] to-[#020510] -z-10"
          aria-hidden="true"
        />
      )}

      {/* WHY ME Typography */}
      {whyMeOpacity > 0.01 && (
        <div
          className="max-w-4xl mx-auto transition-transform duration-300 ease-out"
          style={{
            opacity: whyMeOpacity,
            transform: reducedMotion
              ? 'none'
              : `translateY(${(1 - whyMeEnter) * 28 - (1 - whyMeExit) * 18}px)`,
          }}
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.35em] text-blue-400/80 uppercase mb-4">
            02 // IDENTITY &amp; ENGINEERING
          </p>
          <h2 className="font-display font-black tracking-[-0.03em] text-white text-5xl sm:text-7xl md:text-8xl leading-[0.95] select-none">
            {WHY_ME_CONFIG.heading}
          </h2>
          <p className="mt-6 font-mono text-xs sm:text-sm tracking-[0.18em] text-slate-300/90 uppercase max-w-2xl mx-auto">
            {WHY_ME_CONFIG.highlights[0]}
          </p>
        </div>
      )}

      {/* Professional AI Introduction */}
      {aiOpacity > 0.01 && (
        <div
          className="absolute inset-x-6 sm:inset-x-10 max-w-3xl mx-auto transition-transform duration-300 ease-out"
          style={{
            opacity: aiOpacity,
            transform: reducedMotion
              ? 'none'
              : `translateY(${(1 - aiEnter) * 28}px)`,
          }}
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.32em] text-blue-400/90 uppercase mb-4">
            {WHY_ME_CONFIG.aiIntroHeading}
          </p>
          <p className="font-display font-semibold text-white text-2xl sm:text-4xl md:text-5xl leading-[1.2] tracking-[-0.02em]">
            {WHY_ME_CONFIG.aiIntroCopy}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 font-mono text-[11px] sm:text-xs tracking-[0.14em] text-slate-400">
            <span>{WHY_ME_CONFIG.highlights[1]}</span>
            <span className="hidden sm:inline text-blue-500/60">•</span>
            <span>{WHY_ME_CONFIG.highlights[2]}</span>
          </div>
        </div>
      )}
    </div>
  );
}
