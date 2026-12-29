import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowDownRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import MagneticButton from './ui/MagneticButton';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] bg-[#1C1D20] text-white flex flex-col justify-between overflow-hidden pt-20"
    >
      {/* Centered Editorial Portrait */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        <div className="relative w-[300px] sm:w-[400px] lg:w-[480px] h-[72%] sm:h-[82%] max-h-[720px] overflow-hidden rounded-t-full opacity-90">
          <img
            src={PERSONAL_INFO.profileImg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.05]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1D20] via-transparent to-[#1C1D20]/30" />
        </div>
      </div>

      {/* Middle Row: Location Pill (Left) & Role Statement (Right) */}
      <div className="relative z-10 w-full flex-1 flex flex-col md:flex-row md:items-center justify-between gap-8 max-w-7xl mx-auto px-5 sm:px-8 pt-10 md:pt-0">
        {/* Left: Floating Location Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:flex items-center gap-4 bg-[#141517]/90 border border-white/10 rounded-full pl-5 pr-2 py-2 backdrop-blur-md shadow-xl"
        >
          <span className="text-xs leading-tight text-white/85">
            Located in
            <br />
            <strong className="text-white font-medium">Andhra Pradesh, IN</strong>
          </span>
          <span className="w-11 h-11 rounded-full bg-[#455CE9] flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5 text-white animate-slow-spin" />
          </span>
        </motion.div>

        {/* Right: Role & Quick Action */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="md:text-right flex flex-col md:items-end gap-3 mt-auto md:mt-0 pb-6 md:pb-0"
        >
          <ArrowDownRight className="w-7 h-7 text-white/80 hidden md:block" />
          <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-snug">
            AI Engineer
            <br />
            <span className="text-white/75">&amp; Full-Stack Developer</span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <MagneticButton
              as="a"
              href="#work"
              className="px-5 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-xs font-medium text-white transition-colors"
            >
              View Work
            </MagneticButton>
            <MagneticButton
              as="a"
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="px-5 py-2.5 rounded-full border border-white/30 hover:bg-white hover:text-[#1C1D20] text-xs font-medium text-white transition-colors"
            >
              Resume
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Bottom Oversized Kinetic Marquee Name */}
      <div className="relative z-10 pb-6 sm:pb-8 overflow-hidden select-none">
        <div className="animate-hero-marquee">
          {Array.from({ length: 4 }).map((_, i) => (
            <h1
              key={i}
              aria-hidden={i > 0}
              className="font-display font-semibold text-[clamp(3.6rem,11.5vw,10.5rem)] tracking-[-0.04em] leading-[0.95] text-white whitespace-nowrap pr-10"
            >
              {PERSONAL_INFO.name} <span className="text-[#455CE9] font-normal">—</span>
            </h1>
          ))}
        </div>
      </div>

      {/* Smooth Curved Transition into Warm Stone Editorial Canvas */}
      <div className="relative z-10 w-full h-10 sm:h-16 bg-[#F4F4F1] overflow-hidden -mt-px">
        <div
          className="absolute -top-[180%] left-[-10%] w-[120%] h-[280%] rounded-[50%] bg-[#1C1D20]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
