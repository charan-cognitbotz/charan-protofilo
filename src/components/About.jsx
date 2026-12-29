import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, Layers } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data';

const HIGHLIGHT_ICONS = [GraduationCap, Users, Layers];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            01 / About Me
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Engineering intelligent software with practical foundations.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="surface-card rounded-2xl p-3 sm:p-4 max-w-sm mx-auto lg:mx-0">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-obsidian">
                <img
                  src={PERSONAL_INFO.profileImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="pt-3.5 px-1 flex items-center justify-between text-xs font-mono text-ink-muted">
                <span>{PERSONAL_INFO.location}</span>
                <span className="text-accent-cyan">KIET · JNTUK</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Verified Highlights */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-5 text-base sm:text-lg text-ink-secondary leading-relaxed"
            >
              {ABOUT_CONTENT.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </motion.div>

            {/* Verified Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="surface-card rounded-xl p-5 hover:border-accent-blue/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        {item.label}
                      </span>
                      <Icon className="w-4 h-4 text-accent-cyan" />
                    </div>
                    <div className="font-heading font-bold text-2xl text-ink-primary">
                      {item.value}
                    </div>
                    <p className="text-xs text-ink-muted mt-1">{item.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
