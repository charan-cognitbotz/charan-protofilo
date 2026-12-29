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

    const duration = 1100;
    const start = performance.now();
    let rafId;
    let finishTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutCubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextCount = Math.round(eased * 100);
      setCount(nextCount);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          onCompleteRef.current?.();
        }, 180);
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
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#0a0a0a] terminal-grid flex flex-col items-center justify-center px-6 select-none"
    >
      <div className="w-full max-w-2xl space-y-5">
        <div className="flex items-baseline justify-between gap-4 overflow-hidden">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.05em] text-white uppercase"
          >
            CHARAN TEJA
          </motion.h2>
          <span className="font-mono font-bold text-2xl sm:text-4xl text-[#ff3333] tabular-nums">
            {count}
          </span>
        </div>

        {/* Red horizontal progress line */}
        <div className="w-full h-[2px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#ff3333] shadow-[0_0_10px_#ff3333]"
            style={{ width: `${count}%` }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-[0.2em] text-[#888888] uppercase"
        >
          <span>AI ENGINEER • FULL-STACK DEVELOPER</span>
          <span>PORTFOLIO INIT</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
