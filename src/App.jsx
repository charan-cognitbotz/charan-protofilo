import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Preloader from './components/ui/Preloader';
import CommandPalette from './components/ui/CommandPalette';
import Navbar from './components/ui/Navbar';
import SectionDivider from './components/ui/SectionDivider';
import CharanAssistant from './components/CharanAssistant';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GithubActivity from './components/GithubActivity';
import Journey from './components/Journey';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-clip">
        {/* Subtle 1px architectural grid */}
        <div className="fixed inset-0 terminal-grid pointer-events-none z-0" aria-hidden="true" />

        {/* Preloader */}
        <AnimatePresence>
          {loading && <Preloader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {/* Command Palette (⌘K) */}
        <CommandPalette
          isOpen={terminalOpen}
          onToggle={() => setTerminalOpen((prev) => !prev)}
          onClose={() => setTerminalOpen(false)}
        />

        {/* Floating ASK CHARAN AI Button & Terminal Chat Drawer */}
        <CharanAssistant
          isOpen={assistantOpen}
          onOpen={() => setAssistantOpen(true)}
          onClose={() => setAssistantOpen(false)}
        />

        {/* Header */}
        <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

        {/* Main Content */}
        <main className="relative z-10">
          <Hero onOpenAssistant={() => setAssistantOpen(true)} />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <GithubActivity />
          <SectionDivider />
          <Journey />
          <SectionDivider />
          <Philosophy />
          <SectionDivider />
          <Contact />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
