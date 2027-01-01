'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Monitor, Tablet, Smartphone } from 'lucide-react';
import ContactModal from '@/components/ContactModal';
import StudioCTA from '@/components/StudioCTA';
import HeroAmbientBg from '@/components/HeroAmbientBg';
import { DarkHeroBackdrop } from '@/components/HeroFrame';

export default function WebDevelopmentPage() {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [modalOpen, setModalOpen] = useState(false);

  const VIEWPORT_PREVIEWS = [
    {
      id: 'desktop' as const,
      icon: Monitor,
      label: 'Desktop',
      dims: '1440 × 900',
      image: '/images/viewport-desktop-real.jpg',
      alt: 'Website shown on a desktop monitor and laptop',
    },
    {
      id: 'tablet' as const,
      icon: Tablet,
      label: 'Tablet',
      dims: '1024 × 768',
      image: '/images/viewport-tablet-real.jpg',
      alt: 'Website shown on a tablet',
    },
    {
      id: 'mobile' as const,
      icon: Smartphone,
      label: 'Mobile',
      dims: '390 × 844',
      image: '/images/viewport-mobile-real.jpg',
      alt: 'Website shown on a phone',
    },
  ];

  const activePreview = VIEWPORT_PREVIEWS.find((v) => v.id === viewport) || VIEWPORT_PREVIEWS[0];

  return (
    <main>
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedService="Web Development"
      />

      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--bg-s1)' }}
        className="text-[var(--text-ink)] pt-[88px] sm:pt-[92px] pb-3 sm:pb-4 px-3 sm:px-5"
      >
        <div
          style={{
            background:
              'linear-gradient(135deg, var(--accent-orange) 0%, var(--accent-cobalt) 50%, var(--accent-orange) 100%)',
          }}
          className="w-full max-w-[1440px] mx-auto p-[2px] rounded-[26px] sm:rounded-[34px] shadow-sm"
        >
          <div
            style={{ backgroundColor: '#171817' }}
            className="relative overflow-hidden w-full min-h-[55vh] flex flex-col justify-center rounded-[24px] sm:rounded-[32px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 text-[#F2EFE7] hero-dark-mode"
          >
            <DarkHeroBackdrop src="/images/services/web.png" alt="Web development systems" />
            <HeroAmbientBg />
            <div className="relative z-10 w-full">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
            <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
            <span>/</span>
            <span className="text-[#F15A3B]">Web Development</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
                Web platforms built for{' '}
                <span className="font-serif-editorial italic font-normal text-[#F15A3B]">
                  customers, not just looks.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-5">
              <p className="text-base text-[#6B6A65] leading-relaxed">
                From business websites and online stores to custom web apps and SaaS products. Fast, easy to use, and built to turn visitors into customers.
              </p>
              <button type="button" onClick={() => setModalOpen(true)} className="btn-studio-primary">
                <span>Start Your Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Browser / Responsive Showcase */}
      <section className="bg-[#171817] text-[#F2EFE7] py-20 sm:py-24">
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Controls + Breakpoint Architecture */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F15A3B]">
                  Looks Great Everywhere
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold mt-1.5 leading-tight">
                  Perfect on phones, tablets and laptops.
                </h2>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#222322] border border-[#F2EFE7]/12">
                {VIEWPORT_PREVIEWS.map((v) => {
                  const Icon = v.icon;
                  const active = viewport === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setViewport(v.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-tech text-xs transition-colors ${
                        active ? 'bg-[#F15A3B] text-[#F2EFE7]' : 'text-[#9E9B93] hover:text-[#F2EFE7]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{v.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#202120] border border-[#F2EFE7]/15 p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F2EFE7]/10">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#F15A3B]">
                      LIVE PREVIEW // {activePreview.dims}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      Built for {activePreview.label}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[#F2EFE7]/8 border border-[#F2EFE7]/12">
                    Loads Fast
                  </span>
                </div>

                <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'}`}>
                  {[
                    { title: 'Looks Right', desc: 'Clean layout that adjusts to any screen size' },
                    { title: 'Works Right', desc: 'Forms, bookings and payments that just work' },
                    { title: 'Loads Fast', desc: 'Pages open quickly, even on slow mobile data' },
                  ].map((b) => (
                    <div key={b.title} className="p-3.5 rounded-xl bg-[#171817] border border-[#F2EFE7]/10">
                      <div className="font-display text-sm font-semibold">{b.title}</div>
                      <p className="mt-1 text-xs text-[#9E9B93] leading-relaxed">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Realistic Device Photography */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#202120] border border-[#F2EFE7]/15 overflow-hidden shadow-2xl">
                <div className="px-4 py-3 bg-[#1B1C1B] border-b border-[#F2EFE7]/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F15A3B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F2EFE7]/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F2EFE7]/20" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#9E9B93]">
                    app.clownbros.studio // {viewport.toUpperCase()}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#3154D9]">SSR + EDGE</span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#171817]">
                  {VIEWPORT_PREVIEWS.map((v) => (
                    <Image
                      key={v.id}
                      src={v.image}
                      alt={v.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className={`object-cover transition-opacity duration-500 ease-out ${
                        viewport === v.id ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(23,24,23,0.05) 0%, rgba(23,24,23,0.45) 100%)',
                    }}
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F2EFE7]/90 bg-[#171817]/75 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                      {activePreview.label} Breakpoint · {activePreview.dims}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Breakdown */}
      <section
        style={{ backgroundColor: 'var(--bg-s4)' }}
        className="text-[var(--text-ink)] py-20 sm:py-24"
      >
        <div className="studio-container grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Business Websites',
              desc: 'A fast, professional website that explains what you do and gets people to contact you. Built on Next.js, WordPress or whatever suits you, and easy for you to update.',
            },
            {
              title: 'Online Stores',
              desc: 'Sell online with a store that is easy to browse and easy to buy from. Shopify, WooCommerce or fully custom, with payments and delivery set up.',
            },
            {
              title: 'Custom Web Apps & SaaS',
              desc: 'Client portals, booking systems, dashboards or your own SaaS product. We build the whole thing, from logins and payments to the admin panel.',
            },
            {
              title: 'Speed & Fixes',
              desc: 'Slow site losing you customers? We find what is dragging it down and fix it, so pages load fast and Google ranks you better.',
            },
            {
              title: 'Hosting, Domains & Launch',
              desc: "We handle hosting, domains, SSL and launch, so you don’t have to. Already live? We can move your site to faster, cheaper hosting and set up backups without downtime.",
            },
          ].map((item, i, arr) => (
            <div key={item.title} className={`${i === arr.length - 1 ? 'md:col-span-2 ' : ''}p-8 rounded-2xl bg-[#E8E3D8]/60 border border-[#171817]/12`}>
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-[#6B6A65] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
