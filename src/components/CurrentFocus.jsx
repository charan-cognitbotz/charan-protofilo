import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { CURRENT_FOCUS } from '../data';

export default function CurrentFocus() {
  return (
    <section id="focus" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            06 / Current Focus &amp; Engineering Interests
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Where I Am Investing My Learning
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            Distinguishing active learning domains and emerging cloud/AI practices from technologies already applied in projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CURRENT_FOCUS.map((topic, idx) => {
            const isLearning =
              topic.tag === 'Currently Learning' || topic.tag === 'Actively Exploring';
            return (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-card rounded-2xl p-5 sm:p-6 hover:border-slate-400/25 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <Compass className="w-4 h-4 text-accent-cyan shrink-0 mt-1" />
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                      isLearning
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-400/25'
                        : 'bg-accent-blue/10 text-accent-blue border border-accent-blue/25'
                    }`}
                  >
                    {topic.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-ink-primary">
                    {topic.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
