'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, WifiOff, Bell, Shield, Layers } from 'lucide-react';
import ContactModal from '@/components/ContactModal';
import StudioCTA from '@/components/StudioCTA';
import HeroAmbientBg from '@/components/HeroAmbientBg';
import { DarkHeroBackdrop } from '@/components/HeroFrame';

const SCREENS = [
  {
    id: 'sync',
    label: '01 Works Offline',
    title: 'Works Without Internet',
    subtitle: 'Your app keeps working on a weak signal and catches up automatically once back online.',
    badge: 'OFFLINE READY',
    image: '/images/viewport-mobile-real.jpg',
    items: ['Saves data on the phone', 'No lost work', 'Syncs when back online'],
  },
  {
    id: 'realtime',
    label: '02 Live Updates',
    title: 'Notifications & Live Updates',
    subtitle: 'Order tracking, chat and instant notifications that bring customers back.',
    badge: 'INSTANT',
    image: '/images/mobile-realtime-real.jpg',
    items: ['Push notifications', 'In-app chat', 'Live order status'],
  },
  {
    id: 'native',
    label: '03 Phone Features',
    title: 'Uses the Whole Phone',
    subtitle: 'Face ID and fingerprint login, camera, location and secure storage.',
    badge: 'IOS + ANDROID',
    image: '/images/mobile-biometrics-real.jpg',
    items: ['Face ID & fingerprint login', 'Secure data storage', 'Smooth, natural feel'],
  },
];

export default function MobileAppsPage() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const current = SCREENS[activeScreen];

  return (
    <main>
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedService="Mobile App"
      />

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
            <DarkHeroBackdrop src="/images/services/mobile.png" alt="Mobile app engineering" />
            <HeroAmbientBg />
            <div className="relative z-10 w-full">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
            <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
            <span>/</span>
            <span className="text-[#F15A3B]">Mobile Apps</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.03]">
                Apps your customers{' '}
                <span className="font-serif-editorial italic font-normal text-[#3154D9]">
                  actually keep using.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#6B6A65] leading-relaxed max-w-xl">
                One app that works on both iPhone and Android, built with React Native. You pay for one build instead of two, and your customers get an app that feels smooth and natural.
              </p>
              <button type="button" onClick={() => setModalOpen(true)} className="btn-studio-primary">
                <span>Build a Mobile App</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Responsive Mobile Showcase Card (Image-First, Minimal Text) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4 w-full">
              <div className="w-full max-w-[380px] rounded-3xl bg-[#202120] border border-white/15 p-3 shadow-2xl">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#171817]">
                  {SCREENS.map((screen, idx) => (
                    <Image
                      key={screen.id}
                      src={screen.image}
                      alt={`${screen.title} — mobile app preview`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className={`object-cover transition-opacity duration-500 ease-out ${
                        idx === activeScreen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(23,24,23,0.08) 0%, rgba(23,24,23,0.88) 100%)',
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F15A3B] block">
                      {current.badge}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F2EFE7] mt-0.5">
                      {current.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Responsive Pill Switcher Outside Frame */}
              <div className="flex flex-wrap items-center justify-center gap-2 w-full max-w-[380px]">
                {SCREENS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveScreen(idx)}
                    className={`px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] border transition-colors whitespace-nowrap ${
                      activeScreen === idx
                        ? 'bg-[#F15A3B] text-[#F2EFE7] border-[#F15A3B]'
                        : 'bg-[#222322] text-[#9E9B93] border-white/12 hover:text-[#F2EFE7]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: 'var(--bg-s4)' }}
        className="text-[var(--text-ink)] py-20 sm:py-24"
      >
        <div className="studio-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Layers, title: 'One App, Both Phones', desc: 'Built once with React Native, runs on iPhone and Android.' },
            { icon: WifiOff, title: 'Works Offline', desc: 'Keeps working on a weak signal and syncs later.' },
            { icon: Bell, title: 'Notifications', desc: 'Reminders and updates that bring customers back.' },
            { icon: Shield, title: 'Store Ready', desc: 'Built to Apple and Google guidelines, with help preparing your store listing.' },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="p-7 rounded-2xl bg-[#F2EFE7] border border-[#171817]/12">
                <Icon className="w-5 h-5 text-[#F15A3B] mb-4" />
                <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-[#6B6A65] leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
