import React, { useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  href,
  download,
  target,
  rel,
  onClick,
  ariaLabel,
  type = 'button',
}) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 180, damping: 16 });
  const y = useSpring(0, { stiffness: 180, damping: 16 });

  const handleMouseMove = (e) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = as === 'a' ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={as === 'a' ? href : undefined}
      download={as === 'a' ? download : undefined}
      target={as === 'a' ? target : undefined}
      rel={as === 'a' ? rel : undefined}
      type={as === 'button' ? type : undefined}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </Component>
  );
}
