import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { WebGLErrorBoundary, isWebGLAvailable } from './components/3d/WebGLBoundary';
import CinematicOverlay from './components/HUD/CinematicOverlay';
import EditorialPortfolio from './components/EditorialPortfolio';
import CharanAssistant from './components/CharanAssistant';

const CinematicWorld = lazy(() => import('./components/3d/CinematicWorld'));

export default function App() {
  const scrollRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeModalId, setActiveModalId] = useState(null);
  const [editorialMode, setEditorialMode] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const canRender3D = isWebGLAvailable();

  useEffect(() => {
    if (editorialMode) return;

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollRef.current = p;
      setScrollProgress(p);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [editorialMode]);

  const handleJumpToProgress = (p) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: maxScroll * p, behavior: 'smooth' });
  };

  if (editorialMode || !canRender3D) {
    return (
      <>
        <EditorialPortfolio onBackTo3D={() => setEditorialMode(false)} />
        <CharanAssistant isOpen={assistantOpen} onClose={() => setAssistantOpen(false)} />
      </>
    );
  }

  return (
    <div className="relative bg-[#030718] text-slate-50">
      {/* Persistent 3D Cinematic World */}
      <WebGLErrorBoundary
        fallback={<EditorialPortfolio onBackTo3D={() => setEditorialMode(false)} />}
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

      {/* Synchronized Typography HUD & Interactive Workspace Modals */}
      <CinematicOverlay
        scrollProgress={scrollProgress}
        activeModalId={activeModalId}
        onSelectSection={(id) => setActiveModalId(id)}
        onCloseModal={() => setActiveModalId(null)}
        onJumpToProgress={handleJumpToProgress}
        onOpenEditorial={() => setEditorialMode(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      {/* CHARAN_AI Assistant */}
      <CharanAssistant isOpen={assistantOpen} onClose={() => setAssistantOpen(false)} />

      {/* Scroll Timeline Track (600vh) */}
      <div className="h-[600vh] pointer-events-none" aria-hidden="true" />
    </div>
  );
}
