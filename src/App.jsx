import React, { useState } from 'react';
import BackgroundCanvas from './components/3d/BackgroundCanvas';
import CustomCursor from './components/ui/CustomCursor';
import LoadingScreen from './components/ui/LoadingScreen';
import Navbar from './components/ui/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import SmoothScrollProvider from './components/SmoothScrollProvider';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#05060F] text-[#E8EAF6] overflow-x-hidden">
        {/* Subtle background grid pattern */}
        <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
        {/* Film grain noise overlay */}
        <div className="noise-overlay" />

        {/* Custom Glowing Cursor */}
        <CustomCursor />

        {/* Animated Loading Screen */}
        {isLoading && <LoadingScreen onFinish={() => setIsLoading(false)} />}

        {/* Persistent 3D Three.js Background Canvas */}
        <BackgroundCanvas />

        {/* Navigation Bar */}
        <Navbar />

        {/* Main Sections */}
        <main className="relative z-10 flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <ResumeSection />
          <Contact />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
