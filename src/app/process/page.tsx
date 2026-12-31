'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Clock, ShieldCheck, MessageSquareCode } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';

const STEPS = [
  {
    num: '01',
    id: 'stage-01',
    phase: 'Days 1–5',
    title: 'Understand Your Goal',
    desc: 'We talk through your business, your customers and what you want to achieve, then turn it into a clear plan with a fixed price and timeline.',
    fromYou: 'Your idea, goals, and any references you like',
    deliverables: ['Clear Project Plan', 'Fixed Price Quote', 'Rough Screen Sketches', 'Timeline with Dates'],
    image: '/images/hero-contact-brief.jpg',
    imageAlt: 'Project plan and laptop on a desk',
  },
  {
    num: '02',
    id: 'stage-02',
    phase: 'Weeks 1–2',
    title: 'Design It First',
    desc: 'We design every screen and give you a clickable preview, so you can try it and ask for changes before any building starts.',
    fromYou: 'Feedback on the clickable Figma preview & brand assets',
    deliverables: ['Screen Designs', 'Brand Colours & Fonts', 'Clickable Preview', 'Your Approval'],
    image: '/images/viewport-tablet-real.jpg',
    imageAlt: 'Designer reviewing screens on a tablet',
  },
  {
    num: '03',
    id: 'stage-03',
    phase: 'Weekly Progress',
    title: 'Build It in the Open',
    desc: 'We build in weekly steps and share a live preview link, so you watch your project come together and give feedback along the way.',
    fromYou: 'Quick weekly check-ins on the staging link',
    deliverables: ['Live Preview Link', 'Weekly Updates', 'Your Feedback Built In', 'Access to the Code'],
    image: '/images/hero-services-real.jpg',
    imageAlt: 'Developer building a project',
  },
  {
    num: '04',
    id: 'stage-04',
    phase: 'Before Launch',
    title: 'Test Everything',
    desc: 'We check every page and feature on phones, tablets and computers, make sure it loads fast and is secure. Nothing goes live until it works.',
    fromYou: 'Final walkthrough sign-off before going live',
    deliverables: ['Security Checks', 'Speed Check', 'Tested on All Devices', 'Forms & Payments Tested'],
    image: '/images/hero-trust-real.jpg',
    imageAlt: 'Testing a website for security',
  },
  {
    num: '05',
    id: 'stage-05',
    phase: 'Launch & After',
    title: 'Go Live & Hand Over',
    desc: 'We set up hosting, connect your domain and launch. Then we hand everything over to you and fix any bugs in the first 30 days for free.',
    fromYou: 'Domain & hosting access for seamless launch',
    deliverables: ['Hosting & Domain Setup', 'Secure HTTPS', '30 Days of Free Fixes', 'Everything Handed Over'],
    image: '/images/build-deploy-real.jpg',
    imageAlt: 'Checking a newly launched website',
  },
];

const GUARANTEES = [
  {
    icon: Clock,
    title: 'Fixed Scope & Timeline',
    desc: 'You get a written plan with clear milestones and dates before kickoff—no vague hourly surprises.',
  },
  {
    icon: MessageSquareCode,
    title: 'Live Staging Previews',
    desc: 'Never wait weeks in the dark. Review real working progress every week on a private preview link.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Ownership at Launch',
    desc: 'Once the project is paid in full, the code, designs, and accounts belong 100% to you—no lock-in.',
  },
];

const PROCESS_FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'Most marketing websites take 2–4 weeks from kickoff to launch. Custom web apps, mobile apps, and AI workflows usually take 4–8 weeks depending on scope and integrations.',
  },
  {
    q: 'How are payments structured?',
    a: 'Fixed-scope projects are split into simple milestones—typically an upfront deposit to start, a mid-project review payment, and the final balance before production handover.',
  },
  {
    q: 'What if I want to change something mid-build?',
    a: 'Small tweaks inside the approved scope are handled during weekly reviews. If you want to add new features or pages, we share a quick quote and timeline update before building them.',
  },
  {
    q: 'Do you sign an NDA before we share our idea?',
    a: 'Yes. Just mention it in your project brief and we will happily sign a mutual Non-Disclosure Agreement before reviewing any sensitive docs or code.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every launch includes 30 days of free bug fixes for anything we built. After that, you can manage it yourself with full source ownership or keep us on a flexible support plan.',
  },
];

export default function ProcessPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const jumpToStage = (idx: number) => {
    setActiveIdx(idx);
    const el = document.getElementById(STEPS[idx].id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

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

  const progressPct = ((activeIdx + 1) / STEPS.length) * 100;

  return (
    <main>
      <HeroFrame bgImage="/images/hero-process-real.jpg" bgAlt="Team planning a project on a whiteboard">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          Our Process
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03] text-[#F2EFE7]">
              Five simple steps from{' '}
              <span className="font-serif-editorial italic font-normal text-[#8FA6FF]">
                idea to launch.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-base text-[#F2EFE7]/75 leading-relaxed">
              No vague timelines or surprise bills. You know what happens next, when it happens, and what it costs.
            </p>
            <Link href="/contact" className="btn-studio-accent">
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
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.14em]">
                <span className="text-[#F15A3B]">STAGE {STEPS[activeIdx].num} OF 05</span>
                <span className="text-[#9E9B93]">{Math.round(progressPct)}%</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#F15A3B] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight">
              {STEPS[activeIdx].title}
            </h2>

            <div className="space-y-1.5 pt-4 border-t border-[#F2EFE7]/12">
              {STEPS.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-left font-mono-tech text-xs transition-all cursor-pointer ${
                    activeIdx === idx
                      ? 'bg-[#F15A3B] text-[#F2EFE7]'
                      : idx < activeIdx
                      ? 'text-[#F2EFE7]/80 hover:bg-white/5'
                      : 'text-[#9E9B93] hover:text-[#F2EFE7] hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{s.num} — {s.title.split(' ')[0]}</span>
                  </span>
                  <span className="opacity-85">{s.phase}</span>
                </button>
              ))}
            </div>

            <div className="hidden lg:block relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#202120]">
              {STEPS.map((s, idx) => (
                <Image
                  key={s.num}
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  loading="lazy"
                  sizes="30vw"
                  className={`object-cover transition-opacity duration-500 ease-out ${
                    activeIdx === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(23,24,23,0.08) 0%, rgba(23,24,23,0.6) 100%)',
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
              <article
                id={step.id}
                key={step.num}
                onClick={() => setActiveIdx(idx)}
                className={`process-step-card relative overflow-hidden p-6 sm:p-10 rounded-3xl border transition-all duration-300 scroll-mt-28 ${
                  activeIdx === idx
                    ? 'bg-[#202120] border-[#F15A3B] shadow-[0_20px_50px_-20px_rgba(241,90,59,0.25)]'
                    : 'bg-[#1C1D1C] border-[#F2EFE7]/10 hover:border-[#F2EFE7]/25'
                }`}
              >
                {/* Mobile image preview */}
                <div className="lg:hidden relative aspect-[16/9] w-full overflow-hidden rounded-2xl mb-6 border border-white/10">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    loading="lazy"
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs text-[#F15A3B]">
                    PHASE {step.num} {'//'} {step.phase}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-bold text-white/[0.06] select-none leading-none">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-base text-[#F2EFE7]/75 leading-relaxed">{step.desc}</p>

                <div className="mt-5 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-xs sm:text-sm">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8FA6FF] block mb-1">
                    What We Need From You
                  </span>
                  <span className="text-[#F2EFE7]/85">{step.fromYou}</span>
                </div>

                <div className="mt-6 pt-6 border-t border-[#F2EFE7]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9E9B93] mb-3">
                    Deliverables
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.deliverables.map((d) => (
                      <div key={d} className="font-mono-tech text-xs text-[#F2EFE7]/90 flex items-center gap-2">
                        <span className="text-[#F15A3B]">✓</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Keep Projects Smooth */}
      <section style={{ backgroundColor: 'var(--bg-s1)' }} className="text-[var(--text-ink)] py-16 sm:py-24">
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-2">
            How We Work
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] max-w-2xl">
            Built for clarity, not chaos.
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-s2)] p-7 sm:p-8 flex flex-col justify-between gap-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FF3B00]/10 border border-[#FF3B00]/25 flex items-center justify-center text-[var(--accent-orange)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process FAQ */}
      <section style={{ backgroundColor: 'var(--bg-s2)' }} className="text-[var(--text-ink)] py-16 sm:py-24 border-t border-[var(--border-hairline)]">
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-2">
              Common Questions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08]">
              Before we kick off.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Quick answers about timelines, payments, revisions, and what happens after launch.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {PROCESS_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[var(--text-ink)]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[var(--accent-orange)] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
