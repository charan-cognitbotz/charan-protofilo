import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Terminal, Code2, Layers, Database, BrainCircuit, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';
import TiltCard from './ui/TiltCard';

const CATEGORY_ICONS = {
  'Programming Languages': Code2,
  'Frontend Development': Layers,
  'Backend Development': Terminal,
  'Databases': Database,
  'AI / Machine Learning': BrainCircuit,
  'Tools & Technologies': Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const visibleCategories =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.category === activeCategory);

  const totalSkillsCount = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-cyan-accent/10 rounded-full blur-[130px] sm:blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-wider text-cyan-accent mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // CAPABILITIES &amp; STACK</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Technical <span className="gradient-text-aurora">Skills</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-textColor-muted font-mono max-w-lg">
            Interactive architecture across full-stack engineering, databases, and applied AI systems
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {['All', ...SKILL_CATEGORIES.map((c) => c.category)].map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveCategory(tab);
                  setSelectedSkill(null);
                }}
                className={`relative px-3.5 sm:px-4 py-2 min-h-[40px] rounded-full text-xs font-mono transition-colors duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-textColor-muted hover:text-white bg-white/[0.03] border border-white/10 hover:border-white/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-accent/35 to-cyan-accent/30 border border-cyan-accent/50 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Live Stack Telemetry Strip */}
        <div className="mb-8 px-4 py-3 rounded-2xl bg-obsidian-surface/50 border border-white/10 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2.5 text-textColor-muted">
            <span className="w-2 h-2 rounded-full bg-cyan-accent" />
            <span>
              Showing{' '}
              <span className="text-white font-semibold">{visibleCategories.length}</span>{' '}
              {visibleCategories.length === 1 ? 'domain' : 'domains'} &middot;{' '}
              <span className="text-cyan-accent font-semibold">{totalSkillsCount}</span> core technologies
            </span>
          </div>
          <div className="text-textColor-muted">
            {selectedSkill ? (
              <span>
                Focused: <span className="text-cyan-accent font-semibold">{selectedSkill}</span>
              </span>
            ) : (
              <span className="hidden sm:inline">Hover or tap any skill to inspect</span>
            )}
          </div>
        </div>

        {/* Animated Skill Domain Cards Grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const IconComponent = CATEGORY_ICONS[cat.category] || Terminal;
              return (
                <motion.div
                  key={cat.category}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard
                    maxTilt={10}
                    scale={1.015}
                    className="h-full p-5 sm:p-6 rounded-2xl bg-obsidian-surface/65 backdrop-blur-xl border border-white/10 hover:border-violet-accent/50 transition-colors duration-300 group flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="p-2.5 rounded-xl border border-white/10 shrink-0 transition-transform duration-300 group-hover:scale-105"
                            style={{
                              backgroundColor: `${cat.color}18`,
                              color: cat.color,
                            }}
                          >
                            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-heading font-semibold text-sm sm:text-base text-white group-hover:text-cyan-accent transition-colors truncate">
                              {cat.category}
                            </h3>
                            <span className="text-[11px] font-mono text-textColor-muted">
                              {cat.skills.length} {cat.skills.length === 1 ? 'skill' : 'skills'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Subtle Animated Accent Line */}
                      <div className="w-full h-[2px] bg-white/5 rounded-full mb-4 overflow-hidden">
                        <motion.div
                          initial={{ width: '0%' }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1 + idx * 0.05, ease: 'easeOut' }}
                          className="h-full rounded-full opacity-75 group-hover:opacity-100 transition-opacity"
                          style={{
                            background: `linear-gradient(90deg, ${cat.color}, #22D3EE)`,
                          }}
                        />
                      </div>

                      {/* Skill Chips */}
                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill) => {
                          const isSelected = selectedSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onMouseEnter={() => setSelectedSkill(skill)}
                              onMouseLeave={() => setSelectedSkill(null)}
                              onClick={() =>
                                setSelectedSkill((prev) => (prev === skill ? null : skill))
                              }
                              className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-mono transition-all duration-200 ${
                                isSelected
                                  ? 'bg-cyan-accent/20 text-white border border-cyan-accent shadow-[0_0_14px_rgba(34,211,238,0.28)]'
                                  : 'bg-white/[0.04] text-textColor-primary hover:bg-white/10 hover:text-white border border-white/10'
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
