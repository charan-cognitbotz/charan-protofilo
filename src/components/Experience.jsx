import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data';
import TiltCard from './ui/TiltCard';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-violet-accent/10 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-accent mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>03 // PROFESSIONAL TIMELINE</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Work <span className="gradient-text-aurora">Experience</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            Engineering leadership and development roles at RCTS Lab, IIIT Hyderabad
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* 3D Vertical Timeline with glowing self-drawing line */}
        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute top-0 bottom-0 left-3.5 sm:left-1/2 -translate-x-1/2 w-[2px] bg-white/10">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="w-full bg-gradient-to-b from-cyan-accent via-violet-accent to-amber-accent shadow-[0_0_12px_#22D3EE]"
            />
          </div>

          <div className="space-y-8 sm:space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={exp.role + exp.period}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Glowing Node Marker */}
                  <div className="absolute left-3.5 sm:left-1/2 -translate-x-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#05060F] border-2 border-cyan-accent flex items-center justify-center z-20 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                    <div
                      className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${
                        exp.current ? 'bg-cyan-accent animate-ping' : 'bg-violet-accent'
                      }`}
                    />
                  </div>

                  {/* Experience Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: index * 0.1 }}
                    className={`pl-10 sm:pl-0 w-full sm:w-1/2 ${
                      isEven ? 'sm:pl-8' : 'sm:pr-8'
                    }`}
                  >
                    <TiltCard
                      maxTilt={10}
                      className="p-5 sm:p-6 rounded-2xl bg-obsidian-surface/70 backdrop-blur-xl border border-white/10 hover:border-violet-accent/50 transition-all duration-300 group"
                    >
                      {/* Badge / Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/20">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-amber-accent bg-amber-accent/10 border border-amber-accent/30 animate-pulse">
                            Current Role
                          </span>
                        )}
                      </div>

                      {/* Role & Org */}
                      <h3 className="font-heading font-bold text-lg sm:text-xl text-white group-hover:text-cyan-accent transition-colors">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs text-textColor-muted mb-4">
                        {exp.organization}
                      </p>

                      {/* Bullet points */}
                      <ul className="space-y-2.5">
                        {exp.points.map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-textColor-primary/80 leading-relaxed"
                          >
                            <ChevronRight className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
