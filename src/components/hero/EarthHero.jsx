import React from 'react';
import { Canvas } from '@react-three/fiber';
import { HERO_CONFIG } from './heroConfig';
import { INTRO_CONFIG } from '../intro/introConfig';
import { PERSONAL_INFO } from '../../data';
import { isWebGLAvailable } from '../3d/WebGLBoundary';
import EarthSurface from './EarthSurface';
import EarthAtmosphere from './EarthAtmosphere';
import EarthNetwork from './EarthNetwork';

export default function EarthHero({ visible, onReplayIntro }) {
  const canRender3D = isWebGLAvailable();
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section
      className={`fixed inset-0 z-10 overflow-hidden bg-[#020510] transition-opacity duration-700 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* 3D Planetary Environment */}
      {canRender3D && (
        <div className="absolute inset-0 pointer-events-none">
          <Canvas
            camera={{
              position: HERO_CONFIG.camera.position,
              fov: HERO_CONFIG.camera.fov,
            }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#020510']} />
            <group position={HERO_CONFIG.planetPosition}>
              <EarthSurface reducedMotion={reducedMotion} />
              <EarthAtmosphere />
              <EarthNetwork reducedMotion={reducedMotion} />
            </group>
          </Canvas>
        </div>
      )}

      {/* Minimal Reference-Matched Top Navigation */}
      <header className="relative z-20 px-5 sm:px-10 py-5 flex items-center justify-between">
        <span className="font-mono text-xs tracking-[0.22em] text-slate-300 uppercase">
          {PERSONAL_INFO.name}
        </span>
        <nav className="flex items-center gap-5 sm:gap-7 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase">
          <span className="opacity-70">WORK</span>
          <span className="opacity-70">ABOUT</span>
          <span className="opacity-70">CONTACT</span>
        </nav>
      </header>

      {/* Oversized Hero Typography (Aligned to Phase 1 Handoff) */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
        <h1 className="font-heading font-bold text-[clamp(2.1rem,8.4vw,7.6rem)] tracking-tight text-white uppercase text-center whitespace-nowrap">
          {INTRO_CONFIG.displayText}
        </h1>
        <p className="mt-3 font-mono text-[11px] sm:text-xs tracking-[0.28em] text-sky-300 uppercase">
          {PERSONAL_INFO.roleTitle}
        </p>
      </div>

      {/* Dev-Only Replay Intro Control */}
      {import.meta.env.DEV && onReplayIntro && (
        <button
          type="button"
          onClick={onReplayIntro}
          className="fixed bottom-5 right-5 z-30 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[11px] text-white transition-colors"
        >
          Replay Intro
        </button>
      )}
    </section>
  );
}
