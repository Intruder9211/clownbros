'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';
import ClientsPartners from '@/components/home/ClientsPartners';

const VALUES = [
  {
    num: '01',
    title: 'Built Properly',
    desc: 'No cheap templates or shortcuts that break later. We build things that keep working and are easy to grow.',
    img: '/images/about/craftsmanship.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s2) 50%, var(--bg-s3) 100%)',
  },
  {
    num: '02',
    title: 'Always in the Loop',
    desc: 'A live preview link, regular updates and your sign-off at each stage. You always know where things stand.',
    img: '/images/about/transparency.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s4) 55%, var(--bg-s2) 100%)',
  },
  {
    num: '03',
    title: 'You Own Everything',
    desc: 'Code, designs, domain and accounts. All of it is yours from day one.',
    img: '/images/about/ownership.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s5) 55%, var(--bg-s4) 100%)',
  },
  {
    num: '04',
    title: 'Fast on Every Device',
    desc: 'Pages that load quickly and look right on phones, tablets and laptops.',
    img: '/images/about/speed.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s3) 55%, var(--bg-s6) 100%)',
  },
  {
    num: '05',
    title: 'Results Over Looks',
    desc: 'A pretty site is not the goal. More customers, less manual work and happy users are.',
    img: '/images/about/outcome.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s6) 55%, var(--bg-s2) 100%)',
  },
  {
    num: '06',
    title: 'We Stick Around',
    desc: 'Any bugs in the first 30 days are fixed free, and you can always reach the people who built it.',
    img: '/images/about/care.png',
    gradient: 'linear-gradient(155deg, var(--bg-s1) 0%, var(--bg-s4) 50%, var(--bg-s5) 100%)',
  },
];

const SECTORS = [
  'Travel & Transport',
  'Manufacturing',
  'Printing & Supply',
  'Local Businesses',
  'Online Stores',
  'Startups & Founders',
  'SaaS Products',
  'Service Businesses',
];

export default function AboutPage() {
  const [focusedNum, setFocusedNum] = useState<string | null>(null);

  return (
    <main>
      {/* Editorial Studio Hero */}
      <HeroFrame bgImage="/images/hero-about-real.jpg" bgAlt="ClownBros team working together">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          About ClownBros
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
              Fun name.{' '}
              <span className="font-serif-editorial italic font-normal text-[#F15A3B]">
                Serious work.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-[#6B6A65] leading-relaxed">
              We’re a team of builders, not salespeople. We make websites, apps and AI tools for businesses that want to grow, without the big-agency price tag or runaround.
            </p>
          </div>
        </div>
      </HeroFrame>

      {/* Human-Centered Studio Manifesto */}
      <section className="bg-[#171817] text-[#F2EFE7] py-20 sm:py-28">
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-3">
                Why ClownBros Exists
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1]">
                A funny name. A serious commitment to your business.
              </h2>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/studio-ai-automation.jpg"
                alt="Illustration of how ClownBros builds projects"
                width={1024}
                height={576}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#9E9B93] leading-relaxed">
            <p className="font-serif-editorial text-2xl sm:text-3xl text-[#F2EFE7] leading-snug">
              &ldquo;Most agencies are serious in their sales pitch and careless in the work. We do it the other way round.&rdquo;
            </p>
            <p>
              We’ve built for travel companies, manufacturers and print businesses, so every recommendation we make comes from real projects with real customers, not theory.
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link href="/case-studies" className="btn-studio-accent !py-2.5 !px-5 !text-xs">
                See Our Client Work <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/process" className="btn-studio-outline-dark !py-2.5 !px-5 !text-xs">
                How We Deliver <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Values */}
      <section
        style={{ backgroundColor: 'var(--bg-s5)' }}
        className="text-[var(--text-ink)] py-20 sm:py-28 border-b border-[var(--border-hairline)]"
      >
        <div className="studio-container">
          <div className="mb-12">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-3">
              How We Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Six promises on every project.
            </h2>
          </div>

          <div
            onMouseLeave={() => setFocusedNum(null)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {VALUES.map((v) => {
              const isFocused = focusedNum === v.num;
              const isBlurred = focusedNum !== null && !isFocused;

              return (
                <div
                  key={v.num}
                  tabIndex={0}
                  onMouseEnter={() => setFocusedNum(v.num)}
                  onFocus={() => setFocusedNum(v.num)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setFocusedNum(null);
                    }
                  }}
                  onClick={() => setFocusedNum(isFocused ? null : v.num)}
                  style={{ background: v.gradient }}
                  className={`relative overflow-hidden p-8 rounded-[24px] border transition-all duration-300 ease-out focus:outline-none ${
                    isFocused
                      ? 'scale-[1.03] z-10 shadow-xl border-[var(--accent-orange)]/65'
                      : isBlurred
                      ? 'blur-[2.5px] opacity-60 scale-[0.985] border-[var(--border-hairline)]'
                      : 'border-[var(--border-hairline)] shadow-sm'
                  }`}
                >
                  {/* Hover/Tap-Only Full-Background Transparent PNG */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-all duration-500 ease-out ${
                      isFocused ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  >
                    <img
                      src={v.img}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="relative z-10">
                    <span className="font-mono-tech text-xs text-[var(--accent-orange)]">{v.num}</span>
                    <h3 className="font-display text-xl font-semibold mt-3 text-[var(--text-ink)]">
                      {v.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Partner With */}
      <section
        style={{ backgroundColor: 'var(--bg-s3)' }}
        className="text-[var(--text-ink)] py-16 sm:py-20"
      >
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#6B6A65] block mb-6">
            Who We Work With
          </span>
          <div className="flex flex-wrap gap-2.5">
            {SECTORS.map((s) => (
              <span
                key={s}
                className="px-4 py-2 rounded-full bg-[#F2EFE7] border border-[#171817]/15 font-display text-sm font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ClientsPartners sectionLabel="Real Clients & Partners" bgVar="var(--bg-s1)" />

      <StudioCTA />
    </main>
  );
}
