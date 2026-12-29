import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data';
import { GithubIcon } from './ui/SocialIcons';

export default function GithubActivity() {
  return (
    <section id="github" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#ff3333]" />
          <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
            // 03 — OPEN SOURCE
          </h4>
        </div>
      </div>

      {/* Marquee Heading */}
      <div className="overflow-hidden border-y border-white/15 py-3 mb-12">
        <div className="animate-marquee">
          {Array.from({ length: 6 }).map((_, i) => (
            <h2
              key={i}
              className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.05em] uppercase text-white mx-6 whitespace-nowrap"
            >
              GITHUB ACTIVITY <span className="text-[#ff3333]">//</span>
            </h2>
          ))}
        </div>
      </div>

      {/* Terminal Card aligned to max-w-7xl */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#0a0a0a] border-[1.6px] border-white shadow-[6px_6px_0px_#ff3333] p-6 sm:p-8">
          {/* Red corner brackets */}
          <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#ff3333]" />
          <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#ff3333]" />
          <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#ff3333]" />
          <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#ff3333]" />

          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15 font-mono text-xs">
            <span className="text-white font-bold">CHARAN.FREQ_ANALYSIS</span>
            <span className="text-[#ff3333] inline-flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#ff3333] animate-pulse" />
              VERIFIED_REPOS
            </span>
          </div>

          {/* Verified Repositories Summary */}
          <div className="py-6 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
            {PROJECTS.map((proj) => (
              <a
                key={proj.index}
                href={proj.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-white/25 hover:border-[#ff3333] p-4 transition-colors block"
              >
                <div className="text-[10px] text-[#ff3333] uppercase">REPO_{proj.index}</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-1 truncate">
                  {proj.title}
                </div>
                <div className="text-[10px] text-[#888888] mt-2">
                  {proj.tech.slice(0, 3).join(' · ')}
                </div>
              </a>
            ))}
          </div>

          {/* Footer Link */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] text-[#888888]">
              ENDPOINT: GITHUB.COM/{PERSONAL_INFO.githubUsername.toUpperCase()}
            </span>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn px-4 py-2 bg-[#ff3333] border-[1.6px] border-white shadow-[3px_3px_0px_#ffffff] font-mono text-xs font-bold uppercase text-white inline-flex items-center gap-2"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>OPEN GITHUB</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
