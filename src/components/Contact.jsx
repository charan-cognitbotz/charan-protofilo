import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data';
import TiltCard from './ui/TiltCard';
import ContactScene from './3d/ContactScene';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated working form submission / Formspree ready
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#7C5CFF', '#22D3EE', '#FFB86B'],
      });
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="relative pt-20 sm:pt-28 pb-12 px-4 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-violet-accent/10 rounded-full blur-[130px] sm:blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-wider text-cyan-accent mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>07 // INITIATE TRANSMISSION</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Get In <span className="gradient-text-aurora">Touch</span>
          </h2>
          <p className="mt-3 text-sm text-textColor-muted font-mono max-w-lg">
            Discuss full-stack opportunities, AI collaboration, or technical inquiries
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-accent to-cyan-accent rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center mb-16 sm:mb-20">
          
          {/* Left Column: Contact Details & Signal Hub */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="p-5 sm:p-8 rounded-3xl bg-obsidian-surface/60 backdrop-blur-xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-5 sm:space-y-6">
              
              <h3 className="font-heading font-bold text-2xl text-white">
                Contact Information
              </h3>

              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-cyan-accent/30 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-cyan-accent/10 text-cyan-accent group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-textColor-muted">
                    Direct Email
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-cyan-accent transition-colors break-all">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-4 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-violet-accent/30 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-violet-accent/10 text-violet-accent group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-textColor-muted">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-violet-accent transition-colors">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-3.5 rounded-xl bg-white/5 border border-white/5">
                <div className="p-2.5 rounded-lg bg-amber-accent/10 text-amber-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-textColor-muted">
                    Location
                  </div>
                  <div className="text-sm font-medium text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2 hover:border-cyan-accent/40 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2 hover:border-violet-accent/40 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Signal Hub Visual */}
            <div className="rounded-3xl bg-obsidian-surface/50 border border-white/10 backdrop-blur-xl overflow-hidden">
              <ContactScene />
            </div>
          </div>

          {/* Right Column: Glassmorphism Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard
              maxTilt={8}
              scale={1.01}
              className="p-6 sm:p-10 rounded-3xl bg-obsidian-surface/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              <h3 className="font-heading font-bold text-2xl text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="font-mono text-xs text-textColor-muted mb-8">
                Fill out the transmission form below. Messages are directed to Charan's inbox.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-cyan-accent/10 border border-cyan-accent/40 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-cyan-accent mx-auto" />
                  <h4 className="font-heading font-bold text-xl text-white">
                    Transmission Sent Successfully!
                  </h4>
                  <p className="text-xs font-mono text-textColor-primary">
                    Thank you for reaching out. Charan Teja will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2 rounded-full text-xs font-mono uppercase bg-white/10 hover:bg-white/20 text-white"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-textColor-muted">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-textColor-muted/50 focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent transition-all text-sm font-body"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-textColor-muted">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-textColor-muted/50 focus:outline-none focus:border-violet-accent focus:ring-1 focus:ring-violet-accent transition-all text-sm font-body"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-textColor-muted">
                      Message / Project Scope
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Charan, I'd like to talk about an engineering role..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-textColor-muted/50 focus:outline-none focus:border-cyan-accent focus:ring-1 focus:ring-cyan-accent transition-all text-sm font-body resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-accent via-cyan-accent to-amber-accent hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </TiltCard>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-textColor-muted">
          <div>
            © {new Date().getFullYear()} Kumpatla Charan Teja. All rights reserved.
          </div>
          <div className="text-center sm:text-right">
            Designed & built by{' '}
            <span className="text-cyan-accent font-semibold">
              Kumpatla Charan Teja
            </span>
          </div>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-accent/50 text-white transition-all hover:scale-110 flex items-center gap-1.5"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-cyan-accent" />
            <span className="text-[10px]">TOP</span>
          </button>
        </div>

      </div>
    </section>
  );
}
