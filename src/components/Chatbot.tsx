'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, ArrowUpRight, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  suggestions?: string[];
  cta?: { text: string; link: string };
  phoneCta?: { label: string; tel: string };
}

const RESPONSES: {
  keywords: string[];
  answer: string;
  suggestions?: string[];
  cta?: { text: string; link: string };
}[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'who', 'kese', 'kaise', 'how are', 'namaste'],
    answer:
      "Hey! Doing great — welcome to ClownBros. Ask me about our engineering capabilities, proprietary products, timelines, or how we work.",
    suggestions: ['Capabilities', 'Our Products', 'Timelines', 'Start a Project'],
  },
  {
    keywords: ['web', 'next', 'react', 'frontend', 'ecommerce', 'site'],
    answer:
      'We engineer high-performance web applications, SaaS portals, and headless commerce storefronts on Next.js, React, and TypeScript.',
    suggestions: ['AI Solutions', 'Pricing & Timelines', 'Start a Project'],
    cta: { text: 'Web Development', link: '/services/web-development' },
  },
  {
    keywords: ['mobile', 'app', 'ios', 'android', 'flutter'],
    answer:
      'We build cross-platform iOS and Android apps with Flutter and React Native, complete with offline sync, real-time sockets, and store deployment.',
    cta: { text: 'Mobile Apps', link: '/services/mobile-apps' },
  },
  {
    keywords: ['ai', 'llm', 'agent', 'rag', 'automation'],
    answer:
      'We build custom LLM pipelines, RAG architectures, and autonomous workflow agents—like our in-house platform The ClownFounder.',
    cta: { text: 'AI Solutions', link: '/services/ai-solutions' },
  },
  {
    keywords: ['product', 'clownfounder', 'clownmart', 'clowneaser', 'clownkosh'],
    answer:
      'We build and ship our own products in-house: The ClownFounder (AI OS), ClownMart (Headless Commerce), ClownEaser (CSS Token & AI Studio), and ClownKosh (Offline PDF PWA).',
    cta: { text: 'View Case Studies', link: '/case-studies' },
  },
  {
    keywords: ['price', 'cost', 'budget', 'quote', 'timeline', 'long'],
    answer:
      'Every project begins with a clear discovery spec, fixed milestones, and 100% IP transfer. Marketing sites typically take 4–6 weeks; full SaaS/mobile builds take 8–12 weeks.',
    cta: { text: 'Start a Project Brief', link: '/contact' },
  },
  {
    keywords: ['capabilit', 'service', 'stack', 'build'],
    answer:
      'We build Web Platforms (Next.js/React), Mobile Apps (Flutter/React Native), UI/UX Systems, Cloud & DevOps, AI Automation, and Technical SEO.',
    suggestions: ['Our Products', 'Timelines', 'Start a Project'],
    cta: { text: 'Explore All Services', link: '/services' },
  },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'bot',
      text: "Welcome to ClownBros Studio. What are you looking to build?",
      suggestions: ['Capabilities', 'Our Products', 'Timelines', 'Start a Project'],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isLoading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    msgCounterRef.current += 1;
    const userMsg: Message = { id: `u-${msgCounterRef.current}`, sender: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.sender === 'user' ? ('user' as const) : ('assistant' as const),
      content: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: nextHistory }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        reply?: string;
        suggestCall?: boolean;
      };

      if (res.ok && data.success && data.reply) {
        msgCounterRef.current += 1;
        const botMsg: Message = {
          id: `b-${msgCounterRef.current}`,
          sender: 'bot',
          text: data.reply,
          cta: { text: 'Start a Project', link: '/contact' },
          phoneCta: data.suggestCall ? { label: 'Call 7303061282', tel: 'tel:7303061282' } : undefined,
        };
        setMessages((prev) => [...prev, botMsg]);
        return;
      }
    } catch {
      // Fall back to local studio responses below
    } finally {
      setIsLoading(false);
    }

    // Fallback when API is unavailable or rate-limited
    const lower = trimmed.toLowerCase();
    const match = RESPONSES.find((r) => r.keywords.some((k) => lower.includes(k)));
    msgCounterRef.current += 1;
    const fallbackMsg: Message = {
      id: `b-${msgCounterRef.current}`,
      sender: 'bot',
      text:
        match?.answer ||
        'For custom questions beyond my quick studio FAQ, call us directly at 7303061282 (+91 73030 61282) to speak with our engineering team, or share a project brief.',
      suggestions: match?.suggestions || ['Capabilities', 'Our Products', 'Timelines'],
      cta: match?.cta || { text: 'Start a Project', link: '/contact' },
      phoneCta: match ? undefined : { label: 'Call 7303061282', tel: 'tel:7303061282' },
    };

    setMessages((prev) => [...prev, fallbackMsg]);
  };

  return (
    <div className="fixed bottom-[86px] md:bottom-5 right-4 md:right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-32px)] max-w-[360px] bg-[#171817] text-[#F2EFE7] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div className="px-4 py-3.5 border-b border-white/12 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F15A3B]" />
              <div>
                <div className="font-display text-sm font-semibold">Studio Concierge</div>
                <div className="font-mono-tech text-[10px] text-[#9E9B93]">CLOWNBROS</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close studio concierge"
              className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#F2EFE7]/70 hover:text-[#F2EFE7] hover:bg-white/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile-Only Social Icons Strip (Visible when Ask Studio is open) */}
          <div
            aria-label="ClownBros Social Links"
            className="md:hidden px-4 py-2 border-b border-white/10 bg-[#1B1C1B] flex items-center justify-between gap-2"
          >
            <a
              href="https://wa.me/917303061282?text=Hello%20ClownBros%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-[#25D366] hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/clownbros/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#0A66C2] hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@clownbros2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-[#FF0000] hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://x.com/clownbros2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-white hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
              </svg>
            </a>
            <a
              href="https://github.com/intruder9211/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href="https://instagram.com/clownbros"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#E4405F] hover:scale-110 transition-transform p-1"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a
              href="mailto:singhmohit101103@gmail.com"
              aria-label="Email ClownBros"
              className="text-[#F15A3B] hover:scale-110 transition-transform p-1"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div data-lenis-prevent className="p-4 h-72 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#F15A3B] text-[#F2EFE7] rounded-br-sm'
                      : 'bg-[#202120] text-[#F2EFE7] border border-white/10 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
                {(m.cta || m.phoneCta) && m.sender === 'bot' && (
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    {m.phoneCta && (
                      <a
                        href={m.phoneCta.tel}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F15A3B]/15 border border-[#F15A3B]/40 font-mono-tech text-[11px] text-[#F15A3B] hover:bg-[#F15A3B] hover:text-[#F2EFE7] transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{m.phoneCta.label}</span>
                      </a>
                    )}
                    {m.cta && (
                      <Link
                        href={m.cta.link}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#F15A3B] hover:underline"
                      >
                        {m.cta.text} <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                )}
                {m.suggestions && m.sender === 'bot' && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => sendMessage(s)}
                        className="px-2.5 py-1 rounded-full border border-white/15 text-[11px] text-[#F2EFE7]/80 hover:border-[#F15A3B] hover:text-[#F2EFE7] transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start">
                <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#202120] text-[#9E9B93] border border-white/10 font-mono-tech text-[11px]">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-white/12 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, stack, timelines..."
              className="flex-1 bg-[#202120] border border-white/15 rounded-full px-3.5 py-2 text-xs text-[#F2EFE7] placeholder:text-[#9E9B93] focus:outline-none focus:border-[#F15A3B]"
            />
            <button
              type="submit"
              disabled={isLoading}
              aria-label="Send message"
              className="w-8 h-8 rounded-full bg-[#F15A3B] text-[#F2EFE7] flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Studio Concierge"
        className="flex items-center gap-2 bg-[#171817] text-[#F2EFE7] border border-white/15 rounded-full px-4 py-2.5 shadow-lg hover:bg-[#F15A3B] hover:border-[#F15A3B] transition-colors"
      >
        <MessageSquare className="w-4 h-4" />
        <span className="font-display text-xs font-medium">Ask Studio</span>
      </button>
    </div>
  );
}
