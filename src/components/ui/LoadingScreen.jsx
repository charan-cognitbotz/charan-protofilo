import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinish, 400);
          return 100;
        }
        const diff = Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060F] text-[#E8EAF6]"
    >
      {/* 3D Rotating Geometric Wireframe */}
      <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
        {/* Animated outer ring */}
        <div className="absolute inset-0 rounded-full border border-violet-accent/40 animate-spin-slow" />
        <div
          className="absolute inset-2 rounded-full border-2 border-dashed border-cyan-accent/50 animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '8s' }}
        />
        {/* Glowing center emblem */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-accent/20 to-cyan-accent/20 border border-violet-accent/60 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(124,92,255,0.4)]">
          <span className="font-heading font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-violet-accent to-cyan-accent">
            CT
          </span>
        </div>
      </div>

      {/* Title & Status */}
      <div className="text-center space-y-2">
        <h2 className="font-heading font-bold text-xl tracking-widest uppercase text-white/90">
          Kumpatla Charan Teja
        </h2>
        <p className="font-mono text-xs text-textColor-muted tracking-wider">
          INITIALIZING CYBER-OBSIDIAN SYSTEM...
        </p>
      </div>

      {/* Progress Bar & Percentage */}
      <div className="w-64 mt-6">
        <div className="flex justify-between items-center text-xs font-mono text-cyan-accent mb-2">
          <span>PROGRESS</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-accent to-cyan-accent shadow-[0_0_12px_#22D3EE]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
