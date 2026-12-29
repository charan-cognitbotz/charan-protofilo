import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data';
import TiltCard from './ui/TiltCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-wider text-cyan-accent mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>04 // ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Education & <span className="gradient-text-aurora">Credentials</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* 3D Floating Glass Card with Parallax Layers */}
        <TiltCard
          maxTilt={10}
          scale={1.015}
          className="p-6 sm:p-10 rounded-3xl bg-obsidian-surface/70 backdrop-blur-2xl border border-white/10 hover:border-cyan-accent/50 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative overflow-hidden group"
        >
          {/* Ambient subtle backglow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-accent/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            <div className="space-y-4">
              {/* Institution */}
              <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-accent">
                <BookOpen className="w-4 h-4" />
                <span>UNDERGRADUATE DEGREE</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white group-hover:text-cyan-accent transition-colors">
                {EDUCATION.institution}
              </h3>

              <div className="space-y-1">
                <p className="font-heading font-medium text-base sm:text-lg text-textColor-primary">
                  {EDUCATION.degree}
                </p>
                <p className="font-mono text-xs sm:text-sm text-violet-accent">
                  {EDUCATION.specialization}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-textColor-muted">
                <Calendar className="w-4 h-4 text-cyan-accent" />
                <span>{EDUCATION.period}</span>
              </div>
            </div>

            {/* CGPA Badge Highlight */}
            <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/[0.03] border border-cyan-accent/30 shadow-[0_0_20px_rgba(34,211,238,0.15)] group-hover:border-cyan-accent group-hover:scale-105 transition-all">
              <span className="font-mono text-[10px] uppercase tracking-widest text-textColor-muted">
                Cumulative GPA
              </span>
              <span className="font-heading font-black text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-accent to-violet-accent my-1">
                7.79
              </span>
              <span className="font-mono text-xs text-amber-accent font-semibold">
                SCALE: 10.0
              </span>
            </div>

          </div>

          {/* Decorative bottom cyber line */}
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between text-xs font-mono text-textColor-muted gap-2">
            <span>Specialization: Artificial Intelligence</span>
            <span className="text-cyan-accent flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> High Academic Standing
            </span>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
