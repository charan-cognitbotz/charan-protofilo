import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../../data';

const TYPED_MESSAGE =
  "Let's build something meaningful. I'm open to opportunities, collaborations, and conversations about AI engineering and full-stack development.";

export default function ContactOverlay({
  sceneProgress = 0,
  reducedMotion = false,
  canRender3D = true,
}) {
  const isContactActive = sceneProgress >= 0.92 && sceneProgress < 0.94;
  const [charCount, setCharCount] = useState(reducedMotion ? TYPED_MESSAGE.length : 0);

  useEffect(() => {
    if (!isContactActive) return;
    if (reducedMotion) {
      setCharCount(TYPED_MESSAGE.length);
      return;
    }
    setCharCount(0);
    const id = setInterval(() => {
      setCharCount((c) => {
        if (c >= TYPED_MESSAGE.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 24);
    return () => clearInterval(id);
  }, [isContactActive, reducedMotion]);

  if (!isContactActive && canRender3D) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-8">
      {/* CONTACT Heading */}
      <div className="mt-10 sm:mt-12 text-center">
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-red-400/90 uppercase mb-1.5">
          08 // CONTACT
        </p>
        <h2 className="font-display font-black tracking-[0.06em] text-white text-3xl sm:text-5xl leading-none select-none">
          CONTACT
        </h2>
      </div>

      {/* Typewriter Paper Card */}
      <div className="pointer-events-auto max-w-xl w-full mx-auto rounded-2xl bg-slate-950/90 backdrop-blur-md border border-red-400/30 p-5 sm:p-6 text-left shadow-2xl">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] tracking-[0.22em] text-red-400 uppercase">
            {PERSONAL_INFO.name}
          </span>
          <button
            type="button"
            onClick={() => setCharCount(0)}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-mono text-[10px] text-slate-200 transition-colors"
          >
            Replay Typing
          </button>
        </div>

        <p className="font-mono text-xs sm:text-sm text-slate-100 leading-relaxed min-h-[4.5rem]">
          {TYPED_MESSAGE.slice(0, charCount)}
          {charCount < TYPED_MESSAGE.length && (
            <span className="inline-block w-1.5 h-4 bg-red-400 ml-0.5 animate-pulse align-middle" />
          )}
        </p>

        {/* Verified Direct Contact Actions */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="px-3.5 py-2 rounded-lg bg-red-500/25 hover:bg-red-500/40 border border-red-400/45 font-mono text-[11px] text-white transition-colors"
          >
            Email
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-slate-200 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 font-mono text-[11px] text-sky-200 transition-colors"
          >
            Resume PDF
          </a>
        </div>
      </div>

      <div className="h-10" aria-hidden="true" />
    </div>
  );
}
