'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, Gauge, FileCode2, BarChart3 } from 'lucide-react';
import ContactModal from '@/components/ContactModal';
import StudioCTA from '@/components/StudioCTA';
import HeroAmbientBg from '@/components/HeroAmbientBg';
import { DarkHeroBackdrop } from '@/components/HeroFrame';

export default function SEOGrowthPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedService="SEO & Growth"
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
            <DarkHeroBackdrop src="/images/services/seo.png" alt="Technical SEO and growth engineering" />
            <HeroAmbientBg />
            <div className="relative z-10 w-full">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
            <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
            <span>/</span>
            <span className="text-[#F15A3B]">SEO &amp; Growth</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
                Get found on Google.{' '}
                <span className="font-serif-editorial italic font-normal text-[#3154D9]">
                  Get more enquiries.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-5">
              <p className="text-base text-[#6B6A65] leading-relaxed">
                A great website no one finds is just an expensive secret. We help the right people find you on Google, then turn those visitors into calls and enquiries.
              </p>
              <button type="button" onClick={() => setModalOpen(true)} className="btn-studio-primary">
                <span>Get a Free SEO Check</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical SEO Audit & Schema Inspector */}
      <section
        style={{ backgroundColor: 'var(--bg-s5)' }}
        className="text-[var(--text-ink)] py-20 sm:py-24"
      >
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Search,
                title: 'SEO Health Check & Fixes',
                desc: 'We find what is stopping Google from showing your site, like broken pages, missing titles or messy structure, and fix it.',
              },
              {
                icon: Gauge,
                title: 'Faster Pages',
                desc: 'Slow sites rank lower and lose visitors. We make your pages load fast, especially on mobile.',
              },
              {
                icon: FileCode2,
                title: 'Stand Out in Search Results',
                desc: 'Star ratings, prices, FAQs and business details shown right in Google, so more people click on you.',
              },
              {
                icon: BarChart3,
                title: 'More Enquiries, Clear Reports',
                desc: 'Landing pages that turn visitors into leads, plus simple reports showing where your customers come from.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-7 rounded-2xl bg-[#F2EFE7] border border-[#171817]/12">
                  <Icon className="w-5 h-5 text-[#F15A3B] mb-4" />
                  <h2 className="font-display text-lg font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm text-[#6B6A65] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-[#171817] text-[#F2EFE7] rounded-3xl p-7 font-mono-tech text-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F2EFE7]/12">
              <span className="text-[#F15A3B]">SEO CHECKLIST</span>
              <span className="text-[#9E9B93]">WHAT WE CHECK</span>
            </div>
            {[
              'Clear page titles & headings',
              'Good-looking previews when shared on WhatsApp & social',
              'Business details Google can read',
              'Fast loading on mobile data',
              'Images described for Google & screen readers',
            ].map((line) => (
              <div key={line} className="p-3 rounded-xl bg-[#202120] border border-[#F2EFE7]/8 flex items-center gap-3">
                <span className="text-[#F15A3B]">✓</span>
                <span className="text-[#F2EFE7]/90">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
