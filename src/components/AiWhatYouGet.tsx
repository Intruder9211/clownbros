'use client';

import { useEffect, useRef, useState } from 'react';

interface IncludeItem {
  title: string;
  desc: string;
}

interface AiWhatYouGetProps {
  slug: string;
  title: string;
  includes: IncludeItem[];
  goodFor: string[];
  stack: string[];
}

const UNIFORM_SPANS = ['lg:col-span-4', 'lg:col-span-8', 'lg:col-span-8', 'lg:col-span-4'];
const UNIFORM_DARK = [1, 3];

const SLUG_LAYOUTS: Record<
  string,
  { spans: string[]; darkIndices: number[]; patternOrder: ('dots' | 'grid' | 'diagonal' | 'rings')[] }
> = {
  'ai-chatbots': {
    spans: UNIFORM_SPANS,
    darkIndices: UNIFORM_DARK,
    patternOrder: ['dots', 'grid', 'diagonal', 'rings'],
  },
  'ai-data-copilot': {
    spans: UNIFORM_SPANS,
    darkIndices: UNIFORM_DARK,
    patternOrder: ['grid', 'diagonal', 'rings', 'dots'],
  },
  'ai-agents': {
    spans: UNIFORM_SPANS,
    darkIndices: UNIFORM_DARK,
    patternOrder: ['diagonal', 'rings', 'dots', 'grid'],
  },
  'rag-systems': {
    spans: UNIFORM_SPANS,
    darkIndices: UNIFORM_DARK,
    patternOrder: ['rings', 'dots', 'grid', 'diagonal'],
  },
  'on-premise-ai': {
    spans: UNIFORM_SPANS,
    darkIndices: UNIFORM_DARK,
    patternOrder: ['dots', 'rings', 'grid', 'diagonal'],
  },
};

function CardBgPattern({
  pattern,
  uid,
  dark,
}: {
  pattern: 'dots' | 'grid' | 'diagonal' | 'rings';
  uid: string;
  dark: boolean;
}) {
  const stroke = dark ? 'rgba(242, 239, 231, 0.14)' : 'rgba(23, 23, 23, 0.1)';
  const accent = 'rgba(255, 59, 0, 0.22)';

  if (pattern === 'dots') {
    return (
      <svg aria-hidden="true" viewBox="0 0 400 240" className="pointer-events-none absolute inset-0 w-full h-full opacity-50">
        <defs>
          <pattern id={`p-dots-${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1.2" fill={stroke} />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#p-dots-${uid})`} />
      </svg>
    );
  }
  if (pattern === 'grid') {
    return (
      <svg aria-hidden="true" viewBox="0 0 400 240" className="pointer-events-none absolute inset-0 w-full h-full opacity-50">
        <defs>
          <pattern id={`p-grid-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={stroke} strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#p-grid-${uid})`} />
      </svg>
    );
  }
  if (pattern === 'diagonal') {
    return (
      <svg aria-hidden="true" viewBox="0 0 400 240" className="pointer-events-none absolute inset-0 w-full h-full opacity-50">
        <defs>
          <pattern id={`p-diag-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="22" stroke={stroke} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#p-diag-${uid})`} />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 400 240" className="pointer-events-none absolute inset-0 w-full h-full opacity-50">
      <circle cx="320" cy="120" r="45" fill="none" stroke={accent} strokeWidth="1" />
      <circle cx="320" cy="120" r="85" fill="none" stroke={stroke} strokeWidth="0.9" />
      <circle cx="320" cy="120" r="125" fill="none" stroke={stroke} strokeWidth="0.8" />
    </svg>
  );
}

function MiniVisual({ slug, index, dark }: { slug: string; index: number; dark: boolean }) {
  const border = dark ? 'border-white/15' : 'border-black/10';
  const surface = dark ? 'bg-white/[0.06]' : 'bg-white/80';
  const textMain = dark ? 'text-[#F2EFE7]' : 'text-[#18181B]';
  const textMuted = dark ? 'text-[#F2EFE7]/75' : 'text-[#52525B]';
  const bubbleUser = dark ? 'bg-white/15 text-[#F2EFE7]' : 'bg-black/8 text-[#18181B]';
  const bubbleBot = dark ? 'bg-[#FF3B00]/15 text-[#F2EFE7]' : 'bg-[#FF3B00]/10 text-[#18181B]';

  if (slug === 'ai-data-copilot') {
    if (index === 0) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2.5 text-[11px] ${textMain}`}>
          <div className={`flex items-center justify-between pb-1.5 border-b ${border}`}>
            <span className="font-mono-tech text-[10px] text-[#FF3B00]">Query: &ldquo;Q4 revenue by region&rdquo;</span>
            <span className={`font-mono-tech text-[9px] ${textMuted}`}>0.4s</span>
          </div>
          <div className="flex items-end gap-2 h-14 pt-1">
            {[
              ['North', 45],
              ['West', 78],
              ['South', 60],
              ['East', 95],
              ['Export', 70],
            ].map(([lbl, h]) => (
              <div key={String(lbl)} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full rounded-t bg-[#FF3B00]/80" style={{ height: `${h}%` }} />
                <span className={`font-mono-tech text-[8px] ${textMuted}`}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#FF3B00]/15 text-[#FF3B00] font-mono-tech text-[10px]">Postgres / Sheets</span>
            <span className="h-[2px] flex-1 bg-[#FF3B00]/40" />
            <span className={`px-2.5 py-1 rounded-lg border ${border} font-mono-tech text-[10px]`}>Live Sync</span>
          </div>
          <div className={`grid grid-cols-3 gap-2 pt-1 font-mono-tech text-[9px] ${textMuted}`}>
            <div className={`rounded-lg border ${border} p-2`}>Orders: 1,420</div>
            <div className={`rounded-lg border ${border} p-2`}>AOV: ₹4,850</div>
            <div className={`rounded-lg border ${border} p-2`}>Margin: 32%</div>
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex justify-between font-mono-tech text-[10px]">
            <span className={textMuted}>Daily 09:00 AM</span>
            <span className="text-[#FF3B00]">PDF + Slack</span>
          </div>
          <div className={`rounded-xl border ${border} p-2.5 flex items-center justify-between`}>
            <span>Weekly Sales Digest</span>
            <span className="font-mono-tech text-[10px] text-[#22C55E]">Sent ✓</span>
          </div>
        </div>
      );
    }
    return (
      <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
        {[
          ['Finance Team', 'Full Ledger'],
          ['Sales Reps', 'Pipeline Only'],
        ].map(([role, scope]) => (
          <div key={role} className={`flex items-center justify-between pb-1.5 border-b ${border} last:border-b-0 last:pb-0`}>
            <span className="font-medium">{role}</span>
            <span className="font-mono-tech text-[10px] text-[#FF3B00]">{scope}</span>
          </div>
        ))}
      </div>
    );
  }

  if (slug === 'ai-agents') {
    if (index === 0) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2.5 text-[11px] ${textMain}`}>
          <div className="flex items-center justify-between gap-2">
            {['1. Plan', '2. Tool Call', '3. Done'].map((step, i) => (
              <span key={step} className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] ${i === 2 ? 'bg-[#FF3B00] text-white' : bubbleUser}`}>
                {step}
              </span>
            ))}
          </div>
          <div className={`rounded-xl border ${border} p-2.5 font-mono-tech text-[10px] ${textMuted}`}>
            Parsed invoice #1042 → Updated CRM → Drafted reply
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex items-center justify-between font-mono-tech text-[10px]">
            <span className="text-[#FF3B00]">POST /api/webhook</span>
            <span className="text-[#22C55E]">200 OK</span>
          </div>
          <div className={`rounded-xl border ${border} p-2 font-mono-tech text-[10px] ${textMuted}`}>
            Connected: Gmail, Notion, HubSpot, WhatsApp
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 flex items-center justify-between gap-3 text-[11px] ${textMain}`}>
          <div>
            <div className="font-medium">Send ₹45,000 Quote?</div>
            <div className={`text-[10px] ${textMuted}`}>Waiting for manager approval</div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FF3B00] text-white font-mono-tech text-[10px] shrink-0">Approve ✓</span>
        </div>
      );
    }
    return (
      <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-1.5 text-[11px] ${textMain}`}>
        <div className="flex justify-between font-mono-tech text-[10px]">
          <span className="text-[#FF3B00]">Audit Log</span>
          <span className={textMuted}>142 runs today</span>
        </div>
        <div className={textMuted}>Zero silent failures • Auto-retry enabled</div>
      </div>
    );
  }

  if (slug === 'rag-systems') {
    if (index === 0) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex flex-wrap gap-1.5">
            {['HR_Policy.pdf', 'Pricing_2026.docx', 'SOP_Manual.md'].map((doc) => (
              <span key={doc} className={`px-2 py-0.5 rounded border ${border} font-mono-tech text-[9px]`}>
                {doc}
              </span>
            ))}
          </div>
          <div className={`rounded-xl border border-[#FF3B00]/30 ${bubbleBot} p-2 text-[10px]`}>
            Matched 3 relevant sections in 180ms
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div>&ldquo;Refunds are processed within 5 business days for annual plans.&rdquo;</div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border border-[#FF3B00]/40 text-[#FF3B00] font-mono-tech text-[9px]">
              Source: Terms_v4.pdf • Page 14
            </span>
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 flex items-center justify-between gap-3 text-[11px] ${textMain}`}>
          <div>
            <div className="font-medium">Pricing_2026.pdf updated</div>
            <div className={`text-[10px] ${textMuted}`}>Re-indexed automatically in 4s</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/15 text-[#22C55E] font-mono-tech text-[10px]">Synced ✓</span>
        </div>
      );
    }
    return (
      <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-1.5 text-[11px] ${textMain}`}>
        <div className="flex justify-between font-mono-tech text-[10px]">
          <span>Legal Docs</span>
          <span className="text-[#FF3B00]">Admins Only</span>
        </div>
        <div className={`text-[10px] ${textMuted}`}>Role-based document filtering active</div>
      </div>
    );
  }

  if (slug === 'on-premise-ai') {
    if (index === 0) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex justify-between font-mono-tech text-[10px]">
            <span className="text-[#FF3B00]">LOCAL NODE #01</span>
            <span className="text-[#22C55E]">0 External Calls</span>
          </div>
          <div className={textMuted}>Data stays 100% inside your server</div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex justify-between font-mono-tech text-[10px]">
            <span>VPC Firewall</span>
            <span className="text-[#FF3B00]">TLS 1.3 + AES-256</span>
          </div>
          <div className={textMuted}>Air-gapped inference • No third-party training</div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2 text-[11px] ${textMain}`}>
          <div className="flex justify-between font-mono-tech text-[10px]">
            <span>SSO / RBAC</span>
            <span className="text-[#22C55E]">Active</span>
          </div>
          <div className={textMuted}>Full prompt &amp; response audit trail</div>
        </div>
      );
    }
    return (
      <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 flex items-center justify-between gap-3 text-[11px] ${textMain}`}>
        <div>
          <div className="font-mono-tech text-[10px] text-[#FF3B00]">PRIVATE VPC • ON-PREM GPU</div>
          <div className={`text-[11px] mt-0.5 ${textMuted}`}>Open-weights LLM deployed on your own hardware</div>
        </div>
        <span className="px-3 py-1 rounded-lg border border-[#FF3B00]/40 font-mono-tech text-[10px] shrink-0">
          100% Private
        </span>
      </div>
    );
  }

  if (slug === 'ai-chatbots') {
    if (index === 0) {
      // 01 Website chatbot: full chat window with realistic sample conversation
      return (
        <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 space-y-2.5 text-[11px] ${textMain}`}>
          <div className={`flex items-center justify-between pb-2 border-b ${border}`}>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF3B00]/20 border border-[#FF3B00]/50 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              </span>
              <span className="font-display font-medium text-xs">Studio Assistant</span>
            </div>
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#22C55E]">Online</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-end">
              <div className={`rounded-xl rounded-tr-sm px-3 py-1.5 ${bubbleUser} max-w-[85%]`}>
                What&apos;s the turnaround for a custom site?
              </div>
            </div>
            <div className={`ai-reply rounded-xl rounded-tl-sm border border-[#FF3B00]/30 ${bubbleBot} px-3 py-1.5 max-w-[88%]`}>
              Most websites launch in 2–4 weeks with full CMS &amp; SEO.
            </div>
            <div className="flex justify-end">
              <div className={`rounded-xl rounded-tr-sm px-3 py-1.5 ${bubbleUser} max-w-[80%]`}>
                Do you connect WhatsApp?
              </div>
            </div>
            <div className={`ai-reply rounded-xl rounded-tl-sm border border-[#FF3B00]/30 ${bubbleBot} px-3 py-1.5 max-w-[85%]`}>
              Yes — instant lead alerts &amp; CRM sync included.
            </div>
            <div className="flex items-center gap-1.5 px-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B00] ai-dot-1" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B00] ai-dot-2" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B00] ai-dot-3" />
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {['Pricing', 'Timeline', 'Book Call'].map((chip) => (
              <span key={chip} className={`px-2.5 py-1 rounded-full border ${border} text-[10px] font-mono-tech ${textMuted}`}>
                {chip}
              </span>
            ))}
          </div>
          <div className={`flex items-center justify-between gap-2 rounded-xl border ${border} px-3 py-1.5`}>
            <span className={`text-[11px] ${textMuted}`}>Ask a question...</span>
            <span className="w-6 h-5 rounded-lg bg-[#FF3B00] flex items-center justify-center text-white text-[10px]">
              ↑
            </span>
          </div>
        </div>
      );
    }

    if (index === 1) {
      // 02 In-app assistant: real app screen with readable labels
      return (
        <div className={`relative w-full rounded-2xl border ${border} ${surface} p-3 space-y-2.5 text-[10px] ${textMain}`}>
          <div className={`flex items-center justify-between pb-2 border-b ${border}`}>
            <span className="font-mono-tech uppercase tracking-wider opacity-60">App Workspace</span>
            <span className="font-mono-tech text-[#FF3B00]">Guide Active</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 items-stretch">
            <div className={`col-span-3 rounded-xl border ${border} p-2 space-y-1.5 font-mono-tech text-[9px] ${textMuted}`}>
              <div className={textMain}>Overview</div>
              <div>Orders</div>
              <div>Settings</div>
            </div>
            <div className="col-span-5 space-y-2">
              <div className={`rounded-xl border ${border} p-2.5 space-y-1`}>
                <div className="font-medium text-[11px]">Publish Project</div>
                <div className={textMuted}>Ready to deploy to live domain.</div>
              </div>
              <div className="relative flex items-center justify-end pt-2">
                <div className="ai-tooltip absolute -top-4 right-0 rounded-lg bg-[#FF3B00] text-white px-2 py-0.5 text-[9px] font-mono-tech shadow">
                  Tap here
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-[#FF3B00] text-white font-medium text-[10px]">
                  Go Live
                </span>
              </div>
            </div>
            <div className={`col-span-4 rounded-xl border border-[#FF3B00]/35 ${bubbleBot} p-2.5 flex flex-col justify-between gap-2`}>
              <span className="font-mono-tech text-[9px] text-[#FF3B00] uppercase">Assistant</span>
              <div className="text-[10px] leading-snug">Click &ldquo;Go Live&rdquo; to publish your changes.</div>
            </div>
          </div>
        </div>
      );
    }

    if (index === 2) {
      // 03 Lead capture: real sample fields -> "New lead" notification
      return (
        <div className={`w-full space-y-2.5 text-[11px] ${textMain}`}>
          <div className={`w-full rounded-2xl border ${border} ${surface} p-3 space-y-2`}>
            {[
              ['Name', 'Aarav Sharma'],
              ['Number', '+91 98765 43210'],
              ['Requirement', 'Custom AI Chatbot + CRM'],
            ].map(([label, val]) => (
              <div key={label} className={`flex items-center justify-between gap-3 pb-1.5 border-b ${border} last:border-b-0 last:pb-0`}>
                <span className={`font-mono-tech text-[9px] uppercase tracking-wider ${textMuted} w-20 shrink-0`}>
                  {label}
                </span>
                <span className="font-medium truncate">{val}</span>
              </div>
            ))}
            <div className="pt-1 flex justify-end">
              <span className="ai-sent-chip inline-flex items-center rounded-full bg-[#FF3B00] text-white px-3 py-0.5 text-[10px] font-mono-tech">
                Sent ✓
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center text-xs text-[#FF3B00] font-mono-tech">↓</div>
          <div className={`w-full rounded-xl border border-[#FF3B00]/35 ${bubbleBot} px-3 py-2 flex items-center justify-between gap-2`}>
            <span className="font-mono-tech text-[10px] font-semibold text-[#FF3B00]">New lead</span>
            <span className="text-[11px] truncate">Aarav Sharma — Custom AI Chatbot</span>
          </div>
        </div>
      );
    }

    // 04 Human handover: readable flow
    return (
      <div className={`w-full rounded-2xl border ${border} ${surface} p-3.5 flex items-center justify-between gap-2 text-[10px] ${textMain}`}>
        <div className={`rounded-xl border ${border} px-2.5 py-2 max-w-[90px] shrink-0`}>
          &ldquo;Need custom pricing&rdquo;
        </div>
        <span className="opacity-40">→</span>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className={`w-9 h-9 rounded-full border ${border} ${surface} flex items-center justify-center font-mono-tech font-semibold`}>
            AI
          </div>
          <span className={`font-mono-tech text-[8px] ${textMuted}`}>Not sure</span>
        </div>
        <div className={`relative flex-1 h-[2px] ${dark ? 'bg-white/20' : 'bg-black/15'} rounded-full min-w-[20px]`}>
          <span className="ai-travel-dot absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#FF3B00] shadow-[0_0_8px_rgba(255,59,0,0.7)]" />
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-9 h-9 rounded-full border border-[#FF3B00]/40 bg-[#FF3B00]/15 text-[#FF3B00] flex items-center justify-center font-mono-tech font-semibold">
            Team
          </div>
        </div>
        <span className="opacity-40">→</span>
        <div className={`rounded-xl border border-[#FF3B00]/30 ${bubbleBot} px-2.5 py-2 max-w-[90px] shrink-0`}>
          &ldquo;Hi! Let&apos;s scope this.&rdquo;
        </div>
      </div>
    );
  }
}

export default function AiWhatYouGet({ slug, title, includes, goodFor, stack }: AiWhatYouGetProps) {
  const layout = SLUG_LAYOUTS[slug] ?? SLUG_LAYOUTS['ai-chatbots'];
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: 'var(--bg-s1)' }}
      className="text-[var(--text-ink)] py-16 sm:py-24"
    >
      <style>{`
        .ai-bento-card {
          position: relative;
          overflow: hidden;
        }
        .ai-bento-card::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 400ms ease-out;
          background: radial-gradient(
            260px circle at var(--mx, 50%) var(--my, 50%),
            rgba(255, 59, 0, 0.11),
            transparent 70%
          );
        }
        .ai-bento-card:hover::before,
        .ai-bento-card:focus-within::before {
          opacity: 1;
        }
        .ai-bento-card:hover .ai-dot-1,
        .ai-bento-card:focus-within .ai-dot-1 { animation: ai-bounce 0.6s ease 0s 1; }
        .ai-bento-card:hover .ai-dot-2,
        .ai-bento-card:focus-within .ai-dot-2 { animation: ai-bounce 0.6s ease 0.12s 1; }
        .ai-bento-card:hover .ai-dot-3,
        .ai-bento-card:focus-within .ai-dot-3 { animation: ai-bounce 0.6s ease 0.24s 1; }
        .ai-bento-card:hover .ai-reply,
        .ai-bento-card:focus-within .ai-reply { animation: ai-fade-up 0.45s ease-out 0.2s both; }
        .ai-bento-card:hover .ai-tooltip,
        .ai-bento-card:focus-within .ai-tooltip { animation: ai-fade-up 0.4s ease-out both; }
        .ai-bento-card:hover .ai-fill-1,
        .ai-bento-card:focus-within .ai-fill-1 { animation: ai-fill 0.35s ease-out 0.05s both; }
        .ai-bento-card:hover .ai-fill-2,
        .ai-bento-card:focus-within .ai-fill-2 { animation: ai-fill 0.35s ease-out 0.2s both; }
        .ai-bento-card:hover .ai-fill-3,
        .ai-bento-card:focus-within .ai-fill-3 { animation: ai-fill 0.35s ease-out 0.35s both; }
        .ai-bento-card:hover .ai-sent-chip,
        .ai-bento-card:focus-within .ai-sent-chip { animation: ai-fade-up 0.35s ease-out 0.5s both; }
        .ai-travel-dot { left: calc(100% - 10px); }
        .ai-bento-card:hover .ai-travel-dot,
        .ai-bento-card:focus-within .ai-travel-dot { animation: ai-travel 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1; }
        @keyframes ai-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes ai-fade-up { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ai-fill { from { width: 0%; } to { width: 100%; } }
        @keyframes ai-travel { from { left: 0px; } to { left: calc(100% - 10px); } }
        @media (prefers-reduced-motion: reduce) {
          .ai-bento-card, .ai-bento-card *, .ai-good-row, .ai-stack-pill {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="studio-container">
        <div
          className={`transition-all duration-500 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-2">
            What You Get
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-8">{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {includes.map((item, idx) => {
            const isDark = layout.darkIndices.includes(idx);
            const spanClass = layout.spans[idx] ?? 'lg:col-span-6';
            const pattern = layout.patternOrder[idx % 4] ?? 'dots';

            return (
              <article
                key={item.title}
                tabIndex={0}
                onMouseMove={handleMouseMove}
                style={{ transitionDelay: inView ? `${idx * 80}ms` : '0ms' }}
                className={`ai-bento-card ${spanClass} min-h-[380px] rounded-[24px] p-7 border transition-all duration-[400ms] ease-out flex flex-col justify-between gap-5 focus:outline-none hover:-translate-y-1.5 hover:shadow-xl hover:border-[#FF3B00]/40 focus-within:-translate-y-1.5 focus-within:border-[#FF3B00]/40 ${
                  isDark
                    ? 'bg-[#171717] text-[#F2EFE7] border-white/10'
                    : 'bg-[var(--bg-s2)] text-[var(--text-ink)] border-[var(--border-hairline)]'
                } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              >
                <CardBgPattern pattern={pattern} uid={`${slug}-${idx}`} dark={isDark} />
                <div className="relative z-10">
                  <span
                    className={`font-mono-tech text-xs tracking-widest ${
                      isDark ? 'text-[#F2EFE7]/50' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="relative z-10 flex-1 w-full flex items-center justify-center">
                  <MiniVisual slug={slug} index={idx % 4} dark={isDark} />
                </div>

                <div className="relative z-10 pt-1">
                  <h3 className="font-display text-lg sm:text-xl font-semibold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm sm:text-base leading-relaxed ${
                      isDark ? 'text-[#F2EFE7]/75' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">Good for</h2>
            <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {goodFor.map((item) => (
                <li
                  key={item}
                  className="ai-good-row group flex items-center gap-3 py-3.5 text-sm sm:text-base transition-transform duration-300 ease-out hover:translate-x-1.5"
                >
                  <span className="w-5 h-5 rounded-full border border-[#FF3B00]/40 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#FF3B00] group-hover:border-[#FF3B00]">
                    <svg
                      viewBox="0 0 16 16"
                      className="w-3 h-3 text-[#FF3B00] group-hover:text-white transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3.5 8.5l3 3 6-6" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">What we work with</h2>
            <div className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="ai-stack-pill px-3.5 py-2 rounded-full bg-[var(--bg-s2)] border border-[var(--border-hairline)] font-mono-tech text-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#171717] hover:text-[#F2EFE7] hover:border-[#171717]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
