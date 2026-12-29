import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { SKILL_TABS, SKILLS_LIST } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('ALL');

  const filtered =
    activeTab === 'ALL'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 dot-matrix">
      <div className="max-w-7xl mx-auto">
        {/* Section Eyebrow & Heading */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#ff3333]" />
            <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
              // 01 — CAPABILITIES
            </h4>
          </div>
          <h2 className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.05em] uppercase text-white">
            SKILLS
          </h2>
          <div className="w-20 h-[5px] bg-[#ff3333] mt-3" />
        </div>

        {/* 4 Filter Tabs */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 mb-10 sm:mb-12">
          {SKILL_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`brutal-btn px-4 py-2.5 font-mono text-xs font-bold tracking-widest uppercase border-[1.6px] transition-all ${
                  isActive
                    ? 'bg-white text-[#0a0a0a] border-white shadow-[4px_4px_0px_#ff3333]'
                    : 'bg-[#0a0a0a] text-white/80 border-white/35 hover:border-white hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Rectangular Skill Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: idx * 0.02 }}
              className="brutal-btn bg-[#0a0a0a] border-[1.6px] border-white/75 p-4 flex items-center gap-3"
              style={{ boxShadow: `4px 4px 0px ${skill.shadow}` }}
            >
              <Terminal className="w-4 h-4 shrink-0" style={{ color: skill.shadow }} />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wide text-white truncate">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
