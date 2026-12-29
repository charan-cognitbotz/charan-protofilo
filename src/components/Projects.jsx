import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, X, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import { PROJECTS } from '../data';
import TiltCard from './ui/TiltCard';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-28 px-4 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-cyan-accent/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-accent mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>04 // FEATURED WORKS</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Selected <span className="gradient-text-aurora">Projects</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            Engineering local AI systems, real-time collaboration platforms, open-source LLM tooling, and computer vision
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* 3D Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((proj, index) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <TiltCard
                maxTilt={14}
                scale={1.03}
                className="h-full flex flex-col justify-between p-6 rounded-3xl bg-obsidian-surface/60 backdrop-blur-xl border border-white/10 hover:border-violet-accent/60 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.6)] group"
              >
                <div>
                  {/* Top Header Badge & Link */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wider uppercase text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/30">
                      {proj.featuredBadge}
                    </span>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-textColor-muted hover:text-white transition-colors"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-heading font-bold text-xl text-white group-hover:text-cyan-accent transition-colors">
                    {proj.title}
                  </h3>
                  <p className="font-mono text-xs text-violet-accent mt-1 mb-4">
                    {proj.subtitle}
                  </p>

                  {/* Description preview */}
                  <div className="space-y-2 mb-6">
                    {proj.description.slice(0, 2).map((item, i) => (
                      <p
                        key={i}
                        className="text-xs text-textColor-primary/80 line-clamp-3 leading-relaxed"
                      >
                        • {item}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-6">
                    {proj.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 text-textColor-muted group-hover:text-white group-hover:border-white/10 border border-transparent transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expand Modal / Detail trigger */}
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="w-full py-2.5 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-white/5 hover:bg-violet-accent/20 border border-white/10 hover:border-violet-accent/40 transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(124,92,255,0.3)]"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-cyan-accent" />
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expand-to-Modal 3D Details */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-[#0B0D1A] border border-cyan-accent/40 shadow-[0_20px_60px_rgba(34,211,238,0.25)] z-10"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-textColor-muted hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/30 mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>{selectedProject.category}</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                {selectedProject.title}
              </h3>
              <p className="font-mono text-sm text-cyan-accent mt-1 mb-6">
                {selectedProject.subtitle}
              </p>

              {/* Complete verified points */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-textColor-muted">
                  Technical Architecture & Achievements
                </h4>
                {selectedProject.description.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-textColor-primary/90 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent shrink-0 mt-2" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Stack */}
              <div className="mb-8">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-textColor-muted mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-violet-accent/15 text-cyan-accent border border-violet-accent/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-violet-accent to-cyan-accent hover:shadow-[0_0_20px_rgba(124,92,255,0.4)] flex items-center gap-2 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
