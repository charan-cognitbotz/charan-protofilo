import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#1C1D20]/90 backdrop-blur-md text-white py-3.5 border-b border-white/10'
            : 'bg-transparent text-white py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="text-xs sm:text-sm font-medium tracking-tight hover:text-white/80 transition-colors flex items-center gap-1.5"
          >
            <span className="opacity-70">©</span>
            <span>Code by {PERSONAL_INFO.shortName}</span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 text-sm">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative group py-1 text-white/90 hover:text-white transition-colors"
              >
                {item.label}
                <span className="absolute left-1/2 -bottom-1 w-1 h-1 rounded-full bg-white scale-0 group-hover:scale-100 -translate-x-1/2 transition-transform" />
              </a>
            ))}
            <a
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="px-4 py-2 rounded-full border border-white/30 hover:bg-[#455CE9] hover:border-[#455CE9] text-xs font-medium transition-colors"
            >
              Resume
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 rounded-full bg-[#455CE9] text-white flex items-center justify-center shadow-lg"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#1C1D20] text-white pt-28 pb-10 px-8 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 pb-4 border-b border-white/15">
                Navigation
              </p>
              <nav className="flex flex-col pt-4 gap-2">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl font-medium py-2 hover:text-[#455CE9] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-4">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kumpatla_Charan_Teja_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-full bg-[#455CE9] text-center text-sm font-medium text-white"
              >
                Download Resume (PDF)
              </a>
              <div className="flex items-center gap-6 text-xs font-mono text-white/60">
                <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
                <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
