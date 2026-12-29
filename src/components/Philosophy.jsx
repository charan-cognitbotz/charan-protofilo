import React from 'react';
import { motion } from 'framer-motion';
import { PHILOSOPHY_WORDS } from '../data';

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10 sm:mb-14">
          <span className="w-6 h-[2px] bg-[#ff3333]" />
          <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
            // 05 — CORE PHILOSOPHY
          </h4>
        </div>

        <div className="border-t border-white/25">
          {PHILOSOPHY_WORDS.map((item, idx) => (
            <motion.div
              key={item.word}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="py-8 sm:py-12 border-b border-white/25 flex flex-col md:flex-row md:items-end justify-between gap-4 group"
            >
              <h3 className="font-mono font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.05em] uppercase text-white group-hover:text-[#ff3333] transition-colors leading-none">
                {item.word}
              </h3>
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#888888] uppercase md:text-right">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
