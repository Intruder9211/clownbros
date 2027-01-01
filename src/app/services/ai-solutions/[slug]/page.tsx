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

          <div className="mt-20 mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#F15A3B]">
                Explore more
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] mt-2">
                Other AI services
              </h2>
            </div>
            <Link
              href="/services/ai-solutions"
              className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F2EFE7]/55 hover:text-[#F15A3B] transition-colors inline-flex items-center gap-1.5"
            >
              All AI solutions <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((s, i) => (
              <Link
                key={s.slug}
                href={aiServiceHref(s.slug)}
                className="group relative isolate overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.02] p-6 min-h-[220px] flex flex-col backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#F15A3B]/35 hover:shadow-[0_24px_60px_-30px_rgba(241,90,59,0.45)]"
              >
                {/* hover glow */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(80%_70%_at_100%_0%,rgba(49,84,217,0.22),transparent_60%),radial-gradient(70%_60%_at_0%_100%,rgba(241,90,59,0.18),transparent_60%)]"
                />
                {/* top scan line */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#F15A3B] via-[#F15A3B] to-[#3154D9] transition-transform duration-700 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#F2EFE7]/40">
                    AI / {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="grid place-items-center w-9 h-9 rounded-full border border-white/10 text-[#F2EFE7]/70 transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#F15A3B] group-hover:border-[#F15A3B] group-hover:text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold tracking-[-0.01em] mt-8">{s.title}</h3>
                <p className="mt-2 text-sm text-[#F2EFE7]/55 leading-relaxed">{s.short}.</p>
                <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                  {s.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] tracking-[0.04em] px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-[#F2EFE7]/55 transition-colors duration-300 group-hover:border-[#3154D9]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
