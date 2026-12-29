import React, { useState, useCallback, useEffect, useRef } from 'react';
import CinematicIntro from './components/intro/CinematicIntro';
import EarthHero from './components/hero/EarthHero';
import { DISSOLVE_CONFIG } from './components/transitions/dissolveConfig';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const animRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleReplay = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    setSceneProgress(0);
    setIntroDone(false);
    setIntroKey((k) => k + 1);
  }, []);

  const handleResetHero = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    setSceneProgress(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handlePreviewStage = useCallback((targetProgress) => {
    cancelAnimationFrame(animRef.current);
    setSceneProgress(targetProgress);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0) {
      window.scrollTo({ top: targetProgress * max, behavior: 'auto' });
    }
  }, []);

  const handleTriggerDissolve = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DISSOLVE_CONFIG.durationMs) * 0.35;
      setSceneProgress(p);
      if (p < 0.35) {
        animRef.current = requestAnimationFrame(tick);
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!introDone) return;
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) {
        setSceneProgress(Math.min(1, Math.max(0, window.scrollY / max)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animRef.current);
    };
  }, [introDone]);

  return (
    <main className="relative bg-[#020510] text-white overflow-x-clip">
      <EarthHero
        visible={introDone}
        sceneProgress={sceneProgress}
        onReplayIntro={handleReplay}
        onTriggerDissolve={handleTriggerDissolve}
        onPreviewStage={handlePreviewStage}
        onResetHero={handleResetHero}
      />

      {!introDone && (
        <CinematicIntro key={introKey} onComplete={handleIntroComplete} />
      )}

      {/* Scroll track for Phase 3 dissolution + Phase 4 constellation & WHY ME + Phase 5 city */}
      <div className="h-[720vh] pointer-events-none" aria-hidden="true" />
    </main>
  );
}
