/**
 * Homepage — Server Component (no 'use client').
 *
 * Client interactivity (modal + GSAP hero animation) is isolated
 * in <HomeHero> so SSR works for SEO on the main page.
 */
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import HomeHero from '@/components/home/HomeHero';
import ProofSection from '@/components/home/ProofSection';
import ClientsPartners from '@/components/home/ClientsPartners';
import SelectedWorks from '@/components/home/SelectedWorks';
import ClientTestimonials from '@/components/home/ClientTestimonials';
import ServiceDirectory from '@/components/home/ServiceDirectory';
import BuildRoom from '@/components/home/BuildRoom';
import FaqSection from '@/components/home/FaqSection';
import PhilosophySection from '@/components/home/PhilosophySection';
import StudioCTA from '@/components/StudioCTA';

export const metadata: Metadata = buildPageMetadata('home');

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
      <PhilosophySection />

      {/* SECTION 07 — FAQs (Theme s6) */}
      <FaqSection />

      {/* SECTION 07.5 — CLIENT TESTIMONIALS (Theme s2) */}
      <ClientTestimonials />

      {/* SECTION 08 — FINAL CTA (Theme s2) */}
      <StudioCTA />
    </main>
  );
}
