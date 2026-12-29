import React, { useEffect, useRef } from 'react';

export default function HeroCharacter({ onClick }) {
  const containerRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const headGroupRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId;

    const updateTargetFromPoint = (clientX, clientY) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.38;

      const dx = (clientX - centerX) / (window.innerWidth * 0.5);
      const dy = (clientY - centerY) / (window.innerHeight * 0.5);

      target.x = Math.max(-1, Math.min(1, dx));
      target.y = Math.max(-1, Math.min(1, dy));
    };

    const handleMouseMove = (e) => {
      updateTargetFromPoint(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      // Clamp pupils strictly inside the white eye ovals
      const pupilX = current.x * 5.2;
      const pupilY = current.y * 5.5;

      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute(
          'transform',
          `translate(${pupilX.toFixed(2)}, ${pupilY.toFixed(2)})`
        );
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute(
          'transform',
          `translate(${pupilX.toFixed(2)}, ${pupilY.toFixed(2)})`
        );
      }

      // Subtle grounded head tilt
      if (headGroupRef.current) {
        const headX = current.x * 2.5;
        const headY = current.y * 2.0;
        const headRot = current.x * 2.2;
        headGroupRef.current.setAttribute(
          'transform',
          `translate(${headX.toFixed(2)}, ${headY.toFixed(2)}) rotate(${headRot.toFixed(2)}, 110, 92)`
        );
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleTouchMove = (e) => {
    if (!e.touches?.[0] || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.touches[0].clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.touches[0].clientY - rect.top) / rect.height) * 2 - 1;
    const px = Math.max(-1, Math.min(1, nx)) * 5.2;
    const py = Math.max(-1, Math.min(1, ny)) * 5.5;
    if (leftPupilRef.current) {
      leftPupilRef.current.setAttribute('transform', `translate(${px.toFixed(2)}, ${py.toFixed(2)})`);
    }
    if (rightPupilRef.current) {
      rightPupilRef.current.setAttribute('transform', `translate(${px.toFixed(2)}, ${py.toFixed(2)})`);
    }
  };

  return (
    <div
      ref={containerRef}
      onTouchMove={handleTouchMove}
      onClick={onClick}
      className="relative flex items-center justify-center w-[180px] h-[230px] sm:w-[210px] sm:h-[260px] select-none cursor-pointer touch-pan-y"
      role="img"
      aria-label="Interactive minimalist character following cursor"
    >
      <svg
        viewBox="0 0 220 270"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Minimalist Dark Upper-Body Silhouette */}
        <path
          d="M52 252 C52 198, 72 174, 110 174 C148 174, 168 198, 168 252 Z"
          fill="#1a1a1a"
        />
        {/* Subtle neck shadow */}
        <rect x="97" y="150" width="26" height="28" rx="10" fill="#141414" />

        {/* Articulated Head Group */}
        <g ref={headGroupRef}>
          {/* Left & Right Side Ear-Muff / Headphone Blocks */}
          <rect x="34" y="72" width="22" height="52" rx="11" fill="#1f1f1f" />
          <rect x="164" y="72" width="22" height="52" rx="11" fill="#1f1f1f" />

          {/* Light-Gray Rounded Face */}
          <ellipse cx="110" cy="100" rx="56" ry="58" fill="#d4d4d4" />

          {/* Dark Charcoal Rounded Cap / Headwear */}
          <path
            d="M52 92 C52 44, 78 24, 110 24 C142 24, 168 44, 168 92 L168 80 C152 68, 68 68, 52 80 Z"
            fill="#242424"
          />
          {/* Darker Horizontal Forehead Band / Brim */}
          <path
            d="M52 78 Q110 66 168 78 L168 90 Q110 78 52 90 Z"
            fill="#141414"
          />

          {/* Large White Oval Eyes */}
          <ellipse cx="88" cy="108" rx="13" ry="15" fill="#ffffff" />
          <ellipse cx="132" cy="108" rx="13" ry="15" fill="#ffffff" />

          {/* Small Dark Pupils (Independently Tracked) */}
          <g ref={leftPupilRef}>
            <circle cx="88" cy="108" r="4.5" fill="#0a0a0a" />
          </g>
          <g ref={rightPupilRef}>
            <circle cx="132" cy="108" r="4.5" fill="#0a0a0a" />
          </g>
        </g>
      </svg>
    </div>
  );
}
