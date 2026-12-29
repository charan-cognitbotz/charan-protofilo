import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Award, GraduationCap } from 'lucide-react';
import { EXPERIENCES, EDUCATION, ACHIEVEMENTS } from '../data';

export default function ExperienceSection() {
  const [openId, setOpenId] = useState(EXPERIENCES[0].id);

  return (
    <section id="experience" className="relative bg-[#F4F4F1] text-[#1C1D20] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Experience Accordion List */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#66676D] mb-6">
            Experience — KHUB / RCTS Lab, IIIT Hyderabad
          </p>

          <div className="border-t border-[#1C1D20]/15">
            {EXPERIENCES.map((exp) => {
              const isOpen = openId === exp.id;
              return (
                <div key={exp.id} className="border-b border-[#1C1D20]/15">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : exp.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 sm:py-7 flex items-start sm:items-center justify-between gap-4 text-left group"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display font-medium text-xl sm:text-2xl tracking-tight group-hover:text-[#455CE9] transition-colors">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#455CE9]/10 text-[#455CE9] font-mono text-[10px] font-medium uppercase">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#66676D]">{exp.org}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline font-mono text-xs text-[#66676D]">
                        {exp.period}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-[#1C1D20]/20 flex items-center justify-center group-hover:bg-[#1C1D20] group-hover:text-white transition-colors">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-4 sm:pr-16 space-y-2 text-sm text-[#44454A]">
                          <p className="sm:hidden font-mono text-[11px] text-[#66676D] pb-1">
                            {exp.period}
                          </p>
                          <ul className="space-y-1.5">
                            {exp.points.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#455CE9] mt-2 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Achievements Two-Column Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#1C1D20]/10 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#455CE9] flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education
              </span>
              <span className="font-mono text-xs text-[#66676D]">{EDUCATION.period}</span>
            </div>
            <div>
              <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug">
                {EDUCATION.institution}
              </h3>
              <p className="text-xs font-mono text-[#66676D] mt-1">{EDUCATION.affiliation}</p>
              <p className="text-sm text-[#44454A] mt-3">{EDUCATION.degree}</p>
            </div>
            <div className="pt-4 border-t border-[#1C1D20]/10 flex items-center justify-between">
              <span className="font-mono text-xs text-[#66676D]">CGPA</span>
              <span className="font-display font-bold text-2xl text-[#1C1D20]">{EDUCATION.cgpa}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#66676D] mb-4">
              Achievements &amp; Certifications
            </p>
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-[#1C1D20]/10 flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded-full bg-[#455CE9]/10 text-[#455CE9] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#455CE9]">
                    {item.label}
                  </span>
                  <h4 className="font-display font-semibold text-base sm:text-lg text-[#1C1D20]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#55565B] mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
