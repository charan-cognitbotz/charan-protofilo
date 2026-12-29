import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { HERO_CONFIG } from './heroConfig';
import { INTRO_CONFIG } from '../intro/introConfig';
import { PERSONAL_INFO } from '../../data';
import { isWebGLAvailable } from '../3d/WebGLBoundary';
import EarthSurface from './EarthSurface';
import EarthAtmosphere from './EarthAtmosphere';
import EarthNetwork from './EarthNetwork';
import DissolveParticleField from '../transitions/DissolveParticleField';
import ConstellationScene from '../constellation/ConstellationScene';
import WhyMeScene from '../why-me/WhyMeScene';
import CityScene from '../city/CityScene';
import WorkspaceScene from '../workspace/WorkspaceScene';
import ComeInTypography from '../workspace/ComeInTypography';
import LootScene from '../loot/LootScene';
import LootOverlay from '../loot/LootOverlay';
import ProjectsScene from '../projects/ProjectsScene';
import ProjectsOverlay from '../projects/ProjectsOverlay';
import BusinessAwardsScene from '../achievements/BusinessAwardsScene';
import BusinessAwardsOverlay from '../achievements/BusinessAwardsOverlay';
import ContactScene from '../contact/ContactScene';
import ContactOverlay from '../contact/ContactOverlay';
import ClosingScene from '../closing/ClosingScene';
import ClosingOverlay from '../closing/ClosingOverlay';
import { getDissolveProgress, getSceneStage, SCENE_STAGES } from '../../hooks/useSceneProgress';

export default function EarthHero({
  visible,
  sceneProgress = 0,
  onReplayIntro,
  onTriggerDissolve,
  onPreviewStage,
  onResetHero,
}) {
  const dissolveProgress = getDissolveProgress(sceneProgress);
  const canRender3D = isWebGLAvailable();
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const h1Ref = useRef(null);
  const [textBounds, setTextBounds] = useState(null);
  const [selectedLootId, setSelectedLootId] = useState(null);
  const [devOpen, setDevOpen] = useState(false);
  const activeStage = getSceneStage(sceneProgress);
  const dissolveRef = useRef(dissolveProgress);
  dissolveRef.current = dissolveProgress;
  const sceneProgressRef = useRef(sceneProgress);
  sceneProgressRef.current = sceneProgress;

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

  // Solid typography relinquishes visibility as particle typography takes over
  const solidOpacity = Math.max(0, 1 - dissolveProgress / 0.16);
  const earthFade = Math.max(0, 1 - Math.max(0, dissolveProgress - 0.35) / 0.65);

  return (
    <section
      className={`fixed inset-0 z-10 overflow-hidden bg-[#020510] transition-opacity duration-700 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* 3D Planetary + Particle Dissolution Environment */}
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
            <group
              position={[
                HERO_CONFIG.planetPosition[0],
                HERO_CONFIG.planetPosition[1] - dissolveProgress * 2.2,
                HERO_CONFIG.planetPosition[2] - dissolveProgress * 3.0,
              ]}
              visible={earthFade > 0.02}
            >
              <EarthSurface reducedMotion={reducedMotion} />
              <EarthAtmosphere />
              <EarthNetwork reducedMotion={reducedMotion} />
            </group>

            <DissolveParticleField
              dissolveProgressRef={dissolveRef}
              textBounds={textBounds}
            />
            <ConstellationScene
              sceneProgressRef={sceneProgressRef}
              reducedMotion={reducedMotion}
            />
            <CityScene
              sceneProgressRef={sceneProgressRef}
              reducedMotion={reducedMotion}
            />
            <WorkspaceScene
              sceneProgressRef={sceneProgressRef}
              reducedMotion={reducedMotion}
              selectedLootId={selectedLootId}
            />
            <LootScene
              sceneProgressRef={sceneProgressRef}
              selectedId={selectedLootId}
              onSelectObject={setSelectedLootId}
              reducedMotion={reducedMotion}
            />
            <ProjectsScene
              sceneProgressRef={sceneProgressRef}
              selectedLootId={selectedLootId}
              reducedMotion={reducedMotion}
            />
            <BusinessAwardsScene
              sceneProgressRef={sceneProgressRef}
              selectedLootId={selectedLootId}
              reducedMotion={reducedMotion}
            />
            <ContactScene
              sceneProgressRef={sceneProgressRef}
              selectedLootId={selectedLootId}
              reducedMotion={reducedMotion}
            />
            <ClosingScene
              sceneProgressRef={sceneProgressRef}
              selectedLootId={selectedLootId}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </div>
      )}

      {(activeStage === SCENE_STAGES.WHY_ME ||
        activeStage === SCENE_STAGES.AI_INTRODUCTION) && (
        <WhyMeScene
          sceneProgress={sceneProgress}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {activeStage === SCENE_STAGES.COME_IN_REVEAL && (
        <ComeInTypography
          sceneProgress={sceneProgress}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {activeStage === SCENE_STAGES.LOOT_REVEAL && (
        <LootOverlay
          sceneProgress={sceneProgress}
          selectedId={selectedLootId}
          onSelectObject={setSelectedLootId}
          onCloseObject={() => setSelectedLootId(null)}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {activeStage === SCENE_STAGES.PROJECTS_REVEAL && (
        <ProjectsOverlay
          sceneProgress={sceneProgress}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {(activeStage === SCENE_STAGES.BUSINESS_REVEAL ||
        activeStage === SCENE_STAGES.AWARDS_REVEAL) && (
        <BusinessAwardsOverlay
          sceneProgress={sceneProgress}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {activeStage === SCENE_STAGES.CONTACT_REVEAL && (
        <ContactOverlay
          sceneProgress={sceneProgress}
          reducedMotion={reducedMotion}
          canRender3D={canRender3D}
        />
      )}
      {(activeStage === SCENE_STAGES.MEET_ABOUT_REVEAL ||
        activeStage === SCENE_STAGES.LETS_TALK_REVEAL ||
        activeStage === SCENE_STAGES.PORTFOLIO_COMPLETE) && (
        <ClosingOverlay
          sceneProgress={sceneProgress}
          onResetHero={onResetHero}
          canRender3D={canRender3D}
        />
      )}

      {/* Minimal Reference-Matched Top Navigation */}
      <header
        className="relative z-20 px-5 sm:px-10 py-5 flex items-center justify-between transition-opacity duration-300"
        style={{ opacity: Math.max(0, 1 - dissolveProgress * 2.2) }}
      >
        <button
          type="button"
          onClick={onResetHero}
          className="font-mono text-xs tracking-[0.22em] text-slate-300 hover:text-white uppercase transition-colors"
        >
          {PERSONAL_INFO.name}
        </button>
        <nav className="flex items-center gap-5 sm:gap-7 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase">
          <button
            type="button"
            onClick={() => onPreviewStage?.(0.81)}
            className="opacity-75 hover:opacity-100 transition-opacity"
          >
            WORK
          </button>
          <button
            type="button"
            onClick={() => onPreviewStage?.(0.95)}
            className="opacity-75 hover:opacity-100 transition-opacity"
          >
            ABOUT
          </button>
          <button
            type="button"
            onClick={() => onPreviewStage?.(0.93)}
            className="opacity-75 hover:opacity-100 transition-opacity"
          >
            CONTACT
          </button>
        </nav>
      </header>

      {/* Oversized Hero Typography (Aligned to Phase 1 Handoff & Phase 3 Dissolution) */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
        <h1
          ref={h1Ref}
          className="font-heading font-bold text-[clamp(2.1rem,8.4vw,7.6rem)] tracking-tight text-white uppercase text-center whitespace-nowrap"
          style={{ opacity: solidOpacity }}
        >
          {INTRO_CONFIG.displayText}
        </h1>
        <p
          className="mt-3 font-mono text-[11px] sm:text-xs tracking-[0.28em] text-sky-300 uppercase"
          style={{ opacity: solidOpacity }}
        >
          {PERSONAL_INFO.roleTitle}
        </p>
      </div>

      {/* Collapsible Dev-Only Stage Controls */}
      {import.meta.env.DEV && (
        <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 max-w-[92vw]">
          {devOpen && (
            <div className="flex flex-col items-end gap-1.5 p-2.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-white/15">
              <div className="font-mono text-[10px] text-sky-300/90 px-1">
                STAGE: {activeStage} · PROGRESS: {(sceneProgress * 100).toFixed(1)}%
              </div>
              <div className="flex flex-wrap justify-end gap-1.5">
              {onTriggerDissolve && (
                <button
                  type="button"
                  onClick={onTriggerDissolve}
                  className="px-3 py-1.5 rounded-full bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 font-mono text-[10px] text-sky-200 transition-colors"
                >
                  Trigger Dissolve
                </button>
              )}
              {onPreviewStage && (
                <>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.15)}
                    className="px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-500/35 border border-blue-400/40 font-mono text-[10px] text-blue-200 transition-colors"
                  >
                    Constellation
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.22)}
                    className="px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-500/35 border border-blue-400/40 font-mono text-[10px] text-blue-200 transition-colors"
                  >
                    WHY ME
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.28)}
                    className="px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-500/35 border border-blue-400/40 font-mono text-[10px] text-blue-200 transition-colors"
                  >
                    AI Intro
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.42)}
                    className="px-3 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/40 font-mono text-[10px] text-amber-200 transition-colors"
                  >
                    City
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.58)}
                    className="px-3 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 font-mono text-[10px] text-emerald-200 transition-colors"
                  >
                    COME IN
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.66)}
                    className="px-3 py-1.5 rounded-full bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/50 font-mono text-[10px] text-emerald-100 transition-colors"
                  >
                    Workspace
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.76)}
                    className="px-3 py-1.5 rounded-full bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/50 font-mono text-[10px] text-sky-100 transition-colors"
                  >
                    LOOT
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.81)}
                    className="px-3 py-1.5 rounded-full bg-violet-500/25 hover:bg-violet-500/40 border border-violet-400/50 font-mono text-[10px] text-violet-100 transition-colors"
                  >
                    Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.87)}
                    className="px-3 py-1.5 rounded-full bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 font-mono text-[10px] text-amber-100 transition-colors"
                  >
                    Business
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.9)}
                    className="px-3 py-1.5 rounded-full bg-amber-500/30 hover:bg-amber-500/45 border border-amber-400/60 font-mono text-[10px] text-amber-50 transition-colors"
                  >
                    Awards
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.93)}
                    className="px-3 py-1.5 rounded-full bg-red-500/25 hover:bg-red-500/40 border border-red-400/50 font-mono text-[10px] text-red-100 transition-colors"
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.95)}
                    className="px-3 py-1.5 rounded-full bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/50 font-mono text-[10px] text-sky-100 transition-colors"
                  >
                    About
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewStage(0.985)}
                    className="px-3 py-1.5 rounded-full bg-sky-300/25 hover:bg-sky-300/40 border border-sky-200/50 font-mono text-[10px] text-white transition-colors"
                  >
                    Let&apos;s Talk
                  </button>
                </>
              )}
              {onResetHero && sceneProgress > 0 && (
                <button
                  type="button"
                  onClick={onResetHero}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[10px] text-white transition-colors"
                >
                  Reset Hero
                </button>
              )}
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[10px] text-white transition-colors"
                >
                  Replay Intro
                </button>
              )}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setDevOpen((v) => !v)}
            className="px-3 py-1.5 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-white/20 font-mono text-[10px] text-slate-300 transition-colors"
          >
            {devOpen ? 'Close Dev' : 'Dev Stages'}
          </button>
        </div>
      )}
    </section>
  );
}
