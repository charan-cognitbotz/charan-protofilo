import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../../data';

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

export default function ProjectsOverlay({
  sceneProgress = 0,
  reducedMotion = false,
  canRender3D = true,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);

  const isProjectsActive = sceneProgress >= 0.78 && sceneProgress < 0.86;
  const enter = clamp01((sceneProgress - 0.78) / 0.03);

  const project = PROJECTS[activeIndex] || PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % PROJECTS.length);
  };

  useEffect(() => {
    if (!isProjectsActive) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && detailOpen) {
        setDetailOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % PROJECTS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isProjectsActive, detailOpen]);

  if (!isProjectsActive && canRender3D) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-8"
      style={{ opacity: enter }}
    >
      {/* PROJECTS Heading */}
      <div
        className="mt-4 sm:mt-6 text-center transition-transform duration-300"
        style={{
          transform: reducedMotion ? 'none' : `translateY(${(1 - enter) * 14}px)`,
        }}
      >
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-sky-400/85 uppercase mb-1">
          05 // PROJECTS
        </p>
        <h2 className="font-display font-black tracking-[0.06em] text-white text-3xl sm:text-4xl leading-none select-none">
          PROJECTS
        </h2>
      </div>

      {/* Screen-Aligned Interactive Project Showcase */}
      <div className="pointer-events-auto max-w-2xl w-full mx-auto my-auto rounded-xl bg-slate-950/90 backdrop-blur-md border border-sky-400/35 overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Verified Project Screenshot */}
          <div className="md:col-span-5 bg-slate-900/90 relative aspect-video md:aspect-auto">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/80 font-mono text-[10px] text-sky-300 border border-sky-400/30">
              {project.index} / 0{PROJECTS.length}
            </span>
          </div>

          {/* Project Info & Controls */}
          <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between text-left">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-sky-400 uppercase">
                {project.subtitle}
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                {project.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/25 font-mono text-[10px] text-sky-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDetailOpen((v) => !v)}
                  className="px-3 py-1.5 rounded-md bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/40 font-mono text-[11px] text-white transition-colors"
                >
                  {detailOpen ? 'Hide Details' : 'Inspect Details'}
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
                  >
                    GitHub
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/35 font-mono text-[11px] text-emerald-200 transition-colors"
                  >
                    Live Demo
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-mono text-xs text-white transition-colors"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-mono text-xs text-white transition-colors"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Verified Details */}
        {detailOpen && (
          <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-white/10 bg-slate-900/70 text-left space-y-2">
            <p className="text-xs text-slate-300">
              <span className="font-mono text-sky-400 uppercase mr-2">Problem:</span>
              {project.problem}
            </p>
            <p className="text-xs text-slate-300">
              <span className="font-mono text-sky-400 uppercase mr-2">Contribution:</span>
              {project.contribution}
            </p>
            {project.architecture && (
              <p className="text-xs text-slate-300">
                <span className="font-mono text-sky-400 uppercase mr-2">Architecture:</span>
                {project.architecture.join(' → ')}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Project Selector Pills */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 mb-4 sm:mb-6">
        {PROJECTS.map((pItem, idx) => (
          <button
            key={pItem.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] tracking-wider transition-all border ${
              idx === activeIndex
                ? 'bg-sky-500/30 border-sky-400 text-white'
                : 'bg-slate-950/75 border-white/15 text-slate-300 hover:border-sky-400/50 hover:text-white'
            }`}
          >
            {pItem.index}. {pItem.title}
          </button>
        ))}
      </div>
    </div>
  );
}
