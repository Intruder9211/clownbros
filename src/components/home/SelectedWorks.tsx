'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import LiveMonitor from '@/components/LiveMonitor';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { PROJECT_SITES, type ProjectSite } from '@/lib/projectSites';

interface ProjectItem {
  id: string;
  num: string;
  category: string;
  badge: string;
  description: string;
  tags: string[];
  site: ProjectSite;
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
    description:
      'Car rentals, airport transfers and outstation trips were scattered and hard to compare. We brought everything into one fast website where customers find the right ride and enquire in seconds.',
    tags: ['Web Platform', 'UI/UX', 'SEO'],
    site: PROJECT_SITES.astSolutions,
    liveUrl: PROJECT_SITES.astSolutions.url,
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
    description:
      'From sedans to outstation coaches, customers struggled to see what was available on their phones. We built a clear, mobile-first fleet showcase with instant trip enquiries.',
    tags: ['Next.js', 'Local SEO', 'Booking Flow'],
    site: PROJECT_SITES.shriKd,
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
    description:
      'A large product range that distributors found hard to browse. We organised the full catalog into a clean, mobile-ready site with direct routes for bulk orders.',
    tags: ['Web Platform', 'Catalog', 'Lead Capture'],
    site: PROJECT_SITES.authgrow,
    cardBg: '#FFFFFF',
    cardText: '#171817',
    mutedText: '#6B6A65',
    accentColor: '#F15A3B',
    isDark: false,
  },
  {
    id: 'ast-cab',
    num: '04',
    category: 'Group Travel & Fleet',
    badge: 'Client Project',
    description:
      'Families and corporate groups needed to compare seating and get route quotes fast. We built a simple fleet overview with a quote request flow made for group trips.',
    tags: ['Responsive Web', 'Mobile UX', 'Quote Funnel'],
    site: PROJECT_SITES.astCab,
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
    description:
      'Great print quality, but no professional way to show it to business buyers. We created a clean brand presence that turns visitors into B2B enquiries.',
    tags: ['Brand Web', 'UI Design', 'B2B Funnel'],
    site: PROJECT_SITES.durga,
    cardBg: '#171817',
    cardText: '#F2EFE7',
    mutedText: '#9E9B93',
    accentColor: '#F15A3B',
    isDark: true,
  },
];

/** Pause between card transitions, as a fraction of one transition, so each card can be used. */
const HOLD = 1;
/** Cards zoom in from this size as they arrive. */
const ZOOM_FROM = 0.8;
/** Timeline position where card `idx` starts to slide in. */
const slideStart = (idx: number) => HOLD + (idx - 1) * (1 + HOLD);

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);

  // Watch the whole section: single cards are moved around by the animation.
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const setupStack = (startOffset: string, stepScroll: number) => {
        const cards = gsap.utils.toArray<HTMLElement>('.stacked-work-card');
        if (cards.length < 2 || !pinRef.current) return;

        // Zooming or resizing across a breakpoint runs this again: without a clean start GSAP adds
        // the old offset to the new one and leaves cards hanging below the stack.
        gsap.set(cards, { clearProps: 'transform' });
        gsap.set(cards, { transformOrigin: '50% 0%' });
        gsap.set(cards.slice(1), { y: 0, yPercent: 118, scale: ZOOM_FROM });

        // The first card zooms in while the section scrolls into place.
        gsap.fromTo(
          cards[0],
          { scale: ZOOM_FROM },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: pinRef.current, start: 'top 90%', end: startOffset, scrub: true },
          }
        );

        const tl = gsap.timeline({
          // Stacked cards overlap, so the foreground card comes from the timeline, not from visibility.
          onUpdate: () => {
            const passed = Math.floor((tl.time() - slideStart(1) - 0.5) / (1 + HOLD)) + 1;
            setActiveIndex(gsap.utils.clamp(0, cards.length - 1, passed));
          },
          scrollTrigger: {
            trigger: pinRef.current,
            start: startOffset,
            end: () => `+=${(HOLD + (cards.length - 1) * (1 + HOLD)) * stepScroll}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
          },
        });

        cards.forEach((card, idx) => {
          if (idx === 0) return;
          const at = slideStart(idx);
          // The new card slides up and zooms in, the ones behind it zoom out one step further back.
          tl.fromTo(
            card,
            { y: 0, yPercent: 118, scale: ZOOM_FROM },
            { y: 0, yPercent: 0, scale: 1, duration: 1, ease: 'sine.inOut', immediateRender: false },
            at
          );
          cards.slice(0, idx).forEach((behind, j) => {
            const depth = idx - j;
            tl.fromTo(
              behind,
              { scale: depth === 1 ? 1 : 0.94 - (depth - 1) * 0.04 },
              { scale: 0.94 - depth * 0.04, duration: 1, ease: 'sine.inOut', immediateRender: false },
              at
            );
          });
        });
        tl.to({}, { duration: HOLD });
      };

      const motion = '(prefers-reduced-motion: no-preference)';
      mm.add(`${motion} and (min-width: 1024px)`, () => setupStack('top 88px', 600));
      mm.add(`${motion} and (min-width: 768px) and (max-width: 1023px)`, () => setupStack('top 88px', 520));
      mm.add(`${motion} and (max-width: 767px)`, () => setupStack('top 80px', 440));
      // Reduced motion: the cards are a normal scrolling list (see the motion-reduce: classes).
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray<HTMLElement>('.stacked-work-card').forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top center',
            end: 'bottom center',
            onToggle: (self) => self.isActive && setActiveIndex(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="selected-works"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--bg-s3)' }}
      className="text-[var(--text-ink)] py-16 sm:py-24 border-b border-[var(--border-hairline)]"
    >
      <div className="studio-container">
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
            className="btn-studio-outline !py-2.5 !pl-5 !pr-5 !text-sm inline-flex items-center gap-2 shrink-0"
          >
            Explore All Case Studies <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stage fills the viewport below the navbar, leaving a 24px gap at the bottom (on mobile also the bottom nav) */}
        <div className="xl:px-6">
          <div
            ref={pinRef}
            className="relative [--works-nav:80px] sm:[--works-nav:88px] [--works-gap:88px] md:[--works-gap:24px] h-[calc(100dvh-var(--works-nav)-var(--works-gap))] motion-reduce:h-auto motion-reduce:space-y-6"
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
                  className="stacked-work-card absolute inset-x-0 h-[calc(100%-40px)] motion-reduce:relative motion-reduce:!top-0 motion-reduce:h-[calc(100dvh-var(--works-nav)-var(--works-gap))] rounded-2xl sm:rounded-3xl overflow-hidden border border-black/15 shadow-xl"
                >
                  <div className="grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[32fr_68fr] lg:grid-rows-1 h-full">
                    {/* Info Side */}
                    <div className="min-h-0 min-w-0 p-5 sm:p-8 lg:pb-14 xl:px-10 flex flex-col justify-between gap-3 sm:gap-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                          <span
                            className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.14em]"
                            style={{ color: project.accentColor }}
                          >
                            {project.num} / {project.category}
                          </span>
                          <span
                            className="font-mono-tech text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 whitespace-nowrap"
                            style={{
                              borderColor: project.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(23,24,23,0.18)',
                              color: project.mutedText,
                            }}
                          >
                            {project.badge}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-3xl font-semibold tracking-tight">
                          {project.site.title}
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
                            className={`${
                              project.isDark ? 'btn-studio-outline-dark' : 'btn-studio-outline'
                            } !py-2 !px-4 sm:!py-2.5 sm:!px-5 !text-xs`}
                          >
                            Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Visual Side: live website monitor */}
                    <div
                      className={`relative min-h-0 min-w-0 px-4 pt-4 md:p-4 md:pb-5 border-t lg:border-t-0 lg:border-l ${
                        project.isDark ? 'border-white/12 bg-white/[0.04]' : 'border-black/10 bg-black/[0.03]'
                      }`}
                    >
                      <LiveMonitor site={project.site} active={inView && idx === activeIndex} />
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
