import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PERSONAL_INFO.roles[roleIdx];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentRole.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Faint radial crimson ambient glow */}
      <div
        className="absolute top-1/4 left-1/3 w-[480px] h-[480px] bg-[#ff3333]/[0.07] rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#ff3333]" />
            <h2 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
              // SYSTEM.INIT
            </h2>
          </div>

          {/* Main Name Heading */}
          <h1 className="font-mono font-bold text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[96px] leading-none tracking-[-0.05em] text-white uppercase">
            {PERSONAL_INFO.displayName}
          </h1>

          {/* Typewriter Role */}
          <div className="h-8 flex items-center justify-center lg:justify-start font-mono text-base sm:text-xl font-bold tracking-wider text-[#ff3333]">
            <span>&gt; {typedText}</span>
            <span className="inline-block w-2.5 h-5 bg-[#ff3333] ml-1 animate-pulse" />
          </div>

          {/* Bio with 2px left red border */}
          <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed border-l-2 border-[#ff3333] pl-4 text-left">
            {PERSONAL_INFO.bio}
          </p>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border-[1.6px] border-white bg-[#0a0a0a] shadow-[4px_4px_0px_#ff3333] font-mono text-[11px] tracking-widest text-white">
            <span className="w-2 h-2 bg-[#ff3333] animate-ping" />
            <span>{PERSONAL_INFO.status}</span>
          </div>

          {/* Social Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn px-4 py-2.5 border-[1.6px] border-white/40 hover:border-white font-mono text-xs sm:text-sm font-bold text-white inline-flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GITHUB</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn px-4 py-2.5 border-[1.6px] border-white/40 hover:border-white font-mono text-xs sm:text-sm font-bold text-white inline-flex items-center gap-2"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LINKEDIN</span>
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="#projects"
              className="brutal-btn px-6 py-3.5 bg-[#ff3333] border-[1.6px] border-white shadow-[4px_4px_0px_#ffffff] font-sans text-xs font-bold tracking-widest uppercase text-white"
            >
              EXPLORE_PROJECTS
            </a>
            <a
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="brutal-btn px-6 py-3.5 bg-[#0a0a0a] border-[1.6px] border-white/40 hover:border-white font-sans text-xs font-bold tracking-widest uppercase text-white"
            >
              VIEW_RESUME
            </a>
          </div>
        </motion.div>

        {/* Right Column (Desktop): Geometric Cyber-AI Core Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center relative"
        >
          <div className="mb-4 px-3 py-1.5 border border-white/40 bg-[#0a0a0a] shadow-[3px_3px_0px_#ff3333] font-mono text-[11px] tracking-widest text-white">
            AI_CORE // ACTIVE →
          </div>

          <div className="relative w-72 h-72 border-[1.6px] border-white/25 bg-[#0a0a0a]/80 flex items-center justify-center shadow-[6px_6px_0px_rgba(255,51,51,0.45)]">
            {/* Corner Brackets */}
            <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#ff3333]" />
            <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#ff3333]" />
            <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#ff3333]" />
            <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#ff3333]" />

            {/* Minimalist Geometric Neural SVG */}
            <svg
              viewBox="0 0 200 200"
              className="w-56 h-56 text-white"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="100,16 178,60 178,140 100,184 22,140 22,60"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.5"
              />
              <polygon
                points="100,38 156,70 156,130 100,162 44,130 44,70"
                stroke="#ff3333"
                strokeWidth="1.5"
              />
              <line x1="100" y1="16" x2="100" y2="184" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <line x1="22" y1="60" x2="178" y2="140" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <line x1="178" y1="60" x2="22" y2="140" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <rect x="92" y="92" width="16" height="16" fill="#ff3333" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="max-w-7xl mx-auto w-full pt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-[#888888] relative z-10 border-t border-white/10 mt-10">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span>SYS.LOC: {PERSONAL_INFO.locationCode}</span>
          <span>LAT: {PERSONAL_INFO.lat}</span>
          <span>LNG: {PERSONAL_INFO.lng}</span>
        </div>
        <a
          href="#skills"
          className="text-white/70 hover:text-[#ff3333] tracking-[0.3em] uppercase transition-colors"
        >
          SCROLL ↓
        </a>
      </div>
    </section>
  );
}
