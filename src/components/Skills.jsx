import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Layers, Server, Database, BrainCircuit, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  'ai-ml': BrainCircuit,
  'tools-infra': Wrench,
};

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) || SKILL_CATEGORIES[0];

  const displayedSkill =
    hoveredSkill && activeCategory.skills.some((s) => s.name === hoveredSkill.name)
      ? hoveredSkill
      : activeCategory.skills[0];

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-2">
            03 / Technical Skills
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink-primary tracking-tight">
            Interactive Technology Ecosystem
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            Select a domain to inspect applied technologies and areas currently under active exploration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Category Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Code2;
              const isSelected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveId(cat.id);
                    setHoveredSkill(null);
                  }}
                  className={`relative text-left p-4 rounded-xl transition-colors flex items-center justify-between gap-3 min-h-[56px] ${
                    isSelected
                      ? 'bg-obsidian-elevated border border-accent-blue/40 text-white'
                      : 'surface-card hover:border-slate-400/25 text-ink-secondary hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="p-2 rounded-lg shrink-0"
                      style={{
                        backgroundColor: `${cat.accent}1A`,
                        color: cat.accent,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-heading font-semibold text-sm sm:text-base truncate">
                        {cat.category}
                      </div>
                      <div className="text-[11px] font-mono text-ink-muted">
                        {cat.skills.length} technologies
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-25'
                    }`}
                    style={{ backgroundColor: cat.accent }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Connected Technology Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-400/10">
                  <div>
                    <span
                      className="text-xs font-mono uppercase tracking-wider"
                      style={{ color: activeCategory.accent }}
                    >
                      Domain Overview
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-ink-primary mt-1">
                      {activeCategory.category}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1">
                      {activeCategory.summary}
                    </p>
                  </div>
                </div>

                {/* Technology Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCategory.skills.map((skill) => {
                    const isFocused = displayedSkill?.name === skill.name;
                    const isExploring = skill.status === 'Exploring';
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onClick={() => setHoveredSkill(skill)}
                        className={`text-left p-4 rounded-xl border transition-all min-h-[76px] flex flex-col justify-between ${
                          isFocused
                            ? 'bg-obsidian-elevated border-accent-cyan/45'
                            : 'bg-white/[0.02] border-slate-400/10 hover:border-slate-400/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="font-mono text-sm font-semibold text-ink-primary">
                            {skill.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider shrink-0 ${
                              isExploring
                                ? 'bg-amber-500/10 text-amber-300 border border-amber-400/25'
                                : 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20'
                            }`}
                          >
                            {skill.status}
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                          {skill.context}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
