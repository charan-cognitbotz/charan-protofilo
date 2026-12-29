import React from 'react';
import { PERSONAL_INFO, EDUCATION } from '../../data';

export default function ClosingOverlay({
  sceneProgress = 0,
  onResetHero,
  canRender3D = true,
}) {
  const isAbout = sceneProgress >= 0.94 && sceneProgress < 0.965;
  const isLetsTalk = sceneProgress >= 0.965;

  if (!isAbout && !isLetsTalk && canRender3D) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-8">
      {/* Heading */}
      <div className="mt-10 sm:mt-12 text-center">
        <p
          className={`font-mono text-[10px] sm:text-xs tracking-[0.38em] uppercase mb-1.5 ${
            isLetsTalk ? 'text-sky-200 drop-shadow-[0_1px_6px_rgba(2,6,23,0.8)]' : 'text-sky-400/90'
          }`}
        >
          {isLetsTalk ? "10 // LET'S TALK" : '09 // MEET & ABOUT'}
        </p>
        <h2
          className={`font-display font-black tracking-[0.06em] text-3xl sm:text-5xl leading-none select-none ${
            isLetsTalk ? 'text-white drop-shadow-[0_2px_14px_rgba(2,6,23,0.85)]' : 'text-white'
          }`}
        >
          {isLetsTalk ? "LET'S TALK" : 'ABOUT'}
        </h2>
      </div>

      {/* MEET & ABOUT Profile Card */}
      {isAbout && (
        <div className="pointer-events-auto max-w-2xl w-full mx-auto rounded-2xl bg-slate-950/90 backdrop-blur-md border border-sky-400/30 p-5 sm:p-6 text-left shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src={PERSONAL_INFO.profileImg}
              alt={PERSONAL_INFO.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover border border-sky-400/40 shrink-0"
            />
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-sky-400 uppercase">
                {PERSONAL_INFO.roleTitle}
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>
              <p className="mt-3 font-mono text-[11px] text-slate-400">
                {EDUCATION.degree} · {EDUCATION.institution} ({EDUCATION.period}) · CGPA{' '}
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LET'S TALK Final Closing Card */}
      {isLetsTalk && (
        <div className="pointer-events-auto max-w-xl w-full mx-auto rounded-2xl bg-slate-950/88 backdrop-blur-md border border-slate-700/60 p-5 sm:p-6 text-center shadow-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-2 text-sm sm:text-base text-slate-200">
            Ready to collaborate on AI engineering and full-stack software.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-4 py-2 rounded-lg bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/45 font-mono text-[11px] text-white transition-colors"
            >
              Email
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 font-mono text-[11px] text-emerald-200 transition-colors"
            >
              Resume PDF
            </a>
            {onResetHero && (
              <button
                type="button"
                onClick={onResetHero}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-white transition-colors"
              >
                Back to Top
              </button>
            )}
          </div>
        </div>
      )}

      <div className="h-10" aria-hidden="true" />
    </div>
  );
}
