import React from 'react';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Navbar from './components/ui/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationAchievements from './components/EducationAchievements';
import CurrentFocus from './components/CurrentFocus';
import Contact from './components/Contact';

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#060812] text-[#F1F5F9] overflow-x-hidden">
        {/* Subtle engineering grid overlay */}
        <div className="fixed inset-0 engineering-grid pointer-events-none z-0" aria-hidden="true" />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <EducationAchievements />
          <CurrentFocus />
          <Contact />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
