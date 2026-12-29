import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, ExternalLink, Download, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { PERSONAL_INFO } from '../data';
import HeroScene from './3d/HeroScene';
import TiltCard from './ui/TiltCard';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const nameLetters = PERSONAL_INFO.name.toUpperCase().split('');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-24 sm:pt-28 pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left column: Typography, Role & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-accent/10 border border-violet-accent/30 text-xs font-mono text-cyan-accent"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-accent animate-ping" />
            <span>AVAILABLE FOR FULL-STACK & AI ROLES</span>
          </motion.div>

          {/* Staggered 3D Name Typography */}
          <div className="overflow-hidden">
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tighter leading-none flex flex-wrap justify-center lg:justify-start">
              {nameLetters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 60, rotateX: 90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + index * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${char === ' ' ? 'w-4' : 'text-transparent bg-clip-text bg-gradient-to-br from-white via-[#E8EAF6] to-[#7C5CFF]/90 hover:text-cyan-accent transition-colors'}`}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* Rotating Role Text */}
          <div className="min-h-[2.5rem] flex flex-wrap items-center justify-center lg:justify-start gap-x-2">
            <span className="text-sm sm:text-base font-mono text-textColor-muted">
              Specializing as:
            </span>
            <motion.div
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-base sm:text-xl font-heading font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-accent via-cyan-accent to-amber-accent"
            >
              &lt; {PERSONAL_INFO.roles[roleIndex]} /&gt;
            </motion.div>
          </div>

          {/* Short tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm sm:text-base text-textColor-muted max-w-xl leading-relaxed"
          >
            Engineering scalable full-stack web applications, local AI systems with LLMs &amp; LoRA fine-tuning, and open-source AI tooling. Team Lead at KHUB (RCTS Lab, IIIT Hyderabad).
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full font-mono text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-violet-accent to-cyan-accent hover:shadow-[0_0_25px_rgba(124,92,255,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <span>View Projects</span>
              <Sparkles className="w-4 h-4 text-white" />
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="px-6 py-3 rounded-full font-mono text-xs font-semibold tracking-wider uppercase text-textColor-primary bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-accent/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-cyan-accent" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-mono text-xs font-semibold tracking-wider uppercase text-textColor-muted hover:text-white transition-colors"
            >
              Contact Me &rarr;
            </a>
          </motion.div>

          {/* Quick Social & Location Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center gap-5 pt-4 text-textColor-muted text-xs font-mono"
          >
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-cyan-accent transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-white/20">•</span>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-violet-accent transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-white/20">•</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-amber-accent transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right column: 3D interactive centerpiece with Profile Overlay */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          
          {/* Center 3D interactive sphere */}
          <div className="w-full flex justify-center items-center relative">
            <HeroScene />

            {/* Profile Photo Floating Overlay Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-3 right-1 sm:-bottom-5 sm:right-6 md:right-10 z-20"
            >
              <TiltCard className="p-1.5 sm:p-2 rounded-2xl bg-[#0B0D1A]/85 backdrop-blur-xl border border-violet-accent/40 shadow-[0_10px_40px_rgba(0,0,0,0.7)] group">
                <div className="relative w-24 h-24 sm:w-36 sm:h-36 rounded-xl overflow-hidden">
                  <img
                    src={PERSONAL_INFO.profileImg}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    onError={(e) => {
                      // Fallback if image not yet loaded
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
                    }}
                  />
                  {/* Glowing border ring */}
                  <div className="absolute inset-0 rounded-xl border border-cyan-accent/30 pointer-events-none" />
                </div>
                <div className="pt-2 px-1 text-center">
                  <p className="font-mono text-[10px] text-cyan-accent font-semibold tracking-wider">
                    CHARAN TEJA
                  </p>
                  <p className="font-mono text-[9px] text-textColor-muted">
                    B.Tech CSE (AI)
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' }
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-textColor-muted hover:text-cyan-accent transition-colors group cursor-pointer"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-textColor-muted group-hover:text-cyan-accent">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-cyan-accent/50">
          <div className="w-1 h-2 rounded-full bg-cyan-accent animate-bounce" />
        </div>
      </motion.a>
    </section>
  );
}
