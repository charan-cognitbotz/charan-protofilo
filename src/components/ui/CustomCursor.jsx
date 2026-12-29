import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on desktop / mouse pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.interactive-target') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Smooth trailing animation loop
    let frameId;
    const updateTrailing = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      frameId = requestAnimationFrame(updateTrailing);
    };
    frameId = requestAnimationFrame(updateTrailing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(frameId);
    };
  }, [pos.x, pos.y, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Tiny solid glowing dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-cyan-accent shadow-[0_0_12px_#22D3EE]"
        style={{
          width: '8px',
          height: '8px',
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
          transition: 'transform 0.04s ease-out, opacity 0.2s',
        }}
      />
      {/* Trailing aura ring that expands on hover */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-violet-accent/60 transition-all duration-200 ease-out ${
          isHovered
            ? 'w-14 h-14 bg-violet-accent/15 border-cyan-accent/80 scale-125 backdrop-blur-[1px]'
            : 'w-8 h-8 bg-transparent'
        }`}
        style={{
          transform: `translate3d(${trailingPos.x - (isHovered ? 28 : 16)}px, ${
            trailingPos.y - (isHovered ? 28 : 16)
          }px, 0)`,
        }}
      />
    </>
  );
}
