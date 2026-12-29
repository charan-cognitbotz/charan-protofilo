import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, ExternalLink, X, Sparkles, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import TiltCard from './ui/TiltCard';

export default function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-wider text-cyan-accent mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>06 // CURRICULUM VITAE</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Download <span className="gradient-text-aurora">Resume</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            Review detailed technical qualifications, internship tenure, and academic records
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* 3D Floating Document Card */}
        <div className="flex justify-center">
          <TiltCard
            maxTilt={10}
            scale={1.015}
            className="w-full max-w-2xl p-6 sm:p-10 rounded-3xl bg-obsidian-surface/80 backdrop-blur-2xl border border-white/10 hover:border-violet-accent/60 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative group text-center flex flex-col items-center"
          >
            {/* Ambient inner glow */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-violet-accent/20 to-cyan-accent/20 border border-violet-accent/40 flex items-center justify-center mb-5 sm:mb-6 shadow-[0_0_25px_rgba(124,92,255,0.3)] group-hover:scale-110 transition-transform">
              <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-accent" />
            </div>

            <h3 className="font-heading font-bold text-xl sm:text-3xl text-white mb-2 break-all sm:break-normal">
              Kumpatla_Charan_Teja_Resume.pdf
            </h3>
            <p className="font-mono text-xs text-textColor-muted max-w-md mb-7 sm:mb-8">
              Formatted document featuring B.Tech coursework, KHUB team leadership, full-stack engineering, and applied AI systems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kumpatla_Charan_Teja_Resume.pdf"
                className="px-8 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-accent via-cyan-accent to-amber-accent hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-2.5"
              >
                <Download className="w-4 h-4 text-white" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                onClick={() => setShowPreview(true)}
                className="px-6 py-3.5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider text-textColor-primary bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-accent/40 transition-all flex items-center gap-2"
              >
                <Eye className="w-4 h-4 text-cyan-accent" />
                <span>Preview Online</span>
              </button>
            </div>

            {/* Verified status bar */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-cyan-accent">
              <CheckCircle className="w-4 h-4" />
              <span>Verified & Updated for 2026/2027 Engineering Opportunities</span>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Inline Resume Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPreview(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl h-[85vh] rounded-2xl bg-obsidian-surface border border-white/20 shadow-2xl z-10 flex flex-col overflow-hidden"
            >
              <div className="p-4 bg-obsidian flex items-center justify-between border-b border-white/10">
                <span className="font-mono text-xs text-white truncate mr-2">
                  Charan_Teja_Resume.pdf
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL_INFO.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1 rounded-lg bg-cyan-accent/15 hover:bg-cyan-accent/25 text-cyan-accent font-mono text-[11px] flex items-center gap-1 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open</span>
                  </a>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                    aria-label="Close resume preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <iframe
                src={`${PERSONAL_INFO.resumePath}#toolbar=0`}
                title="Resume Preview"
                className="w-full h-full bg-white"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
