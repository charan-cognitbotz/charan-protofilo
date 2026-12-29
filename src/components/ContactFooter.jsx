import React, { useState, useEffect } from 'react';
import { Check, Copy, ArrowDownLeft } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import MagneticButton from './ui/MagneticButton';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function ContactFooter({ onOpenAssistant }) {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Asia/Kolkata',
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative bg-[#1C1D20] text-white overflow-hidden">
      {/* Smooth Curved SVG Edge from #F4F4F1 into #1C1D20 */}
      <div className="relative w-full h-12 sm:h-20 bg-[#1C1D20] overflow-hidden -mt-px">
        <div
          className="absolute -top-[180%] left-[-10%] w-[120%] h-[280%] rounded-[50%] bg-[#F4F4F1]"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-10">
        {/* Heading Row */}
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-white/15 shrink-0">
                <img
                  src={PERSONAL_INFO.profileImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <h2 className="font-display font-medium text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1.02]">
                Let&apos;s work
              </h2>
            </div>
            <h2 className="font-display font-medium text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1.02] text-white/95">
              together
            </h2>
          </div>

          <ArrowDownLeft className="w-7 h-7 sm:w-9 sm:h-9 text-white/60 shrink-0 mt-4 hidden sm:block" />
        </div>

        {/* Hairline Divider + Overlapping Magnetic Cobalt Circle Button */}
        <div className="relative my-16 sm:my-20">
          <div className="w-full h-[1px] bg-white/15" />
          <div className="absolute right-4 sm:right-16 -top-16 sm:-top-20">
            <MagneticButton
              as="button"
              onClick={onOpenAssistant}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#455CE9] hover:bg-[#334BD3] text-white text-xs sm:text-sm font-medium flex items-center justify-center text-center shadow-2xl transition-colors"
            >
              Ask CHARAN_AI
            </MagneticButton>
          </div>
        </div>

        {/* Direct Contact Pills */}
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pb-16 sm:pb-20">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-6 py-4 rounded-full border border-white/25 hover:bg-[#455CE9] hover:border-[#455CE9] text-xs sm:text-sm transition-colors inline-flex items-center gap-2.5"
          >
            <span>{PERSONAL_INFO.email}</span>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-3.5 h-3.5 opacity-75" />}
          </button>

          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            className="px-6 py-4 rounded-full border border-white/25 hover:bg-[#455CE9] hover:border-[#455CE9] text-xs sm:text-sm transition-colors"
          >
            {PERSONAL_INFO.phone}
          </a>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Kumpatla_Charan_Teja_Resume.pdf"
            className="px-6 py-4 rounded-full border border-white/25 hover:bg-white hover:text-[#1C1D20] text-xs sm:text-sm transition-colors"
          >
            Download Resume
          </a>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-xs">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1">
                Version
              </p>
              <p className="text-white/90">2026 © Edition</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1">
                Local Time
              </p>
              <p className="text-white/90 tabular-nums">{localTime}</p>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1.5">
              Socials
            </p>
            <div className="flex items-center gap-5">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/85 hover:text-[#455CE9] transition-colors inline-flex items-center gap-1.5"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/85 hover:text-[#455CE9] transition-colors inline-flex items-center gap-1.5"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
