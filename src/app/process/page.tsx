'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';

const STEPS = [
  {
    num: '01',
    phase: 'Days 1–5',
    title: 'Understand Your Goal',
    desc: 'We talk through your business, your customers and what you want to achieve, then turn it into a clear plan with a fixed price and timeline.',
    deliverables: ['Clear Project Plan', 'Fixed Price Quote', 'Rough Screen Sketches', 'Timeline with Dates'],
    image: '/images/hero-contact-brief.jpg',
    imageAlt: 'Project plan and laptop on a desk',
  },
  {
    num: '02',
    phase: 'Weeks 1–2',
    title: 'Design It First',
    desc: 'We design every screen and give you a clickable preview, so you can try it and ask for changes before any building starts.',
    deliverables: ['Screen Designs', 'Brand Colours & Fonts', 'Clickable Preview', 'Your Approval'],
    image: '/images/viewport-tablet-real.jpg',
    imageAlt: 'Designer reviewing screens on a tablet',
  },
  {
    num: '03',
    phase: 'Weekly Progress',
    title: 'Build It in the Open',
    desc: 'We build in weekly steps and share a live preview link, so you watch your project come together and give feedback along the way.',
    deliverables: ['Live Preview Link', 'Weekly Updates', 'Your Feedback Built In', 'Access to the Code'],
    image: '/images/hero-services-real.jpg',
    imageAlt: 'Developer building a project',
  },
  {
    num: '04',
    phase: 'Before Launch',
    title: 'Test Everything',
    desc: 'We check every page and feature on phones, tablets and computers, make sure it loads fast and is secure. Nothing goes live until it works.',
    deliverables: ['Security Checks', 'Speed Check', 'Tested on All Devices', 'Forms & Payments Tested'],
    image: '/images/hero-trust-real.jpg',
    imageAlt: 'Testing a website for security',
  },
  {
    num: '05',
    phase: 'Launch & After',
    title: 'Go Live & Hand Over',
    desc: 'We set up hosting, connect your domain and launch. Then we hand everything over to you and fix any bugs in the first 30 days for free.',
    deliverables: ['Hosting & Domain Setup', 'Secure HTTPS', '30 Days of Free Fixes', 'Everything Handed Over'],
    image: '/images/build-deploy-real.jpg',
    imageAlt: 'Checking a newly launched website',
  },
];

export default function ProcessPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('.process-step-card').forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <main>
      <HeroFrame bgImage="/images/hero-process-real.jpg" bgAlt="Team planning a project on a whiteboard">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          Our Process
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
              Five simple steps from{' '}
              <span className="font-serif-editorial italic font-normal text-[#3154D9]">
                idea to launch.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-base text-[#6B6A65] leading-relaxed">
              No vague timelines or surprise bills. You know what happens next, when it happens, and what it costs.
            </p>
            <Link href="/contact" className="btn-studio-primary">
              <span>Start With a Free Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </HeroFrame>

      {/* Scroll-Driven 5-Stage Journey */}
      <section ref={containerRef} className="bg-[#171817] text-[#F2EFE7] py-20 sm:py-28">
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Progress Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F15A3B]">
              STAGE {STEPS[activeIdx].num} OF 05
            </div>
            <h2 className="font-display text-3xl font-semibold leading-tight">
              {STEPS[activeIdx].title}
            </h2>
            <div className="space-y-2 pt-4 border-t border-[#F2EFE7]/12">
              {STEPS.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-left font-mono-tech text-xs transition-colors ${
                    activeIdx === idx
                      ? 'bg-[#F15A3B] text-[#F2EFE7]'
                      : 'text-[#9E9B93] hover:text-[#F2EFE7]'
                  }`}
                >
                  <span>{s.num} — {s.title.split(' ')[0]}</span>
                  <span>{s.phase}</span>
                </button>
              ))}
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#202120]">
              {STEPS.map((s, idx) => (
                <Image
                  key={s.num}
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className={`object-cover transition-opacity duration-500 ease-out ${
                    activeIdx === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(23,24,23,0.08) 0%, rgba(23,24,23,0.55) 100%)',
                }}
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F2EFE7]/90 bg-[#171817]/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                  {STEPS[activeIdx].num} · {STEPS[activeIdx].phase}
                </span>
              </div>
            </div>
          </div>

          {/* 5 Detailed Stage Cards */}
          <div className="lg:col-span-8 space-y-8">
            {STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`process-step-card p-8 sm:p-10 rounded-3xl border transition-colors ${
                  activeIdx === idx
                    ? 'bg-[#202120] border-[#F15A3B]'
                    : 'bg-[#1C1D1C] border-[#F2EFE7]/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs text-[#F15A3B]">
                    PHASE {step.num} {'//'} {step.phase}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-base text-[#9E9B93] leading-relaxed">{step.desc}</p>

                <div className="mt-6 pt-6 border-t border-[#F2EFE7]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {step.deliverables.map((d) => (
                    <div key={d} className="font-mono-tech text-xs text-[#F2EFE7]/85 flex items-center gap-2">
                      <span className="text-[#F15A3B]">✓</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
