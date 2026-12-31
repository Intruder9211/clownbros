/**
 * GrowthChart — animated "dashboard" illustration of a business growing after launch.
 * Pure SVG + CSS (classes in globals.css under "Growth chart"), loops like a GIF.
 * Deliberately shows no numbers: it's an illustration, not a claim.
 */

const BARS = [18, 24, 22, 31, 36, 34, 45, 52, 58, 66, 74, 86]; // % heights, trending up
const LINE = 'M0,150 C30,146 50,140 80,138 S130,126 160,118 S215,110 240,96 S300,70 330,58 S380,30 420,14';

const STATS = [
  { label: 'Visibility', bars: [30, 42, 38, 55, 64, 80] },
  { label: 'Enquiries', bars: [24, 30, 46, 44, 62, 78] },
  { label: 'Conversions', bars: [20, 28, 34, 48, 58, 72] },
];

export default function GrowthChart() {
  return (
    <div className="growth-chart relative w-full h-full p-5 sm:p-7 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Growth Overview
          </div>
          <div className="font-display text-base sm:text-lg font-semibold tracking-[-0.01em] mt-0.5">
            After launch, it compounds.
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white/70 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-ink)]/75">
          <span className="growth-live-dot w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Live
        </span>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex items-center gap-1 text-[11px] font-display font-medium" aria-hidden="true">
        <span className="px-2.5 py-1 rounded-full bg-[var(--text-ink)] text-[#F2EFE7]">Traffic</span>
        <span className="px-2.5 py-1 rounded-full text-[var(--text-muted)]">Leads</span>
        <span className="px-2.5 py-1 rounded-full text-[var(--text-muted)]">Revenue</span>
      </div>

      {/* Chart */}
      <div className="relative mt-3 flex-1 min-h-[150px]">
        <svg viewBox="0 0 420 170" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F15A3B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F15A3B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="growthLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F15A3B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F15A3B" />
            </linearGradient>
          </defs>

          {/* Grid */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" x2="420" y1={20 + i * 45} y2={20 + i * 45} stroke="rgba(23,24,23,0.08)" strokeDasharray="3 5" />
          ))}

          {/* Bars */}
          {BARS.map((h, i) => {
            const w = 420 / BARS.length;
            const barH = (h / 100) * 150;
            return (
              <rect
                key={i}
                className="growth-bar"
                style={{ animationDelay: `${i * 70}ms` }}
                x={i * w + w * 0.22}
                y={170 - barH}
                width={w * 0.56}
                height={barH}
                rx="3"
                fill={i === BARS.length - 1 ? '#3154D9' : 'rgba(49,84,217,0.16)'}
              />
            );
          })}

          {/* Area + line */}
          <path className="growth-area" d={`${LINE} L420,170 L0,170 Z`} fill="url(#growthArea)" />
          <path className="growth-line" d={LINE} fill="none" stroke="url(#growthLine)" strokeWidth="3" strokeLinecap="round" pathLength={1} />
        </svg>

        {/* Peak marker */}
        <div className="growth-peak absolute right-[2%] top-[8%] flex flex-col items-end">
          <span className="growth-peak-tag mb-2 inline-flex items-center gap-1 rounded-full bg-[var(--text-ink)] text-[#F2EFE7] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] whitespace-nowrap shadow-lg">
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
              <path d="M2 9 L6 3 L10 9" fill="none" stroke="#F15A3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Growing
          </span>
          <span className="relative flex w-3.5 h-3.5">
            <span className="growth-ping absolute inset-0 rounded-full bg-[#F15A3B]/50" />
            <span className="relative w-3.5 h-3.5 rounded-full bg-[#F15A3B] border-2 border-white shadow" />
          </span>
        </div>
      </div>

      {/* Axis labels */}
      <div className="mt-2 flex justify-between font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]" aria-hidden="true">
        <span>Launch</span>
        <span>Month 3</span>
        <span>Month 6</span>
        <span>Today</span>
      </div>

      {/* Mini stat cards */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {STATS.map((s, si) => (
          <div key={s.label} className="rounded-xl border border-[var(--border-hairline)] bg-white/70 p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-1">
              <span className="font-display text-[10px] sm:text-[11px] font-medium text-[var(--text-ink)]/80 truncate">{s.label}</span>
              <svg viewBox="0 0 12 12" className="w-3 h-3 shrink-0" aria-hidden="true">
                <path d="M2 9 L6 3 L10 9" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="mt-2 flex items-end gap-[3px] h-6" aria-hidden="true">
              {s.bars.map((b, bi) => (
                <span
                  key={bi}
                  className="growth-mini flex-1 rounded-[2px]"
                  style={{
                    height: `${b}%`,
                    animationDelay: `${600 + si * 120 + bi * 60}ms`,
                    backgroundColor: bi === s.bars.length - 1 ? '#F15A3B' : 'rgba(23,24,23,0.14)',
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
