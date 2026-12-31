'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import ContactModal from '@/components/ContactModal';
import HeroAmbientBg from '@/components/HeroAmbientBg';

/**
 * HomeHero — client shell for the hero section only.
 * Keeps useState + GSAP animation isolated so the parent page.tsx
 * can remain a Server Component (restoring SSR for SEO).
 */
const CAPABILITIES = [
  { label: 'AI Automation', href: '/services/ai-solutions' },
  { label: 'Web', href: '/services/web-development' },
  { label: 'Mobile', href: '/services/mobile-apps' },
  { label: 'AI Systems', href: '/services/ai-solutions' },
  { label: 'SEO', href: '/services/seo-growth' },
  { label: 'UI/UX', href: '/services/ui-ux-design' },
];

export default function HomeHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-mask-line', {
        yPercent: 105,
        duration: 0.85,
        stagger: 0.1,
      }).from(
        '.hero-fade-in',
        {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        },
        '-=0.45'
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      style={{ backgroundColor: 'var(--bg-s1)' }}
      className="text-[var(--text-ink)] pt-[88px] sm:pt-[92px] pb-3 sm:pb-4 px-3 sm:px-5 lg:h-[100dvh] flex flex-col"
    >
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div
        style={{
          background:
            'linear-gradient(135deg, var(--accent-orange) 0%, var(--accent-cobalt) 50%, var(--accent-orange) 100%)',
        }}
        className="flex-1 w-full max-w-[1440px] mx-auto p-[2px] rounded-[26px] sm:rounded-[34px] flex flex-col shadow-sm"
      >
        <div
          style={{ backgroundColor: '#171817' }}
          className="relative overflow-hidden flex-1 w-full rounded-[24px] sm:rounded-[32px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8 sm:py-12 lg:py-14 text-[#F2EFE7]"
        >
          {/* Studio Builder Background Image + Dark Overlay */}
          <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
            <Image
              src="/images/hero-studio-builder.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-right opacity-65"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(23, 24, 23, 0.92) 18%, rgba(23, 24, 23, 0.72) 55%, rgba(23, 24, 23, 0.42) 100%)',
              }}
            />
          </div>

          <HeroAmbientBg />

          {/* Top Studio Eyebrow */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#F2EFE7]/65">
            <span>ClownBros Engineering Studio</span>
            <span className="hero-fade-in inline-flex items-center gap-2 rounded-full border border-[#F2EFE7]/15 bg-[#F2EFE7]/[0.06] backdrop-blur-sm px-3 py-1.5 normal-case tracking-[0.04em] text-[#F2EFE7]/85">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="hidden sm:inline">Taking on new projects</span>
              <span className="sm:hidden">Available</span>
            </span>
          </div>

          {/* Main Headline + Supporting Copy & CTAs (Vertically Stacked) */}
          <div className="relative z-10 flex flex-col items-start justify-center gap-6 max-w-3xl my-auto py-8 sm:py-12">
            <h1 className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold tracking-tight leading-[0.98] text-[#F2EFE7]">
              <span className="block overflow-hidden">
                <span className="hero-mask-line block">We build what</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-mask-line block">
                  your business{' '}
                  <span className="font-serif-editorial italic font-normal text-[var(--accent-orange)]">
                    runs on.
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-fade-in max-w-xl text-base sm:text-lg text-[#F2EFE7]/75 leading-relaxed">
              Digital products, custom software, and intelligent systems—engineered for speed and built to last.
            </p>

            <div className="hero-fade-in flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-studio-accent !py-3.5 !px-6 !text-sm shadow-[0_10px_30px_-10px_rgba(241,90,59,0.65)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a href="#selected-works" className="btn-studio-outline-dark !py-3.5 !px-6 !text-sm backdrop-blur-sm">
                <span>Explore Our Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Minimal Scroll Cue */}
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 text-[11px] font-mono-tech text-[#F2EFE7]/65 pt-2">
            <a
              href="#proof"
              className="group inline-flex items-center gap-2.5 hover:text-[#F2EFE7] transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F2EFE7]/20 group-hover:border-[var(--accent-orange)] transition-colors">
                <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-orange)] animate-bounce motion-reduce:animate-none" />
              </span>
              <span>SCROLL TO INSPECT</span>
            </a>

            <nav aria-label="Capabilities" className="hero-fade-in hidden sm:flex flex-wrap items-center gap-2">
              {CAPABILITIES.map((cap) => (
                <Link
                  key={cap.label}
                  href={cap.href}
                  className="rounded-full border border-[#F2EFE7]/15 bg-[#171817]/40 backdrop-blur-sm px-3 py-1.5 uppercase tracking-[0.12em] text-[#F2EFE7]/75 hover:text-[#F2EFE7] hover:border-[var(--accent-orange)] transition-colors"
                >
                  {cap.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
