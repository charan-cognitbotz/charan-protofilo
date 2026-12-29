import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Sparkles, Cpu, Globe, Terminal } from 'lucide-react';

const SIGNAL_NODES = [
  { label: 'Full-Stack', icon: Globe, angle: 0, color: '#22D3EE' },
  { label: 'AI / LLMs', icon: Cpu, angle: 90, color: '#7C5CFF' },
  { label: 'APIs', icon: Terminal, angle: 180, color: '#FFB86B' },
  { label: 'Open Source', icon: Sparkles, angle: 270, color: '#38BDF8' },
];

export default function ContactScene() {
  return (
    <div className="relative w-full h-[270px] sm:h-[320px] flex flex-col items-center justify-center overflow-hidden p-4 select-none">
      {/* Soft aurora background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.16)_0%,rgba(34,211,238,0.08)_40%,transparent_72%)] pointer-events-none" />

      {/* Top status bar */}
      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-textColor-muted z-10">
        <span className="inline-flex items-center gap-1.5 text-cyan-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" />
          SIGNAL READY
        </span>
        <span className="text-white/50">DIRECT CHANNEL</span>
      </div>

      {/* Concentric Aurora Signal Hub */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center mt-2">
        {/* Outer subtle rotating dashed ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dashed border-violet-accent/35"
        />

        {/* Middle counter-rotating gradient ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-5 sm:inset-6 rounded-full border border-cyan-accent/30"
          style={{
            boxShadow: 'inset 0 0 24px rgba(34, 211, 238, 0.08)',
          }}
        >
          {/* Orbiting energy dot */}
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-accent shadow-[0_0_10px_#22D3EE]" />
        </motion.div>

        {/* Expanding pulse wave */}
        <motion.div
          animate={{ scale: [0.85, 1.35], opacity: [0.45, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-10 rounded-full border border-cyan-accent/40 pointer-events-none"
        />

        {/* Core glowing hub */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-accent/25 via-[#0B0D1A] to-cyan-accent/25 border border-cyan-accent/40 backdrop-blur-xl flex items-center justify-center shadow-[0_0_30px_rgba(124,92,255,0.28)]"
        >
          <Radio className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-accent" />
        </motion.div>

        {/* Cardinal domain badges */}
        {SIGNAL_NODES.map((node, index) => {
          const Icon = node.icon;
          const posClasses = [
            '-top-2.5 left-1/2 -translate-x-1/2',
            'top-1/2 -right-3 -translate-y-1/2',
            '-bottom-2.5 left-1/2 -translate-x-1/2',
            'top-1/2 -left-3 -translate-y-1/2',
          ][index];

          return (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`absolute ${posClasses} z-20 px-2 py-1 rounded-lg bg-[#0B0D1A]/90 border border-white/10 backdrop-blur-md flex items-center gap-1 shadow-lg`}
            >
              <Icon className="w-3 h-3 shrink-0" style={{ color: node.color }} />
              <span className="text-[10px] font-mono text-white/90 whitespace-nowrap">
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom caption */}
      <p className="mt-4 text-[11px] font-mono text-textColor-muted text-center">
        Open to full-stack, AI engineering &amp; collaborative builds
      </p>
    </div>
  );
}
