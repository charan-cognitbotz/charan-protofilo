import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Preloader from './components/ui/Preloader';
import Navbar from './components/ui/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WorkIndex from './components/WorkIndex';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';
import CharanAssistant from './components/CharanAssistant';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#F4F4F1] text-[#1C1D20] overflow-x-clip">
        <AnimatePresence>
          {loading && <Preloader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <Navbar />

        <main>
          <Hero />
          <About />
          <WorkIndex />
          <ExperienceSection />
          <SkillsSection />
        </main>

        <ContactFooter onOpenAssistant={() => setAssistantOpen(true)} />

        <CharanAssistant
          isOpen={assistantOpen}
          onOpen={() => setAssistantOpen(true)}
          onClose={() => setAssistantOpen(false)}
        />
      </div>
    </SmoothScrollProvider>
  );
}
