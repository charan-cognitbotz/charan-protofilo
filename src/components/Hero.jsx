import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { PERSONAL_INFO } from '../data';
import { WebGLErrorBoundary, isWebGLAvailable } from './3d/WebGLBoundary';

const NeuralSphereCanvas = lazy(() => import('./3d/NeuralSphereCanvas'));

function NeuralFallback() {
  return (
    <div className="w-full h-[290px] sm:h-[380px] lg:h-[460px] flex items-center justify-center">
      <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-accent-blue/30 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-cyan/10 flex items-center justify-center">
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-dashed border-accent-cyan/40" />
      </div>
    </div>
  );
}

export default function Hero() {
  const canRender3D = isWebGLAvailable();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle radial spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12)_0%,rgba(6,182,212,0.04)_45%,transparent_75%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column: Identity, Positioning & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
        >
          {/* Role Eyebrow */}
          <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-accent-cyan">
            {PERSONAL_INFO.roleTitle}
          </p>

          {/* Name */}
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] tracking-tight leading-[1.08] text-gradient-brand">
            {PERSONAL_INFO.name}
          </h1>

          {/* Introduction */}
          <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
            {PERSONAL_INFO.intro}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <a
              href="#projects"
              className="px-6 py-3 min-h-[44px] rounded-xl font-mono text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-accent-blue to-accent-violet hover:opacity-95 transition-opacity inline-flex items-center gap-2 shadow-lg shadow-accent-blue/20"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="px-5 py-3 min-h-[44px] rounded-xl font-mono text-xs font-semibold tracking-wider uppercase text-ink-primary bg-obsidian-surface hover:bg-obsidian-elevated border border-slate-400/20 hover:border-accent-cyan/40 transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-accent-cyan" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="px-4 py-3 min-h-[44px] rounded-xl font-mono text-xs font-medium tracking-wider uppercase text-ink-muted hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Portrait + Social Links Bar */}
          <div className="pt-4 flex flex-wrap items-center gap-5 border-t border-slate-400/10 w-full max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-400/20 bg-obsidian-surface shrink-0">
                <img
                  src={PERSONAL_INFO.profileImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-primary">
                  B.Tech CSE (AI) · KIET
                </p>
                <p className="text-[11px] font-mono text-ink-muted">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:ml-auto">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 min-h-[42px] min-w-[42px] rounded-lg bg-obsidian-surface hover:bg-obsidian-elevated border border-slate-400/15 hover:border-accent-cyan/40 text-ink-secondary hover:text-white transition-colors flex items-center justify-center"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 min-h-[42px] min-w-[42px] rounded-lg bg-obsidian-surface hover:bg-obsidian-elevated border border-slate-400/15 hover:border-accent-blue/40 text-ink-secondary hover:text-white transition-colors flex items-center justify-center"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Neural Network Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {canRender3D ? (
            <WebGLErrorBoundary fallback={<NeuralFallback />}>
              <Suspense fallback={<NeuralFallback />}>
                <NeuralSphereCanvas />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <NeuralFallback />
          )}
        </motion.div>
      </div>
    </section>
  );
}
