'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, ArrowUpRight, Phone } from 'lucide-react';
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
