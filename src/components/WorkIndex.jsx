import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { GithubIcon } from './ui/SocialIcons';

export default function WorkIndex() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const listRef = useRef(null);

  const mouseX = useSpring(0, { stiffness: 220, damping: 24 });
  const mouseY = useSpring(0, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e) => {
    if (!listRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = listRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="work" className="relative bg-[#F4F4F1] text-[#1C1D20] py-14 sm:py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#66676D]">
            Selected Work ({PROJECTS.length})
          </p>
          <p className="hidden sm:block text-xs text-[#66676D]">
            Hover to preview · Click for case study
          </p>
        </div>

        {/* Full-Width Editorial Project Index with Cursor-Following Floating Preview */}
        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
          className="relative border-t border-[#1C1D20]/15"
        >
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project)}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group border-b border-[#1C1D20]/15 py-8 sm:py-12 cursor-pointer transition-opacity duration-300 focus:outline-none focus-visible:bg-black/[0.03]"
            >
              {/* Mobile Thumbnail */}
              <div className="lg:hidden mb-5 aspect-video w-full overflow-hidden rounded-xl bg-[#1C1D20]">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-baseline gap-4 sm:gap-6 transition-transform duration-300 lg:group-hover:translate-x-3">
                  <span className="font-mono text-xs text-[#66676D] shrink-0">
                    {project.index}
                  </span>
                  <h3 className="font-display font-medium text-3xl sm:text-5xl lg:text-[4.25rem] tracking-[-0.035em] leading-[1.05] text-[#1C1D20] lg:group-hover:opacity-60 transition-opacity">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0 transition-transform duration-300 lg:group-hover:-translate-x-3">
                  <div className="text-left md:text-right">
                    <p className="text-xs sm:text-sm font-medium text-[#1C1D20]">
                      {project.category}
                    </p>
                    <p className="text-[11px] font-mono text-[#66676D] mt-0.5">
                      {project.year}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-[#1C1D20]/20 flex items-center justify-center group-hover:bg-[#455CE9] group-hover:border-[#455CE9] group-hover:text-white transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Desktop Floating Cursor-Following Screenshot Preview */}
          <AnimatePresence>
            {hoveredProject && (
              <motion.div
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.78 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  x: mouseX,
                  y: mouseY,
                }}
                className="hidden lg:flex pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30 w-[380px] aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-[#1C1D20] items-center justify-center"
              >
                <img
                  src={hoveredProject.image}
                  alt={hoveredProject.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute w-16 h-16 rounded-full bg-[#455CE9] text-white text-xs font-medium flex items-center justify-center shadow-xl">
                  View
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Drawer / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-heading"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#1C1D20]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F4F4F1] text-[#1C1D20] rounded-2xl shadow-2xl"
            >
              {/* Screenshot Header */}
              <div className="relative aspect-video w-full bg-[#1C1D20] overflow-hidden rounded-t-2xl">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1C1D20]/85 text-white hover:bg-[#455CE9] transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Case Study Content */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#455CE9]">
                    Project {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3
                    id="case-study-heading"
                    className="font-display font-semibold text-2xl sm:text-4xl tracking-tight mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#55565B] mt-2 leading-relaxed">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Architecture Flow */}
                <div className="p-4 rounded-xl bg-white border border-[#1C1D20]/10 space-y-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66676D] block">
                    System Architecture Flow
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.architectureFlow.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="px-3 py-1.5 rounded-lg bg-[#F4F4F1] text-xs font-mono font-medium text-[#1C1D20]">
                          {step}
                        </span>
                        {i < selectedProject.architectureFlow.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-[#455CE9] shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#66676D] mb-1.5">
                      Problem
                    </h4>
                    <p className="text-[#44454A] leading-relaxed">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#66676D] mb-1.5">
                      My Contribution
                    </h4>
                    <p className="text-[#44454A] leading-relaxed">{selectedProject.contribution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white border border-[#1C1D20]/12 text-xs font-mono text-[#1C1D20]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#1C1D20]/12 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#1C1D20] hover:bg-[#455CE9] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-full border border-[#1C1D20]/25 hover:border-[#455CE9] hover:text-[#455CE9] text-xs font-medium inline-flex items-center gap-2 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
