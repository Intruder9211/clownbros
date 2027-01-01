'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageSquare,
  X,
  ArrowUp,
  ArrowUpRight,
  Phone,
  Mail,
  Mic,
  Square,
  RotateCcw,
  Check,
  Sparkles,
  Globe,
  Smartphone,
  Bot,
  IndianRupee,
} from 'lucide-react';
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
      "Hey! Welcome to ClownBros. Ask me about what we build, our past work, pricing or timelines.",
    suggestions: ['Services', 'Our Work', 'Timelines', 'Start a Project'],
  },
  {
    keywords: ['web', 'next', 'react', 'frontend', 'ecommerce', 'site'],
    answer:
      'We build fast business websites, online stores, and custom web apps or SaaS products, using Next.js, WordPress, Shopify or whatever fits best. Hosting and launch included.',
    suggestions: ['AI & Automation', 'Pricing & Timelines', 'Start a Project'],
    cta: { text: 'Web Development', link: '/services/web-development' },
  },
  {
    keywords: ['mobile', 'app', 'ios', 'android', 'flutter'],
    answer:
      'We build one app that works on both iPhone and Android using React Native, so you pay once instead of twice.',
    cta: { text: 'Mobile Apps', link: '/services/mobile-apps' },
  },
  {
    keywords: ['ai', 'llm', 'agent', 'rag', 'automation', 'chatbot', 'copilot', 'workflow', 'premise', 'fine-tun'],
    answer:
      'We build 24/7 chat assistants for your website or app, tools that let you ask your business data questions in plain words, AI that handles repetitive work, AI that answers from your own documents, and private AI that runs on your own servers.',
    cta: { text: 'AI & Automation', link: '/services/ai-solutions' },
  },
  {
    keywords: ['product', 'work', 'portfolio', 'client', 'project', 'case'],
    answer:
      'We have built websites for businesses in travel, manufacturing and printing, including AST Solutions, Shri KD Tour & Travels, Authgrow Herbals, KD Tempo Travels and Durga Enterprises.',
    cta: { text: 'View Case Studies', link: '/case-studies' },
  },
  {
    keywords: ['price', 'cost', 'budget', 'quote', 'timeline', 'long'],
    answer:
      'Every project starts with a clear plan and a fixed price. Business websites usually take 2–6 weeks; web apps, SaaS or mobile apps 8–12 weeks. You own everything we build.',
    cta: { text: 'Start a Project Brief', link: '/contact' },
  },
  {
    keywords: ['capabilit', 'service', 'stack', 'build'],
    answer:
      'Websites and online stores, web apps and SaaS, iPhone and Android apps, design, AI chatbots and automations, and SEO to get you found on Google.',
    suggestions: ['Our Work', 'Timelines', 'Start a Project'],
    cta: { text: 'Explore All Services', link: '/services' },
  },
];

/** Quick-start cards on the welcome screen */
const STARTERS = [
  { icon: Globe, label: 'I need a website', prompt: 'I need a website for my business' },
  { icon: Smartphone, label: 'Build a mobile app', prompt: 'Can you build a mobile app?' },
  { icon: Bot, label: 'Automate with AI', prompt: 'How can AI automation help my business?' },
  { icon: IndianRupee, label: 'Pricing & timelines', prompt: 'How much does it cost and how long does it take?' },
];

/** "Thinking" steps shown while the answer is being prepared */
const THINK_STEPS = ['Reading your question', 'Checking ClownBros services', 'Writing a clear answer'];

const SOCIALS: { label: string; href: string; color: string; path: string; size?: string }[] = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/917303061282?text=Hello%20ClownBros%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    color: 'text-[#25D366]',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/clownbros/',
    color: 'text-[#0A66C2]',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@clownbros2',
    color: 'text-[#FF0000]',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    label: 'X',
    href: 'https://x.com/clownbros2',
    color: 'text-white',
    size: 'w-3.5 h-3.5',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/intruder9211/',
    color: 'text-white',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/clownbros',
    color: 'text-[#E4405F]',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  },
];

/* ------------------------------------------------------------------ */
/* Ambient pixel field: brand-coloured dots that glow toward the       */
/* cursor and scatter outward when a message is sent.                  */
/* ------------------------------------------------------------------ */

type PixelFieldHandle = { burst: () => void };

const PixelField = React.forwardRef<PixelFieldHandle, { active: boolean }>(function PixelField(
  { active },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<() => void>(() => {});

  React.useImperativeHandle(ref, () => ({ burst: () => burstRef.current() }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const GAP = 14;
    const COLORS = ['241,90,59', '49,84,217', '242,239,231'];
    let w = 0;
    let h = 0;
    let dots: { x: number; y: number; c: string; vx: number; vy: number; ox: number; oy: number }[] = [];
    const mouse = { x: -999, y: -999 };
    let raf = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const c = COLORS[(Math.random() * 10) | 0] ?? COLORS[2];
          dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0, c });
        }
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        // spring back home
        d.vx += (d.ox - d.x) * 0.04;
        d.vy += (d.oy - d.y) * 0.04;
        d.vx *= 0.86;
        d.vy *= 0.86;
        d.x += d.vx;
        d.y += d.vy;

        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        const glow = Math.max(0, 1 - dist / 90);
        const alpha = 0.06 + glow * 0.75;
        const size = 1.1 + glow * 1.6;
        ctx.fillStyle = `rgba(${d.c},${alpha})`;
        ctx.fillRect(d.x - size / 2, d.y - size / 2, size, size);
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    burstRef.current = () => {
      const cx = w / 2;
      const cy = h - 10;
      for (const d of dots) {
        const ang = Math.atan2(d.y - cy, d.x - cx);
        const force = 6 + Math.random() * 10;
        d.vx += Math.cos(ang) * force;
        d.vy += Math.sin(ang) * force;
      }
    };

    build();
    tick();
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', onMove);
    parent?.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(build);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      parent?.removeEventListener('pointermove', onMove);
      parent?.removeEventListener('pointerleave', onLeave);
      ro.disconnect();
      burstRef.current = () => {};
    };
  }, [active]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full" />;
});

/* ------------------------------------------------------------------ */
/* Minimal typing for the browser speech API (voice input)            */
/* ------------------------------------------------------------------ */
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechCtor = new () => SpeechRecognitionLike;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [thinkStep, setThinkStep] = useState(0);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamLen, setStreamLen] = useState(0);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [lastUserText, setLastUserText] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const msgCounterRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const pixelsRef = useRef<PixelFieldHandle>(null);
  const recogRef = useRef<SpeechRecognitionLike | null>(null);

  const isEmpty = messages.length === 0;
  const isBusy = isLoading || streamingId !== null;

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: SpeechCtor; webkitSpeechRecognition?: SpeechCtor };
    const id = requestAnimationFrame(() => setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition)));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen, isLoading, thinkStep, streamLen]);

  // Advance the "thinking" step cards while waiting
  useEffect(() => {
    if (!isLoading) return;
    const t = setInterval(() => setThinkStep((s) => Math.min(s + 1, THINK_STEPS.length - 1)), 900);
    return () => clearInterval(t);
  }, [isLoading]);

  // Reveal the latest bot answer word by word
  useEffect(() => {
    if (!streamingId) return;
    const msg = messages.find((m) => m.id === streamingId);
    if (!msg) return;
    if (streamLen >= msg.text.length) {
      const id = requestAnimationFrame(() => setStreamingId(null));
      return () => cancelAnimationFrame(id);
    }
    const t = setTimeout(() => {
      const next = msg.text.indexOf(' ', streamLen + 1);
      setStreamLen(next === -1 ? msg.text.length : next);
    }, 28);
    return () => clearTimeout(t);
  }, [streamingId, streamLen, messages]);

  // Auto-grow the textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  const pushBot = useCallback((m: Omit<Message, 'id' | 'sender'>) => {
    msgCounterRef.current += 1;
    const id = `b-${msgCounterRef.current}`;
    setMessages((prev) => [...prev, { id, sender: 'bot', ...m }]);
    setStreamLen(0);
    setStreamingId(id);
  }, []);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;

    msgCounterRef.current += 1;
    const userMsg: Message = { id: `u-${msgCounterRef.current}`, sender: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.sender === 'user' ? ('user' as const) : ('assistant' as const),
      content: m.text,
    }));

    pixelsRef.current?.burst();
    setMessages((prev) => [...prev, userMsg]);
    setLastUserText(trimmed);
    setInput('');
    setThinkStep(0);
    setIsLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: nextHistory }),
        signal: controller.signal,
      });

      const data = (await res.json()) as { success?: boolean; reply?: string; suggestCall?: boolean };

      if (res.ok && data.success && data.reply) {
        setIsLoading(false);
        pushBot({
          text: data.reply,
          cta: { text: 'Start a Project', link: '/contact' },
          phoneCta: data.suggestCall ? { label: 'Call 7303061282', tel: 'tel:7303061282' } : undefined,
        });
        return;
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setIsLoading(false);
        return;
      }
      // Fall back to local answers below
    } finally {
      abortRef.current = null;
    }

    setIsLoading(false);
    const lower = trimmed.toLowerCase();
    const match = RESPONSES.find((r) => r.keywords.some((k) => lower.includes(k)));
    pushBot({
      text:
        match?.answer ||
        'Good question! For anything specific, the quickest way is to call us at 7303061282 (+91 73030 61282) or share a few details and we’ll get back within 24 hours.',
      suggestions: match?.suggestions || ['Services', 'Our Work', 'Timelines'],
      cta: match?.cta || { text: 'Start a Project', link: '/contact' },
      phoneCta: match ? undefined : { label: 'Call 7303061282', tel: 'tel:7303061282' },
    });
  };

  const stop = () => {
    if (isLoading) abortRef.current?.abort();
    if (streamingId) {
      const msg = messages.find((m) => m.id === streamingId);
      if (msg) setStreamLen(msg.text.length);
      setStreamingId(null);
    }
  };

  const retry = () => {
    if (!lastUserText || isBusy) return;
    // Drop the last bot answer, then ask again
    setMessages((prev) => {
      const lastUserIdx = prev.map((m) => m.sender).lastIndexOf('user');
      return lastUserIdx >= 0 ? prev.slice(0, lastUserIdx) : prev;
    });
    void sendMessage(lastUserText);
  };

  const toggleVoice = () => {
    const w = window as unknown as { SpeechRecognition?: SpeechCtor; webkitSpeechRecognition?: SpeechCtor };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    if (listening) {
      recogRef.current?.stop();
      return;
    }
    const recog = new Ctor();
    recog.lang = 'en-IN';
    recog.interimResults = true;
    recog.onresult = (e) => {
      let text = '';
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
      setInput(text);
    };
    recog.onend = () => setListening(false);
    recog.onerror = () => setListening(false);
    recogRef.current = recog;
    setListening(true);
    recog.start();
  };

  const lastBotId = [...messages].reverse().find((m) => m.sender === 'bot')?.id;

  return (
    <div className="fixed bottom-[86px] md:bottom-5 right-4 md:right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask ClownBros"
          className="chatbox-enter relative mb-3 w-[calc(100vw-32px)] max-w-[380px] h-[min(560px,calc(100dvh-180px))] bg-[#141514] text-[#F2EFE7] border border-white/12 rounded-[26px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col"
        >
          {/* Ambient glow + pixel field */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 w-64 h-64 rounded-full bg-[#F15A3B]/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 w-64 h-64 rounded-full bg-[#3154D9]/20 blur-3xl" />
          <PixelField ref={pixelsRef} active={isOpen} />

          {/* Header */}
          <div className="relative z-10 px-4 py-3 border-b border-white/10 flex items-center justify-between bg-[#141514]/60 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-[#F15A3B] to-[#3154D9] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#141514]" />
              </div>
              <div>
                <div className="font-display text-sm font-semibold leading-tight">Ask ClownBros</div>
                <div className="font-mono-tech text-[10px] text-[#9E9B93]">Usually replies instantly</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#F2EFE7]/70 hover:text-[#F2EFE7] hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile-only social strip */}
          <div
            aria-label="ClownBros Social Links"
            className="md:hidden relative z-10 px-4 py-2 border-b border-white/10 bg-[#1B1C1B]/80 flex items-center justify-between gap-2"
          >
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`${s.color} hover:scale-110 transition-transform p-1`}
              >
                <svg viewBox="0 0 24 24" className={`${s.size ?? 'w-4 h-4'} fill-current`} aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
            <a href="mailto:singhmohit101103@gmail.com" aria-label="Email ClownBros" className="text-[#F15A3B] hover:scale-110 transition-transform p-1">
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Conversation */}
          <div data-lenis-prevent className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-4 text-[13px]">
            {isEmpty && (
              <div className="chat-fade-up pt-4">
                <div className="font-display text-2xl font-semibold leading-tight">
                  Hey there 👋
                  <br />
                  <span className="text-[#F2EFE7]/60">What can we build for you?</span>
                </div>
                <p className="mt-2 text-xs text-[#9E9B93] leading-relaxed">
                  Ask about websites, apps, AI, pricing or anything else. Pick one to start:
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {STARTERS.map(({ icon: Icon, label, prompt }, i) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      style={{ animationDelay: `${120 + i * 60}ms` }}
                      className="chat-fade-up group text-left p-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#F15A3B]/60 hover:bg-white/[0.07] transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#F15A3B] mb-2 group-hover:scale-110 transition-transform" />
                      <span className="block text-xs font-medium leading-snug">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => {
              const isUser = m.sender === 'user';
              const isStreaming = m.id === streamingId;
              const shown = isStreaming ? m.text.slice(0, streamLen) : m.text;
              return (
                <div key={m.id} className={`chat-fade-up flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  {!isUser && (
                    <span className="mb-1 ml-1 font-mono-tech text-[10px] text-[#9E9B93]">ClownBros</span>
                  )}
                  <div
                    className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#F15A3B] text-white rounded-br-md shadow-[0_8px_24px_-10px_rgba(241,90,59,0.7)]'
                        : 'bg-white/[0.06] text-[#F2EFE7] border border-white/10 rounded-bl-md backdrop-blur-sm'
                    }`}
                  >
                    {shown}
                    {isStreaming && <span className="inline-block w-1.5 h-3.5 ml-0.5 align-[-2px] bg-[#F15A3B] animate-pulse" />}
                  </div>

                  {!isUser && !isStreaming && (m.cta || m.phoneCta) && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {m.phoneCta && (
                        <a
                          href={m.phoneCta.tel}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F15A3B]/15 border border-[#F15A3B]/40 font-mono-tech text-[11px] text-[#F15A3B] hover:bg-[#F15A3B] hover:text-white transition-colors"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{m.phoneCta.label}</span>
                        </a>
                      )}
                      {m.cta && (
                        <Link
                          href={m.cta.link}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/12 font-mono-tech text-[11px] text-[#F2EFE7]/85 hover:border-[#F15A3B] hover:text-white transition-colors"
                        >
                          {m.cta.text} <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      )}
                      {m.id === lastBotId && lastUserText && (
                        <button
                          type="button"
                          onClick={retry}
                          aria-label="Ask again"
                          title="Ask again"
                          className="w-6 h-6 rounded-full border border-white/12 flex items-center justify-center text-[#9E9B93] hover:text-white hover:border-white/30 transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}

                  {!isUser && !isStreaming && m.suggestions && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => sendMessage(s)}
                          className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/12 text-[11px] text-[#F2EFE7]/80 hover:border-[#F15A3B] hover:text-white transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Thinking steps */}
            {isLoading && (
              <div className="chat-fade-up max-w-[86%] p-3 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9B93]">Working on it</span>
                  <div className="flex gap-1" aria-hidden="true">
                    {THINK_STEPS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i <= thinkStep ? 'w-4 bg-[#F15A3B]' : 'w-1.5 bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {THINK_STEPS.map((step, i) => (
                    <li
                      key={step}
                      className={`flex items-center gap-2 text-xs transition-opacity duration-300 ${
                        i <= thinkStep ? 'opacity-100' : 'opacity-35'
                      }`}
                    >
                      {i < thinkStep ? (
                        <span className="w-4 h-4 rounded-full bg-emerald-400/15 text-emerald-400 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      ) : i === thinkStep ? (
                        <span className="w-4 h-4 rounded-full border-2 border-[#F15A3B] border-t-transparent animate-spin" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-white/20" />
                      )}
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (isBusy) stop();
              else void sendMessage(input);
            }}
            className="relative z-10 p-3 border-t border-white/10 bg-[#141514]/70 backdrop-blur-md"
          >
            <div
              className={`flex items-end gap-1.5 p-1.5 pl-3.5 rounded-[20px] bg-white/[0.05] border transition-colors ${
                listening ? 'border-[#F15A3B]' : 'border-white/12 focus-within:border-[#F15A3B]/70'
              }`}
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    if (!isBusy) void sendMessage(input);
                  }
                }}
                placeholder={listening ? 'Listening…' : 'Ask anything about your project…'}
                aria-label="Message"
                className="flex-1 resize-none bg-transparent py-1.5 text-[13px] leading-snug text-[#F2EFE7] placeholder:text-[#9E9B93] focus:outline-none max-h-28"
              />
              {speechSupported && !isBusy && (
                <button
                  type="button"
                  onClick={toggleVoice}
                  aria-label={listening ? 'Stop voice input' : 'Speak your message'}
                  aria-pressed={listening}
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors ${
                    listening ? 'bg-[#F15A3B]/20 text-[#F15A3B] animate-pulse' : 'text-[#9E9B93] hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                disabled={!isBusy && !input.trim()}
                aria-label={isBusy ? 'Stop' : 'Send message'}
                className="w-8 h-8 shrink-0 rounded-full bg-[#F15A3B] text-white flex items-center justify-center hover:brightness-110 active:scale-95 transition disabled:opacity-35 disabled:cursor-not-allowed"
              >
                {isBusy ? <Square className="w-3 h-3 fill-current" /> : <ArrowUp className="w-4 h-4" />}
              </button>
            </div>
            <p className="mt-1.5 text-center font-mono-tech text-[9px] text-[#9E9B93]/70">
              AI answers can be wrong. For quotes, call 7303061282.
            </p>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        className="group relative flex items-center gap-2 bg-[#171817] text-[#F2EFE7] border border-white/15 rounded-full pl-3 pr-4 py-2.5 shadow-lg hover:border-[#F15A3B] transition-colors overflow-hidden"
      >
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#F15A3B] to-[#3154D9] opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative flex w-6 h-6 items-center justify-center rounded-full bg-white/10">
          {isOpen ? <X className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
        </span>
        <span className="relative font-display text-xs font-medium">{isOpen ? 'Close' : 'Ask ClownBros'}</span>
      </button>
    </div>
  );
}
