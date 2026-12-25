'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Shield, Lock, FileCheck, Eye, Server } from 'lucide-react';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';

const PILLARS = [
  {
    icon: FileCheck,
    title: 'NDA & Full Ownership',
    desc: 'We’re happy to sign an NDA before you share your idea. And everything we build, including the code, designs and accounts, belongs 100% to you.',
    note: 'Signed before our first call, if you want',
  },
  {
    icon: Shield,
    title: 'Built Securely',
    desc: 'We follow standard security best practices: safe forms, protected logins, the right access for the right people, and passwords and keys kept secret.',
    note: 'Security checked before every launch',
  },
  {
    icon: Lock,
    title: 'Your Data Stays Private',
    desc: 'Your data is never shared with other clients, and we never use your code, documents or customer records to train AI models.',
    note: 'Never shared with anyone',
  },
  {
    icon: Eye,
    title: 'Full Visibility',
    desc: 'You can see the code, the progress and a live preview of your project from day one. Nothing hidden.',
    note: 'No surprises at handover',
  },
  {
    icon: Server,
    title: 'Secure Hosting & Backups',
    desc: 'Every site runs on secure HTTPS with regular backups, so if something ever goes wrong, it can be restored.',
    note: 'Hosted on accounts you own',
  },
];

export default function TrustPage() {
  return (
    <main>
      <HeroFrame bgImage="/images/hero-trust-real.jpg" bgAlt="Secure hosting">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          Trust &amp; Security
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
              Your IP, your code,{' '}
              <span className="font-serif-editorial italic font-normal text-[#3154D9]">
                your control.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-base text-[#6B6A65] leading-relaxed">
              Clear ownership, NDAs when you need them, and sensible security. Plain promises, no inflated claims.
            </p>
            <Link href="/contact" className="btn-studio-primary">
              <span>Request an NDA</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </HeroFrame>

      <section className="bg-[#171817] text-[#F2EFE7] py-20 sm:py-28">
        <div className="studio-container space-y-12">
          <div className="overflow-hidden rounded-3xl border border-[#F2EFE7]/12 bg-[#202120]">
            <Image
              src="/images/trust-shield-3d.jpg"
              alt="Illustration of a secure vault representing data privacy"
              width={1400}
              height={560}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 1280px"
              className="w-full max-h-[340px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-8 rounded-2xl bg-[#202120] border border-[#F2EFE7]/12 flex flex-col justify-between gap-6"
                >
                  <div>
                    <Icon className="w-5 h-5 text-[#F15A3B] mb-5" />
                    <h2 className="font-display text-xl font-semibold">{p.title}</h2>
                    <p className="mt-3 text-sm text-[#9E9B93] leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-[#F2EFE7]/10 font-mono-tech text-[11px] text-[#F15A3B]">
                    ✓ {p.note}
                  </div>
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
