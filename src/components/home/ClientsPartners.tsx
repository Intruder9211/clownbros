'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ClientPartner {
  name: string;
  sector: string;
  logo: string;
  href?: string;
  angleDeg: number;
}

const CLIENTS_AND_PARTNERS: ClientPartner[] = [
  {
    name: 'Authgrow Herbals',
    sector: 'Herbal & Vet Formulations',
    logo: '/images/partners/authgrow-herbals.jpg',
    angleDeg: 0, // Top
  },
  {
    name: 'Shri KD Tour & Travels',
    sector: 'Car Rental & Passenger Transport',
    logo: '/images/partners/shri-kd-tour.jpg',
    angleDeg: 60, // Top-Right
  },
  {
    name: 'KD Tempo Travels',
    sector: 'Group Coaches & Fleet',
    logo: '/images/partners/kd-tempo-travels.png',
    angleDeg: 120, // Bottom-Right
  },
  {
    name: 'AST Solutions',
    sector: 'Travel & Mobility Systems',
    logo: '/images/partners/ast-solutions.jpg',
    href: 'https://astsolutions.in',
    angleDeg: 180, // Bottom
  },
  {
    name: 'Durga Enterprises',
    sector: 'Quality Printing & Commercial',
    logo: '/images/partners/durga-enterprises.png',
    angleDeg: 240, // Bottom-Left
  },
  {
    name: 'Beexin Technology',
    sector: 'Hardware & Tech — Delhi | Shenzhen',
    logo: '/images/partners/beexin-technology.jpg',
    angleDeg: 300, // Top-Left
  },
];

export default function ClientsPartners({
  sectionLabel = 'Clients & Partners',
  bgVar = 'var(--bg-s1)',
}: {
  sectionLabel?: string;
  bgVar?: string;
}) {
  const [activePartner, setActivePartner] = useState<ClientPartner | null>(null);

  return (
    <section
      id="clients-partners"
      aria-label="Clients and Business Partners"
      style={{ backgroundColor: bgVar }}
      className="text-[var(--text-ink)] py-14 sm:py-20 border-y border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="studio-container">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Copy + CTA */}
          <div className="lg:col-span-5 relative z-10 space-y-5 text-center lg:text-left">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]" aria-hidden="true" />
              {sectionLabel}
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08]">
              Trusted by real{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent-cobalt)]">
                operating businesses.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-md mx-auto lg:mx-0">
              {activePartner ? (
                <span>
                  <strong className="text-[var(--text-ink)] font-semibold">{activePartner.name}</strong> —{' '}
                  {activePartner.sector}
                </span>
              ) : (
                'Hover any partner in orbit to inspect, or connect with our team to build your next platform.'
              )}
            </p>

            {/* Compact Partner Name Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-1">
              {CLIENTS_AND_PARTNERS.map((p) => {
                const isSelected = activePartner?.name === p.name;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onMouseEnter={() => setActivePartner(p)}
                    onFocus={() => setActivePartner(p)}
                    onClick={() => setActivePartner(isSelected ? null : p)}
                    className={`font-mono-tech text-[10px] px-2.5 py-1 rounded-full border transition-colors ${
                      isSelected
                        ? 'bg-[var(--bg-ink)] text-[#F2EFE7] border-[var(--bg-ink)]'
                        : 'bg-[var(--bg-s2)]/70 text-[var(--text-muted)] border-[var(--border-hairline)] hover:border-[var(--accent-orange)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex justify-center lg:justify-start">
              <Link href="/contact" className="btn-studio-primary !py-3 !px-6 !text-xs sm:!text-sm">
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Dashed Curved Connector SVG (Desktop Only) */}
          <svg
            className="hidden lg:block pointer-events-none absolute left-[34%] top-1/2 -translate-y-1/2 w-[24%] h-36 z-0 text-[var(--text-muted)]/45"
            viewBox="0 0 260 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 8 62 C 65 62, 55 108, 96 104 C 132 100, 128 24, 246 28"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 4"
            />
            <path d="M 12 58 L 5 62 L 12 66" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>

          {/* Right Column: Clockwise Circular Orbit with ClownBros Center */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="orbit-container relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] flex items-center justify-center [--orbit-r:112px] sm:[--orbit-r:152px]">
              {/* Concentric Dashed Orbit Rings */}
              <div
                className="absolute inset-[18%] rounded-full border border-dashed border-[var(--border-hairline)] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[8%] rounded-full border border-dashed border-[var(--border-hairline)] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 rounded-full border border-dashed border-[var(--border-hairline)]/60 pointer-events-none"
                aria-hidden="true"
              />

              {/* Subtle Decorative Accent Dots */}
              <span
                className="absolute top-5 left-10 w-2.5 h-2.5 rounded-full bg-[var(--accent-cobalt)] pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute top-7 right-6 w-2.5 h-2.5 rounded-full bg-emerald-500 pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-6 right-10 w-2.5 h-2.5 rounded-full bg-[var(--accent-orange)] pointer-events-none"
                aria-hidden="true"
              />

              {/* Center Hub: ClownBros Logo */}
              <div className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#171817] border-2 border-[var(--accent-orange)]/70 shadow-lg flex flex-col items-center justify-center p-3">
                <Image
                  src="/images/clownbros-mark-light.png"
                  alt="ClownBros Studio"
                  width={48}
                  height={48}
                  className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                />
                <span className="font-mono-tech text-[8px] uppercase tracking-[0.14em] text-[#F2EFE7]/75 mt-1">
                  CLOWNBROS
                </span>
              </div>

              {/* Clockwise Rotating Orbit Track */}
              <div className="animate-orbit-cw absolute inset-0">
                {CLIENTS_AND_PARTNERS.map((partner) => {
                  const rad = (partner.angleDeg * Math.PI) / 180;
                  const xFactor = Number(Math.sin(rad).toFixed(4));
                  const yFactor = Number((-Math.cos(rad)).toFixed(4));

                  const nodeContent = (
                    <div
                      onMouseEnter={() => setActivePartner(partner)}
                      onMouseLeave={() => setActivePartner(null)}
                      title={`${partner.name} — ${partner.sector}`}
                      className="animate-orbit-ccw w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-[var(--border-hairline)] hover:border-[var(--accent-orange)] shadow-md hover:shadow-xl transition-colors duration-200 p-2 flex items-center justify-center cursor-pointer overflow-hidden"
                    >
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={68}
                        height={68}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  );

                  return (
                    <div
                      key={partner.name}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <div
                        className="pointer-events-auto"
                        style={{
                          transform: `translate(calc(${xFactor} * var(--orbit-r)), calc(${yFactor} * var(--orbit-r)))`,
                        }}
                      >
                        {partner.href ? (
                          <a
                            href={partner.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${partner.name} official website`}
                            className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                          >
                            {nodeContent}
                          </a>
                        ) : (
                          nodeContent
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
