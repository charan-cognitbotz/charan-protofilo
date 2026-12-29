import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data';
import MagneticButton from './ui/MagneticButton';

export default function About() {
  return (
    <section id="about" className="relative bg-[#F4F4F1] text-[#1C1D20] py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Big Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#66676D] mb-5">
              About — AI Engineer &amp; Full-Stack Developer
            </p>
            <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-[2.45rem] leading-[1.28] tracking-[-0.02em] text-[#1C1D20]">
              {PERSONAL_INFO.statement}
            </h2>
          </motion.div>

          {/* Right: Supporting Narrative + Magnetic Circle Button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8"
          >
            <p className="text-sm sm:text-[15px] text-[#55565B] leading-relaxed">
              {PERSONAL_INFO.aboutDetail}
            </p>

            <div className="flex items-center gap-5">
              <MagneticButton
                as="a"
                href={PERSONAL_INFO.resumePath}
                download="Kumpatla_Charan_Teja_Resume.pdf"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#1C1D20] hover:bg-[#455CE9] text-white font-medium text-xs sm:text-sm flex items-center justify-center text-center transition-colors duration-300 shadow-lg"
              >
                Download
                <br />
                Resume
              </MagneticButton>

              <div className="space-y-1 text-xs font-mono text-[#66676D]">
                <p className="text-[#1C1D20] font-semibold">KIET · JNTUK</p>
                <p>B.Tech CSE (AI)</p>
                <p>CGPA: 7.79 / 10</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
