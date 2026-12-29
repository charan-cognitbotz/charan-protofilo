import React, { useRef, useState, useLayoutEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Cpu, Server, Database, Monitor, Camera, Layers } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data';
import { GithubIcon } from './ui/SocialIcons';

const NODE_ICONS = [Monitor, Server, Cpu, Database, Camera, Layers];

function ProjectVisualPreview({ project }) {
  return (
    <div className="relative aspect-video w-full bg-[#0d0d10] overflow-hidden">
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
        loading="lazy"
      />
    </div>
  );
}

function ProjectSlide({ project }) {
  return (
    <div className="w-full lg:w-[88vw] lg:max-w-[1180px] shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: White-bordered Screenshot Frame with Overlapping Red Index Badge */}
      <div className="lg:col-span-6 relative pt-4 pl-4">
        <div className="absolute top-0 left-0 z-20 w-12 h-12 bg-[#ff3333] border-2 border-white shadow-[4px_4px_0px_#ffffff] flex items-center justify-center font-mono font-bold text-base text-white">
          {project.index}
        </div>
        <div className="border-2 border-white bg-[#0a0a0a] shadow-[8px_8px_0px_#444444] overflow-hidden">
          <ProjectVisualPreview project={project} />
        </div>
      </div>

      {/* Right: Large Title, Red Tech Tags, System Architecture Box & Links */}
      <div className="lg:col-span-6 space-y-5">
        <h3 className="font-sans font-black text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tighter leading-none uppercase text-white">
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

        {/* System Architecture Box */}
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
        <div className="pt-1 flex flex-wrap items-center gap-6">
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
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white border-b-2 border-white/50 pb-1 hover:border-[#ff3333] hover:text-[#ff3333] transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxTranslate(Math.max(0, overflow));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section id="projects" className="relative">
      {/* Desktop: Pinned Full-Viewport Sticky Horizontal Showcase (Heading + Cards Pinned Together) */}
      <div
        ref={sectionRef}
        className="hidden lg:block relative"
        style={{ height: `calc(100vh + ${Math.max(maxTranslate, 1200)}px)` }}
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16 pb-8">
          {/* Subtle red ambient glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] bg-[#ff3333]/[0.08] rounded-full blur-[150px] pointer-events-none"
            aria-hidden="true"
          />

          {/* Pinned Section Heading */}
          <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 mb-8 relative z-10 shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-6 h-[2px] bg-[#ff3333]" />
              <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
                // 02 — PORTFOLIO
              </h4>
            </div>
            <h2 className="font-sans font-bold text-4xl xl:text-5xl tracking-tight uppercase text-white">
              FEATURED PROJECTS
            </h2>
            <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
            <p className="font-mono text-xs text-[#888888] mt-3">
              Scroll down to explore — each project slides in horizontally.
            </p>
          </div>

          {/* Pixel-Measured Horizontal Track */}
          <div ref={viewportRef} className="max-w-7xl mx-auto w-full px-6 lg:px-8 overflow-hidden relative z-10">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-24 items-center w-max"
            >
              {PROJECTS.map((proj) => (
                <ProjectSlide key={proj.index} project={proj} />
              ))}

              {/* Final Centered Slide: + MORE PROJECTS COMING SOON */}
              <div className="w-[88vw] max-w-[1180px] shrink-0 flex items-center justify-center py-6">
                <div className="w-full max-w-[500px] bg-[#0a0a0a] border-2 border-white shadow-[6px_6px_0px_#ff3333] p-8 flex flex-col items-center justify-center text-center space-y-5">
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
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Clean Stacked Vertical Cards (subtitle hidden per reference) */}
      <div className="lg:hidden py-20 px-4 sm:px-6 space-y-12 max-w-3xl mx-auto relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#ff3333]" />
            <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
              // 02 — PORTFOLIO
            </h4>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight uppercase text-white">
            FEATURED PROJECTS
          </h2>
          <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
        </div>

        <div className="space-y-14">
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
      </div>
    </section>
  );
}
