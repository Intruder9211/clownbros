'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

const SERVICE_LINKS = [
  { label: 'All Services', href: '/services' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Mobile Apps', href: '/services/mobile-apps' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'AI & Automation', href: '/services/ai-solutions' },
  { label: 'SEO & Growth', href: '/services/seo-growth' },
];

const COMPANY_LINKS = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'Trust & Security', href: '/trust' },
  { label: 'Contact', href: '/contact' },
];

const SOCIALS: { label: string; href: string; hover: string; path: string; size?: string }[] = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/917303061282?text=Hello%20ClownBros%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    hover: 'hover:text-[#25D366]',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/intruder9211/',
    hover: 'hover:text-white',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/clownbros/',
    hover: 'hover:text-[#0A66C2]',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'X',
    href: 'https://x.com/clownbros2',
    hover: 'hover:text-white',
    size: 'w-3.5 h-3.5',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@clownbros2',
    hover: 'hover:text-[#FF0000]',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/clownbros',
    hover: 'hover:text-[#E4405F]',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  },
];

/** A link list with a frosted-glass "lens" that glides to the hovered link. */
function LensLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [lens, setLens] = useState<{ top: number; height: number; visible: boolean }>({
    top: 0,
    height: 0,
    visible: false,
  });

  const moveTo = (el: HTMLElement) => {
    setLens({ top: el.offsetTop, height: el.offsetHeight, visible: true });
  };

  return (
    <div>
      <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-3 px-3">{title}</h3>
      <ul ref={listRef} className="relative" onMouseLeave={() => setLens((l) => ({ ...l, visible: false }))}>
        <span
          aria-hidden="true"
          className="footer-lens absolute left-0 right-0 rounded-full pointer-events-none"
          style={{
            transform: `translateY(${lens.top}px)`,
            height: lens.height,
            opacity: lens.visible ? 1 : 0,
          }}
        />
        {links.map((l) => (
          <li key={l.href} onMouseEnter={(e) => moveTo(e.currentTarget)}>
            <Link
              href={l.href}
              onFocus={(e) => moveTo(e.currentTarget.parentElement as HTMLElement)}
              className="relative z-10 group flex items-center justify-between gap-2 px-3 py-1.5 text-sm text-[#F2EFE7]/80 hover:text-white transition-colors"
            >
              <span>{l.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[var(--accent-orange)] transition-all" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('done');
      setEmail('');
    }, 600);
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--bg-ink)] text-[#F2EFE7] border-t border-white/12">
      {/* Dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(rgba(242,239,231,0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(to bottom, transparent, black 18%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 18%, black 85%, transparent)',
        }}
      />

      {/* Drifting liquid pools (sit behind the glass) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="footer-pool footer-pool-a absolute top-[8%] left-[6%] w-[340px] h-[340px] rounded-full bg-[#F15A3B]/30 blur-[90px]" />
        <span className="footer-pool footer-pool-b absolute top-[30%] right-[4%] w-[380px] h-[380px] rounded-full bg-[#3154D9]/30 blur-[100px]" />
        <span className="footer-pool footer-pool-c absolute bottom-[4%] left-[38%] w-[300px] h-[300px] rounded-full bg-[#F15A3B]/20 blur-[90px]" />
      </div>

      <div className="relative studio-container pt-16 sm:pt-20">
        {/* Glass panel */}
        <div className="footer-glass relative rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12">
          <div aria-hidden="true" className="footer-glass-sheen pointer-events-none absolute inset-0 rounded-[inherit]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand + newsletter */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <Link href="/" className="inline-block">
                  <img
                    src="/images/clownbros-logo-light.png"
                    alt="ClownBros — We Code. We Create. We Elevate."
                    className="h-20 sm:h-24 w-auto object-contain"
                  />
                </Link>
                <p className="mt-4 text-sm text-[#F2EFE7]/65 max-w-sm leading-relaxed">
                  Fun name, serious work. We build websites, apps and AI automations that help businesses grow.
                </p>
              </div>

              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-3">
                  Stay in the Loop
                </div>
                <form
                  onSubmit={handleSubscribe}
                  className="footer-pill flex items-center gap-1.5 max-w-sm p-1.5 pl-4 rounded-full focus-within:border-[var(--accent-orange)]/70 transition-colors"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Email for monthly updates"
                    className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[#F2EFE7] placeholder:text-[#9E9B93] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="shrink-0 px-4 py-2 rounded-full bg-[var(--accent-orange)] text-white font-display text-xs font-medium shadow-[0_8px_24px_-8px_rgba(241,90,59,0.8)] hover:brightness-110 active:scale-95 transition disabled:opacity-60"
                  >
                    {status === 'submitting' ? '...' : 'Join'}
                  </button>
                </form>
                {status === 'done' && (
                  <p className="mt-2 font-mono-tech text-xs text-[var(--accent-orange)]">
                    You’re in. One useful email a month, no spam.
                  </p>
                )}
              </div>
            </div>

            {/* Link columns */}
            <nav aria-label="Footer" className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-4">
              <LensLinks title="Services" links={SERVICE_LINKS} />
              <LensLinks title="Company" links={COMPANY_LINKS} />

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-3 px-3 sm:px-0">
                  Direct Line
                </h3>
                <div className="flex flex-col gap-2">
                  <a
                    href="mailto:singhmohit101103@gmail.com"
                    className="footer-pill group flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs text-[#F2EFE7]/85 hover:text-white hover:border-[var(--accent-orange)]/60 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[var(--accent-orange)] shrink-0" />
                    <span className="truncate">singhmohit101103@gmail.com</span>
                  </a>
                  <a
                    href="tel:7303061282"
                    className="footer-pill group flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs text-[#F2EFE7]/85 hover:text-white hover:border-[var(--accent-orange)]/60 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent-orange)] shrink-0" />
                    <span>+91 73030 61282</span>
                  </a>
                </div>

                <div className="mt-4 flex flex-nowrap items-center gap-1">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`ClownBros on ${s.label}`}
                      className={`footer-bubble w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[#F2EFE7]/75 ${s.hover}`}
                    >
                      <svg viewBox="0 0 24 24" className={`${s.size ? 'w-3 h-3' : 'w-3.5 h-3.5'} fill-current`} aria-hidden="true">
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Giant glass wordmark */}
        <div className="relative mt-10 sm:mt-14 select-none">
          <div
            aria-hidden="true"
            className="footer-wordmark font-display font-bold leading-[0.8] tracking-[-0.04em] text-center whitespace-nowrap"
          >
            CLOWNBROS
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9E9B93] border-t border-white/10">
          <p>&copy; {new Date().getFullYear()} ClownBros. Working with clients worldwide.</p>
          <div className="flex items-center gap-2">
            <Link href="/privacy-policy" className="footer-pill px-3 py-1.5 rounded-full hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="footer-pill px-3 py-1.5 rounded-full hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
