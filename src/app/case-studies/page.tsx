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
        <div
          ref={gridRef}
          onMouseLeave={() => setHoveredCardId(null)}
          className="studio-container grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {filtered.map((study, cardIdx) => {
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
              onClick={() => setHoveredCardId(isCardActive ? null : study.id)}
              style={{ background: CARD_GRADIENTS[cardIdx % CARD_GRADIENTS.length] }}
              className={`group case-card relative overflow-hidden p-6 sm:p-10 rounded-[26px] border shadow-sm transition-all duration-300 ease-out focus:outline-none flex flex-col justify-between gap-8 ${
                isCardActive
                  ? '-translate-y-1 shadow-xl border-[var(--accent-orange)]/55'
                  : 'border-[var(--border-hairline)]'
              }`}
            >
              {/* Hover / Tap-Only Background Image + Dark Overlay */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-all duration-500 ease-out ${
                  isCardActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              >
                <img
                  src={study.bgIllustration}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#171817]/82 backdrop-blur-[2px]" />
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-orange)]">
                    {study.category} {'//'} {study.highlight}
                  </span>
                  <span
                    className={`font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${
                      isCardActive
                        ? 'bg-white/15 border-white/25 text-[#F2EFE7]'
                        : 'bg-white/60 border-[var(--border-hairline)] text-[var(--text-muted)]'
                    }`}
                  >
                    {study.origin}
                  </span>
                </div>
                <h2
                  className={`font-display text-2xl sm:text-3xl font-semibold leading-tight transition-colors duration-300 ${
                    isCardActive ? 'text-[#F2EFE7]' : 'text-[var(--text-ink)]'
                  }`}
                >
                  {study.title}
                </h2>
                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed transition-colors duration-300 ${
                    isCardActive ? 'text-[#F2EFE7]/85' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {study.summary}
                </p>
              </div>

              <div className="relative z-10 space-y-6">
                <TechStackFlow label="Architecture Stack" items={study.techStack} />
                <div
                  className={`flex flex-wrap items-center gap-3 pt-4 border-t transition-colors duration-300 ${
                    isCardActive ? 'border-white/15' : 'border-[var(--border-hairline)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveStudy(study);
                    }}
                    className={`${isCardActive ? 'btn-studio-accent' : 'btn-studio-primary'} !py-2.5 !px-5 !text-xs`}
                  >
                    Read Architecture
                  </button>
                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`${isCardActive ? 'btn-studio-outline-dark' : 'btn-studio-outline'} !py-2.5 !px-5 !text-xs`}
                    >
                      <span>{study.origin === 'Client Engagement' ? 'Visit Website' : 'Live Product'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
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
                      <span className="text-[#F15A3B]">✓</span>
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
