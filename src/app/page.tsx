/**
 * Homepage — Server Component (no 'use client').
 *
 * Client interactivity (modal + GSAP hero animation) is isolated
 * in <HomeHero> so SSR works for SEO on the main page.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Code2, Headphones, ShieldCheck } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import IsometricArchitecture from '@/components/IsometricArchitecture';
import HomeHero from '@/components/home/HomeHero';
import ProofSection from '@/components/home/ProofSection';
import ClientsPartners from '@/components/home/ClientsPartners';
import SelectedWorks from '@/components/home/SelectedWorks';
import ClientTestimonials from '@/components/home/ClientTestimonials';
import ServiceDirectory from '@/components/home/ServiceDirectory';
import BuildRoom from '@/components/home/BuildRoom';
import FaqSection from '@/components/home/FaqSection';
import StudioCTA from '@/components/StudioCTA';

export const metadata: Metadata = buildPageMetadata('home');

const PHILOSOPHY_PILLARS = [
  {
    icon: Headphones,
    title: 'Talk to the Builders Directly',
    desc: 'No middlemen or account managers passing messages around. You speak directly with the engineers and designers building your product.',
  },
  {
    icon: Code2,
    title: '100% Ownership, Zero Lock-In',
    desc: 'Once paid in full, the source code, designs, and infrastructure belong completely to you—clean, documented, and easy to extend.',
  },
  {
    icon: ShieldCheck,
    title: 'Here After Launch Too',
    desc: 'Every project includes 30 days of free bug fixes after go-live, plus ongoing support whenever you are ready to scale.',
  },
];

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'ClownBros',
      url: 'https://clownbros.com',
      logo: 'https://clownbros.com/images/clownbros-logo.png',
      email: 'singhmohit101103@gmail.com',
      telephone: '+91-7303061282',
      sameAs: [
        'https://github.com/intruder9211/',
        'https://www.linkedin.com/in/clownbros/',
        'https://x.com/clownbros2',
        'https://www.youtube.com/@clownbros2',
        'https://instagram.com/clownbros',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'ClownBros',
      url: 'https://clownbros.com',
    },
  ],
};

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />

      {/* SECTION 01 — HERO (client shell with modal + animation) */}
      <HomeHero />

      {/* SECTION 01.5 — CLIENTS & PARTNERS MARQUEE (Theme s1) */}
      <ClientsPartners />

      {/* SECTION 02 — PROOF, NOT PROMISES (Theme s2) */}
      <ProofSection />

      {/* SECTION 03 — SELECTED WORKS (Sticky Stack, Theme s3) */}
      <SelectedWorks />

      {/* SECTION 04 — WHAT WE ENGINEER (Theme s4) */}
      <ServiceDirectory />

      {/* SECTION 05 — INSIDE THE BUILD ROOM (Contrasting Dark Section) */}
      <BuildRoom />

      {/* SECTION 06 — STUDIO PHILOSOPHY (Theme s5) */}
      <section
        style={{ backgroundColor: 'var(--bg-s5)' }}
        className="text-[var(--text-ink)] py-20 sm:py-28"
      >
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-3">
                  06 — Studio Philosophy
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06]">
                  Fun name,{' '}
                  <span className="font-serif-editorial italic font-normal text-[var(--accent-cobalt)]">
                    serious work.
                  </span>
                </h2>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-s1)] shadow-sm">
                <IsometricArchitecture />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <blockquote className="border-l-2 border-[var(--accent-orange)] pl-5 sm:pl-6">
                <p className="font-serif-editorial text-2xl sm:text-3xl leading-snug text-[var(--text-ink)]">
                  &ldquo;Your customers should never have to think twice about how to use what we build. That&apos;s the whole job.&rdquo;
                </p>
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {PHILOSOPHY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-s1)]/80 p-5 flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#FF3B00]/10 border border-[#FF3B00]/25 flex items-center justify-center text-[var(--accent-orange)]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-sm font-semibold leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/about" className="btn-studio-outline !py-2.5 !px-5 !text-xs">
                  Read About Us <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/process" className="btn-studio-outline !py-2.5 !px-5 !text-xs">
                  See Our Process <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/trust" className="btn-studio-outline !py-2.5 !px-5 !text-xs">
                  Trust &amp; Security Center <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — FAQs (Theme s6) */}
      <FaqSection />

      {/* SECTION 07.5 — CLIENT TESTIMONIALS (Theme s2) */}
      <ClientTestimonials />

      {/* SECTION 08 — FINAL CTA (Theme s2) */}
      <StudioCTA />
    </main>
  );
}
