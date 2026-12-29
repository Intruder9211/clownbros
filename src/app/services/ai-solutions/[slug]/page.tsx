import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check } from 'lucide-react';
import HeroFrame from '@/components/HeroFrame';
import StudioCTA from '@/components/StudioCTA';
import { AI_SERVICES, aiServiceHref } from '@/lib/aiServices';

type Props = { params: Promise<{ slug: string }> };

const findService = (slug: string) => AI_SERVICES.find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return { title: 'Service Not Found | ClownBros' };
  const title = `${service.title} | ClownBros`;
  return { title, description: service.intro, openGraph: { title, description: service.intro, type: 'website' } };
}

export default async function AiServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const others = AI_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <main>
      <HeroFrame bgImage="/images/services/ai.png">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
          <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
          <span>/</span>
          <Link href="/services/ai-solutions" className="hover:text-[#F15A3B]">AI & Automation</Link>
          <span>/</span>
          <span className="text-[#F15A3B]">{service.title}</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <h1 className="lg:col-span-8 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
            {service.headline[0]}{' '}
            <span className="font-serif-editorial italic font-normal text-[#F15A3B]">{service.headline[1]}</span>
          </h1>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-base text-[#F2EFE7]/75 leading-relaxed">{service.intro}</p>
            <Link href="/contact" className="btn-studio-accent">
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </HeroFrame>

      <section style={{ backgroundColor: 'var(--bg-s1)' }} className="text-[var(--text-ink)] py-16 sm:py-24">
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-2">
            What You Get
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-8">{service.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.includes.map((item) => (
              <div key={item.title} className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-s2)] border border-[var(--border-hairline)]">
                <h3 className="font-display text-lg sm:text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">Good for</h2>
              <ul className="space-y-3">
                {service.goodFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <Check className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-orange)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">What we work with</h2>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((item) => (
                  <span key={item} className="font-mono-tech text-xs px-3 py-1.5 rounded-full border border-[var(--border-hairline)]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171817] text-[#F2EFE7] py-16 sm:py-24">
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-2">How It Works</span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-8">Three simple steps</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.steps.map((step, idx) => (
              <li key={step.title} className="p-6 sm:p-8 rounded-2xl bg-[#202120] border border-[#F2EFE7]/12">
                <span className="font-mono-tech text-xs text-[#F15A3B]">0{idx + 1}</span>
                <h3 className="font-display text-lg sm:text-xl font-semibold mt-2">{step.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-[#F2EFE7]/70 leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>

          <h2 className="font-display text-xl sm:text-2xl font-semibold mt-14 mb-4">Other AI services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={aiServiceHref(s.slug)}
                className="p-5 rounded-2xl border border-[#F2EFE7]/12 hover:border-[#F15A3B] transition-colors flex items-start justify-between gap-3"
              >
                <span className="font-display text-sm font-medium">{s.title}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
