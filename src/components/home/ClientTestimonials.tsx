import React from 'react';
import Image from 'next/image';
import { Quote, ArrowUpRight, Star } from 'lucide-react';

export interface ClientTestimonial {
  id: string;
  company: string;
  sector: string;
  logo: string;
  href?: string;
  /**
   * Demo placeholder reviews for staging/testing layout verification.
   * Replace with verified client quotes before final production launch.
   */
  quote: string;
}

const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'authgrow-herbals',
    company: 'Authgrow Herbals',
    sector: 'Herbal & Vet Formulations',
    logo: '/images/partners/authgrow-herbals.jpg',
    quote:
      'ClownBros structured our entire product catalog cleanly for distributors. Fast turnaround, mobile-ready, and zero fluff.',
  },
  {
    id: 'shri-kd-tour',
    company: 'Shri KD Tour & Travels',
    sector: 'Car Rental & Passenger Transport',
    logo: '/images/partners/shri-kd-tour.jpg',
    quote:
      'Our fleet and outstation booking flow became much clearer on mobile. Customers can check vehicle options and reach out in seconds.',
  },
  {
    id: 'kd-tempo-travels',
    company: 'KD Tempo Travels',
    sector: 'Group Coaches & Fleet',
    logo: '/images/partners/kd-tempo-travels.png',
    quote:
      'Clean layout, fast loading, and direct quote inquiries for group bookings. Exactly what a transport business needs online.',
  },
  {
    id: 'ast-solutions',
    company: 'AST Solutions',
    sector: 'Travel & Mobility Systems',
    logo: '/images/partners/ast-solutions.jpg',
    href: 'https://astsolutions.in',
    quote:
      'Unified our corporate, airport, and outstation rental services into one fast, reliable platform with smooth navigation.',
  },
  {
    id: 'durga-enterprises',
    company: 'Durga Enterprises',
    sector: 'Quality Printing & Commercial',
    logo: '/images/partners/durga-enterprises.png',
    quote:
      'Professional presentation for our commercial printing services. Direct communication with engineers made every update effortless.',
  },
];

function TestimonialCard({ item }: { item: ClientTestimonial }) {
  return (
    <article className="w-[310px] sm:w-[360px] shrink-0 p-6 rounded-2xl bg-[var(--bg-s1)] border border-[var(--border-hairline)] hover:border-[var(--accent-orange)]/60 transition-colors flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Header: Client Logo + Company */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white border border-[var(--border-hairline)] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
              <Image
                src={item.logo}
                alt={item.company}
                width={40}
                height={40}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold truncate">{item.company}</h3>
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
                {item.sector}
              </p>
            </div>
          </div>
          <Quote className="w-4 h-4 text-[var(--accent-orange)]/60 shrink-0" aria-hidden="true" />
        </div>

        {/* Demo Review Quote */}
        <blockquote className="text-sm text-[var(--text-ink)]/90 leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      {/* Footer: Stars + Optional Website Link (No "Client Engagement" label) */}
      <div className="pt-3.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-0.5 text-[var(--accent-orange)]" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((s) => (
            <Star key={s} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>

        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${item.company} website`}
            className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent-orange)] hover:underline shrink-0"
          >
            <span>Website</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function ClientTestimonials() {
  return (
    <section
      id="testimonials"
      style={{ backgroundColor: 'var(--bg-s2)' }}
      className="text-[var(--text-ink)] py-16 sm:py-24 border-y border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="studio-container mb-10 sm:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-3">
              Client Voices
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1]">
              Feedback from{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent-cobalt)]">
                businesses we build for.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Partnering across herbal manufacturing, passenger transport, fleet mobility, and commercial printing.
            </p>
          </div>
        </div>
      </div>

      {/* Continuous Right-to-Left Horizontal Flow */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        }}
      >
        <div className="animate-testimonials-marquee gap-5">
          <div className="flex items-stretch gap-5 pr-5">
            {TESTIMONIALS.map((item) => (
              <TestimonialCard key={`t1-${item.id}`} item={item} />
            ))}
          </div>
          <div className="flex items-stretch gap-5 pr-5" aria-hidden="true">
            {TESTIMONIALS.map((item) => (
              <TestimonialCard key={`t2-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
