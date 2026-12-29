import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { WebGLErrorBoundary, isWebGLAvailable } from './3d/WebGLBoundary';

const AIAgentCanvas = lazy(() => import('./3d/AIAgentCanvas'));

function AgentFallback() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-44 h-44 text-white"
      fill="none"
      aria-label="AI Engineer Agent"
    >
      <polygon
        points="100,32 156,64 156,128 100,156 44,128 44,64"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2"
        fill="#121216"
      />
      <rect x="54" y="72" width="92" height="40" fill="#050507" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="68" y="86" width="22" height="12" fill="#ff3333" />
      <rect x="110" y="86" width="22" height="12" fill="#ff3333" />
      <line x1="64" y1="126" x2="136" y2="126" stroke="#ff3333" strokeWidth="2" />
    </svg>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const canRender3D = isWebGLAvailable();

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
      {/* Distinct soft radial crimson ambient glow matching reference */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[680px] h-[520px] bg-[radial-gradient(circle_at_center,rgba(255,51,51,0.14)_0%,rgba(255,51,51,0.04)_45%,transparent_75%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Faint angled geometric red wireframe lines matching reference */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        <line x1="680" y1="0" x2="1220" y2="900" stroke="#ff3333" strokeWidth="1" strokeOpacity="0.45" />
        <line x1="920" y1="0" x2="1440" y2="620" stroke="#ff3333" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="560" y1="900" x2="1340" y2="120" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      </svg>

      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 sm:space-y-6"
        >
          {/* Main Name Heading */}
          <h1 className="font-mono font-bold text-[42px] sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[96px] leading-none tracking-[-0.05em] text-white uppercase">
            {PERSONAL_INFO.displayName}
          </h1>

          {/* Typewriter Role (matching reference clean style) */}
          <div className="h-8 flex items-center justify-center lg:justify-start font-mono text-base sm:text-xl font-bold tracking-wider text-[#ff3333]">
            <span>{typedText}</span>
            <span className="inline-block w-2.5 h-5 bg-[#ff3333] ml-1 animate-pulse" />
          </div>

          {/* Taller red left-border bio + comment block matching reference */}
          <div className="border-l-2 border-[#ff3333] pl-4 text-left max-w-xl space-y-2.5">
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
            <p className="font-mono text-xs text-[#888888]">
              /* Currently focused on AI Engineering, LLMs, RAG &amp; Full-Stack Systems */
            </p>
          </div>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border-[1.6px] border-white bg-[#0a0a0a] shadow-[4px_4px_0px_#ff3333] font-mono text-[10px] sm:text-[11px] tracking-widest text-white">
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

        {/* Right Column (Desktop & Mobile): Interactive 3D AI Agent inside preserved AI_CORE container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="flex lg:col-span-4 flex-col items-center justify-center relative"
        >
          <div className="mb-3 sm:mb-4 px-3 py-1.5 border border-white/40 bg-[#0a0a0a] shadow-[3px_3px_0px_#ff3333] font-mono text-[11px] tracking-widest text-white">
            AI_CORE // ACTIVE →
          </div>

          <div className="relative w-64 h-64 sm:w-72 sm:h-72 border-[1.6px] border-white/25 bg-[#0a0a0a]/80 flex items-center justify-center shadow-[6px_6px_0px_rgba(255,51,51,0.45)]">
            <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#ff3333] z-20 pointer-events-none" />
            <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#ff3333] z-20 pointer-events-none" />
            <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#ff3333] z-20 pointer-events-none" />
            <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#ff3333] z-20 pointer-events-none" />

            {canRender3D ? (
              <WebGLErrorBoundary fallback={<AgentFallback />}>
                <Suspense fallback={<AgentFallback />}>
                  <AIAgentCanvas />
                </Suspense>
              </WebGLErrorBoundary>
            ) : (
              <AgentFallback />
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Strip + Vertical Red Accent Line */}
      <div className="max-w-7xl mx-auto w-full pt-8 sm:pt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-[#888888] relative z-10 border-t border-white/10 mt-8 sm:mt-10">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span>SYS.LOC: {PERSONAL_INFO.locationCode}</span>
          <span>LAT: {PERSONAL_INFO.lat}</span>
          <span>LNG: {PERSONAL_INFO.lng}</span>
        </div>
        <a
          href="#skills"
          className="text-white/70 hover:text-[#ff3333] tracking-[0.3em] uppercase transition-colors flex flex-col items-center gap-1.5"
        >
          <span>SCROLL</span>
          <span className="w-[1.5px] h-5 bg-[#ff3333] block" />
        </a>
      </div>
    </section>
  );
}
