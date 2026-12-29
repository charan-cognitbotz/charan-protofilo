import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Cpu, Server, Database, Monitor, Camera, Layers } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data';
import { GithubIcon } from './ui/SocialIcons';

const NODE_ICONS = [Monitor, Server, Cpu, Database, Camera, Layers];

function ProjectVisualPreview({ project }) {
  if (project.index === '01') {
    return (
      <div className="bg-[#0d0d10] p-4 sm:p-5 h-[220px] sm:h-[260px] flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between pl-10 text-[10px] text-[#888888] border-b border-white/15 pb-2">
          <span>LOCAL_AI_TUTOR // QWEN2.5-3B</span>
          <span className="text-[#10b981]">● OLLAMA READY</span>
        </div>
        <div className="space-y-2.5 text-[11px] my-auto">
          <div className="border border-white/20 bg-[#141418] p-2.5 text-white/85">
            <span className="text-[#ff3333] font-bold">USER:</span> Explain recursion vs iteration in Python.
          </div>
          <div className="border border-[#ff3333]/50 bg-[#ff3333]/10 p-2.5 text-white/90">
            <span className="text-[#ff3333] font-bold">AI:</span> Recursion calls the function itself with a base case; iteration loops via for/while...
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#888888] border-t border-white/15 pt-2">
          <span>FASTAPI + REACT UI</span>
          <span>LORA DATASET PREP</span>
        </div>
      </div>
    );
  }

  if (project.index === '02') {
    return (
      <div className="bg-[#0d0d10] p-4 sm:p-5 h-[220px] sm:h-[260px] flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between pl-10 text-[10px] text-[#888888] border-b border-white/15 pb-2">
          <span>PROXMEET // TEAM 09</span>
          <span className="text-[#22d3ee]">● SOCKET.IO LIVE</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-auto text-[10px]">
          <div className="border border-white/25 bg-[#141418] p-2.5 space-y-1">
            <div className="text-[#ff3333] font-bold">PEER ROOM</div>
            <div className="text-white/80">Real-time campus study &amp; messaging</div>
          </div>
          <div className="border border-white/25 bg-[#141418] p-2.5 space-y-1">
            <div className="text-[#10b981] font-bold">AUTH + DB</div>
            <div className="text-white/80">JWT Sessions &amp; MongoDB Atlas</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#888888] border-t border-white/15 pt-2">
          <span>REACT + VITE + TAILWIND</span>
          <span>EXPRESS REST API</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0d0d10] p-4 sm:p-5 h-[220px] sm:h-[260px] flex flex-col justify-between font-mono">
      <div className="flex items-center justify-between pl-10 text-[10px] text-[#888888] border-b border-white/15 pb-2">
        <span>CV_PIPELINE // OPENCV</span>
        <span className="text-[#facc15]">● FRAME TRACKING</span>
      </div>
      <div className="border border-dashed border-[#ff3333]/60 bg-[#141418] p-4 my-auto flex items-center justify-between text-[11px]">
        <div className="space-y-1">
          <div className="text-white font-bold">CONTOUR_ROI_01</div>
          <div className="text-[#888888] text-[10px]">Thresholding + Masking</div>
        </div>
        <span className="px-2 py-1 border border-[#ff3333] text-[#ff3333] text-[10px] font-bold">
          GESTURE_ID
        </span>
      </div>
      <div className="flex items-center justify-between text-[10px] text-[#888888] border-t border-white/15 pt-2">
        <span>PYTHON + OPENCV</span>
        <span>IMAGE PROCESSING</span>
      </div>
    </div>
  );
}

function ProjectSlide({ project }) {
  return (
    <div className="w-full lg:w-[82vw] xl:w-[1120px] shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: White-bordered Screenshot/Preview Frame with Overlapping Red Index Badge */}
      <div className="lg:col-span-6 relative pt-4 pl-4">
        <div className="absolute top-0 left-0 z-20 w-12 h-12 bg-[#ff3333] border-2 border-white shadow-[4px_4px_0px_#ffffff] flex items-center justify-center font-mono font-bold text-base text-white">
          {project.index}
        </div>
        <div className="border-2 border-white bg-[#0a0a0a] shadow-[8px_8px_0px_#444444] overflow-hidden">
          <ProjectVisualPreview project={project} />
        </div>
      </div>

      {/* Right: Large Title, Red Tech Tags, Spacious Architecture Diagram & Links */}
      <div className="lg:col-span-6 space-y-5">
        <h3 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl tracking-tighter leading-none uppercase text-white">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 border border-[#ff3333]/80 bg-[#ff3333]/10 font-mono text-[11px] font-bold tracking-wider text-white"
            >
              {t}
            </span>
          ))}
        </div>

        {/* System Architecture Box with Icon-Topped Node Cards */}
        <div className="border border-white/30 bg-[#0a0a0a]/90 p-4 sm:p-5 space-y-4">
          <div className="font-mono text-[11px] font-bold tracking-widest text-white uppercase flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#ff3333] inline-block" />
            <span>SYSTEM ARCHITECTURE</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.architecture.map((node, i) => {
              const Icon = NODE_ICONS[i % NODE_ICONS.length];
              return (
                <div
                  key={node}
                  className="border border-white/75 bg-[#111111] shadow-[3px_3px_0px_#ff3333] p-3 flex flex-col items-center text-center gap-2"
                >
                  <Icon className="w-4 h-4 text-[#ff3333]" />
                  <span className="font-mono text-[10px] font-bold text-white leading-tight">
                    {node}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Underlined Icon Links */}
        <div className="pt-1 flex items-center gap-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white border-b-2 border-[#ff3333] pb-1 hover:text-[#ff3333] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Source</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-70%']);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      {/* Subtle red ambient glow */}
      <div
        className="absolute top-1/3 right-1/4 w-[420px] h-[420px] bg-[#ff3333]/[0.07] rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto mb-10 sm:mb-14 relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-[2px] bg-[#ff3333]" />
          <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
            // 02 — PORTFOLIO
          </h4>
        </div>
        <h2 className="font-sans font-bold text-4xl sm:text-5xl tracking-tight uppercase text-white">
          FEATURED PROJECTS
        </h2>
        <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
        <p className="font-mono text-xs text-[#888888] mt-4">
          Scroll down to explore — each project slides in horizontally.
        </p>
      </div>

      {/* Desktop: Working Sticky Horizontal Scroll Track (enabled by overflow-x-clip) */}
      <div ref={trackRef} className="hidden lg:block relative h-[240vh] z-10">
        <div className="sticky top-28 overflow-hidden py-4 max-w-7xl mx-auto">
          <motion.div style={{ x }} className="flex gap-16 pr-16 items-center">
            {PROJECTS.map((proj) => (
              <ProjectSlide key={proj.index} project={proj} />
            ))}

            {/* Final Card: + MORE PROJECTS COMING SOON */}
            <div className="w-[460px] shrink-0 bg-[#0a0a0a] border-2 border-white shadow-[6px_6px_0px_#ff3333] p-8 flex flex-col items-center justify-center text-center space-y-5">
              <span className="w-12 h-12 border-2 border-[#ff3333] flex items-center justify-center font-mono text-2xl font-bold text-[#ff3333]">
                +
              </span>
              <h3 className="font-sans font-black text-2xl text-white uppercase">
                MORE PROJECTS COMING SOON
              </h3>
              <p className="font-mono text-xs text-[#888888]">
                EXPLORE ADDITIONAL REPOSITORIES AND EXPERIMENTS ON GITHUB.
              </p>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn px-5 py-3 bg-[#ff3333] border-[1.6px] border-white shadow-[4px_4px_0px_#ffffff] font-mono text-xs font-bold tracking-widest uppercase text-white"
              >
                VIEW ALL ON GITHUB
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet: Clean Vertical Stack */}
      <div className="lg:hidden space-y-12 max-w-3xl mx-auto relative z-10">
        {PROJECTS.map((proj) => (
          <ProjectSlide key={proj.index} project={proj} />
        ))}
        <div className="bg-[#0a0a0a] border-2 border-white shadow-[4px_4px_0px_#ff3333] p-6 text-center space-y-4">
          <h3 className="font-sans font-black text-xl text-white uppercase">
            + MORE PROJECTS COMING SOON
          </h3>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="brutal-btn inline-block px-5 py-3 bg-[#ff3333] border-[1.6px] border-white shadow-[4px_4px_0px_#ffffff] font-mono text-xs font-bold tracking-widest uppercase text-white"
          >
            VIEW ALL ON GITHUB
          </a>
        </div>
      </div>
    </section>
  );
}
