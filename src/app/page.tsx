/**
 * Homepage — Server Component (no 'use client').
 *
 * FIX: Removed 'use client' that was added for a single useState modal.
 * Client interactivity (modal + GSAP hero animation) is now isolated
 * in <HomeHero> so SSR works for SEO on the main page.
 */
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import ProofSection from '@/components/home/ProofSection';
import ClientsPartners from '@/components/home/ClientsPartners';
import SelectedWorks from '@/components/home/SelectedWorks';
import ClientTestimonials from '@/components/home/ClientTestimonials';
import ServiceDirectory from '@/components/home/ServiceDirectory';
import BuildRoom from '@/components/home/BuildRoom';
import FaqSection from '@/components/home/FaqSection';
import StudioCTA from '@/components/StudioCTA';

export default function Home() {
  return (
    <main className="overflow-x-clip">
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
                <Image
                  src="/images/studio-architecture-hero.jpg"
                  alt="Illustration of a website being planned and built"
                  width={1200}
                  height={675}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <p className="font-serif-editorial text-2xl sm:text-3xl leading-snug text-[var(--text-ink)]">
                &ldquo;Your customers should never have to think twice about how to use what we build. That&apos;s the whole job.&rdquo;
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--border-hairline)]">
                <div>
                  <h3 className="font-display text-base font-semibold">Talk to the People Doing the Work</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    No middlemen, no account managers passing messages around. You speak directly to the people building your project.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold">Here for the Long Run</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    Whether it’s a brand-new launch or fixing an old site, we stay around after go-live, and everything we build is yours to keep.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/about" className="btn-studio-outline !py-2.5 !px-5 !text-xs">
                  Read About Us <ArrowUpRight className="w-3.5 h-3.5" />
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

