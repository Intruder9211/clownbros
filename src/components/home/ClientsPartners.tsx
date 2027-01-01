'use client';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { PROJECT_SITES } from '@/lib/projectSites';

/* ---------------- Data ---------------- */

interface ClientCard {
  name: string;
  industry: string;
  logo: string;
  description: string;
  services: string[];
  link?: { label: string; href: string };
  /** Card paper colour, ink colour, inset-line colour, edge (thickness) colour. */
  theme: { paper: string; ink: string; line: string; edge: string };
  /** Logos with a white background sit on a plate on dark cards. */
  plate?: boolean;
}

const CLIENTS: ClientCard[] = [
  {
    name: 'Authgrow Herbals',
    industry: 'Herbal & veterinary formulations',
    logo: '/images/partners/authgrow-herbals.jpg',
    description: 'A product website that presents their herbal range clearly and makes enquiries easy.',
    services: ['Website design', 'Development'],
    link: { label: 'Visit Website', href: PROJECT_SITES.authgrow.url },
    theme: { paper: '#DDE8CF', ink: '#1F2A1A', line: 'rgba(31,42,26,.28)', edge: '#B9C9A6' },
  },
  {
    name: 'Shri KD Tour & Travels',
    industry: 'Car rental & passenger transport',
    logo: '/images/partners/shri-kd-tour.jpg',
    description: 'A booking-focused website so customers can find a ride and get in touch quickly.',
    services: ['Website design', 'Development'],
    link: { label: 'Visit Website', href: PROJECT_SITES.shriKd.url },
    theme: { paper: '#F7E9A8', ink: '#2B2511', line: 'rgba(43,37,17,.28)', edge: '#DCCB7E' },
  },
  {
    name: 'KD Tempo Travels',
    industry: 'Group coaches & fleet',
    logo: '/images/partners/kd-tempo-travels.png',
    description: 'An ongoing partnership supporting their group travel and fleet business.',
    services: ['Digital partnership'],
    theme: { paper: '#2A4BD7', ink: '#F4F2EA', line: 'rgba(244,242,234,.45)', edge: '#1A34A8' },
    plate: true,
  },
  {
    name: 'AST Solutions',
    industry: 'Travel & mobility systems',
    logo: '/images/partners/ast-solutions.jpg',
    description: 'A company website that explains their travel and mobility services in plain terms.',
    services: ['Website design', 'Development'],
    link: { label: 'Visit Website', href: PROJECT_SITES.astSolutions.url },
    theme: { paper: '#F8D6BC', ink: '#2E1D12', line: 'rgba(46,29,18,.28)', edge: '#E0B595' },
  },
  {
    name: 'Durga Enterprises',
    industry: 'Quality printing & commercial',
    logo: '/images/partners/durga-enterprises.png',
    description: 'A business website showing their printing work and services to new customers.',
    services: ['Website design', 'Development'],
    link: { label: 'Visit Website', href: PROJECT_SITES.durga.url },
    theme: { paper: '#DFD6F2', ink: '#221C33', line: 'rgba(34,28,51,.28)', edge: '#BDB0DD' },
  },
];

const N = CLIENTS.length;
const AUTOPLAY_MS = 3000;

/** Signed distance from the active card, wrapped to -2…2. */
const offsetOf = (i: number, active: number) => ((((i - active) % N) + N + 2) % N) - 2;

/* ---------------- Pieces ---------------- */

const Card = memo(function Card({
  client,
  index,
  offset,
  spread,
  flipped,
  onSelect,
}: {
  client: ClientCard;
  index: number;
  offset: number;
  spread: boolean;
  flipped: boolean;
  onSelect: (i: number) => void;
}) {
  const { theme } = client;
  const isActive = offset === 0;
  const abs = Math.abs(offset);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Before the entrance plays, every card sits stacked behind the centre one.
  const style = {
    '--d': spread ? offset : offset * 0.04,
    '--abs': spread ? abs : abs * 0.15, // small depth offset so stacked cards never z-fight
    zIndex: 10 - abs,
    transitionDelay: spread ? `${abs * 90}ms` : '0ms',
  } as React.CSSProperties;

  const onMove = (e: React.MouseEvent) => {
    const el = tiltRef.current;
    if (!el || !isActive || flipped || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
  };
  const onLeave = () => {
    tiltRef.current?.style.setProperty('--rx', '0deg');
    tiltRef.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="ccc-slot" style={style}>
      <span className="ccc-shadow" aria-hidden="true" />
      <div ref={tiltRef} className="ccc-tilt" onMouseMove={onMove} onMouseLeave={onLeave}>
        <button
          type="button"
          className="ccc-card"
          data-flipped={flipped}
          onClick={() => onSelect(index)}
          tabIndex={isActive ? 0 : -1}
          aria-label={
            isActive
              ? `${client.name}. ${flipped ? 'Showing details, press to flip back' : 'Press to see details'}`
              : `Show ${client.name}`
          }
          style={{ '--paper': theme.paper, '--ink': theme.ink, '--line': theme.line, '--edge': theme.edge } as React.CSSProperties}
        >
          {/* Front */}
          <span className="ccc-face">
            <span className="ccc-inset" />
            <span className="ccc-pattern" aria-hidden="true" />
            <span className="ccc-logo">
              <span className={client.plate ? 'ccc-plate' : 'ccc-bare'}>
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="(min-width: 1024px) 220px, 180px"
                  className="object-contain"
                  draggable={false}
                />
              </span>
            </span>
            <span className="ccc-industry font-mono-tech">{client.industry}</span>
            {isActive && <span className="ccc-shine" aria-hidden="true" />}
          </span>

          {/* Back */}
          <span className="ccc-face ccc-back">
            <span className="ccc-inset" />
            <RotateCcw className="relative self-end w-3.5 h-3.5" aria-hidden="true" />
            <span className="mt-5 block font-mono-tech text-[10px] uppercase tracking-[0.14em] opacity-70">{client.industry}</span>
            <span className="mt-1.5 block font-display text-[22px] font-semibold leading-tight tracking-tight">{client.name}</span>
            <span className="mt-3 block text-[13px] leading-relaxed opacity-85">{client.description}</span>
            <span className="ccc-divider mt-4" />
            <span className="mt-3 flex flex-wrap gap-1.5">
              {client.services.map((s) => (
                <span key={s} className="ccc-chip font-mono-tech">
                  {s}
                </span>
              ))}
            </span>
          </span>
        </button>

        {/* The link sits outside the button so it stays a real, separate control. */}
        {isActive && flipped && client.link && (
          <a
            href={client.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ccc-link"
            style={{ '--ink': theme.ink, '--paper': theme.paper } as React.CSSProperties}
          >
            {client.link.label} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
});

/* ---------------- Section ---------------- */

export default function ClientsPartners({
  sectionLabel = 'Clients & Partners',
  bgVar = 'var(--bg-s1)',
}: {
  sectionLabel?: string;
  bgVar?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(2);
  const [flipped, setFlipped] = useState(false);
  const [spread, setSpread] = useState(false);
  const paused = useRef(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const go = useCallback((dir: number) => {
    setFlipped(false);
    setActive((a) => (a + dir + N) % N);
  }, []);

  const select = useCallback((i: number) => {
    if (drag.current?.moved) return; // a drag is not a click
    setActive((a) => {
      setFlipped((f) => (a === i ? !f : false));
      return i;
    });
  }, []);

  // Heading reveal + one-time "deal the deck" entrance.
  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setSpread(true);
        return;
      }
      gsap.from('.ccc-line', {
        yPercent: 110,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
      });
      ScrollTrigger.create({
        trigger: '.ccc-stage',
        start: 'top 80%',
        once: true,
        onEnter: () => setSpread(true),
      });
    },
    { scope: root },
  );

  // Autoplay every AUTOPLAY_MS; paused on hover, focus, drag, or while a card is flipped.
  useEffect(() => {
    paused.current = flipped;
  }, [flipped]);
  useEffect(() => {
    if (!spread || prefersReducedMotion()) return;
    const t = setInterval(() => {
      if (!paused.current && !document.hidden) go(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [spread, go]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
    paused.current = true;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d) {
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      // let the click handler see `moved` first, then clear
      setTimeout(() => (drag.current = null), 0);
    }
    if (e.pointerType !== 'mouse') paused.current = flipped;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'Escape') setFlipped(false);
  };

  return (
    <section
      ref={root}
      id="clients-partners"
      aria-labelledby="clients-heading"
      style={{ backgroundColor: bgVar }}
      className="text-[var(--text-ink)] pt-14 sm:pt-20 pb-6 sm:pb-10 border-y border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="studio-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]" aria-hidden="true" />
              {sectionLabel}
            </span>
            <h2
              id="clients-heading"
              className="mt-3 font-display text-[clamp(2.3rem,5.4vw,4.2rem)] font-bold tracking-[-0.035em] leading-[1.05]"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="ccc-line block">
                  Meet our{' '}
                  <span className="font-serif-editorial italic font-normal text-[var(--accent-cobalt)]">clients.</span>
                </span>
              </span>
            </h2>
          </div>
          <Link href="/contact" className="btn-studio-primary !py-3 !px-6 !text-sm self-start sm:self-auto shrink-0">
            <span>Partner With Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stage */}
      <div
        className="ccc-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client cards. Use left and right arrow keys to browse."
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = flipped)}
        onFocus={() => (paused.current = true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) paused.current = flipped;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="ccc-track">
          {CLIENTS.map((c, i) => {
            const offset = offsetOf(i, active);
            return (
              <Card
                key={c.name}
                client={c}
                index={i}
                offset={offset}
                spread={spread}
                flipped={flipped && offset === 0}
                onSelect={select}
              />
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{`${CLIENTS[active].name}, client ${active + 1} of ${N}`}</p>
      </div>
    </section>
  );
}
