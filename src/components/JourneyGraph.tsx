'use client';

import { useEffect, useRef, useState } from 'react';
import type React from 'react';

/* Our journey as a growth chart: each milestone is a point on a rising curve. */

const STEPS = [
  {
    when: 'June 2026',
    tag: 'Idea',
    title: 'An idea at work',
    body: 'We were working at a digital agency, building projects for other people’s businesses. One day it clicked: we could do this for ourselves. I told a friend, and we decided to start.',
    v: 8,
  },
  {
    when: 'June 2026',
    tag: 'First gigs',
    title: 'Freelancing first',
    body: 'We began the simple way, as freelancers. Then a client asked, “What’s your agency called?” We didn’t have a name yet, so we told them the truth: we were freelancers.',
    v: 20,
  },
  {
    when: 'June 2026',
    tag: 'Brand',
    title: 'ClownBros, half as a joke',
    body: 'We went through a long list of names. Somewhere in the jokes, ClownBros stuck. It fits us: easy to talk to, serious about the work.',
    v: 31,
  },
  {
    when: 'July 2026',
    tag: 'Site v1 → v10',
    title: 'Building our own website',
    body: 'People say AI makes websites easy. But when you are your own client, with only an idea, no content and no design, you redesign everything ten times. We’re still improving it today.',
    v: 44,
  },
  {
    when: 'Jul – Dec 2026',
    tag: '5+ clients',
    title: 'Real clients, real projects',
    body: 'While our own site kept changing, we shipped work for 5+ clients across travel, manufacturing and print. Every project taught us something new.',
    v: 70,
  },
  {
    when: 'January 2027',
    tag: 'Live',
    title: 'The launch',
    body: 'Our website goes live, and ClownBros officially steps out. This is just the start.',
    v: 94,
  },
];

const W = 1000;
const H = 320;
const TOP = 36;
const BASE = 270;
const X0 = 80;
const X1 = 920;
const PTS = STEPS.map((s, i) => ({
  x: X0 + (i * (X1 - X0)) / (STEPS.length - 1),
  y: BASE - (s.v / 100) * (BASE - TOP),
}));

// Catmull-Rom → cubic Bézier for a smooth, organic curve.
function smooth(pts: { x: number; y: number }[]) {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}
const LINE = smooth(PTS);
const AREA = `${LINE} L${X1} ${BASE} L${X0} ${BASE} Z`;
const AUTO_MS = 4200;
// Stable ambient particles drifting up through the chart.
const MOTES = Array.from({ length: 18 }, (_, i) => ({
  x: Math.round(X0 + ((i * 137) % (X1 - X0))),
  y: Math.round(TOP + ((i * 61) % (BASE - TOP))),
  r: 0.8 + (i % 3) * 0.5,
  d: 5 + (i % 5),
  delay: -((i * 0.7) % 6),
  c: i % 3 === 0 ? '#F15A3B' : i % 3 === 1 ? '#7B8CFF' : '#ffffff',
}));

const CAR_SCALE = 0.42;
const WHEEL_R = 11 * CAR_SCALE;

/** Futuristic white 4x4, drawn facing +x with its wheels resting on y = 0. */
function Suv({ wheelA, wheelB }: { wheelA: React.Ref<SVGGElement>; wheelB: React.Ref<SVGGElement> }) {
  const wheel = (ref: React.Ref<SVGGElement>, x: number) => (
    <g transform={`translate(${x} -12)`}>
      <g ref={ref}>
        <circle r="11" fill="#0d0e10" stroke="#1c1d20" strokeWidth="3" strokeDasharray="4 2" />
        <circle r="7.5" fill="#26282c" />
        <circle r="5.5" fill="#d7dbe0" />
        <g stroke="#2b2d31" strokeWidth="1.8">
          <path d="M-5.5 0H5.5M0-5.5V5.5M-3.9-3.9 3.9 3.9M3.9-3.9-3.9 3.9" />
        </g>
        <circle r="2.2" fill="#F15A3B" />
      </g>
    </g>
  );
  return (
    <g transform={`scale(${CAR_SCALE})`}>
      {/* cobalt underglow */}
      <ellipse cx="2" cy="-3" rx="58" ry="7" fill="#4C6FFF" opacity=".45" filter="url(#jg-soft)" />
      <ellipse cx="0" cy="-1" rx="48" ry="3.5" fill="#000" opacity=".35" />
      {/* headlight beam */}
      <path d="M53 -26 L120 -38 L120 -6 L53 -19 Z" fill="url(#jg-beam)" className="jg-beam" />
      <g className="jg-suspension">
        <rect x="-57" y="-40" width="12" height="29" rx="4" fill="#171717" />
        <rect x="-54" y="-37" width="5" height="23" rx="2" fill="#383838" />
        <g stroke="#171717" strokeWidth="3" strokeLinecap="round">
          <path d="M-38 -54H19M-34 -54V-49M15 -54V-49" />
        </g>
        <path
          d="M-47 -13L-47 -43Q-47 -50 -40 -50H15Q20 -50 23 -44L33 -31L47 -29Q53 -28 53 -22V-13Z"
          fill="#fff" stroke="#171717" strokeWidth="2.5" strokeLinejoin="round"
        />
        <path d="M-46 -23H52V-13H-46Z" fill="#E2E6EA" />
        {/* brand stripe */}
        <path d="M-46 -25H52" stroke="#F15A3B" strokeWidth="2.2" />
        <path d="M-46 -21.5H52" stroke="#3154D9" strokeWidth="1" opacity=".8" />
        <rect x="-41" y="-45" width="17" height="15" rx="2" fill="#17232E" />
        <rect x="-20" y="-45" width="17" height="15" rx="2" fill="#17232E" />
        <path d="M1 -45H15L26 -30H1Z" fill="#17232E" />
        <g stroke="#8FB0FF" strokeWidth="2" opacity=".45">
          <path d="M-37 -33L-29 -43M-16 -33L-8 -43M6 -33L14 -43" />
        </g>
        <g stroke="#A0A6AC" strokeWidth="1.2">
          <path d="M-22 -28V-14M-1 -28V-14M27 -28V-22" />
        </g>
        <rect x="-18" y="-20" width="7" height="2.2" rx="1" fill="#171717" />
        <rect x="3" y="-20" width="7" height="2.2" rx="1" fill="#171717" />
        <rect x="24" y="-35" width="8" height="6" rx="2" fill="#171717" />
        <text x="-45" y="-15.5" fontSize="5.5" fontWeight="900" fill="#171717" fontFamily="var(--font-mono, monospace)">CB·4×4</text>
        <g stroke="#202020" strokeWidth="5">
          <path d="M-44 -12A15 15 0 0 1 -14 -12M15 -12A15 15 0 0 1 45 -12" />
        </g>
        <rect x="-14" y="-14" width="29" height="4" rx="1" fill="#171717" />
        <rect x="44" y="-16" width="13" height="6" rx="2" fill="#171717" />
        <rect x="-52" y="-16" width="10" height="6" rx="2" fill="#171717" />
        <rect x="47" y="-26" width="6" height="7" rx="2" fill="#FFE27A" stroke="#171717" strokeWidth="1" />
        <rect x="-47" y="-28" width="5" height="9" rx="1" fill="#F43F3F" className="jg-tail" />
      </g>
      {wheel(wheelA, -29)}
      {wheel(wheelB, 30)}
      {/* dust + exhaust sparks, visible only while driving */}
      <g className="jg-dust">
        <circle cx="-48" cy="-5" r="3" fill="#9aa3b5" className="jg-puff" />
        <circle cx="-48" cy="-5" r="2" fill="#F15A3B" className="jg-puff" style={{ animationDelay: '-.35s' }} />
        <circle cx="-48" cy="-8" r="1.6" fill="#7B8CFF" className="jg-puff" style={{ animationDelay: '-.6s' }} />
      </g>
    </g>
  );
}

export default function JourneyGraph() {
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [paused, setPaused] = useState(false); // true only while the cursor is over the chart area

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-walk the milestones until the visitor picks one.
  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), active === 0 ? 2200 : AUTO_MS);
    return () => clearTimeout(t);
  }, [inView, paused, active]);

  /* ---- Car: drives along the real curve to the active milestone ---- */
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const progRef = useRef<SVGRectElement>(null);
  const wheelA = useRef<SVGGElement>(null);
  const wheelB = useRef<SVGGElement>(null);
  const lens = useRef<number[]>([]);
  const cur = useRef(0);
  const spin = useRef(0);

  const place = (len: number) => {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const total = path.getTotalLength();
    const l = Math.max(0, Math.min(total, len));
    const a = path.getPointAtLength(Math.max(0, l - 1));
    const b = path.getPointAtLength(Math.min(total, l + 1));
    const pt = path.getPointAtLength(l);
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    car.setAttribute('transform', `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${ang.toFixed(2)})`);
    progRef.current?.setAttribute('width', pt.x.toFixed(1));
    const w = `rotate(${spin.current.toFixed(1)})`;
    wheelA.current?.setAttribute('transform', w);
    wheelB.current?.setAttribute('transform', w);
  };

  // Measure where each milestone sits along the path (x is monotonic, so binary search).
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    lens.current = PTS.map((pt) => {
      let lo = 0;
      let hi = total;
      for (let k = 0; k < 30; k++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < pt.x) lo = mid;
        else hi = mid;
      }
      return (lo + hi) / 2;
    });
    place(0);
  }, []);

  useEffect(() => {
    const car = carRef.current;
    if (!inView || !car || !lens.current.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = lens.current[active];
    let raf = 0;
    let timer = 0;

    const drive = () => {
      const from = cur.current;
      const dist = target - from;
      if (reduce || Math.abs(dist) < 0.5) {
        cur.current = target;
        place(target);
        return;
      }
      const dur = Math.min(2600, Math.max(1000, Math.abs(dist) * 5));
      const t0 = performance.now();
      car.dataset.moving = 'true';
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        const len = from + dist * e;
        spin.current += (((len - cur.current) / WHEEL_R) * 180) / Math.PI;
        cur.current = len;
        place(len);
        if (k < 1) raf = requestAnimationFrame(tick);
        else {
          car.dataset.moving = 'false';
        }
      };
      raf = requestAnimationFrame(tick);
    };

    if (target < cur.current - 1) {
      // Loop back to the start: fade out, reset, fade in.
      car.style.opacity = '0';
      timer = window.setTimeout(() => {
        cur.current = 0;
        place(0);
        car.style.opacity = '1';
        drive();
      }, 450);
    } else {
      timer = window.setTimeout(() => {
        car.style.opacity = '1';
        drive();
      }, car.style.opacity === '1' ? 0 : 1800);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      car.dataset.moving = 'false';
    };
  }, [active, inView]);

  const pick = (i: number) => {
    setActive(i);
  };
  const step = STEPS[active];
  const p = PTS[active];

  return (
    <section ref={root} className="relative overflow-hidden bg-[#171817] text-[#F2EFE7] py-14 sm:py-16 lg:min-h-[100dvh] lg:flex lg:flex-col lg:justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_85%_10%,rgba(49,84,217,0.22),transparent_60%),radial-gradient(40%_50%_at_10%_90%,rgba(241,90,59,0.16),transparent_60%)]"
      />
      <div className="studio-container relative w-full">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
              Our Journey
            </span>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              From a side idea to a studio.
            </h2>
          </div>
          <div className="flex gap-8 font-mono-tech">
            {[
              ['7', 'months'],
              ['5+', 'clients'],
              ['10×', 'site redesigns'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F2EFE7]">{n}</div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#F2EFE7]/45 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-4 sm:gap-5 items-stretch"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
        {/* Chart panel */}
        <div className="relative rounded-[28px] border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-3 sm:p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between px-2 sm:px-3 pb-3 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F2EFE7]/45">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC8F] shadow-[0_0_8px_#2ECC8F]" />
              ClownBros growth · 2026 → 2027
            </span>
            <span className="hidden sm:inline">
              {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Chart of the ClownBros journey rising from June 2026 to January 2027">
            <defs>
              <linearGradient id="jg-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#3154D9" />
                <stop offset="60%" stopColor="#7B5CFF" />
                <stop offset="100%" stopColor="#F15A3B" />
              </linearGradient>
              <linearGradient id="jg-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#F15A3B" stopOpacity=".28" />
                <stop offset="55%" stopColor="#3154D9" stopOpacity=".08" />
                <stop offset="100%" stopColor="#3154D9" stopOpacity="0" />
              </linearGradient>
              <filter id="jg-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="jg-sweep" x1="0" x2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff" stopOpacity=".05" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="jg-band" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#F15A3B" stopOpacity=".22" />
                <stop offset="100%" stopColor="#F15A3B" stopOpacity="0" />
              </linearGradient>
              <filter id="jg-soft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <radialGradient id="jg-node">
                <stop offset="0%" stopColor="#F15A3B" stopOpacity=".55" />
                <stop offset="100%" stopColor="#F15A3B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="jg-beam" x1="0" x2="1">
                <stop offset="0%" stopColor="#FFE9A8" stopOpacity=".55" />
                <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
              </linearGradient>
              <clipPath id="jg-progress">
                <rect ref={progRef} x="0" y="0" height={H} width={0} />
              </clipPath>
              <clipPath id="jg-reveal">
                <rect
                  x="0" y="0" height={H}
                  width={inView ? W : 0}
                  style={{ transition: 'width 2.2s cubic-bezier(.65,0,.35,1)' }}
                />
              </clipPath>
            </defs>

            {/* grid */}
            {[0, 25, 50, 75, 100].map((g) => {
              const y = BASE - (g / 100) * (BASE - TOP);
              return (
                <g key={g}>
                  <line x1={X0 - 30} x2={W - 30} y1={y} y2={y} stroke="#fff" strokeOpacity={g ? 0.05 : 0.14} strokeDasharray={g ? '3 6' : undefined} />
                  <text x={X0 - 40} y={y + 4} textAnchor="end" fontSize="11" fill="#F2EFE7" fillOpacity=".3" fontFamily="var(--font-mono, monospace)">
                    {g}
                  </text>
                </g>
              );
            })}
            {PTS.map((pt, i) => (
              <line key={i} x1={pt.x} x2={pt.x} y1={TOP - 10} y2={BASE} stroke="#fff" strokeOpacity=".035" />
            ))}

            {/* ambient motes */}
            <g className="jg-motes">
              {MOTES.map((m, i) => (
                <circle
                  key={i} cx={m.x} cy={m.y} r={m.r} fill={m.c}
                  className="jg-mote" style={{ animationDuration: `${m.d}s`, animationDelay: `${m.delay}s` }}
                />
              ))}
            </g>

            {/* curve */}
            <g clipPath="url(#jg-reveal)">
              <path d={LINE} stroke="url(#jg-line)" strokeWidth="14" strokeOpacity=".35" filter="url(#jg-soft)" className="jg-breathe" />
              <path d={AREA} fill="url(#jg-area)" />
              <path d={LINE} stroke="url(#jg-line)" strokeWidth="3" strokeLinecap="round" filter="url(#jg-glow)" />
              <path d={LINE} stroke="#fff" strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 10" className="jg-flow" />
            </g>

            {/* progress: the travelled part of the curve burns brighter */}
            <g clipPath="url(#jg-progress)">
              <path d={LINE} stroke="#fff" strokeOpacity=".9" strokeWidth="1.6" strokeLinecap="round" />
              <path d={LINE} stroke="#F15A3B" strokeWidth="5" strokeOpacity=".35" filter="url(#jg-glow)" />
            </g>

            <path ref={pathRef} id="jg-path" d={LINE} fill="none" stroke="none" />

            {/* scanning sweep */}
            <rect x="0" y={TOP - 14} width="120" height={BASE - TOP + 14} fill="url(#jg-sweep)" className="jg-sweep" />

            {/* active marker */}
            <g style={{ transform: `translate(${p.x}px, 0)`, transition: 'transform .7s cubic-bezier(.22,1,.36,1)' }}>
              <rect x="-40" y={p.y} width="80" height={BASE - p.y} fill="url(#jg-band)" style={{ transition: 'y .7s cubic-bezier(.22,1,.36,1), height .7s cubic-bezier(.22,1,.36,1)' }} />
              <line x1="0" x2="0" y1={TOP - 14} y2={BASE} stroke="#F15A3B" strokeOpacity=".5" strokeDasharray="4 5" className="jg-dash" />
            </g>

            {/* milestone nodes */}
            {PTS.map((pt, i) => {
              const on = i === active;
              const hot = i === hover;
              const last = i === PTS.length - 1;
              const lit = on || hot || last;
              return (
                <g
                  key={i}
                  transform={`translate(${pt.x} ${pt.y})`}
                  className="cursor-pointer"
                  onClick={() => pick(i)}
                  onMouseEnter={() => { setHover(i); setActive(i); }}
                  onMouseLeave={() => setHover(null)}
                  style={{ opacity: inView ? 1 : 0, transition: `opacity .5s ease ${0.35 + i * 0.3}s` }}
                >
                  <circle r="26" fill="transparent" />
                  {/* the car sits on the active milestone, so its marker steps aside */}
                  <g style={{ transform: `scale(${on ? 0 : hot ? 1.25 : 1})`, opacity: on ? 0 : 1, transition: 'transform .45s cubic-bezier(.34,1.56,.64,1), opacity .3s ease' }}>
                    <circle r="26" fill="url(#jg-node)" opacity={hot || last ? 1 : 0} style={{ transition: 'opacity .4s' }} />
                    {(hot || last) && <circle r="10" fill={last ? '#F15A3B' : '#7B5CFF'} className="jg-ping" />}
                    <circle r="6" fill="#171817" stroke={hot || last ? '#F15A3B' : '#7B8CFF'} strokeWidth="2.5" className={hot || last ? undefined : 'jg-breathe'} style={{ transition: 'stroke .35s ease' }} />
                    <circle r="2" fill={hot || last ? '#F15A3B' : '#7B8CFF'} />
                  </g>
                  <text y={on ? -34 : -24} textAnchor="middle" fontSize="12" fontWeight="600" fill="#F2EFE7" fillOpacity={lit ? 1 : 0.45} style={{ transition: 'fill-opacity .3s' }}>
                    {STEPS[i].tag}
                  </text>
                </g>
              );
            })}

            {/* the car */}
            <g ref={carRef} className="jg-car" style={{ opacity: 0 }} data-moving="false" aria-hidden="true">
              <Suv wheelA={wheelA} wheelB={wheelB} />
            </g>

            {/* x-axis dates */}
            {PTS.map((pt, i) => (
              <text key={i} x={pt.x} y={BASE + 26} textAnchor="middle" fontSize="11" fill="#F2EFE7" fillOpacity={i === active ? 0.9 : 0.35} fontFamily="var(--font-mono, monospace)">
                {STEPS[i].when.replace(' 2026', " '26").replace(' 2027', " '27")}
              </text>
            ))}
          </svg>

        </div>

          {/* Detail card */}
          <div key={active} className="jg-fade relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 sm:p-7 flex flex-col">
            <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-[#3154D9] via-[#7B5CFF] to-[#F15A3B]" />
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#F15A3B]/15 text-[#F15A3B]">
                {step.when}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#F2EFE7]/40">
                {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
              </span>
            </div>
            <h3 className="jg-up font-display text-2xl font-semibold tracking-[-0.02em] mt-5" style={{ animationDelay: '.08s' }}>{step.title}</h3>
            <p className="jg-up mt-3 text-[15px] text-[#F2EFE7]/65 leading-relaxed" style={{ animationDelay: '.18s' }}>{step.body}</p>
            <div className="mt-auto pt-6 flex items-center gap-3">
              <div className="relative flex-1 h-[2px] rounded-full bg-white/10 overflow-hidden">
                {!paused ? (
                  <span
                    aria-hidden="true"
                    key={`bar-${active}`}
                    className="jg-bar absolute left-0 top-0 h-full bg-[#F15A3B]"
                    style={{ animationDuration: `${active === 0 ? 2200 : AUTO_MS}ms` }}
                  />
                ) : (
                  <span className="absolute left-0 top-0 h-full bg-[#F15A3B]" style={{ width: `${((active + 1) / STEPS.length) * 100}%` }} />
                )}
              </div>
              {[
                { label: 'Previous milestone', d: -1, path: 'M10 4 6 8l4 4' },
                { label: 'Next milestone', d: 1, path: 'M6 4l4 4-4 4' },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  aria-label={b.label}
                  onClick={() => pick((active + b.d + STEPS.length) % STEPS.length)}
                  className="grid place-items-center w-9 h-9 rounded-full border border-white/10 text-[#F2EFE7]/70 hover:bg-[#F15A3B] hover:border-[#F15A3B] hover:text-white transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={b.path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .jg-flow { animation: jgFlow 1.6s linear infinite; }
        @keyframes jgFlow { to { stroke-dashoffset: -24; } }
        .jg-ping { transform-box: fill-box; transform-origin: center; animation: jgPing 1.8s ease-out infinite; }
        @keyframes jgPing { from { opacity: .55; transform: scale(1); } to { opacity: 0; transform: scale(2.6); } }
        .jg-fade { animation: jgFade .5s cubic-bezier(.22,1,.36,1); }
        @keyframes jgFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .jg-bar { animation: jgBar linear forwards; }
        @keyframes jgBar { from { width: 0; } to { width: 100%; } }
        .jg-breathe { animation: jgBreathe 3.2s ease-in-out infinite; }
        @keyframes jgBreathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
        .jg-orbit { transform-box: fill-box; transform-origin: center; animation: jgSpin 6s linear infinite; }
        @keyframes jgSpin { to { transform: rotate(360deg); } }
        .jg-mote { animation: jgMote linear infinite; opacity: 0; }
        @keyframes jgMote { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: .5; } 100% { transform: translateY(-60px); opacity: 0; } }
        .jg-car { transition: opacity .45s ease; }
        .jg-suspension { animation: jgBounce .5s ease-in-out infinite; animation-play-state: paused; }
        .jg-car[data-moving="true"] .jg-suspension { animation-play-state: running; }
        @keyframes jgBounce { 50% { transform: translateY(-1.5px); } }
        .jg-dust { opacity: 0; transition: opacity .3s ease; }
        .jg-car[data-moving="true"] .jg-dust { opacity: 1; }
        .jg-puff { animation: jgPuff .9s ease-out infinite; }
        @keyframes jgPuff { from { transform: translate(0, 0); opacity: .7; } to { transform: translate(-38px, -14px); opacity: 0; } }
        .jg-beam { animation: jgBeam 1.6s ease-in-out infinite; }
        @keyframes jgBeam { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
        .jg-tail { animation: jgBeam 1.2s ease-in-out infinite; }
        .jg-up { animation: jgFade .6s cubic-bezier(.22,1,.36,1) both; }
        .jg-sweep { animation: jgSweep 6s ease-in-out infinite; }
        @keyframes jgSweep { 0% { transform: translateX(0); } 100% { transform: translateX(${W}px); } }
        .jg-dash { animation: jgFlow 1.2s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .jg-flow, .jg-ping, .jg-fade, .jg-bar, .jg-up, .jg-sweep, .jg-dash, .jg-breathe, .jg-orbit, .jg-suspension, .jg-puff, .jg-beam, .jg-tail { animation: none; }
          .jg-mote { display: none; }
        }
      `}</style>
    </section>
  );
}
