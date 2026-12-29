import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { INTRO_CONFIG } from './introConfig';
import IntroParticleField from './IntroParticleField';
import { isWebGLAvailable } from '../3d/WebGLBoundary';

export default function CinematicIntro({ onComplete }) {
  const [stage, setStage] = useState('loading');
  const [solidOpacity, setSolidOpacity] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [textBounds, setTextBounds] = useState(null);
  const h1Ref = useRef(null);

  useEffect(() => {
    const measure = () => {
      if (!h1Ref.current) return;
      const rect = h1Ref.current.getBoundingClientRect();
      setTextBounds({ width: rect.width, height: rect.height });
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  const stageRef = useRef('loading');
  const progressRef = useRef({
    expand: 0,
    converge: 0,
    opacity: 0,
    coreScale: 0.01,
    coreOpacity: 0,
  });

  const canRender3D = isWebGLAvailable();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !canRender3D) {
      setStage('solid');
      setSolidOpacity(1);
      onComplete?.();
      return;
    }

    const { loading, luminous, expand, converge, solidFade } = INTRO_CONFIG.timings;
    const tLuminous = loading;
    const tExpand = tLuminous + luminous;
    const tConverge = tExpand + expand;
    const tSolid = tConverge + converge;
    const tDone = tSolid + solidFade;

    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = (now - start) / 1000;

      if (elapsed < tLuminous) {
        stageRef.current = 'loading';
        setStage('loading');
        progressRef.current = { expand: 0, converge: 0, opacity: 0, coreScale: 0.01, coreOpacity: 0 };
      } else if (elapsed < tExpand) {
        stageRef.current = 'luminous';
        setStage('luminous');
        const p = (elapsed - tLuminous) / luminous;
        progressRef.current = {
          expand: 0,
          converge: 0,
          opacity: 0,
          coreScale: 0.4 + p * 0.9,
          coreOpacity: Math.sin(p * Math.PI * 0.5),
        };
      } else if (elapsed < tConverge) {
        stageRef.current = 'expand';
        setStage('expand');
        const p = Math.min(1, (elapsed - tExpand) / expand);
        const eased = 1 - Math.pow(1 - p, 3);
        progressRef.current = {
          expand: eased,
          converge: 0,
          opacity: Math.min(1, p * 2.2),
          coreScale: 1.3 - eased * 0.8,
          coreOpacity: Math.max(0, 1 - p * 1.4),
        };
      } else if (elapsed < tSolid) {
        stageRef.current = 'converge';
        setStage('converge');
        const p = Math.min(1, (elapsed - tConverge) / converge);
        const eased = 1 - Math.pow(1 - p, 3);
        progressRef.current = {
          expand: 1,
          converge: eased,
          opacity: 1,
          coreScale: 0.01,
          coreOpacity: 0,
        };
      } else if (elapsed < tDone) {
        stageRef.current = 'solid';
        setStage('solid');
        const p = Math.min(1, (elapsed - tSolid) / solidFade);
        setSolidOpacity(p);
        progressRef.current = {
          expand: 1,
          converge: 1,
          opacity: Math.max(0, 1 - p),
          coreScale: 0.01,
          coreOpacity: 0,
        };
      } else {
        setSolidOpacity(1);
        progressRef.current = { expand: 1, converge: 1, opacity: 0, coreScale: 0.01, coreOpacity: 0 };
        onComplete?.();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [canRender3D, replayKey, onComplete]);

  const handleReplay = () => {
    setSolidOpacity(0);
    setStage('loading');
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: INTRO_CONFIG.bgColor }}
    >
      {/* Minimal Circular Loading Indicator (Phase 1B) */}
      {stage === 'loading' && (
        <svg
          viewBox="0 0 48 48"
          className="w-10 h-10 animate-spin text-slate-200 z-20"
          fill="none"
          aria-label="Loading"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <path
            d="M24 4 A20 20 0 0 1 44 24"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* GPU Particle & Luminous Core Canvas */}
      {canRender3D && (
        <div className="absolute inset-0 pointer-events-none">
          <Canvas
            key={replayKey}
            camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <IntroParticleField progressRef={progressRef} textBounds={textBounds} />
          </Canvas>
        </div>
      )}

      {/* Exact-Aligned Solid White Typography Handoff */}
      <h1
        ref={h1Ref}
        className="relative z-10 font-heading font-bold text-[clamp(2.1rem,8.4vw,7.6rem)] tracking-tight text-white uppercase text-center whitespace-nowrap pointer-events-none transition-opacity duration-200"
        style={{ opacity: solidOpacity }}
      >
        {INTRO_CONFIG.displayText}
      </h1>

      {/* Dev-only Replay Control for Phase 1 Inspection */}
      {import.meta.env.DEV && (
        <button
          type="button"
          onClick={handleReplay}
          className="fixed bottom-5 right-5 z-30 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[11px] text-white transition-colors"
        >
          Replay Phase 1
        </button>
      )}
    </div>
  );
}
