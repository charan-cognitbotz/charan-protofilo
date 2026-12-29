import React, { useState, useCallback } from 'react';
import CinematicIntro from './components/intro/CinematicIntro';
import EarthHero from './components/hero/EarthHero';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [introKey, setIntroKey] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleReplay = useCallback(() => {
    setIntroDone(false);
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#020510] text-white overflow-hidden">
      {/* Pre-mounted Earth Hero for seamless zero-flash Phase 1 -> Phase 2 handoff */}
      <EarthHero visible={introDone} onReplayIntro={handleReplay} />

      {/* Phase 1 Opening Cinematic Intro */}
      {!introDone && (
        <CinematicIntro key={introKey} onComplete={handleIntroComplete} />
      )}
    </main>
  );
}
