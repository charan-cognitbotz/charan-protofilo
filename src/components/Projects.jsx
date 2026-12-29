import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data';
import { GithubIcon } from './ui/SocialIcons';

function ProjectSlide({ project }) {
  return (
    <div className="w-full lg:w-[820px] xl:w-[920px] shrink-0 bg-[#0a0a0a] border-[1.6px] border-white/40 shadow-[6px_6px_0px_rgba(255,255,255,0.18)] p-5 sm:p-8 relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Framed Architecture Visual + Overlapping Red Index Badge */}
        <div className="md:col-span-5 relative pt-3 pl-3">
          {/* Red square index badge */}
          <div className="absolute top-0 left-0 z-20 w-10 h-10 bg-[#ff3333] border-[1.6px] border-white shadow-[3px_3px_0px_#ffffff] flex items-center justify-center font-mono font-bold text-sm text-white">
            {project.index}
          </div>

          <div className="border-[1.6px] border-white/35 bg-[#111111] p-5 space-y-4 min-h-[210px] flex flex-col justify-between">
            <div className="flex items-center justify-between pl-7 font-mono text-[10px] text-[#888888]">
              <span>SYS.PREVIEW_{project.index}</span>
              <span className="text-[#ff3333]">● VERIFIED</span>
            </div>

            <div className="py-4 border-y border-white/15 space-y-2">
              <p className="font-mono text-xs text-white/90 font-bold tracking-wider">
                {project.subtitle}
              </p>
              <p className="font-mono text-[11px] text-[#888888]">
                STACK: {project.tech.slice(0, 3).join(' / ')}
              </p>
            </div>

            <div className="font-mono text-[10px] text-white/60 flex items-center justify-between">
              <span>BUILD: PRODUCTION</span>
              <span>CHARAN_TEJA</span>
            </div>
          </div>
        </div>

        {/* Right: Title, Description, Tech Tags & System Architecture Flow */}
        <div className="md:col-span-7 space-y-4">
          <h3 className="font-mono font-black text-xl sm:text-2xl tracking-tight text-white uppercase">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            {project.description}
          </p>

          {/* Red-bordered tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 border border-[#ff3333]/70 bg-[#ff3333]/10 font-mono text-[10px] font-bold tracking-wider text-white"
              >
                {t}
              </span>
            ))}
          </div>

          {/* System Architecture Flow Diagram */}
          <div className="border border-white/25 bg-[#0f0f0f] p-3.5 space-y-2.5">
            <div className="font-mono text-[10px] font-bold tracking-widest text-white uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-[#ff3333] inline-block" />
              <span>SYSTEM ARCHITECTURE</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {project.architecture.map((node, i) => (
                <React.Fragment key={node}>
                  <span className="px-2 py-1 border border-white/30 bg-[#0a0a0a] font-mono text-[10px] text-white">
                    {node}
                  </span>
                  {i < project.architecture.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-[#ff3333] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Source Link */}
          <div className="pt-1 flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2 px-4 py-2 border-[1.6px] border-white bg-[#ff3333] shadow-[3px_3px_0px_#ffffff] font-mono text-xs font-bold uppercase tracking-wider text-white"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>SOURCE</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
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

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-62%']);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto mb-10 sm:mb-14">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-[2px] bg-[#ff3333]" />
          <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
            // 02 — PORTFOLIO
          </h4>
        </div>
        <h2 className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.05em] uppercase text-white">
          FEATURED PROJECTS
        </h2>
        <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
        <p className="font-mono text-xs text-[#888888] mt-4">
          Scroll down to explore — each project slides in horizontally.
        </p>
      </div>

      {/* Desktop: Sticky Horizontal Scroll Track aligned to max-w-7xl */}
      <div ref={trackRef} className="hidden lg:block relative h-[220vh]">
        <div className="sticky top-28 overflow-hidden py-4 max-w-7xl mx-auto">
          <motion.div style={{ x }} className="flex gap-8 pr-16">
            {PROJECTS.map((proj) => (
              <ProjectSlide key={proj.index} project={proj} />
            ))}

            {/* Final Card: + MORE PROJECTS COMING SOON */}
            <div className="w-[460px] shrink-0 bg-[#0a0a0a] border-[1.6px] border-white/40 shadow-[6px_6px_0px_#ff3333] p-8 flex flex-col items-center justify-center text-center space-y-5">
              <span className="w-12 h-12 border-[1.6px] border-[#ff3333] flex items-center justify-center font-mono text-2xl font-bold text-[#ff3333]">
                +
              </span>
              <h3 className="font-mono font-black text-2xl text-white uppercase">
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
      <div className="lg:hidden space-y-8 max-w-3xl mx-auto">
        {PROJECTS.map((proj) => (
          <ProjectSlide key={proj.index} project={proj} />
        ))}
        <div className="bg-[#0a0a0a] border-[1.6px] border-white/40 shadow-[4px_4px_0px_#ff3333] p-6 text-center space-y-4">
          <h3 className="font-mono font-black text-xl text-white uppercase">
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
