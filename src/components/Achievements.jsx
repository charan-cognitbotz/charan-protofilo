import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS_CERTIFICATIONS } from '../data';
import TiltCard from './ui/TiltCard';

export default function Achievements() {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="achievements" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-amber-accent/10 rounded-full blur-[130px] sm:blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-wider text-cyan-accent mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-accent" />
            <span>05 // HONORS &amp; CREDENTIALS</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Achievements & <span className="gradient-text-aurora">Certifications</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            National competitive coding rankings, lab honors, and technical certifications
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        {/* Two Column Layout: Achievements & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Achievements Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-accent font-semibold mb-2">
              <Trophy className="w-4 h-4 text-amber-accent" />
              <span>Key Recognitions</span>
            </div>

            {ACHIEVEMENTS_CERTIFICATIONS.achievements.map((item, idx) => (
              <TiltCard
                key={item.title}
                maxTilt={12}
                scale={1.02}
                className="p-6 rounded-2xl bg-obsidian-surface/60 backdrop-blur-xl border border-white/10 hover:border-amber-accent/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3 rounded-xl bg-amber-accent/10 border border-amber-accent/30 text-amber-accent group-hover:scale-110 transition-transform">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider text-amber-accent bg-amber-accent/10 border border-amber-accent/20 uppercase">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-white mt-4 mb-2 group-hover:text-amber-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-textColor-primary/80 leading-relaxed">
                  {item.description}
                </p>
              </TiltCard>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-accent font-semibold mb-2">
              <ShieldCheck className="w-4 h-4 text-cyan-accent" />
              <span>Verified Certifications</span>
            </div>

            {ACHIEVEMENTS_CERTIFICATIONS.certifications.map((item, idx) => (
              <TiltCard
                key={item.title}
                maxTilt={12}
                scale={1.02}
                className="p-6 rounded-2xl bg-obsidian-surface/60 backdrop-blur-xl border border-white/10 hover:border-cyan-accent/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3 rounded-xl bg-cyan-accent/10 border border-cyan-accent/30 text-cyan-accent group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/20 uppercase">
                    Verified
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-white mt-4 mb-1 group-hover:text-cyan-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-violet-accent mb-2">
                  {item.issuer}
                </p>
                <p className="text-xs sm:text-sm text-textColor-primary/80 leading-relaxed">
                  {item.details}
                </p>
              </TiltCard>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
