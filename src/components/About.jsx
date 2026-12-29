import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Code2, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import TiltCard from './ui/TiltCard';

export default function About() {
  const words = PERSONAL_INFO.summary.split(' ');

  const statIcons = [
    <GraduationCap key="cgpa" className="w-5 h-5 text-violet-accent" />,
    <Users key="team" className="w-5 h-5 text-cyan-accent" />,
    <Clock key="intern" className="w-5 h-5 text-amber-accent" />,
    <Code2 key="proj" className="w-5 h-5 text-violet-accent" />,
  ];

  return (
    <section id="about" className="relative py-28 px-4 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-accent mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 // PROFESSIONAL OVERVIEW</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            About <span className="gradient-text-aurora">Charan Teja</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 3D Holographic Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <TiltCard
              maxTilt={16}
              scale={1.03}
              className="w-full max-w-sm rounded-3xl p-4 bg-obsidian-surface/60 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-obsidian">
                <img
                  src={PERSONAL_INFO.profileImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                
                {/* Holographic scanner effect line */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-accent to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300" />
                
                {/* Overlay vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060F] via-transparent to-transparent opacity-80" />

                {/* Badge at bottom of image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-textColor-primary bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/10">
                    <MapPin className="w-3.5 h-3.5 text-cyan-accent" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="text-[10px] text-amber-accent font-semibold bg-amber-accent/15 px-2 py-1 rounded-md border border-amber-accent/30">
                    KHUB Team Lead
                  </div>
                </div>
              </div>

              {/* Decorative Corner Cyber Accents */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-accent/80" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-violet-accent/80" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-violet-accent/80" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-accent/80" />
            </TiltCard>
          </div>

          {/* Right Column: Word-by-word reveal & Animated Stat Counters */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Professional Summary text with word-by-word stagger */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative">
              <div className="text-base sm:text-lg leading-relaxed text-textColor-primary/90 flex flex-wrap gap-x-1.5 gap-y-1">
                {words.map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.015,
                      ease: 'easeOut',
                    }}
                    className={`inline-block ${
                      word.includes('AI') || word.includes('React') || word.includes('FastAPI') || word.includes('Ollama') || word.includes('Qwen') || word.includes('LoRA')
                        ? 'text-cyan-accent font-semibold'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Stat Counters Grid (Only Real Verified Data) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <TiltCard
                  key={stat.label}
                  maxTilt={12}
                  className="p-4 rounded-xl bg-obsidian-surface/50 border border-white/5 hover:border-violet-accent/40 transition-colors"
                >
                  <div className="mb-2 p-2 rounded-lg bg-white/5 w-fit">
                    {statIcons[i]}
                  </div>
                  <div className="font-heading font-bold text-2xl sm:text-3xl text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono font-medium text-cyan-accent mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-textColor-muted mt-1 leading-tight">
                    {stat.subtext}
                  </div>
                </TiltCard>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
