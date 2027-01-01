'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import LiveMonitor from '@/components/LiveMonitor';
import { PROJECT_SITES, type ProjectSite } from '@/lib/projectSites';

interface ProjectItem {
  id: string;
  num: string;
  category: string;
  badge: string;
  description: string;
  tags: string[];
  site: ProjectSite;
  liveUrl?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'ast-solutions',
    num: '01',
    category: 'Travel & Vehicle Rentals',
    badge: 'Client Project',
    description:
      'Car rentals, airport transfers and outstation trips were scattered and hard to compare. We brought everything into one fast website where customers find the right ride and enquire in seconds.',
    tags: ['Web Platform', 'UI/UX', 'SEO'],
    site: PROJECT_SITES.astSolutions,
    liveUrl: PROJECT_SITES.astSolutions.url,
  },
  {
    id: 'shri-kd-tour',
    num: '02',
    category: 'Car Rental & Transport',
    badge: 'Client Project',
    description:
      'From sedans to outstation coaches, customers struggled to see what was available on their phones. We built a clear, mobile-first fleet showcase with instant trip enquiries.',
    tags: ['Next.js', 'Local SEO', 'Booking Flow'],
    site: PROJECT_SITES.shriKd,
  },
  {
    id: 'authgrow-herbals',
    num: '03',
    category: 'Herbal & Vet Formulations',
    badge: 'Client Project',
    description:
      'A large product range that distributors found hard to browse. We organised the full catalog into a clean, mobile-ready site with direct routes for bulk orders.',
    tags: ['Web Platform', 'Catalog', 'Lead Capture'],
    site: PROJECT_SITES.authgrow,
  },
  {
    id: 'ast-cab',
    num: '04',
    category: 'Group Travel & Fleet',
    badge: 'Client Project',
    description:
      'Families and corporate groups needed to compare seating and get route quotes fast. We built a simple fleet overview with a quote request flow made for group trips.',
    tags: ['Responsive Web', 'Mobile UX', 'Quote Funnel'],
    site: PROJECT_SITES.astCab,
  },
  {
    id: 'durga-enterprises',
    num: '05',
    category: 'Printing & Commercial Supply',
    badge: 'Client Project',
    description:
      'Great print quality, but no professional way to show it to business buyers. We created a clean brand presence that turns visitors into B2B enquiries.',
    tags: ['Brand Web', 'UI Design', 'B2B Funnel'],
    site: PROJECT_SITES.durga,
  },
];

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const project = PROJECTS[active];

  // Only load a live site while the section is on screen.
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="selected-works"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--bg-s3)' }}
      className="text-[var(--text-ink)] py-16 sm:py-24 border-b border-[var(--border-hairline)]"
    >
      <div className="studio-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 sm:pb-7 mb-5 sm:mb-7 border-b border-[var(--border-hairline)]">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-1.5">
              04 — Selected Works
            </span>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06]">
              Real businesses,{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--text-muted)]">real results.</span>
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="btn-studio-outline !py-2.5 !pl-5 !pr-5 !text-sm inline-flex items-center gap-2 shrink-0"
          >
            Explore All Case Studies <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* One card: projects on the left, the chosen project's site on the right */}
        <article className="bg-[#171817] text-[#F2EFE7] rounded-2xl sm:rounded-3xl overflow-hidden border border-black/15 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-[34fr_66fr] lg:grid-rows-[minmax(0,1fr)] lg:h-[min(640px,calc(100dvh-140px))]">
            {/* Project list */}
            <div className="min-w-0 p-4 sm:p-6 xl:p-8 flex flex-col">
              <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible -mx-1 px-1 pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {PROJECTS.map((p, i) => {
                  const on = i === active;
                  return (
                    <li key={p.id} className="shrink-0">
                      <button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-pressed={on}
                        className={`group w-full text-left flex items-baseline gap-3 rounded-xl px-3 py-2.5 lg:py-3 transition-colors ${
                          on ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className={`font-mono-tech text-[11px] ${on ? 'text-[var(--accent-orange)]' : 'text-[#9E9B93]'}`}>
                          {p.num}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block font-display text-sm sm:text-base lg:text-lg font-semibold tracking-tight whitespace-nowrap transition-colors ${
                              on ? 'text-[#F2EFE7]' : 'text-[#F2EFE7]/55 group-hover:text-[#F2EFE7]/85'
                            }`}
                          >
                            {p.site.title}
                          </span>
                          <span className="hidden lg:block font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#9E9B93] mt-0.5">
                            {p.category}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Details of the chosen project */}
              <div key={project.id} className="works-detail mt-4 lg:mt-auto pt-4 border-t border-white/10">
                <p className="text-xs sm:text-sm leading-relaxed text-[#9E9B93]">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full border border-white/15">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-studio-accent !py-2 !px-4 sm:!py-2.5 sm:!px-5 !text-xs"
                    >
                      Visit Live Site <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <Link href="/case-studies" className="btn-studio-outline-dark !py-2 !px-4 sm:!py-2.5 sm:!px-5 !text-xs">
                    Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Live website monitor */}
            <div className="relative min-w-0 h-[420px] sm:h-[480px] lg:h-[min(640px,calc(100dvh-140px))] px-4 pt-4 md:p-4 md:pb-5 border-t lg:border-t-0 lg:border-l border-white/12 bg-white/[0.04]">
              <LiveMonitor key={project.id} site={project.site} active={inView} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
