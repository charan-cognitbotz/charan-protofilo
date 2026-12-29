import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ExternalLink,
  X,
  Download,
  Mail,
  BookOpen,
  Layers,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  CONSTELLATION_MILESTONES,
  TECHNICAL_SKILLS,
  PROJECTS,
  EXPERIENCES,
  AWARDS,
  EDUCATION,
} from '../../data';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

const ROOM_SECTIONS = [
  { id: 'loot', label: 'LOOT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'business', label: 'BUSINESS' },
  { id: 'awards', label: 'AWARDS' },
  { id: 'contact', label: 'CONTACT' },
  { id: 'meet', label: 'MEET' },
];

export default function CinematicOverlay({
  scrollProgress,
  activeModalId,
  onSelectSection,
  onCloseModal,
  onJumpToProgress,
  onOpenEditorial,
  onOpenAssistant,
}) {
  const inWorkspace = scrollProgress >= 0.48 && scrollProgress < 0.90;

  return (
    <>
      {/* Minimal Floating Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 flex items-center justify-between gap-3 pointer-events-none">
        <button
          type="button"
          onClick={() => onJumpToProgress(0)}
          className="pointer-events-auto font-heading font-bold text-sm sm:text-base tracking-tight text-white bg-slate-950/60 backdrop-blur-md border border-sky-400/25 px-3.5 py-2 rounded-full hover:border-sky-400/60 transition-colors"
        >
          CHARAN TEJA.
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="px-3.5 py-2 rounded-full bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 backdrop-blur-md text-xs font-mono text-sky-200 flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300" />
            <span>CHARAN_AI</span>
          </button>

          <button
            type="button"
            onClick={onOpenEditorial}
            className="px-3.5 py-2 rounded-full bg-amber-400 text-slate-950 font-sans text-xs font-bold hover:bg-amber-300 transition-colors flex items-center gap-1.5 shadow-lg"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">EDITORIAL MODE</span>
            <span className="sm:hidden">INDEX</span>
          </button>
        </div>
      </header>

      {/* Scroll-Synchronized Oversized Scene Typography */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-center px-6 sm:px-12 lg:px-20">
        {/* Scene 01-02: Cosmic Intro */}
        {scrollProgress < 0.14 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl space-y-4"
          >
            <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-sky-300 uppercase">
              {PERSONAL_INFO.roleTitle}
            </p>
            <h1 className="font-sans font-black text-5xl sm:text-7xl lg:text-[7rem] tracking-tighter leading-[0.9] text-white">
              {PERSONAL_INFO.displayName}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              Scroll to journey through space, my AI engineering milestones, nighttime city, and interactive 3D workspace.
            </p>
          </motion.div>
        )}

        {/* Scene 03: WHY ME? Constellation */}
        {scrollProgress >= 0.14 && scrollProgress < 0.25 && (
          <div className="max-w-5xl space-y-6">
            <h2 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white">
              WHY ME?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl">
              {CONSTELLATION_MILESTONES.map((m) => (
                <div
                  key={m.id}
                  className="bg-slate-950/65 backdrop-blur-md border border-sky-400/25 rounded-xl p-4"
                >
                  <span className="font-mono text-[10px] text-sky-300">{m.date}</span>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white mt-0.5">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scene 04: AI Engineering Intro */}
        {scrollProgress >= 0.25 && scrollProgress < 0.34 && (
          <div className="max-w-4xl space-y-3 text-center mx-auto">
            <h2 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-tight">
              I BUILD PRACTICAL SYSTEMS WITH AI.
            </h2>
            <p className="font-mono text-xs sm:text-sm text-sky-300">
              MACHINE LEARNING · LLMS · RAG · FASTAPI · REACT · FULL-STACK
            </p>
          </div>
        )}

        {/* Scene 05: Nighttime City */}
        {scrollProgress >= 0.34 && scrollProgress < 0.44 && (
          <div className="max-w-4xl space-y-2">
            <h2 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white">
              BY NIGHT, I CREATE.
            </h2>
            <p className="text-sm sm:text-base text-amber-200/90 font-mono">
              Approaching the workspace...
            </p>
          </div>
        )}

        {/* Scene 06: Enter Workspace */}
        {scrollProgress >= 0.44 && scrollProgress < 0.50 && (
          <div className="text-center mx-auto space-y-2">
            <h2 className="font-sans font-black text-5xl sm:text-7xl tracking-tight text-amber-200">
              COME IN.
            </h2>
            <p className="font-mono text-xs text-slate-200">
              Click any glowing object in the room or use the dock below
            </p>
          </div>
        )}

        {/* Scene 13-14: Daylight City — LET'S TALK */}
        {scrollProgress >= 0.90 && (
          <div className="max-w-4xl mx-auto text-center space-y-5 pointer-events-auto">
            <p className="font-mono text-xs tracking-[0.28em] text-sky-200 uppercase">
              ABOUT · {EDUCATION.institution} · CGPA {EDUCATION.cgpa}
            </p>
            <h2 className="font-sans font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white">
              LET&apos;S TALK.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-6 py-3 rounded-full bg-white text-slate-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-sky-100 transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={onOpenEditorial}
                className="px-6 py-3 rounded-full bg-amber-400 text-slate-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-amber-300 transition-colors"
              >
                JACK OF ALL TRADES →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Workspace Interactive Room Dock */}
      {inWorkspace && !activeModalId && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-sky-400/25 max-w-[94vw]">
          {ROOM_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onSelectSection(sec.id)}
              className="px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold text-slate-200 hover:bg-sky-500/25 hover:text-white transition-colors"
            >
              {sec.label}
            </button>
          ))}
        </div>
      )}

      {/* Interactive Workspace Object Detail Modal */}
      <AnimatePresence>
        {activeModalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseModal}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              className="relative z-10 w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#07112b]/95 border border-sky-400/30 p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  WORKSPACE // {activeModalId.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Return to workspace"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white inline-flex items-center gap-1.5"
                >
                  <span>RETURN TO ROOM</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeModalId === 'loot' && (
                <div className="space-y-5">
                  <h3 className="font-sans font-black text-3xl text-white">LOOT — SKILLS &amp; RESUME</h3>
                  <div className="flex flex-wrap gap-2">
                    {TECHNICAL_SKILLS.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-400/30 font-mono text-xs text-sky-100"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download="Kumpatla_Charan_Teja_Resume.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-sans text-xs font-bold uppercase"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              )}

              {activeModalId === 'projects' && (
                <div className="space-y-6">
                  <h3 className="font-sans font-black text-3xl text-white">PROJECTS</h3>
                  <div className="space-y-5">
                    {PROJECTS.map((p) => (
                      <div key={p.id} className="rounded-xl border border-white/15 bg-slate-950/60 p-4 sm:p-5 space-y-3">
                        <div className="aspect-video w-full rounded-lg overflow-hidden border border-white/10">
                          <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-white">
                          {p.index}. {p.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-300">{p.description}</p>
                        <p className="text-xs text-sky-300 font-mono">Contribution: {p.contribution}</p>
                        <div className="flex flex-wrap items-center gap-2">
                          <Layers className="w-3.5 h-3.5 text-sky-400" />
                          <span className="font-mono text-[11px] text-slate-300">
                            {p.architecture.join(' → ')}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 pt-1">
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-300 hover:text-white"
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>GitHub</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          {p.demoUrl && (
                            <a
                              href={p.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-white"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModalId === 'business' && (
                <div className="space-y-5">
                  <h3 className="font-sans font-black text-3xl text-white">BUSINESS — EXPERIENCE</h3>
                  <div className="space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.role + exp.period} className="rounded-xl border border-white/15 bg-slate-950/60 p-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-heading font-bold text-lg text-white">{exp.role}</h4>
                          <span className="font-mono text-xs text-sky-300">{exp.period}</span>
                        </div>
                        <p className="font-mono text-xs text-slate-400">{exp.organization}</p>
                        <ul className="space-y-1 text-xs sm:text-sm text-slate-300">
                          {exp.points.map((pt, i) => (
                            <li key={i}>• {pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModalId === 'awards' && (
                <div className="space-y-5">
                  <h3 className="font-sans font-black text-3xl text-white">AWARDS &amp; CERTIFICATIONS</h3>
                  <div className="space-y-3">
                    {AWARDS.map((a) => (
                      <div key={a.title} className="rounded-xl border border-amber-400/25 bg-slate-950/60 p-4">
                        <span className="font-mono text-[10px] text-amber-300 uppercase">{a.category}</span>
                        <h4 className="font-heading font-bold text-base text-white mt-0.5">{a.title}</h4>
                        <p className="text-xs text-slate-300 mt-1">{a.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModalId === 'contact' && (
                <div className="space-y-5">
                  <h3 className="font-sans font-black text-3xl text-white">CONTACT — TYPEWRITER</h3>
                  <p className="text-sm text-slate-300">
                    Compose an email directly or connect via GitHub and LinkedIn:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                      className="px-5 py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-mono text-xs font-bold inline-flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Compose Email ({PERSONAL_INFO.email})</span>
                    </a>
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs inline-flex items-center gap-2"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs inline-flex items-center gap-2"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              )}

              {activeModalId === 'meet' && (
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <img
                    src={PERSONAL_INFO.profileImg}
                    alt={PERSONAL_INFO.name}
                    className="w-36 h-44 object-cover object-top rounded-xl border border-sky-400/30"
                  />
                  <div className="space-y-3">
                    <h3 className="font-sans font-black text-2xl sm:text-3xl text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="font-mono text-xs text-sky-300">{PERSONAL_INFO.roleTitle}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{PERSONAL_INFO.bio}</p>
                    <p className="font-mono text-xs text-amber-300">
                      {EDUCATION.institution} · {EDUCATION.period} · CGPA {EDUCATION.cgpa}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
