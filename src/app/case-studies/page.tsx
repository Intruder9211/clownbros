'use client';

import { useState, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Flip } from 'gsap/Flip';
import { gsap } from '@/lib/gsap';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';
import TechStackFlow from '@/components/TechStackFlow';
import ClientsPartners from '@/components/home/ClientsPartners';
import { useScrollLock } from '@/lib/useScrollLock';

gsap.registerPlugin(Flip);

const CARD_GRADIENTS = [
  'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s2) 55%, var(--bg-s3) 100%)',
  'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s4) 60%, var(--bg-s2) 100%)',
  'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s5) 55%, var(--bg-s6) 100%)',
  'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s6) 55%, var(--bg-s4) 100%)',
];

interface CaseStudy {
  id: string;
  origin: 'Client Engagement';
  title: string;
  category: string;
  highlight: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  techStack: string[];
  liveUrl?: string;
  bgIllustration: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-5',
    origin: 'Client Engagement',
    title: 'Authgrow Herbals — Digital Brand & Catalog Presence',
    category: 'Client Work',
    highlight: 'Herbal & Vet Formulations',
    summary:
      'Digital brand presence and structured product catalog for Saharanpur-based herbal and veterinary formulations manufacturer.',
    challenge:
      'Presenting a diverse line of herbal and veterinary supplements clearly for distributors and commercial buyers.',
    solution:
      'Delivered clean web presentation, structured product categorization, and direct B2B inquiry pathways.',
    outcomes: [
      'Structured product showcase for herbal and veterinary formulations',
      'Mobile-responsive catalog browsing for distributors',
      'Direct inquiry routing for bulk and commercial orders',
    ],
    techStack: ['Web Platform', 'Responsive UI', 'SEO Structure', 'Lead Capture'],
    bgIllustration: '/images/partners/authgrow-herbals.jpg',
  },
  {
    id: 'cs-6',
    origin: 'Client Engagement',
    title: 'Shri KD Tour & Travels — Car Rental & Transport',
    category: 'Client Work',
    highlight: 'Passenger Transport',
    summary:
      'Digital booking and fleet discovery platform for NCR car rentals, outstation travel, and passenger coach services.',
    challenge:
      'Making multi-vehicle options—from sedans to outstation coaches—easy to discover and book on mobile devices.',
    solution:
      'Built a fast, mobile-first service showcase with clear fleet tiers and instant trip inquiry flows.',
    outcomes: [
      'Clear presentation of sedan, SUV, and coach travel options',
      'Mobile-friendly booking and trip inquiry flow',
      'Search-indexed local and outstation service pages',
    ],
    techStack: ['Next.js', 'Responsive Web', 'Local SEO', 'Booking Flow'],
    bgIllustration: '/images/partners/shri-kd-tour.jpg',
  },
  {
    id: 'cs-7',
    origin: 'Client Engagement',
    title: 'KD Tempo Travels — Group Coaches & Fleet Portal',
    category: 'Client Work',
    highlight: 'Group Travel Fleet',
    summary:
      'Dedicated digital presence for group travel, tempo traveller configurations, and outstation tour packages.',
    challenge:
      'Helping families and corporate groups compare seating capacities and request custom route quotes quickly.',
    solution:
      'Engineered an organized fleet overview with direct quote request flows tailored to group travel.',
    outcomes: [
      'Dedicated fleet capacity breakdown for group bookings',
      'Streamlined quote request workflow for outstation tours',
      'Fast-loading mobile experience for travelers on the go',
    ],
    techStack: ['Web Architecture', 'Tailwind CSS', 'Mobile UX', 'Quote Funnel'],
    bgIllustration: '/images/partners/kd-tempo-travels.png',
  },
  {
    id: 'cs-8',
    origin: 'Client Engagement',
    title: 'AST Solutions — Travel & Vehicle Rental Systems',
    category: 'Client Work',
    highlight: 'Verified Client Platform',
    summary:
      'Web platform for Anubhav Solutions For Travel Pvt. Ltd., supporting car rentals, airport transfers, and customized tempo traveller bookings.',
    challenge:
      'Unifying corporate travel, airport transfers, and outstation vehicle rentals under one fast, trustworthy digital experience.',
    solution:
      'Designed and structured a responsive web platform with clear service categories and direct booking touchpoints.',
    outcomes: [
      'Live web presence at astsolutions.in',
      'Unified showcase for corporate, airport, and outstation travel',
      'Accessible mobile-first navigation and inquiry capture',
    ],
    techStack: ['Web Platform', 'UI/UX', 'Performance', 'Technical SEO'],
    liveUrl: 'https://astsolutions.in',
    bgIllustration: '/images/partners/ast-solutions.jpg',
  },
  {
    id: 'cs-9',
    origin: 'Client Engagement',
    title: 'Durga Enterprises — Commercial & Printing Solutions',
    category: 'Client Work',
    highlight: 'Quality Printing & Supply',
    summary:
      'Digital brand and service showcase for Durga Enterprises & Durga Printing Press, highlighting commercial print and enterprise supply.',
    challenge:
      'Communicating print quality, turnaround reliability, and commercial supply capabilities to business clients.',
    solution:
      'Crafted a clean, authoritative digital identity and service overview built for B2B client inquiries.',
    outcomes: [
      'Clear B2B service presentation for commercial printing',
      'Consistent digital brand identity across web touchpoints',
      'Direct business inquiry and specification intake',
    ],
    techStack: ['Brand Web', 'UI Systems', 'Responsive Design', 'B2B Funnel'],
    bgIllustration: '/images/partners/durga-enterprises.png',
  },
];

const CATEGORIES = ['All', 'Client Work'];

export default function CaseStudiesPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useScrollLock(activeStudy !== null);

  const handleFilter = (cat: string) => {
    if (!gridRef.current) {
      setSelectedCat(cat);
      return;
    }
    const state = Flip.getState(gridRef.current.querySelectorAll('.case-card'));
    setSelectedCat(cat);
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.04,
      });
    });
  };

  const filtered =
    selectedCat === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCat);

  return (
    <main>
      <HeroFrame bgImage="/images/hero-cases-real.jpg" bgAlt="Founder reviewing live web product analytics on laptop">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          Selected Portfolio
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
              Work for{' '}
              <span className="font-serif-editorial italic font-normal text-[#F15A3B]">
                real businesses.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-[#6B6A65] leading-relaxed">
              Real projects for real businesses across travel, manufacturing and printing. See the problem, what we built, and the result.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-1 px-1 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilter(cat)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full font-display text-xs font-medium border transition-colors ${
                selectedCat === cat
                  ? 'bg-[#F15A3B] text-[#F2EFE7] border-[#F15A3B]'
                  : 'bg-white/5 text-[#F2EFE7]/80 border-white/20 hover:border-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </HeroFrame>

      <section
        style={{ backgroundColor: 'var(--bg-s3)' }}
        className="text-[var(--text-ink)] py-16 sm:py-24"
      >
        <style>{`
          .cb-case-card {
            --_accent: var(--card-accent, #FF3B00);
            --_radius: 36px;
            --_padding: 16px;
            --_inner-radius: calc(var(--_radius) - var(--_padding));
            --_cat-radius: 16px;
          }
          .cb-case-notch {
            border-bottom-right-radius: var(--_cat-radius);
          }
          .cb-case-notch::before,
          .cb-case-notch::after {
            content: "";
            position: absolute;
            width: var(--_cat-radius);
            height: var(--_cat-radius);
            background-color: inherit;
            mask-image: radial-gradient(
              circle at 100% 100%,
              transparent var(--_cat-radius),
              red calc(var(--_cat-radius) + 1px)
            );
            -webkit-mask-image: radial-gradient(
              circle at 100% 100%,
              transparent var(--_cat-radius),
              red calc(var(--_cat-radius) + 1px)
            );
          }
          .cb-case-notch::before {
            top: 0;
            left: 100%;
          }
          .cb-case-notch::after {
            top: 100%;
            left: 0;
          }
          .cb-thumb-color {
            clip-path: inset(100% round var(--_inner-radius));
            transition: clip-path 380ms cubic-bezier(0.19, 1, 0.22, 1);
          }
          .cb-case-card:hover .cb-thumb-color,
          .cb-case-card:focus-within .cb-thumb-color {
            clip-path: inset(0 round var(--_inner-radius));
          }
        `}</style>
        <div
          ref={gridRef}
          onMouseLeave={() => setHoveredCardId(null)}
          className="studio-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          {filtered.map((study, cardIdx) => {
            const accentPalette = ['#FF3B00', '#2563EB', '#0F766E', '#D97706'];
            const accent = accentPalette[cardIdx % accentPalette.length];
            const isCardActive = hoveredCardId === study.id;
            return (
            <article
              key={study.id}
              tabIndex={0}
              onMouseEnter={() => setHoveredCardId(study.id)}
              onFocus={() => setHoveredCardId(study.id)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setHoveredCardId(null);
                }
              }}
              onClick={() => setActiveStudy(study)}
              style={{ ['--card-accent' as string]: accent }}
              className={`cb-case-card group case-card relative bg-white text-[#18181B] p-4 rounded-[36px] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.18)] border transition-all duration-300 ease-out focus:outline-none flex flex-col justify-between gap-4 cursor-pointer ${
                isCardActive ? '-translate-y-1.5 border-black/15' : 'border-black/5'
              }`}
            >
              {/* Top Image Stack with Inverted-Corner Category Notch */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] bg-[#EAE6DF]">
                  <img
                    src={study.bgIllustration}
                    alt={study.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale brightness-90"
                  />
                  <img
                    src={study.bgIllustration}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="cb-thumb-color absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <span className="cb-case-notch absolute top-0 left-0 z-10 bg-white px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#18181B] drop-shadow-[4px_4px_4px_rgba(0,0,0,0.08)]">
                  {study.category}
                </span>
              </div>

              {/* Title + Accent Pill Badge */}
              <div className="px-1 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold leading-tight text-[#18181B] line-clamp-1">
                  {study.title}
                </h2>
                <span
                  style={{ backgroundColor: accent }}
                  className="shrink-0 px-3 py-1 rounded-full text-white font-mono-tech text-[11px] font-semibold"
                >
                  {study.highlight}
                </span>
              </div>

              {/* Description */}
              <p className="px-1 text-sm text-[#52525B] leading-relaxed line-clamp-3">
                {study.summary}
              </p>

              {/* Tag Pills */}
              <div className="px-1 flex flex-wrap gap-1.5">
                {(study.stack ?? []).slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    style={{
                      backgroundColor: `${accent}18`,
                      color: accent,
                    }}
                    className="px-2.5 py-1 rounded-full font-mono-tech text-[11px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Full-Width Pill CTA */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveStudy(study);
                }}
                style={{ backgroundColor: accent }}
                className="w-full py-3 px-5 rounded-full text-white font-display text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </article>
            );
          })}
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {activeStudy && (
        <div
          className="fixed inset-0 z-[90] bg-[#171817]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveStudy(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#F2EFE7] text-[#171817] border border-[#171817]/15 rounded-3xl p-6 sm:p-10 shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setActiveStudy(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[#171817]/15 flex items-center justify-center hover:bg-[#171817] hover:text-[#F2EFE7] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#F15A3B]">
              {activeStudy.origin} {'//'} {activeStudy.category}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-2 pr-8">
              {activeStudy.title}
            </h2>

            <div className="mt-6 space-y-5 text-sm sm:text-base">
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#6B6A65] mb-1.5">
                  The Challenge
                </h3>
                <p className="text-[#171817] leading-relaxed">{activeStudy.challenge}</p>
              </div>
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#6B6A65] mb-1.5">
                  Engineering Solution
                </h3>
                <p className="text-[#171817] leading-relaxed">{activeStudy.solution}</p>
              </div>
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#6B6A65] mb-2">
                  Verified Capabilities
                </h3>
                <ul className="space-y-1.5">
                  {activeStudy.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-[#171817]">
                      <span className="text-[#F15A3B]">âœ“</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activeStudy.liveUrl && (
              <div className="mt-8 pt-5 border-t border-[#171817]/12 flex justify-end">
                <a
                  href={activeStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio-primary !py-2.5 !px-5 !text-xs"
                >
                  {activeStudy.origin === 'Client Engagement' ? 'Visit Website' : 'Launch Live Deployment'}{' '}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <ClientsPartners sectionLabel="Clients & Business Partners" bgVar="var(--bg-s1)" />

      <StudioCTA />
    </main>
  );
}
