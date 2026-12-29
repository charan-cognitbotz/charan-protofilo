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

    const duration = 1800;
    const start = performance.now();
    let rafId;
    let finishTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          onComplete?.();
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center px-4 sm:px-8 md:px-10 select-none overflow-hidden"
    >
      {/* Subtle bottom ambient crimson glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(255,51,51,0.08)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full space-y-4 sm:space-y-5 relative z-10">
        {/* Top Row: Oversized Edge-to-Edge Sans-Serif Name + Red % Counter */}
        <div className="flex items-baseline justify-between gap-3 sm:gap-6 overflow-hidden">
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-black text-[clamp(2.15rem,9.8vw,10rem)] tracking-[-0.04em] text-white uppercase leading-[0.9] whitespace-nowrap"
          >
            CHARAN TEJA
          </motion.h2>
          <span className="font-mono font-bold text-[clamp(1.25rem,3.6vw,3.5rem)] text-[#ff3333] tabular-nums shrink-0 leading-none">
            {count}%
          </span>
        </div>

        {/* Full-width sharp glowing red progress line */}
        <div className="w-full h-[1.5px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#ff3333] shadow-[0_0_12px_#ff3333]"
            style={{ width: `${count}%` }}
          />
        </div>

        {/* Bottom Metadata Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs md:text-sm font-mono tracking-[0.24em] text-[#999999] uppercase pt-1"
        >
          <span>
            AI ENGINEER <span className="text-[#ff3333] mx-2">•</span> FULL-STACK DEVELOPER
          </span>
          <span className="text-[#777777] tracking-[0.18em]">PORTFOLIO // INIT</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
