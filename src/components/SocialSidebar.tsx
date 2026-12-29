'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { Mail, MessageCircle, Share2, X } from 'lucide-react';

const CreatureCompanion = dynamic(() => import('./CreatureCompanion'), { ssr: false });

// 1280px is where the share button below appears (xl:block); without it the creature has no target
const CREATURE_QUERY =
  '(min-width: 1280px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const subscribeCreature = (onChange: () => void) => {
  const mq = window.matchMedia(CREATURE_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

const LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/917303061282?text=Hello%20ClownBros%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    renderIcon: () => <MessageCircle className="w-3.5 h-3.5" />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/clownbros/',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@clownbros2',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/clownbros2',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/intruder9211/',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/clownbros',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:singhmohit101103@gmail.com',
    renderIcon: () => <Mail className="w-3.5 h-3.5" />,
  },
];

export default function SocialSidebar() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const RADIUS = 96;
  const showCreature = useSyncExternalStore(
    subscribeCreature,
    () => window.matchMedia(CREATURE_QUERY).matches,
    () => false
  );

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <aside
        aria-label="Studio Social Links"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:block"
      >
        <div ref={wrapRef} className="relative w-14 h-14">
          {/* Soft half-ring the icons sit on */}
          <span
            aria-hidden="true"
            className={`social-radial-ring absolute left-1/2 top-1/2 rounded-full pointer-events-none ${open ? 'is-open' : ''}`}
            style={{ width: RADIUS * 2, height: RADIUS * 2 }}
          />

          {LINKS.map((item, i) => {
            // Fan out over the left half-circle (top → left → bottom), away from the screen edge
            const deg = -90 - (180 / (LINKS.length - 1)) * i;
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * RADIUS;
            const y = Math.sin(rad) * RADIUS;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.id === 'email' ? undefined : '_blank'}
                rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={item.label}
                tabIndex={open ? 0 : -1}
                aria-hidden={!open}
                style={{
                  transform: open
                    ? `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1)`
                    : 'translate(-50%, -50%) scale(0.3)',
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${i * 40}ms` : `${(LINKS.length - i) * 20}ms`,
                }}
                className={`social-radial-item absolute left-1/2 top-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#171817]/75 ${
                  open ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                {item.renderIcon()}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Hide social links' : 'Show social links'}
            className={`social-radial-core absolute inset-0 rounded-full flex items-center justify-center text-[#F2EFE7] ${open ? 'is-open' : ''}`}
          >
            <span className={`transition-transform duration-300 ${open ? 'rotate-90' : ''}`}>
              {open ? <X className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
            </span>
          </button>
        </div>
      </aside>
      {showCreature && <CreatureCompanion targetRef={wrapRef} paused={open} />}
    </>
  );
}
