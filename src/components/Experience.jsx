import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data';

export default function Experience() {
  const [expandedId, setExpandedId] = useState(EXPERIENCES[0].id);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            02 / Experience
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Professional Journey
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            Practical software engineering, API integration, and team leadership at KHUB / RCTS Lab, IIIT Hyderabad.
          </p>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-slate-400/20 space-y-6">
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 ${
                    exp.current
                      ? 'bg-accent-cyan border-obsidian ring-4 ring-accent-cyan/20'
                      : 'bg-obsidian border-accent-blue'
                  }`}
                />

                {/* Expandable Role Card */}
                <div
                  className={`surface-card rounded-2xl transition-colors ${
                    isExpanded ? 'border-accent-blue/35' : 'hover:border-slate-400/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-2xl"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-heading font-semibold text-lg sm:text-xl text-ink-primary">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/25">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-accent-blue shrink-0" />
                          {exp.organization}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-sm text-ink-secondary pt-1">{exp.summary}</p>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-ink-muted shrink-0 mt-1 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-accent-cyan' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 border-t border-slate-400/10">
                          <ul className="space-y-2.5">
                            {exp.points.map((pt, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0 mt-2" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
