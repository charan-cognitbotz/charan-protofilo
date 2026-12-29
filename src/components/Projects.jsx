import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ArrowRight, Layers } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import { PROJECTS } from '../data';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            04 / Engineering Work
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Selected Case Studies
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            Practical systems built across local LLM inference, real-time campus collaboration, and computer vision.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-6 sm:space-y-8">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="surface-card rounded-2xl p-6 sm:p-8 hover:border-accent-blue/35 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left: Project Identity & Overview */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-cyan px-2.5 py-1 rounded-md bg-accent-cyan/10 border border-accent-cyan/20">
                      PROJECT {project.number}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-ink-primary">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {project.overview}
                  </p>

                  {/* My Contribution */}
                  <div className="p-4 rounded-xl bg-white/[0.025] border border-slate-400/10">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-accent-blue mb-1">
                      My Contribution
                    </span>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-obsidian-elevated text-ink-secondary border border-slate-400/15"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: System Architecture Flow & Actions */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-5 lg:border-l lg:border-slate-400/10 lg:pl-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                      <Layers className="w-3.5 h-3.5 text-accent-cyan" />
                      <span>System Architecture Flow</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.architectureFlow.map((step, i) => (
                        <React.Fragment key={step}>
                          <span className="px-3 py-1.5 rounded-lg text-xs font-mono text-ink-primary bg-obsidian border border-slate-400/15">
                            {step}
                          </span>
                          {i < project.architectureFlow.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-accent-blue hover:bg-accent-blue/90 transition-colors inline-flex items-center gap-2"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 min-h-[44px] rounded-xl font-mono text-xs font-medium text-ink-primary bg-obsidian-elevated hover:bg-white/[0.06] border border-slate-400/15 transition-colors inline-flex items-center gap-2"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1020] border border-slate-400/20 p-6 sm:p-8 z-10 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-accent-cyan">
                    PROJECT {selectedProject.number} · {selectedProject.subtitle}
                  </span>
                  <h3
                    id="case-study-title"
                    className="font-heading font-bold text-2xl sm:text-3xl text-ink-primary mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="p-2 min-h-[40px] min-w-[40px] rounded-lg bg-white/5 hover:bg-white/10 text-ink-muted hover:text-white transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-ink-secondary leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue mb-1">
                    Problem Addressed
                  </h4>
                  <p>{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue mb-1">
                    Technical Architecture
                  </h4>
                  <p>{selectedProject.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue mb-1.5">
                    Key Implementation Details
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.implementation.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue mb-1">
                    My Contribution
                  </h4>
                  <p>{selectedProject.contribution}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-400/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-obsidian text-ink-secondary border border-slate-400/15"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-accent-blue hover:bg-accent-blue/90 transition-colors inline-flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
