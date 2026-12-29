import React from 'react';
import { ArrowLeft, ExternalLink, Download, Mail } from 'lucide-react';
import {
  PERSONAL_INFO,
  TECHNICAL_SKILLS,
  PROJECTS,
  EXPERIENCES,
  AWARDS,
  EDUCATION,
} from '../data';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function EditorialPortfolio({ onBackTo3D }) {
  return (
    <div className="min-h-screen bg-[#07112b] text-slate-50 px-4 sm:px-8 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackTo3D}
            className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-white inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO 3D WORLD</span>
          </button>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Kumpatla_Charan_Teja_Resume.pdf"
            className="px-4 py-2.5 rounded-full bg-amber-400 text-slate-950 font-sans text-xs font-bold inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>

        {/* Oversized Editorial Heading */}
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-[0.25em] text-amber-300 uppercase">
            {PERSONAL_INFO.name} · {PERSONAL_INFO.roleTitle}
          </p>
          <h1 className="font-sans font-black text-5xl sm:text-7xl lg:text-8xl tracking-tighter text-amber-300 leading-none uppercase">
            JACK OF ALL TRADES.
          </h1>
        </div>

        {/* Modular Editorial Grid (Yellow/Orange, Electric Blue, Red Accent Panels) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Portrait + Bio Panel (Electric Blue) */}
          <div className="md:col-span-5 rounded-3xl bg-[#1d4ed8] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={PERSONAL_INFO.profileImg}
                alt={PERSONAL_INFO.name}
                className="w-20 h-24 rounded-2xl object-cover object-top border-2 border-white/80 shrink-0"
              />
              <div>
                <h2 className="font-heading font-bold text-xl text-white">{PERSONAL_INFO.name}</h2>
                <p className="font-mono text-xs text-sky-200 mt-1">{EDUCATION.institution}</p>
                <p className="font-mono text-xs text-amber-300 mt-0.5">
                  {EDUCATION.period} · CGPA {EDUCATION.cgpa}
                </p>
              </div>
            </div>
            <p className="text-sm text-blue-50 leading-relaxed">{PERSONAL_INFO.bio}</p>
          </div>

          {/* Skills Panel (Yellow/Orange) */}
          <div className="md:col-span-7 rounded-3xl bg-[#f59e0b] text-slate-950 p-6 sm:p-8 space-y-4">
            <h2 className="font-sans font-black text-2xl uppercase">TECHNICAL ARSENAL</h2>
            <div className="flex flex-wrap gap-2">
              {TECHNICAL_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full bg-slate-950 text-amber-200 font-mono text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects Panel (Dark Navy + Screenshots) */}
          <div className="md:col-span-12 rounded-3xl bg-[#0b193d] border border-sky-400/25 p-6 sm:p-8 space-y-6">
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-white uppercase">
              FEATURED ENGINEERING PROJECTS
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-slate-950/70 border border-white/15 overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] text-amber-300">PROJECT {p.index}</span>
                      <h3 className="font-heading font-bold text-lg text-white">{p.title}</h3>
                      <p className="text-xs text-slate-300">{p.description}</p>
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-sky-300 hover:text-white inline-flex items-center gap-1"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs text-amber-300 hover:text-white inline-flex items-center gap-1"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Panel */}
          <div className="md:col-span-7 rounded-3xl bg-[#0b193d] border border-sky-400/25 p-6 sm:p-8 space-y-4">
            <h2 className="font-sans font-black text-2xl text-white uppercase">EXPERIENCE</h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.role + exp.period} className="border-l-2 border-sky-400 pl-4 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading font-bold text-base text-white">{exp.role}</h3>
                    <span className="font-mono text-xs text-sky-300">{exp.period}</span>
                  </div>
                  <p className="font-mono text-xs text-slate-400">{exp.organization}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards & Contact Panel (Red Accent) */}
          <div className="md:col-span-5 rounded-3xl bg-[#dc2626] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2 className="font-sans font-black text-2xl uppercase">AWARDS &amp; CONTACT</h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-red-50">
                {AWARDS.map((a) => (
                  <li key={a.title}>• {a.title}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-4 py-2 rounded-full bg-white text-slate-950 font-mono text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-slate-950/30 hover:bg-slate-950/50 text-white font-mono text-xs inline-flex items-center gap-1.5"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-slate-950/30 hover:bg-slate-950/50 text-white font-mono text-xs inline-flex items-center gap-1.5"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
