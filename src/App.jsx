import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { WebGLErrorBoundary, isWebGLAvailable } from './components/3d/WebGLBoundary';
import CinematicOverlay from './components/HUD/CinematicOverlay';

const CinematicWorld = lazy(() => import('./components/3d/CinematicWorld'));

export default function App() {
  const scrollRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeModalId, setActiveModalId] = useState(null);
  const canRender3D = isWebGLAvailable();

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollRef.current = p;
      setScrollProgress(p);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJumpToProgress = (p) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: maxScroll * p, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-[#030718] text-slate-50">
      {canRender3D ? (
        <WebGLErrorBoundary
          fallback={
            <div className="fixed inset-0 bg-[#030718] flex items-center justify-center font-mono text-xs text-sky-300">
              WebGL is required for the 3D cinematic experience.
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="fixed inset-0 bg-[#030718] flex items-center justify-center font-mono text-xs text-sky-300">
                INITIALIZING 3D WORLD...
              </div>
            }
          >
            <CinematicWorld
              scrollRef={scrollRef}
              activeModalId={activeModalId}
              onSelectSection={(id) => setActiveModalId(id)}
            />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <div className="fixed inset-0 bg-[#030718] flex items-center justify-center font-mono text-xs text-sky-300">
          WebGL is required for the 3D cinematic experience.
        </div>
      )}

      <CinematicOverlay
        scrollProgress={scrollProgress}
        activeModalId={activeModalId}
        onSelectSection={(id) => setActiveModalId(id)}
        onCloseModal={() => setActiveModalId(null)}
        onJumpToProgress={handleJumpToProgress}
      />

      <div className="h-[600vh] pointer-events-none" aria-hidden="true" />
    </div>
  );
}
