import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SKILL_GROUPS, PERSONAL_INFO, PROJECTS } from '../data';
import { GithubIcon } from './ui/SocialIcons';

export default function SkillsSection() {
  return (
    <section id="skills" className="relative bg-[#F4F4F1] text-[#1C1D20] pt-10 pb-24 sm:pb-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Technical Skills Grid */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#66676D] mb-6">
            Technical Capabilities
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-[#1C1D20]/15 pt-8">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="space-y-3"
              >
                <h3 className="font-display font-semibold text-base text-[#1C1D20]">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isExploring = item.includes('Exploring');
                    return (
                      <span
                        key={item}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${
                          isExploring
                            ? 'bg-transparent border-[#455CE9]/40 text-[#455CE9]'
                            : 'bg-white border-[#1C1D20]/12 text-[#1C1D20]'
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Open Source / GitHub Activity Strip */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1C1D20]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#455CE9]">
              Open Source &amp; Repositories
            </p>
            <h3 className="font-display font-semibold text-2xl tracking-tight">
              github.com/{PERSONAL_INFO.githubUsername}
            </h3>
            <p className="text-sm text-[#55565B]">
              Verified repositories covering local LLM tutoring, real-time campus networking, and OpenCV computer vision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {PROJECTS.map((p) => (
              <a
                key={p.id}
                href={p.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#F4F4F1] hover:bg-[#1C1D20] hover:text-white text-xs font-mono transition-colors inline-flex items-center gap-1.5"
              >
                <span>{p.title.split(' ')[0]}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
