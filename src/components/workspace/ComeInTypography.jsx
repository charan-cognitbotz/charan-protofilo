import React from 'react';

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

export default function ComeInTypography({
  sceneProgress = 0,
  reducedMotion = false,
  canRender3D = true,
}) {
  // COME IN appears during window entry (0.54 -> 0.62)
  const enter = clamp01((sceneProgress - 0.54) / 0.025);
  const exit = 1 - clamp01((sceneProgress - 0.6) / 0.02);
  const opacity = enter * exit;

  if (opacity <= 0.01 && canRender3D) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-6 text-center"
      aria-live="polite"
    >
      {opacity > 0.01 && (
        <div
          style={{
            opacity,
            transform: reducedMotion
              ? 'none'
              : `scale(${0.96 + enter * 0.06}) translateY(${(1 - enter) * 16}px)`,
          }}
        >
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-amber-300/80 uppercase mb-3">
            03 // WORKSPACE
          </p>
          <h2 className="font-display font-black tracking-[0.06em] text-white text-5xl sm:text-7xl md:text-8xl leading-none select-none">
            COME IN
          </h2>
        </div>
      )}

      {/* WebGL-unavailable fallback when in workspace range */}
      {!canRender3D && sceneProgress >= 0.74 && (
        <div className="max-w-xl mx-auto mt-6 p-6 rounded-xl bg-slate-900/90 border border-slate-700/60">
          <p className="font-mono text-xs tracking-[0.25em] text-amber-300 uppercase mb-2">
            DEVELOPER WORKSPACE
          </p>
          <p className="text-sm sm:text-base text-slate-200">
            Interactive 3D workspace featuring developer desk, monitor, and project stations.
          </p>
        </div>
      )}
    </div>
  );
}
