import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowRight, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../../data';

const COMMANDS = [
  { label: 'GO TO HOME', href: '#home', tag: 'SECTION' },
  { label: 'VIEW SKILLS', href: '#skills', tag: '01' },
  { label: 'VIEW FEATURED PROJECTS', href: '#projects', tag: '02' },
  { label: 'GITHUB ACTIVITY', href: '#github', tag: '03' },
  { label: 'MY JOURNEY & EDUCATION', href: '#journey', tag: '04' },
  { label: 'CORE PHILOSOPHY', href: '#philosophy', tag: '05' },
  { label: 'CONTACT ME', href: '#contact', tag: '06' },
];

export default function CommandPalette({ isOpen, onToggle, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggle();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onToggle, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg bg-[#0a0a0a] border-2 border-white shadow-[6px_6px_0px_#ff3333]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
              <div className="flex items-center gap-2 font-mono text-xs text-[#ff3333] uppercase tracking-widest">
                <Terminal className="w-4 h-4" />
                <span>SYS.COMMAND_PALETTE</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 text-white/70 hover:text-white border border-white/20 hover:border-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Items */}
            <div className="p-2 max-h-[65vh] overflow-y-auto divide-y divide-white/10">
              {COMMANDS.map((cmd) => (
                <a
                  key={cmd.href}
                  href={cmd.href}
                  onClick={onClose}
                  className="flex items-center justify-between px-3 py-3 font-mono text-xs sm:text-sm text-white hover:bg-[#ff3333] hover:text-white transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] px-1.5 py-0.5 border border-white/30 text-white/70 group-hover:border-white group-hover:text-white">
                      {cmd.tag}
                    </span>
                    <span className="font-semibold tracking-wide">{cmd.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                </a>
              ))}

              <a
                href={PERSONAL_INFO.resumePath}
                download="Kumpatla_Charan_Teja_Resume.pdf"
                onClick={onClose}
                className="flex items-center justify-between px-3 py-3 font-mono text-xs sm:text-sm text-[#ff3333] hover:bg-white hover:text-[#0a0a0a] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] px-1.5 py-0.5 border border-[#ff3333]">PDF</span>
                  <span className="font-bold tracking-wide">DOWNLOAD RESUME</span>
                </div>
                <Download className="w-4 h-4" />
              </a>
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-white/15 flex items-center justify-between font-mono text-[10px] text-[#888888]">
              <span>SELECT A DESTINATION</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
