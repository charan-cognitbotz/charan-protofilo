import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { generateCharanResponse } from '../utils/charanAssistant';
import HeroCharacter from './HeroCharacter';

const SUGGESTED_QUESTIONS = [
  "What's your tech stack?",
  'Tell me about your projects.',
  'Tell me about your experience.',
  'Are you open to work?',
];

const INITIAL_MESSAGE = {
  id: 'init',
  role: 'assistant',
  text: "INITIATING SYSTEM...\n\nHello! I am CHARAN_AI, Charan Teja's AI Assistant. How can I help you today?",
};

export default function CharanAssistant({ isOpen, onOpen, onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `usr-${Date.now()}`, role: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    let replyText = null;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: nextHistory.slice(-6) }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) replyText = data.reply;
      }
    } catch {
      // Offline / local dev without serverless function — use verified local engine
    }

    if (!replyText) {
      replyText = generateCharanResponse(trimmed, nextHistory);
    }

    setMessages((prev) => [
      ...prev,
      { id: `sys-${Date.now()}`, role: 'assistant', text: replyText },
    ]);
    setIsTyping(false);
  };

  return (
    <>
      {/* Persistent Minimalist Character Launcher */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open CHARAN_AI Assistant"
        className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#1C1D20] border border-white/15 shadow-2xl hover:border-[#455CE9] transition-all cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-[#141517] overflow-hidden flex items-center justify-center shrink-0">
          <div className="scale-[0.26] origin-center pointer-events-none">
            <HeroCharacter />
          </div>
        </div>
        <span className="font-mono text-[11px] font-medium tracking-wider text-white">
          ASK CHARAN AI
        </span>
      </button>

      {/* Studio Right-Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[95] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="CHARAN_AI Assistant"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-[#1C1D20]/60 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.76, 0, 0.24, 1] }}
              className="relative z-10 w-full sm:w-[420px] h-full bg-[#1C1D20] text-white border-l border-white/10 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#455CE9] animate-pulse" />
                  <span>CHARAN_AI // ONLINE</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close assistant"
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#455CE9] text-white font-mono text-[11px] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((msg) =>
                  msg.role === 'assistant' ? (
                    <div
                      key={msg.id}
                      className="rounded-2xl bg-[#141517] border border-white/10 p-4 space-y-1.5 font-mono text-xs text-white/90"
                    >
                      <div className="text-[10px] font-semibold text-[#455CE9] tracking-widest">
                        CHARAN_SYS&gt;
                      </div>
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    </div>
                  ) : (
                    <div
                      key={msg.id}
                      className="ml-8 rounded-2xl bg-[#455CE9] text-white p-4 space-y-1 font-mono text-xs"
                    >
                      <div className="text-[10px] font-semibold text-white/75 tracking-widest">
                        USR_CMD&gt;
                      </div>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  )
                )}

                {isTyping && (
                  <div className="rounded-2xl bg-[#141517] border border-white/10 p-3.5 font-mono text-xs text-white/50">
                    CHARAN_SYS&gt; Thinking...
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              <div className="px-5 pt-3 pb-2 border-t border-white/10 flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#455CE9] border border-white/10 text-white/85 hover:text-white font-mono text-[10px] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input */}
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
                  placeholder="EXECUTE COMMAND..."
                  aria-label="Ask CHARAN_AI a question"
                  className="flex-1 px-4 py-2.5 rounded-full bg-[#141517] border border-white/15 focus:border-[#455CE9] focus:outline-none font-mono text-xs text-white placeholder-white/40"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 rounded-full bg-[#455CE9] disabled:opacity-40 text-white flex items-center justify-center shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
