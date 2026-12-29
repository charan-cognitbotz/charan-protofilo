import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete?.();
      return;
    }

    const duration = 1450;
    const start = performance.now();
    let rafId;
    let doneTimer;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => onComplete?.(), 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-115%' }}
      transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#1C1D20] text-white flex flex-col items-center justify-center px-6 sm:px-12 select-none"
    >
      <div className="w-full max-w-6xl space-y-5">
        <div className="flex items-baseline justify-between gap-4 overflow-hidden">
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(2.25rem,8.5vw,7.5rem)] tracking-[-0.04em] leading-none uppercase"
          >
            Charan Teja
          </motion.h2>
          <span className="font-mono text-xl sm:text-3xl md:text-4xl text-[#455CE9] tabular-nums shrink-0">
            {count}%
          </span>
        </div>

        <div className="w-full h-[1px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#455CE9] transition-[width] duration-75"
            style={{ width: `${count}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono tracking-[0.22em] text-white/60 uppercase">
          <span>
            AI ENGINEER <span className="text-[#455CE9] mx-1.5">•</span> FULL-STACK DEVELOPER
          </span>
          <span>PORTFOLIO</span>
        </div>
      </div>

      {/* Curved bottom edge for fluid curtain lift */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute -bottom-[119px] left-0 w-full h-[120px] fill-[#1C1D20] pointer-events-none"
        aria-hidden="true"
      >
        <path d="M0,0 L1440,0 L1440,0 Q720,120 0,0 Z" />
      </svg>
    </motion.div>
  );
}
