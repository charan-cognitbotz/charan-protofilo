import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data';

export default function EducationAchievements() {
  return (
    <section id="education" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            05 / Education &amp; Achievements
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Academic Credentials &amp; Honors
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-ink-muted inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                {EDUCATION.period}
              </span>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-ink-primary">
                {EDUCATION.institution}
              </h3>
              <p className="text-xs font-mono text-accent-cyan mt-1">
                {EDUCATION.affiliation}
              </p>
              <p className="text-sm sm:text-base text-ink-secondary mt-3">
                {EDUCATION.degree}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-400/10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Cumulative GPA
              </span>
              <span className="font-heading font-bold text-2xl text-ink-primary">
                {EDUCATION.cgpa}
              </span>
            </div>
          </motion.div>

          {/* Achievements & Certifications */}
          <div className="lg:col-span-7 space-y-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="surface-card rounded-2xl p-5 sm:p-6 hover:border-accent-cyan/30 transition-colors flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-blue">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
