import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../../data';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);

      // Detect active section
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = `#${section}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[2.5px] bg-white/5 z-50">
        <div
          className="h-full bg-gradient-to-r from-violet-accent via-cyan-accent to-amber-accent shadow-[0_0_10px_#22D3EE]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Glass Pill Navbar */}
      <header className="fixed top-4 sm:top-5 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none">
        <nav className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#05060F]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-full">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2 font-heading font-bold text-lg tracking-wider text-white group"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-accent to-cyan-accent flex items-center justify-center text-xs font-mono font-bold text-white shadow-[0_0_15px_rgba(124,92,255,0.4)] group-hover:scale-105 transition-transform">
              CT
            </span>
            <span className="hidden sm:inline-block font-semibold">
              Charan <span className="text-cyan-accent font-light">Teja</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-textColor-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-accent/25 to-cyan-accent/25 border border-cyan-accent/40 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Resume Quick Action */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="px-4 py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 text-white bg-violet-accent/20 hover:bg-violet-accent/35 border border-violet-accent/50 transition-all hover:shadow-[0_0_15px_rgba(124,92,255,0.4)] hover:scale-105"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-accent" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-textColor-muted hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#05060F]/95 flex flex-col justify-center items-center px-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-6 w-full max-w-xs text-center">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="w-full py-3 text-lg font-heading font-medium text-white border-b border-white/5 hover:text-cyan-accent hover:border-cyan-accent/30 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href={PERSONAL_INFO.resumePath}
                download
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 w-full py-3 rounded-full text-center font-mono text-sm bg-gradient-to-r from-violet-accent to-cyan-accent text-white font-medium shadow-[0_0_20px_rgba(124,92,255,0.4)]"
              >
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
