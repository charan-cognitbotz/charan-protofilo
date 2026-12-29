import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, Share2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', payload: '' });
  const [sent, setSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', payload: '' });
  };

  return (
    <section id="contact" className="relative pt-20 sm:pt-28 pb-20 md:pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#ff3333]" />
          <h4 className="font-mono text-[11px] tracking-[0.5em] text-[#ff3333]/80 uppercase">
            // 06 — GET IN TOUCH
          </h4>
        </div>
      </div>

      {/* Marquee Heading */}
      <div className="overflow-hidden border-y border-white/15 py-3 mb-14">
        <div className="animate-marquee">
          {Array.from({ length: 6 }).map((_, i) => (
            <h2
              key={i}
              className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.05em] uppercase text-white mx-6 whitespace-nowrap"
            >
              CONTACT ME <span className="text-[#ff3333]">//</span>
            </h2>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-mono font-bold text-2xl sm:text-3xl text-white uppercase">
              INITIATE TRANSMISSION
            </h3>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Open to AI Engineering, Full-Stack Developer roles, and impactful engineering collaborations.
            </p>

            <div className="space-y-4 pt-2">
              {/* Email Row */}
              <div className="border-[1.6px] border-white/30 bg-[#0a0a0a] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 text-[#ff3333]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[#888888] uppercase">EMAIL</div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-mono text-xs sm:text-sm text-white hover:text-[#ff3333] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 border border-white/30 hover:border-white text-white shrink-0 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-[#10b981]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Row */}
              <div className="border-[1.6px] border-white/30 bg-[#0a0a0a] p-4 flex items-center gap-3">
                <span className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 text-[#ff3333]">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] text-[#888888] uppercase">PHONE</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="font-mono text-xs sm:text-sm text-white hover:text-[#ff3333] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Connect Row */}
              <div className="border-[1.6px] border-white/30 bg-[#0a0a0a] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 text-[#ff3333]">
                    <Share2 className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] text-[#888888] uppercase">CONNECT</div>
                    <div className="font-mono text-xs text-white/80">GITHUB / LINKEDIN</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="p-2 border border-white/30 hover:border-white text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 border border-white/30 hover:border-white text-white transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist Send Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0a0a0a] border-[1.6px] border-white shadow-[6px_6px_0px_#666666] p-6 sm:p-8">
              <h3 className="font-mono font-bold text-lg sm:text-xl text-white uppercase mb-6 pb-3 border-b border-white/15">
                SEND MESSAGE
              </h3>

              {sent ? (
                <div className="py-10 text-center space-y-4">
                  <p className="font-mono text-sm text-[#10b981] font-bold">
                    [ STATUS: TRANSMISSION_RECEIVED ]
                  </p>
                  <p className="text-xs text-white/75">
                    Thank you for reaching out. Charan Teja will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="brutal-btn px-5 py-2.5 border border-white font-mono text-xs uppercase text-white"
                  >
                    SEND ANOTHER
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs text-white/80 mb-2">
                      [ NAME ]
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="ENTER_YOUR_NAME"
                      className="w-full px-4 py-3 bg-[#111111] border border-white/30 focus:border-[#ff3333] focus:outline-none font-mono text-xs sm:text-sm text-white placeholder-[#666666]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-xs text-white/80 mb-2">
                      [ EMAIL_ADDRESS ]
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="YOU@DOMAIN.COM"
                      className="w-full px-4 py-3 bg-[#111111] border border-white/30 focus:border-[#ff3333] focus:outline-none font-mono text-xs sm:text-sm text-white placeholder-[#666666]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-payload" className="block font-mono text-xs text-white/80 mb-2">
                      [ DATA_PAYLOAD ]
                    </label>
                    <textarea
                      id="contact-payload"
                      name="payload"
                      required
                      rows={4}
                      value={formData.payload}
                      onChange={(e) => setFormData({ ...formData, payload: e.target.value })}
                      placeholder="ENTER_MESSAGE_DETAILS..."
                      className="w-full px-4 py-3 bg-[#111111] border border-white/30 focus:border-[#ff3333] focus:outline-none font-mono text-xs sm:text-sm text-white placeholder-[#666666] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="brutal-btn w-full py-3.5 bg-[#ff3333] border-[1.6px] border-white shadow-[4px_4px_0px_#ffffff] font-mono text-xs sm:text-sm font-bold tracking-widest uppercase text-white"
                  >
                    [ SEND MESSAGE ]
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-10 border-t border-white/20 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-8 h-8 bg-[#ff3333] border border-white flex items-center justify-center font-mono font-bold text-xs text-white">
                {PERSONAL_INFO.monogram}
              </span>
              <span className="font-mono text-xs tracking-widest text-white uppercase">
                DEVELOPER PORTFOLIO
              </span>
              <span className="px-2.5 py-1 border border-white/30 font-mono text-[10px] text-[#888888] uppercase">
                AI ENGINEER | FULL-STACK
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-6 font-mono text-xs text-white/80">
              <div className="flex flex-wrap items-center gap-4">
                <a href="#home" className="hover:text-[#ff3333] transition-colors">HOME</a>
                <a href="#skills" className="hover:text-[#ff3333] transition-colors">SKILLS</a>
                <a href="#projects" className="hover:text-[#ff3333] transition-colors">PROJECTS</a>
                <a href="#journey" className="hover:text-[#ff3333] transition-colors">JOURNEY</a>
                <a href="#contact" className="hover:text-[#ff3333] transition-colors">CONTACT</a>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#ff3333]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#ff3333]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 font-mono text-[11px] text-[#888888]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>
        </footer>
      </div>
    </section>
  );
}
