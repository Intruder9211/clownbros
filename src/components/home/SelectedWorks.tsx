'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

interface ProjectItem {
  id: string;
  num: string;
  category: string;
  badge: string;
  title: string;
  description: string;
  outcomes: string[];
  tags: string[];
  logo: string;
  domain: string;
  liveUrl?: string;
  cardBg: string;
  cardText: string;
  mutedText: string;
  accentColor: string;
  isDark: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'ast-solutions',
    num: '01',
    category: 'Travel & Vehicle Rentals',
    badge: 'Client Project',
    title: 'AST Solutions',
    description:
      'Car rentals, airport transfers and outstation trips were scattered and hard to compare. We brought everything into one fast website where customers find the right ride and enquire in seconds.',
    outcomes: ['Corporate, airport & outstation travel in one place', 'Mobile-first booking enquiries', 'Live at astsolutions.in'],
    tags: ['Web Platform', 'UI/UX', 'SEO'],
    logo: '/images/partners/ast-solutions.jpg',
    domain: 'astsolutions.in',
    liveUrl: 'https://astsolutions.in',
    cardBg: '#171817',
    cardText: '#F2EFE7',
    mutedText: '#9E9B93',
    accentColor: '#F15A3B',
    isDark: true,
  },
  {
    id: 'shri-kd-tour',
    num: '02',
    category: 'Car Rental & Transport',
    badge: 'Client Project',
    title: 'Shri KD Tour & Travels',
    description:
      'From sedans to outstation coaches, customers struggled to see what was available on their phones. We built a clear, mobile-first fleet showcase with instant trip enquiries.',
    outcomes: ['Sedan, SUV & coach options at a glance', 'One-tap trip enquiries', 'Local & outstation pages that rank'],
    tags: ['Next.js', 'Local SEO', 'Booking Flow'],
    logo: '/images/partners/shri-kd-tour.jpg',
    domain: 'Passenger Transport · NCR',
    cardBg: '#F8F6F1',
    cardText: '#171817',
    mutedText: '#6B6A65',
    accentColor: '#3154D9',
    isDark: false,
  },
  {
    id: 'authgrow-herbals',
    num: '03',
    category: 'Herbal & Vet Formulations',
    badge: 'Client Project',
    title: 'Authgrow Herbals',
    description:
      'A large product range that distributors found hard to browse. We organised the full catalog into a clean, mobile-ready site with direct routes for bulk orders.',
    outcomes: ['Structured product catalog', 'Easy browsing for distributors', 'Bulk-order enquiries straight to the team'],
    tags: ['Web Platform', 'Catalog', 'Lead Capture'],
    logo: '/images/partners/authgrow-herbals.jpg',
    domain: 'Manufacturing · Saharanpur',
    cardBg: '#FFFFFF',
    cardText: '#171817',
    mutedText: '#6B6A65',
    accentColor: '#F15A3B',
    isDark: false,
  },
  {
    id: 'kd-tempo-travels',
    num: '04',
    category: 'Group Travel & Fleet',
    badge: 'Client Project',
    title: 'KD Tempo Travels',
    description:
      'Families and corporate groups needed to compare seating and get route quotes fast. We built a simple fleet overview with a quote request flow made for group trips.',
    outcomes: ['Seating capacity compared side by side', 'Quick custom route quotes', 'Fast on mobile, on the go'],
    tags: ['Responsive Web', 'Mobile UX', 'Quote Funnel'],
    logo: '/images/partners/kd-tempo-travels.png',
    domain: 'Group Coaches & Fleet',
    cardBg: '#3154D9',
    cardText: '#F2EFE7',
    mutedText: 'rgba(242, 239, 231, 0.82)',
    accentColor: '#F2EFE7',
    isDark: true,
  },
  {
    id: 'durga-enterprises',
    num: '05',
    category: 'Printing & Commercial Supply',
    badge: 'Client Project',
    title: 'Durga Enterprises',
    description:
      'Great print quality, but no professional way to show it to business buyers. We created a clean brand presence that turns visitors into B2B enquiries.',
    outcomes: ['Professional B2B service showcase', 'Consistent brand across the web', 'Specification & quote intake'],
    tags: ['Brand Web', 'UI Design', 'B2B Funnel'],
    logo: '/images/partners/durga-enterprises.png',
    domain: 'Quality Printing & Supply',
    cardBg: '#171817',
    cardText: '#F2EFE7',
    mutedText: '#9E9B93',
    accentColor: '#F15A3B',
    isDark: true,
  },
];

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      const setupStack = (startOffset: string, stepScroll: number) => {
        const cards = gsap.utils.toArray<HTMLElement>('.stacked-work-card');
        if (cards.length < 2 || !pinRef.current) return;

        cards.forEach((card, idx) => {
          if (idx > 0) {
            gsap.set(card, { yPercent: 112 });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: startOffset,
            end: () => `+=${(cards.length - 1) * stepScroll}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, idx) => {
          if (idx === 0) return;
          tl.to(
            cards[idx - 1],
            {
              scale: 0.965,
              opacity: 0.88,
              duration: 1,
              ease: 'power2.out',
            },
            idx - 1
          ).to(
            card,
            {
              yPercent: 0,
              duration: 1,
              ease: 'power2.out',
            },
            idx - 1
          );
        });
      };

      mm.add('(min-width: 1024px)', () => setupStack('top 92px', 440));
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => setupStack('top 88px', 380));
      mm.add('(max-width: 767px)', () => setupStack('top 84px', 320));

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [PROJECTS.length] }
  );

  return (
    <section
      id="selected-works"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--bg-s3)' }}
      className="text-[var(--text-ink)] py-16 sm:py-24 border-b border-[var(--border-hairline)]"
    >
      <div className="studio-container">
        <div ref={pinRef} className="works-pin-wrapper">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 sm:pb-7 mb-5 sm:mb-7 border-b border-[var(--border-hairline)]">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-1.5">
                04 — Selected Works
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06]">
                Real businesses,{' '}
                <span className="font-serif-editorial italic font-normal text-[var(--text-muted)]">
                  real results.
                </span>
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="link-editorial font-display text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 text-[var(--text-ink)] hover:text-[var(--accent-orange)] shrink-0"
            >
              Explore All Case Studies <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Dynamic Stacked Cards Stage (Mobile, Tablet & Desktop) */}
          <div
            className="relative h-[430px] sm:h-[450px] md:h-[465px] lg:h-[490px]"
          >
            {PROJECTS.map((project, idx) => {
              const topOffset = idx * 10;
              return (
                <article
                  key={project.id}
                  style={{
                    backgroundColor: project.cardBg,
                    color: project.cardText,
                    top: `${topOffset}px`,
                    zIndex: (idx + 1) * 10,
                  }}
                  className="stacked-work-card absolute inset-x-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-black/15 shadow-xl h-[400px] sm:h-[420px] md:h-[430px] lg:h-[450px]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                    {/* Info Side */}
                    <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-3 sm:gap-5 h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                          <span
                            className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.14em]"
                            style={{ color: project.accentColor }}
                          >
                            {project.num} / {project.category}
                          </span>
                          <span
                            className="font-mono-tech text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full border"
                            style={{
                              borderColor: project.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(23,24,23,0.18)',
                              color: project.mutedText,
                            }}
                          >
                            {project.badge}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-3xl font-semibold tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed line-clamp-4 sm:line-clamp-none"
                          style={{ color: project.mutedText }}
                        >
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-tech text-[10px] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border"
                              style={{
                                borderColor: project.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(23,24,23,0.14)',
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`${
                                project.isDark ? 'btn-studio-accent' : 'btn-studio-primary'
                              } !py-2 !px-4 sm:!py-2.5 sm:!px-5 !text-xs`}
                            >
                              Visit Live Site <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <Link
                            href="/case-studies"
                            className="font-display text-xs font-medium inline-flex items-center gap-1 opacity-85 hover:opacity-100"
                          >
                            Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Visual Side: Client Browser Frame (Desktop) */}
                    <div
                      className={`hidden lg:flex lg:col-span-7 relative overflow-hidden p-10 items-center border-l ${
                        project.isDark ? 'border-white/12 bg-white/[0.04]' : 'border-black/10 bg-black/[0.03]'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -right-16 -top-16 w-72 h-72 rounded-full blur-3xl opacity-25"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <div className="relative z-10 w-full rounded-2xl bg-[#F8F6F1] text-[#171817] border border-black/10 overflow-hidden shadow-2xl">
                        <div className="px-4 py-2.5 bg-white border-b border-black/10 flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F15A3B]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
                            <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
                          </div>
                          <span className="flex-1 font-mono-tech text-[10px] text-[#6B6A65] bg-[#F2EFE7] rounded-full px-3 py-1 truncate">
                            {project.domain}
                          </span>
                        </div>
                        <div className="p-7 grid grid-cols-5 gap-6 items-center">
                          <div className="col-span-2 aspect-square rounded-2xl bg-white border border-black/10 p-5 flex items-center justify-center">
                            <img
                              src={project.logo}
                              alt={`${project.title} logo`}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <ul className="col-span-3 space-y-3">
                            {project.outcomes.map((o) => (
                              <li key={o} className="flex items-start gap-2.5 text-sm leading-snug">
                                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F15A3B]/12 text-[#F15A3B] flex items-center justify-center shrink-0">
                                  <Check className="w-3 h-3" />
                                </span>
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
