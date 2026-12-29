import React from 'react';
import { motion } from 'framer-motion';
import { JOURNEY_ITEMS, PERSONAL_INFO } from '../data';

export default function Journey() {
  return (
    <section id="journey" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Eyebrow & Heading */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#ff3333]" />
            <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
              // 04 — EXPERIENCE
            </h4>
          </div>
          <h2 className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.05em] uppercase text-white">
            MY JOURNEY
          </h2>
          <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky B&W Portrait Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#0a0a0a] border-[1.6px] border-white shadow-[6px_6px_0px_#666666] p-3 max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#888888] pb-2">
                <span>SYS.DEV_CHARAN</span>
                <span className="text-[#ff3333]">B.TECH 2023–2027</span>
              </div>

              <div className="aspect-[4/5] bg-[#111111] border border-white/25 overflow-hidden">
                <img
                  src={PERSONAL_INFO.profileImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top grayscale contrast-125"
                />
              </div>

              <div className="pt-3 flex items-center justify-between font-mono text-[10px] text-white/80">
                <span>{PERSONAL_INFO.name.toUpperCase()}</span>
                <span className="text-[#ff3333]">CGPA: 7.79/10</span>
              </div>
            </div>
          </div>

          {/* Right: Vertical Timeline with Hollow Square Nodes */}
          <div className="lg:col-span-8 relative pl-6 sm:pl-8 border-l border-white/25 space-y-8">
            {JOURNEY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative bg-[#0a0a0a] border border-white/25 hover:border-white/60 transition-colors p-5 sm:p-6"
              >
                {/* Hollow Square Node */}
                <span
                  className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 bg-[#0a0a0a] border-2"
                  style={{ borderColor: item.badgeColor }}
                />

                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-mono font-bold text-base sm:text-lg text-white uppercase">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-[#888888] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-1 border font-mono text-[10px] font-bold tracking-wider uppercase shrink-0"
                    style={{
                      borderColor: item.badgeColor,
                      color: item.badgeColor,
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed mt-3">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
