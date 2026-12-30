import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import HeroFrame from '@/components/HeroFrame';
import ParticleTerrainBg from '@/components/ParticleTerrainBg';
import AiWhatYouGet from '@/components/AiWhatYouGet';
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
        <ParticleTerrainBg />
        <nav aria-label="Breadcrumb" className="relative z-10 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
          <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
          <span>/</span>
          <Link href="/services/ai-solutions" className="hover:text-[#F15A3B]">AI & Automation</Link>
          <span>/</span>
          <span className="text-[#F15A3B]">{service.title}</span>
        </nav>
        <div className="relative z-10 py-10 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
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

      <AiWhatYouGet
        slug={service.slug}
        title={service.title}
        includes={service.includes}
        goodFor={service.goodFor}
        stack={service.stack}
      />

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
