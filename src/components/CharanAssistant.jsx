import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send } from 'lucide-react';
import { generateCharanResponse } from '../utils/charanAssistant';

const SUGGESTED_QUESTIONS = [
  "What's your tech stack?",
  'Tell me about your projects.',
  'Tell me about your experience.',
  'Are you open to work?',
];

const INITIAL_MESSAGE = {
  id: 'init',
  role: 'assistant',
  text: "Hello! I am CHARAN_AI, Charan Teja's AI Assistant. Ask me anything about his 3D workspace, projects, skills, or experience.",
};

export default function CharanAssistant({ isOpen, onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateCharanResponse(trimmed, nextHistory);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: 'assistant',
          text: replyText,
        },
      ]);
      setIsTyping(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label="CHARAN_AI Assistant">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:w-[420px] h-full bg-[#061029]/95 border-l border-sky-400/30 flex flex-col shadow-2xl"
          >
            <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-sky-200">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>CHARAN_AI // WORKSPACE ASSISTANT</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close CHARAN_AI"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg) =>
                msg.role === 'assistant' ? (
                  <div
                    key={msg.id}
                    className="rounded-xl bg-slate-900/80 border border-sky-400/20 p-3.5 font-sans text-xs sm:text-sm text-slate-100"
                  >
                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="ml-8 rounded-xl bg-sky-500 text-slate-950 p-3.5 font-sans text-xs sm:text-sm font-medium"
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                )
              )}

              {isTyping && (
                <div className="rounded-xl bg-slate-900/80 border border-sky-400/20 p-3 font-mono text-xs text-sky-300">
                  Thinking...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 pt-3 pb-2 border-t border-white/10 flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-sky-500/20 border border-white/10 text-slate-200 font-mono text-[10px] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-4 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask CHARAN_AI..."
                aria-label="Ask CHARAN_AI"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/15 focus:border-sky-400 focus:outline-none text-xs text-white placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-sans text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
