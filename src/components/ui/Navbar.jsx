import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../../data';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const ids = NAV_ITEMS.map((item) => item.href.slice(1));
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060812]/85 backdrop-blur-xl border-b border-slate-400/10 py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-lg"
          >
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center font-mono text-xs font-semibold text-white shadow-sm group-hover:opacity-90 transition-opacity">
              {PERSONAL_INFO.monogram}
            </span>
            <span className="font-heading font-semibold text-sm sm:text-base tracking-tight text-ink-primary">
              Charan Teja
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-mono tracking-wide transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.06] border border-slate-400/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Resume CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Kumpatla_Charan_Teja_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg text-xs font-mono font-medium text-ink-primary bg-obsidian-elevated hover:bg-accent-blue/15 border border-slate-400/15 hover:border-accent-blue/40 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-accent-cyan" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-ink-secondary hover:text-white bg-obsidian-surface/80 border border-slate-400/15 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#060812]/95 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3.5 min-h-[48px] rounded-xl font-heading text-lg font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-accent-blue/15 text-white border border-accent-blue/30'
                        : 'text-ink-secondary hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent-cyan" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-slate-400/10">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kumpatla_Charan_Teja_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 min-h-[48px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-accent-blue to-accent-violet flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
