'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, ShieldCheck } from 'lucide-react';
import HeroFrame from '@/components/HeroFrame';
import StudioCTA from '@/components/StudioCTA';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  callout?: {
    title: string;
    text: string;
  };
  afterParagraphs?: string[];
}

interface LegalDocumentPageProps {
  badge: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  alternateLabel: string;
  alternateHref: string;
  sections: LegalSection[];
}

export default function LegalDocumentPage({
  badge,
  titleLead,
  titleAccent,
  subtitle,
  effectiveDate,
  lastUpdated,
  alternateLabel,
  alternateHref,
  sections,
}: LegalDocumentPageProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <main>
      <HeroFrame>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--text-muted)] mb-6"
        >
          <Link href="/" className="hover:text-[var(--accent-orange)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[var(--accent-orange)]">{badge}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03] text-[var(--text-ink)]">
              {titleLead}{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent-orange)]">
                {titleAccent}
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-s2)]/70 p-5 space-y-3">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-orange)]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Document Details</span>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-[var(--border-hairline)]">
                <div>
                  <dt className="font-mono-tech uppercase tracking-wider text-[var(--text-muted)]">
                    Effective Date
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--text-ink)]">{effectiveDate}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech uppercase tracking-wider text-[var(--text-muted)]">
                    Last Updated
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--text-ink)]">{lastUpdated}</dd>
                </div>
              </dl>
              <Link
                href={alternateHref}
                className="inline-flex items-center gap-1.5 pt-2 text-xs font-display font-medium text-[var(--text-ink)] hover:text-[var(--accent-orange)] transition-colors"
              >
                <span>Read {alternateLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </HeroFrame>

      <section
        style={{ backgroundColor: 'var(--bg-s1)' }}
        className="text-[var(--text-ink)] py-14 sm:py-20"
      >
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-s2)] p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 pb-2 border-b border-[var(--border-hairline)]">
                On This Page
              </div>
              <nav aria-label="Table of contents" className="flex flex-col gap-1 max-h-[65vh] overflow-y-auto pr-1">
                {sections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={() => setActiveId(sec.id)}
                      className={`group flex items-baseline gap-2.5 px-2.5 py-1.5 rounded-lg text-xs leading-snug transition-colors ${
                        isActive
                          ? 'bg-[#171717] text-[#F2EFE7] font-medium'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-black/5'
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[10px] shrink-0 ${
                          isActive ? 'text-[#FF3B00]' : 'text-[var(--text-muted)]/70'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {sections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-s2)]/65 p-6 sm:p-8 lg:p-10 space-y-4"
              >
                <div className="flex items-baseline gap-3 pb-3 border-b border-[var(--border-hairline)]">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--accent-orange)]">
                    {sec.number}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-ink)]">
                    {sec.title}
                  </h2>
                </div>

                {sec.paragraphs?.map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-[var(--text-ink)]/85 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-ink)]/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)] shrink-0"
                        />
                        <span>
                          {b.label && (
                            <strong className="font-semibold text-[var(--text-ink)]">
                              {b.label}:{' '}
                            </strong>
                          )}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="mt-2 rounded-2xl border border-[#FF3B00]/25 bg-[#FF3B00]/[0.06] p-4 sm:p-5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-orange)] mb-1">
                      {sec.callout.title}
                    </div>
                    <p className="text-sm text-[var(--text-ink)]/90 leading-relaxed">
                      {sec.callout.text}
                    </p>
                  </div>
                )}

                {sec.afterParagraphs?.map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-[var(--text-ink)]/85 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </article>
            ))}

            {/* Direct Legal Contact Box */}
            <div className="rounded-3xl bg-[#171717] text-[#F2EFE7] p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF3B00]">
                  Questions or Requests
                </div>
                <h2 className="font-display text-2xl font-semibold">
                  Need clarification on these terms?
                </h2>
                <p className="text-sm text-[#F2EFE7]/75 leading-relaxed">
                  Reach out directly for privacy requests, data deletion, NDA inquiries, or custom
                  contract terms before starting your project.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  href="mailto:singhmohit101103@gmail.com"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono-tech text-[#F2EFE7] hover:border-[#FF3B00] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FF3B00]" />
                  <span>singhmohit101103@gmail.com</span>
                </a>
                <a
                  href="tel:7303061282"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono-tech text-[#F2EFE7] hover:border-[#FF3B00] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF3B00]" />
                  <span>+91 73030 61282</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
