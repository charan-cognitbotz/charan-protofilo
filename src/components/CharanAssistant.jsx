import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Send } from 'lucide-react';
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
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <>
      {/* Desktop: Vertical Right-Edge ASK CHARAN AI Tab */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open ASK CHARAN AI assistant"
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col items-center justify-center gap-3 w-[44px] py-5 bg-[#0a0a0a] border border-white/80 shadow-[-3px_3px_0px_#555555] hover:border-[#ff3333] hover:shadow-[-4px_4px_0px_#ff3333] transition-all cursor-pointer"
      >
        <Terminal className="w-4 h-4 text-white shrink-0" />
        <span
          className="font-mono text-[11px] font-bold tracking-[0.25em] text-white uppercase whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          ASK CHARAN AI
        </span>
      </button>

      {/* Mobile: Compact Fixed Launcher */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open ASK CHARAN AI assistant"
        className="md:hidden fixed bottom-4 right-4 z-40 flex items-center gap-2 px-3.5 py-2.5 bg-[#0a0a0a] border border-white/80 shadow-[3px_3px_0px_#ff3333] font-mono text-[11px] font-bold tracking-widest text-white uppercase"
      >
        <Terminal className="w-3.5 h-3.5 text-[#ff3333]" />
        <span>ASK CHARAN AI</span>
      </button>

      {/* Right-Side Terminal Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label="CHARAN_AI Assistant">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full sm:w-[420px] h-full bg-[#0a0a0a] border-l border-white/80 shadow-[-6px_0px_0px_#333333] flex flex-col"
            >
              {/* Header */}
              <div className="px-4 py-3.5 border-b border-white/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-widest text-white">
                  <span className="w-2.5 h-2.5 bg-[#ff3333] animate-pulse" />
                  <span>CHARAN_AI // ONLINE</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-1.5 bg-[#ff3333] text-white font-mono text-[11px] font-bold tracking-widest uppercase inline-flex items-center gap-1.5 hover:bg-[#e02424] transition-colors"
                >
                  <span>CLOSE</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) =>
                  msg.role === 'assistant' ? (
                    <div
                      key={msg.id}
                      className="bg-[#111111] border border-white/30 border-l-2 border-l-white p-3.5 space-y-1.5 font-mono text-xs text-white/90"
                    >
                      <div className="text-[10px] font-bold text-[#ff3333] tracking-widest">
                        CHARAN_SYS&gt;
                      </div>
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    </div>
                  ) : (
                    <div
                      key={msg.id}
                      className="ml-8 bg-white text-[#0a0a0a] p-3.5 space-y-1 font-mono text-xs"
                    >
                      <div className="text-[10px] font-bold text-[#ff3333] tracking-widest">
                        USR_CMD&gt;
                      </div>
                      <p className="font-semibold whitespace-pre-line">{msg.text}</p>
                    </div>
                  )
                )}

                {isTyping && (
                  <div className="bg-[#111111] border border-white/30 p-3 font-mono text-xs text-[#888888]">
                    CHARAN_SYS&gt; PROCESSING_QUERY...
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Question Pills */}
              <div className="px-4 pt-3 pb-2 border-t border-white/15 flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-2.5 py-1.5 bg-[#111111] border border-white/25 hover:border-white text-white/85 hover:text-white font-mono text-[10px] transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="p-4 border-t border-white/20 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="EXECUTE COMMAND..."
                  aria-label="Ask CHARAN_AI a question"
                  className="flex-1 px-3 py-2.5 bg-[#111111] border border-white/30 focus:border-white focus:outline-none font-mono text-xs text-white placeholder-[#666666]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="px-4 py-2.5 bg-[#ff3333] disabled:opacity-40 text-white font-mono text-xs font-bold tracking-widest uppercase inline-flex items-center gap-1.5"
                >
                  <span>SEND</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
