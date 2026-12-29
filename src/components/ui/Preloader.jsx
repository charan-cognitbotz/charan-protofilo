import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onCompleteRef.current?.();
      return;
    }

    const duration = 1250;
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
          onCompleteRef.current?.();
        }, 250);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center px-6 sm:px-10 select-none"
    >
      <div className="w-full max-w-6xl space-y-5">
        {/* Top Row: Huge Sans-Serif Name + Red % Counter */}
        <div className="flex items-baseline justify-between gap-4 overflow-hidden">
          <motion.h2
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-black text-4xl sm:text-6xl md:text-8xl tracking-tighter text-white uppercase leading-none"
          >
            CHARAN TEJA
          </motion.h2>
          <span className="font-mono font-bold text-2xl sm:text-3xl md:text-4xl text-[#ff3333] tabular-nums shrink-0">
            {count}%
          </span>
        </div>

        {/* Full-width glowing red progress line */}
        <div className="w-full h-[2px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#ff3333] shadow-[0_0_12px_#ff3333]"
            style={{ width: `${count}%` }}
          />
        </div>

        {/* Bottom Metadata Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono tracking-[0.22em] text-[#888888] uppercase"
        >
          <span>
            AI ENGINEER <span className="text-[#ff3333] mx-1.5">•</span> FULL-STACK DEVELOPER
          </span>
          <span className="text-[#666666]">PORTFOLIO // INIT</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
