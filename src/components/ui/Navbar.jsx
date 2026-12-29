import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data';

const MOBILE_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: '01 // SKILLS', href: '#skills' },
  { label: '02 // PROJECTS', href: '#projects' },
  { label: '03 // GITHUB', href: '#github' },
  { label: '04 // JOURNEY', href: '#journey' },
  { label: '06 // CONTACT', href: '#contact' },
];

export default function Navbar({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/15 py-3.5'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: CT Monogram + Label */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <span className="w-9 h-9 bg-[#ff3333] border-[1.6px] border-white shadow-[3px_3px_0px_#ffffff] flex items-center justify-center font-mono font-bold text-sm text-white group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] transition-transform">
              {PERSONAL_INFO.monogram}
            </span>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-white/90 uppercase">
                DEVELOPER PORTFOLIO
              </span>
              <span className="font-mono text-[9px] tracking-[0.35em] text-[#ff3333] uppercase">
                // SYSTEM.INIT
              </span>
            </div>
          </a>

          {/* Right: Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="brutal-btn hidden sm:inline-flex items-center gap-2.5 px-3.5 py-2 border-[1.6px] border-white/40 hover:border-white bg-[#0a0a0a] font-mono text-xs text-white/90"
            >
              <Terminal className="w-3.5 h-3.5 text-[#ff3333]" />
              <span>TERMINAL...</span>
              <kbd className="px-1.5 py-0.5 text-[10px] border border-white/30 text-white/70">
                ⌘K
              </kbd>
            </button>

            <a
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="brutal-btn px-3.5 sm:px-4 py-2 bg-[#ff3333] border-[1.6px] border-white shadow-[4px_4px_0px_#ffffff] font-mono text-xs font-bold tracking-widest uppercase text-white"
            >
              RESUME
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 min-w-[40px] min-h-[40px] border-[1.6px] border-white/40 bg-[#0a0a0a] text-white flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md pt-24 pb-8 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-white/15">
              {MOBILE_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 border-b border-white/15 font-mono text-sm font-bold tracking-widest text-white hover:text-[#ff3333] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTerminal();
              }}
              className="w-full py-3.5 border-[1.6px] border-white shadow-[4px_4px_0px_#ff3333] bg-[#0a0a0a] font-mono text-xs font-bold tracking-widest text-white flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4 text-[#ff3333]" />
              <span>OPEN COMMAND PALETTE</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
