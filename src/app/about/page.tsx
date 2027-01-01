'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Plane, Factory, Printer, Store, ShoppingBag, Rocket, Layers, Briefcase } from 'lucide-react';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';
import CityCore from '@/components/CityCore';
import JourneyGraph from '@/components/JourneyGraph';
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
  { name: 'Travel & Transport', note: 'Booking sites, fleet and trip tools', Icon: Plane },
  { name: 'Manufacturing', note: 'Catalogues, dealer portals, dashboards', Icon: Factory },
  { name: 'Printing & Supply', note: 'Quotes, orders and stock tracking', Icon: Printer },
  { name: 'Local Businesses', note: 'Sites that bring in local customers', Icon: Store },
  { name: 'Online Stores', note: 'Fast stores with easy checkout', Icon: ShoppingBag },
  { name: 'Startups & Founders', note: 'From first idea to launched product', Icon: Rocket },
  { name: 'SaaS Products', note: 'Web apps, billing and user dashboards', Icon: Layers },
  { name: 'Service Businesses', note: 'Lead capture, booking and follow-ups', Icon: Briefcase },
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
            <CityCore className="w-full aspect-[4/3]" />
          </div>
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#9E9B93] leading-relaxed">
            <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#F2EFE7] leading-snug">
              &ldquo;Most agencies are serious in their sales pitch and careless in the work. We do it the other way round.&rdquo;
            </p>
            <p>
              At ClownBros, we like to keep conversations light and take our work seriously. We believe great results start with understanding your business, your customers and the challenges you face every day.
            </p>
            <p>
              We’ve built websites and digital solutions for travel companies, manufacturers and print businesses. Each project has taught us something different about how businesses operate, what customers expect and what actually drives growth.
            </p>
            <p>
              That’s why every recommendation we make comes from hands-on experience. From the first conversation to the final delivery, we focus on practical solutions, honest communication and work that genuinely makes a difference to your business.
            </p>
            <p className="font-semibold text-[#F2EFE7]">
              We bring a little humour to the process and a lot of responsibility to the outcome.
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

      <JourneyGraph />

      {/* Who We Partner With */}
      <section
        className="relative overflow-hidden text-[var(--text-ink)] py-20 sm:py-28"
        style={{ background: 'linear-gradient(180deg, var(--bg-s1) 0%, var(--bg-s1) 24%, #5a5a57 38%, #171817 54%, #171817 100%)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_100%_100%,rgba(49,84,217,0.22),transparent_60%),radial-gradient(40%_40%_at_0%_100%,rgba(241,90,59,0.16),transparent_60%)]"
        />
        <div className="studio-container relative">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
                Who We Work With
              </span>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] max-w-[16ch]">
                Built for businesses like yours.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[#171817]/60 leading-relaxed">
              Different industries, same goal: more customers and less busywork.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10 text-[#F2EFE7] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
            {SECTORS.map(({ name, note, Icon }, i) => (
              <li
                key={name}
                className="group relative bg-[#171817] p-6 sm:p-7 min-h-[170px] flex flex-col justify-between gap-8 transition-colors duration-300 hover:bg-[#1f201f]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#F15A3B] to-[#3154D9] transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-[#F2EFE7]/80 transition-colors duration-300 group-hover:text-[#F15A3B] group-hover:border-[#F15A3B]/40">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#F2EFE7]/35">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">{name}</h3>
                  <p className="mt-1.5 text-sm text-[#F2EFE7]/55 leading-relaxed">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClientsPartners sectionLabel="Real Clients & Partners" bgVar="var(--bg-s1)" />

      <StudioCTA />
    </main>
  );
}
