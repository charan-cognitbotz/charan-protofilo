import React, { useState } from 'react';
import { EXPERIENCES, AWARDS } from '../../data';

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

export default function BusinessAwardsOverlay({
  sceneProgress = 0,
  reducedMotion = false,
  canRender3D = true,
}) {
  const [expIndex, setExpIndex] = useState(0);
  const [awardIndex, setAwardIndex] = useState(0);

  const isBusiness = sceneProgress >= 0.86 && sceneProgress < 0.89;
  const isAwards = sceneProgress >= 0.89 && sceneProgress < 0.92;

  if (!isBusiness && !isAwards && canRender3D) {
    return null;
  }

  const exp = EXPERIENCES[expIndex] || EXPERIENCES[0];
  const award = AWARDS[awardIndex] || AWARDS[0];
  const enter = isAwards
    ? clamp01((sceneProgress - 0.89) / 0.02)
    : clamp01((sceneProgress - 0.86) / 0.02);

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-8"
      style={{ opacity: enter }}
    >
      {/* Section Heading */}
      <div
        className="mt-10 sm:mt-12 text-center transition-transform duration-300"
        style={{
          transform: reducedMotion ? 'none' : `translateY(${(1 - enter) * 14}px)`,
        }}
      >
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-amber-400/85 uppercase mb-1.5">
          {isAwards ? '07 // AWARDS & CERTIFICATIONS' : '06 // BUSINESS & EXPERIENCE'}
        </p>
        <h2 className="font-display font-black tracking-[0.06em] text-white text-3xl sm:text-5xl leading-none select-none">
          {isAwards ? 'AWARDS' : 'EXPERIENCE'}
        </h2>
      </div>

      {/* Main Content Card */}
      {isBusiness && (
        <div className="pointer-events-auto max-w-xl w-full mx-auto rounded-2xl bg-slate-950/88 backdrop-blur-md border border-amber-400/30 p-5 sm:p-6 text-left shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-amber-400 uppercase">
                {exp.period}
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                {exp.role}
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-0.5">{exp.organization}</p>
            </div>
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 font-mono text-[10px] text-amber-200">
              0{expIndex + 1} / 0{EXPERIENCES.length}
            </span>
          </div>
          <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-slate-300">
            {exp.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isAwards && (
        <div className="pointer-events-auto max-w-xl w-full mx-auto rounded-2xl bg-slate-950/88 backdrop-blur-md border border-amber-400/30 p-5 sm:p-6 text-left shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-amber-400 uppercase">
                {award.category}
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                {award.title}
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 font-mono text-[10px] text-amber-200">
              0{awardIndex + 1} / 0{AWARDS.length}
            </span>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {award.detail}
          </p>
        </div>
      )}

      {/* Selector Pills */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-10">
        {isBusiness &&
          EXPERIENCES.map((item, idx) => (
            <button
              key={item.role}
              type="button"
              onClick={() => setExpIndex(idx)}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] tracking-wider transition-all border ${
                idx === expIndex
                  ? 'bg-amber-500/30 border-amber-400 text-white'
                  : 'bg-slate-950/75 border-white/15 text-slate-300 hover:border-amber-400/50 hover:text-white'
              }`}
            >
              {item.role}
            </button>
          ))}
        {isAwards &&
          AWARDS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setAwardIndex(idx)}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] tracking-wider transition-all border ${
                idx === awardIndex
                  ? 'bg-amber-500/30 border-amber-400 text-white'
                  : 'bg-slate-950/75 border-white/15 text-slate-300 hover:border-amber-400/50 hover:text-white'
              }`}
            >
              {item.title}
            </button>
          ))}
      </div>
    </div>
  );
}
