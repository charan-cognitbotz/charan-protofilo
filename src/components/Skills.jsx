import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Sparkles, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';
import TiltCard from './ui/TiltCard';
import SkillGalaxy from './3d/SkillGalaxy';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="relative py-28 px-4 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-accent/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-accent mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // CAPABILITIES & STACK</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Technical <span className="gradient-text-aurora">Expertise</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            Interactive 3D Skill Galaxy & categorized architecture domains
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 3D Orbiting Skill Galaxy */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-3xl bg-obsidian-surface/40 border border-white/5 backdrop-blur-xl">
            <SkillGalaxy
              hoveredSkill={hoveredSkill}
              setHoveredSkill={setHoveredSkill}
            />
            {hoveredSkill && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-mono text-cyan-accent mt-2 px-3 py-1 bg-cyan-accent/10 rounded-full border border-cyan-accent/30"
              >
                Selected: <span className="font-bold text-white">{hoveredSkill}</span>
              </motion.div>
            )}
          </div>

          {/* Right Column: Grouped Glass Cards with 3D Tilt */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <TiltCard
                key={cat.category}
                maxTilt={12}
                scale={1.02}
                className="p-5 rounded-2xl bg-obsidian-surface/60 backdrop-blur-xl border border-white/10 hover:border-violet-accent/50 transition-all duration-300 group"
              >
                {/* Header with glow line */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <h3 className="font-heading font-semibold text-sm sm:text-base text-white group-hover:text-cyan-accent transition-colors">
                      {cat.category}
                    </h3>
                  </div>
                  <Terminal className="w-4 h-4 text-textColor-muted group-hover:text-violet-accent transition-colors" />
                </div>

                {/* Animated progress/glow bar */}
                <div className="w-full h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 group-hover:w-full"
                    style={{
                      width: '75%',
                      backgroundColor: cat.color,
                      boxShadow: `0 0 10px ${cat.color}`,
                    }}
                  />
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isHighlighted = hoveredSkill === skill;
                    return (
                      <span
                        key={skill}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono transition-all duration-300 cursor-pointer ${
                          isHighlighted
                            ? 'bg-cyan-accent text-obsidian font-bold shadow-[0_0_12px_#22D3EE] scale-105'
                            : 'bg-white/5 text-textColor-primary hover:bg-white/10 hover:text-white border border-white/5'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </TiltCard>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
