import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 260);
          return 100;
        }
        return Math.min(prev + 6, 100);
      });
    }, 28);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center px-6 select-none"
    >
      <div className="w-full max-w-2xl space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.05em] text-white uppercase">
            CHARAN TEJA
          </h2>
          <span className="font-mono font-bold text-2xl sm:text-4xl text-[#ff3333] tabular-nums">
            {count}
          </span>
        </div>

        {/* Thin red horizontal progress line */}
        <div className="w-full h-[2px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#ff3333] transition-all duration-75"
            style={{ width: `${count}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-[0.2em] text-[#888888] uppercase">
          <span>AI ENGINEER • FULL-STACK DEVELOPER</span>
          <span>PORTFOLIO INIT</span>
        </div>
      </div>
    </motion.div>
  );
}
