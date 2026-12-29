import React from 'react';

export default function SectionDivider() {
  return (
    <div className="relative py-8 sm:py-10 flex items-center justify-center px-4" aria-hidden="true">
      <div className="w-full max-w-6xl h-[1px] bg-white/15" />
      <div className="absolute w-7 h-7 bg-[#0a0a0a] border-[1.6px] border-[#ff3333] flex items-center justify-center shadow-[0_0_16px_rgba(255,51,51,0.35)]">
        <span className="w-2 h-2 border border-[#ff3333] rotate-45 block" />
      </div>
    </div>
  );
}
