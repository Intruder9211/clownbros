import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ClientPartner {
  name: string;
  monogram: string;
  sector: string;
  href?: string;
  accent: string;
}

const CLIENTS_AND_PARTNERS: ClientPartner[] = [
  {
    name: 'Durga Enterprises',
    monogram: 'DE',
    sector: 'Commercial Supply',
    accent: 'var(--accent-orange)',
  },
  {
    name: 'authgrow Herbals',
    monogram: 'AH',
    sector: 'Herbal & Vet Formulations',
    accent: 'var(--accent-cobalt)',
  },
  {
    name: 'ASTcab.com',
    monogram: 'AC',
    sector: 'Mobility & Fleet',
    href: 'https://astcab.com',
    accent: 'var(--accent-orange)',
  },
  {
    name: 'Sri kd Tour and Travels',
    monogram: 'SK',
    sector: 'Passenger Transport',
    accent: 'var(--accent-cobalt)',
  },
  {
    name: 'AST Solutions',
    monogram: 'AS',
    sector: 'Travel Operations',
    href: 'https://astsolutions.in',
    accent: 'var(--accent-orange)',
  },
];

function PartnerChip({ partner }: { partner: ClientPartner }) {
  const inner = (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--bg-s2)]/80 border border-[var(--border-hairline)] hover:border-[var(--accent-orange)] transition-colors whitespace-nowrap shrink-0 group">
      <span
        className="w-7 h-7 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-s1)] flex items-center justify-center font-display font-bold text-[11px] tracking-wider shrink-0"
        style={{ color: partner.accent }}
        aria-hidden="true"
      >
        {partner.monogram}
      </span>
      <span className="font-display text-sm font-semibold text-[var(--text-ink)] group-hover:text-[var(--accent-orange)] transition-colors">
        {partner.name}
      </span>
      <span className="hidden sm:inline font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
        · {partner.sector}
      </span>
      {partner.href && (
        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-orange)] transition-colors shrink-0" />
      )}
    </div>
  );

  if (partner.href) {
    return (
      <a
        href={partner.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${partner.name} official website`}
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-full"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

export default function ClientsPartners({
  sectionLabel = 'Clients & Partners',
  bgVar = 'var(--bg-s1)',
}: {
  sectionLabel?: string;
  bgVar?: string;
}) {
  return (
    <section
      id="clients-partners"
      aria-label="Clients and Business Partners"
      style={{ backgroundColor: bgVar }}
      className="text-[var(--text-ink)] py-4 sm:py-5 border-y border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="studio-container flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <div className="shrink-0 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] whitespace-nowrap">
            {sectionLabel}
          </span>
        </div>

        {/* Right-to-Left Infinite Marquee */}
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
        >
          <div className="animate-partner-marquee gap-3">
            {/* Track 1 */}
            <div className="flex items-center gap-3 pr-3">
              {CLIENTS_AND_PARTNERS.map((partner) => (
                <PartnerChip key={`t1-${partner.name}`} partner={partner} />
              ))}
            </div>
            {/* Track 2 (seamless loop) */}
            <div className="flex items-center gap-3 pr-3" aria-hidden="true">
              {CLIENTS_AND_PARTNERS.map((partner) => (
                <PartnerChip key={`t2-${partner.name}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
