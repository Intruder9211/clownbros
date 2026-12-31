import Link from 'next/link';
import { ArrowUpRight, Code2, Headphones, ShieldCheck, Workflow } from 'lucide-react';
import GrowthChart from '@/components/home/GrowthChart';

const PHILOSOPHY_PILLARS = [
  {
    icon: Headphones,
    title: 'Talk to the Builders Directly',
    desc: 'No middlemen or account managers passing messages around. You speak directly with the engineers and designers building your product.',
  },
  {
    icon: Code2,
    title: '100% Ownership, Zero Lock-In',
    desc: 'Once paid in full, the source code, designs, and infrastructure belong completely to you—clean, documented, and easy to extend.',
  },
  {
    icon: ShieldCheck,
    title: 'Here After Launch Too',
    desc: 'Every project includes 30 days of free bug fixes after go-live, plus ongoing support whenever you are ready to scale.',
  },
];

export default function PhilosophySection() {
  return (
    <section
      style={{ backgroundColor: 'var(--bg-s5)' }}
      className="text-[var(--text-ink)] py-20 sm:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="studio-container">
        {/* Top: statement (left) + illustration (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 xl:col-span-6">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-5">
              06 — Our Philosophy
            </span>

            <h2 className="font-display text-[clamp(2rem,3.5vw,3.05rem)] font-semibold tracking-[-0.035em] leading-[1.04]">
              Disciplined engineering.
              <br />
              <span className="text-[var(--accent-cobalt)]">Accountable delivery.</span>
            </h2>

            <figure className="mt-8 max-w-xl">
              <blockquote className="text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
                &ldquo;Your customers should never have to think twice about how to use what we build. That&apos;s the
                whole job.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-ink)]/70">
                <span className="h-px w-8 bg-[var(--accent-orange)]" aria-hidden="true" />
                The principle behind every build
              </figcaption>
            </figure>

            <div className="mt-10 flex flex-wrap items-center gap-2.5">
              <Link href="/about" className="btn-lux-primary group">
                <span className="btn-lux-shine" aria-hidden="true" />
                <span className="relative">Read About Us</span>
                <span className="btn-lux-icon">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link href="/process" className="btn-lux-ghost group">
                <span className="btn-lux-ghost-icon">
                  <Workflow className="w-3.5 h-3.5" />
                </span>
                <span>See Our Process</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link href="/trust" className="btn-lux-ghost group">
                <span className="btn-lux-ghost-icon">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                <span>Trust &amp; Security</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative min-h-[380px] sm:min-h-[420px] rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-s1)] overflow-hidden shadow-[0_30px_60px_-40px_rgba(23,24,23,0.35)]">
              <GrowthChart />
            </div>
          </div>
        </div>

        {/* Bottom: three principles in one unified panel */}
        <ol className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-s1)]/70 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)] overflow-hidden">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <li
                key={pillar.title}
                className="group relative p-7 sm:p-8 lg:p-10 flex flex-col gap-5 transition-colors duration-300 hover:bg-[var(--bg-s1)]"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-s5)] flex items-center justify-center text-[var(--accent-orange)] transition-colors duration-300 group-hover:bg-[var(--accent-orange)] group-hover:text-white group-hover:border-[var(--accent-orange)]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / 03
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug tracking-[-0.015em]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">{pillar.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
