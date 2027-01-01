import type React from 'react';
import s from './CityCore.module.css';

/**
 * Isometric "digital city" for the Company menu: dark extruded blocks,
 * glowing orange/blue traces and data packets flowing into a central
 * ClownBros tower. Transparent background, edges fade out. Pure SVG + CSS.
 */

const S = 13; // grid unit in px
const C = Math.cos(Math.PI / 6);
const r2 = (n: number) => Math.round(n * 100) / 100;
const P = (x: number, y: number, z = 0) => `${r2((x - y) * C * S)},${r2((x + y) * 0.5 * S - z * S)}`;
const poly = (...pts: [number, number, number][]) => pts.map((p) => P(...p)).join(' ');

const ORANGE = '#F15A3B';
const COBALT = '#4C6FFF';

// Deterministic pseudo-random so server and client render the same city.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

type Block = { x: number; y: number; w: number; d: number; h: number; glow?: 'o' | 'b'; key: string };

const ROADS = new Set([-4, 3]);
const BLOCKS: Block[] = (() => {
  const rand = rng(7);
  const out: Block[] = [];
  for (let i = -7; i <= 6; i++) {
    for (let j = -7; j <= 6; j++) {
      if (ROADS.has(i) || ROADS.has(j)) continue;
      if (i >= -1 && i <= 0 && j >= -1 && j <= 0) continue; // tower plot
      const dist = Math.max(Math.abs(i + 0.5), Math.abs(j + 0.5));
      const inner = dist < 3.5;
      if (!inner && rand() < 0.18) continue; // gaps in the outer city
      const m = 0.14;
      const h = inner ? 0.9 + rand() * 1.9 : 0.35 + rand() * (dist < 5 ? 1.3 : 0.7);
      const glow = inner && rand() < 0.55 ? (rand() < 0.5 ? 'o' : 'b') : undefined;
      out.push({ x: i + m, y: j + m, w: 1 - 2 * m, d: 1 - 2 * m, h: r2(h), glow, key: `${i}:${j}` });
    }
  }
  // Central tower
  out.push({ x: -1 + 0.08, y: -1 + 0.08, w: 1.84, d: 1.84, h: 3.6, glow: 'o', key: 'tower' });
  // Painter's order: back (small x+y) to front.
  return out.sort((a, b) => a.x + a.y + a.w - (b.x + b.y + b.w));
})();

// Lanes run along the two road bands in both directions.
const LANES: { d: string; c: string; delay: number }[] = [];
[-3.5, 3.5].forEach((r, k) => {
  LANES.push({ d: `M${P(r - 0.18, -8)} L${P(r - 0.18, 8)}`, c: ORANGE, delay: k * 0.7 });
  LANES.push({ d: `M${P(r + 0.18, 8)} L${P(r + 0.18, -8)}`, c: COBALT, delay: 0.4 + k * 0.7 });
  LANES.push({ d: `M${P(-8, r - 0.18)} L${P(8, r - 0.18)}`, c: COBALT, delay: 0.2 + k * 0.7 });
  LANES.push({ d: `M${P(8, r + 0.18)} L${P(-8, r + 0.18)}`, c: ORANGE, delay: 0.6 + k * 0.7 });
});
// Feeders from the roads into the tower.
const FEEDERS = [
  { d: `M${P(-3.5, -0.3)} C${P(-2.5, -0.3)} ${P(-2, -0.4)} ${P(-1, -0.4)}`, c: ORANGE },
  { d: `M${P(-0.3, -3.5)} C${P(-0.3, -2.5)} ${P(-0.4, -2)} ${P(-0.4, -1)}`, c: COBALT },
  { d: `M${P(3.5, 0.3)} C${P(2.5, 0.3)} ${P(2, 0.4)} ${P(1, 0.4)}`, c: COBALT },
  { d: `M${P(0.3, 3.5)} C${P(0.3, 2.5)} ${P(0.4, 2)} ${P(0.4, 1)}`, c: ORANGE },
];

function Box({ b }: { b: Block }) {
  const { x, y, w, d, h } = b;
  const top = poly([x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]);
  const right = poly([x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]);
  const left = poly([x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]);
  const glow = b.glow === 'o' ? ORANGE : b.glow === 'b' ? COBALT : null;
  // Pseudo-random but stable per block: most blocks drift up and down on z.
  const seed = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
  const bob = b.key !== 'tower' && seed > 0.25;
  const style = bob
    ? ({
        '--z': `${r2(-(2 + seed * 7))}px`,
        animationDuration: `${r2(3.2 + seed * 3)}s`,
        animationDelay: `${r2(-seed * 6)}s`,
      } as React.CSSProperties)
    : undefined;
  return (
    <g className={bob ? s.bob : undefined} style={style}>
      <polygon points={left} fill="#121418" />
      <polygon points={right} fill="#1a1d23" />
      <polygon points={top} fill="#262a31" stroke="#3a3f48" strokeWidth=".5" />
      {glow && (
        <>
          {/* base rim glow */}
          <polyline
            points={poly([x, y + d, 0.02], [x + w, y + d, 0.02], [x + w, y, 0.02])}
            stroke={glow} strokeWidth="1.4" className={s.rim}
            style={{ animationDelay: `${r2((x * 7 + y * 3) % 3)}s` }}
          />
          {/* top edge light */}
          <polyline
            points={poly([x, y + d, h], [x + w, y + d, h], [x + w, y, h])}
            stroke={glow} strokeWidth=".8" strokeOpacity=".55"
          />
        </>
      )}
    </g>
  );
}

export default function CityCore({ className = '' }: { className?: string }) {
  const tower = BLOCKS.find((b) => b.key === 'tower')!;
  const { x, y, w, h } = tower;
  // Affine map of the unit square onto the tower's top face, for the logo.
  const [ox, oy] = P(x + 0.32, y + 0.32, h).split(',').map(Number);
  const k = w - 0.64;
  const logo = `matrix(${r2(C * S * k)} ${r2(0.5 * S * k)} ${r2(-C * S * k)} ${r2(0.5 * S * k)} ${ox} ${oy})`;

  return (
    <div className={`${s.root} ${className}`} aria-hidden="true">
      <svg viewBox="-160 -120 320 230" preserveAspectRatio="xMidYMid meet" fill="none">
        <defs>
          <filter id="cc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="cc-fade" cx="50%" cy="48%" r="55%">
            <stop offset="55%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </radialGradient>
          <mask id="cc-mask">
            <rect x="-160" y="-120" width="320" height="230" fill="url(#cc-fade)" />
          </mask>
        </defs>

        <g mask="url(#cc-mask)" className={s.drift}>
          {/* ground grid */}
          <g stroke="#ffffff" strokeOpacity=".05" strokeWidth=".5">
            {Array.from({ length: 17 }, (_, n) => n - 8).map((n) => (
              <g key={n}>
                <path d={`M${P(n, -8)} L${P(n, 8)}`} />
                <path d={`M${P(-8, n)} L${P(8, n)}`} />
              </g>
            ))}
          </g>

          {/* traces + packets */}
          <g filter="url(#cc-glow)">
            {[...LANES, ...FEEDERS.map((f, i) => ({ ...f, delay: 1 + i * 0.35 }))].map((l, i) => (
              <g key={i}>
                <path d={l.d} stroke={l.c} strokeOpacity=".35" strokeWidth="1" />
                <path
                  d={l.d} stroke={l.c} strokeWidth="2" strokeLinecap="round" pathLength={100}
                  className={s.packet} style={{ animationDelay: `${l.delay}s` }}
                />
              </g>
            ))}
          </g>

          {BLOCKS.map((b) => (
            <Box key={b.key} b={b} />
          ))}

          {/* tower crown: logo + pulse + rising data */}
          <g filter="url(#cc-glow)">
            <polygon
              points={poly([x, y, h], [x + w, y, h], [x + w, y + w, h], [x, y + w, h])}
              stroke={ORANGE} strokeWidth="1" className={s.crown}
            />
          </g>
          <image href="/images/clownbros-mark-light.png" width="1" height="1" transform={logo} preserveAspectRatio="xMidYMid meet" />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i} r="1.2" fill={i % 2 ? COBALT : ORANGE} className={s.rise}
              cx={r2((i - 1.5) * 6)} cy={Number(P(x + w / 2, y + w / 2, h).split(',')[1])}
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
