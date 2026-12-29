import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowUpRight, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { PERSONAL_INFO } from '../data';
import { WebGLErrorBoundary, isWebGLAvailable } from './3d/WebGLBoundary';

const ClosingNeuralCanvas = lazy(() => import('./3d/ClosingNeuralCanvas'));

export default function Contact() {
  const canRender3D = isWebGLAvailable();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative pt-24 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10 overflow-hidden"
    >
      {/* Subtle 3D Evolving Neural Particle Field */}
      {canRender3D && (
        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <ClosingNeuralCanvas />
          </Suspense>
        </WebGLErrorBoundary>
      )}

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
            07 / Contact
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-gradient-brand tracking-tight">
            Let&apos;s Build Something Intelligent.
          </h2>
          <p className="text-sm sm:text-lg text-ink-secondary max-w-2xl mx-auto leading-relaxed">
            I&apos;m always interested in meaningful engineering challenges, innovative AI applications, and opportunities to collaborate on impactful products.
          </p>
        </motion.div>

        {/* Primary Contact Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="px-6 py-3.5 min-h-[46px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-accent-blue to-accent-violet hover:opacity-95 transition-opacity inline-flex items-center gap-2 shadow-lg shadow-accent-blue/20"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Kumpatla_Charan_Teja_Resume.pdf"
            className="px-6 py-3.5 min-h-[46px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-ink-primary bg-obsidian-surface hover:bg-obsidian-elevated border border-slate-400/20 hover:border-accent-cyan/40 transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-accent-cyan" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Direct Links Strip */}
        <div className="surface-card rounded-2xl p-5 sm:p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-ink-secondary hover:text-accent-cyan transition-colors break-all"
          >
            {PERSONAL_INFO.email}
          </a>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-slate-400/15 text-ink-primary inline-flex items-center gap-2 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-slate-400/15 text-ink-primary inline-flex items-center gap-2 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-12 mt-12 border-t border-slate-400/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="px-3.5 py-2 min-h-[40px] rounded-lg bg-obsidian-surface hover:bg-obsidian-elevated border border-slate-400/15 text-ink-secondary hover:text-white transition-colors inline-flex items-center gap-1.5"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Back to Top</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
