'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';

/**
 * Miniature sign crew for the Company menu. Designed for a dark background.
 * Use <AgentsBuild className="..." /> as before. Pass logoSrc={null} for the
 * built-in vector initials, or use a transparent, single-colour logo.
 * React only measures the image once. SVG and CSS handle all motion.
 */

const DEFAULT_LOGO = '/images/clownbros-mark-light.png';
const LOOP = 10.8;
const STRIDES = 12;
const TRAVEL = 182;
const RISE = 44;
const START = 69;
const ROLLER_Y = 123;
const DECK = 164;
const STEEL = '#233246';
const NAVY = '#172539';
const GOLD = '#ffb536';
const BONE = '#fff3d5';
const BLUE = '#385fd4';
const ORANGE = '#f6592f';
type Finish = (name: string) => string;
type Tone = 'honey' | 'umber' | 'tan';
type Hat = 'yellow' | 'ivory' | 'orange';
const tones = {
  honey: ['#f2ab71', '#bf684a'],
  umber: ['#b46b48', '#764234'],
  tan: ['#d88b58', '#964e35'],
};

type Bounds = { x: number; y: number; w: number; h: number };
type Mark = Bounds & { src: string; image: Bounds };

// Find the visible ink inside padded PNGs without modifying the source asset.
function measure(img: HTMLImageElement, src: string): Mark | null {
  const k = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas');
  const w = (c.width = Math.max(1, Math.round(img.naturalWidth * k)));
  const h = (c.height = Math.max(1, Math.round(img.naturalHeight * k)));
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  let l = w,
    r = -1,
    t = h,
    b = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (pixels[(y * w + x) * 4 + 3] < 36) continue;
      l = Math.min(l, x);
      r = Math.max(r, x);
      t = Math.min(t, y);
      b = Math.max(b, y);
    }
  }
  if (l > r || t > b) return null;
  const scale = Math.min(172 / (r - l + 1), 88 / (b - t + 1));
  const width = (r - l + 1) * scale,
    height = (b - t + 1) * scale;
  const x = 160 - width / 2,
    y = 145 - height / 2;
  return { src, x, y, w: width, h: height, image: { x: x - l * scale, y: y - t * scale, w: w * scale, h: h * scale } };
}

function useMark(src: string | null) {
  const [mark, setMark] = useState<Mark | null>(null);
  useEffect(() => {
    if (!src) return;
    let alive = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!alive) return;
      try {
        setMark(measure(img, src));
      } catch {
        setMark(null);
      }
    };
    img.onerror = () => {
      if (alive) setMark(null);
    };
    img.src = src;
    return () => {
      alive = false;
      img.onload = img.onerror = null;
    };
  }, [src]);
  return mark?.src === src ? mark : null;
}

// Generate compact keyframes once, with fixed-length links and pinned joints.
const fmt = (v: number) => Number(v.toFixed(3));
const deg = (r: number) => fmt((r * 180) / Math.PI);
const move = (x: number, y: number) => 'translate(' + fmt(x) + 'px,' + fmt(y) + 'px)';
const turn = (a: number) => 'rotate(' + fmt(a) + 'deg)';
const frame = (pct: number, value: string) => fmt(pct) + '%{transform:' + value + '}';
const ease = (t: number) => t * t * (3 - 2 * t);
function sequence(n: number, pose: (t: number) => string) {
  return Array.from({ length: n + 1 }, (_, i) => frame((i * 100) / n, pose(i / n))).join('');
}
function liftFrames(pose: (p: number) => string) {
  const section = (at: number, reverse: boolean) =>
    Array.from({ length: 11 }, (_, i) => frame(at + i, pose(ease(reverse ? 1 - i / 10 : i / 10)))).join('');
  return frame(0, pose(0)) + section(36, false) + section(88, true) + frame(100, pose(0));
}
const scissor = (tier: number, side: number) =>
  liftFrames((p) => {
    const h = (47 - p * RISE) / 2;
    return move(0, -(tier + 0.5) * h) + ' ' + turn(side * deg(Math.asin(h / 31)));
  });
const travel = (distance: number, unit = 'px', fn = 'translateX') =>
  '0%,3%,79%,100%{transform:' + fn + '(0' + unit + ')}36%,46%{transform:' + fn + '(' + fmt(distance) + unit + ')}';

// The stance foot moves backwards at the same speed as the carrier moves
// forwards. The swinging foot clears the ground, then lands heel first.
const stride = 408 / STRIDES;
const hipY = (t: number) => -23.2 + 0.72 * Math.cos(t * 4 * Math.PI);
function gait(t: number) {
  const s = Math.max(0, 2 * t - 1);
  const x = stride * (0.25 - t + ease(s));
  const y = -3.2 - 5.2 * Math.sin(Math.PI * s) * (1.3 - 0.6 * s);
  const dy = y - hipY(t);
  const a = Math.atan2(-x, dy);
  const bend = Math.acos(Math.min(1, Math.hypot(x, dy) / 21.6));
  return [
    move(0, hipY(t)) + ' ' + turn(deg(a - bend)),
    move(0, hipY(t)) + ' ' + turn(deg(a - bend)) + ' translateY(10.8px) ' + turn(deg(2 * bend)),
    move(x, y) + ' ' + turn(s ? 25 * Math.sin(2 * Math.PI * s) * (1 - 0.55 * s) : 0),
  ];
}

const CSS = `
.cb-signcrew { --shift:${LOOP}s; --step:${LOOP / STRIDES}s; display:block; width:100%; height:100%; pointer-events:none; user-select:none; overflow:hidden }
.cb-signcrew [class^="cbsc-"] { transform-box:view-box; transform-origin:0 0 }
.cbsc-travel { animation:cbsc-travel var(--shift) cubic-bezier(.37,0,.63,1) infinite }
.cbsc-spin { animation:cbsc-spin var(--shift) cubic-bezier(.37,0,.63,1) infinite }
.cbsc-deck { animation:cbsc-deck var(--shift) linear infinite }
.cbsc-axle { transform:translateY(-23.5px); animation:cbsc-axle var(--shift) linear infinite }
${[0, 1]
  .flatMap((tier) =>
    [-1, 1].map((side) => {
      const n = 'cbsc-link' + tier + (side < 0 ? 'a' : 'b');
      return (
        '.' +
        n +
        '{transform:' +
        move(0, -(tier + 0.5) * 23.5) +
        ' ' +
        turn(side * deg(Math.asin(23.5 / 31))) +
        ';animation:' +
        n +
        ' var(--shift) linear infinite}@keyframes ' +
        n +
        '{' +
        scissor(tier, side) +
        '}'
      );
    }),
  )
  .join('')}
@keyframes cbsc-travel { ${travel(TRAVEL)} }
@keyframes cbsc-spin { ${travel((TRAVEL * 180) / (5.5 * Math.PI), 'deg', 'rotate')} }
@keyframes cbsc-deck { ${liftFrames((p) => move(0, p * RISE))} }
@keyframes cbsc-axle { ${liftFrames((p) => move(0, (p * RISE - 47) / 2))} }
.cbsc-top { animation:cbsc-top var(--shift) cubic-bezier(.37,0,.63,1) infinite }
@keyframes cbsc-top { 0%,3% {transform:translateX(0)} 36%,100% {transform:translateX(${TRAVEL}px)} }
.cbsc-bottom { animation:cbsc-bottom var(--shift) linear infinite }
.cbsc-paint { animation:cbsc-paint var(--shift) ease-in-out infinite }
.cbsc-shine { animation:cbsc-shine var(--shift) ease-in-out infinite }
@keyframes cbsc-bottom { 0%,38% {opacity:0} 39%,100% {opacity:1} }
@keyframes cbsc-paint { 0%,90% {opacity:1} 98%,100% {opacity:0} }
@keyframes cbsc-shine { 0%,79% {transform:translateX(-95px)} 91%,100% {transform:translateX(300px)} }
.cbsc-walk { animation:cbsc-walk var(--shift) linear calc(var(--shift) * -.47) infinite; transform:translateX(155px) }
@keyframes cbsc-walk { from {transform:translateX(364px)} to {transform:translateX(-44px)} }
${['thigh', 'shin', 'boot', 'body', 'board', 'arm']
  .map((part, i) => {
    const poses = (t: number) =>
      i < 3
        ? gait(t)[i]
        : i === 3
          ? move(0, hipY(t))
          : i === 4
            ? turn(1.8 * Math.sin(2 * Math.PI * t) - 3)
            : turn(18 * Math.cos(2 * Math.PI * t));
    return (
      '.cbsc-' +
      part +
      '{transform:' +
      poses(0.15) +
      ';animation:cbsc-' +
      part +
      ' var(--step) linear infinite}' +
      '@keyframes cbsc-' +
      part +
      '{' +
      sequence(20, poses) +
      '}'
    );
  })
  .join('')}
.cb-signcrew .cbsc-far > g { animation-delay:calc(var(--step) * -.5) }
.cbsc-elbow { animation:cbsc-elbow 2.7s ease-in-out infinite }
@keyframes cbsc-elbow { 0%,10%,41%,70%,100% {transform:rotate(60deg)} 28%,57% {transform:rotate(-15deg)} }
.cbsc-ratchet { animation:cbsc-ratchet 2.7s ease-in-out infinite }
@keyframes cbsc-ratchet { 0%,10%,41%,70%,100% {transform:rotate(-17deg)} 28%,57% {transform:rotate(15deg)} }
.cbsc-look { animation:cbsc-look 5.4s ease-in-out infinite }
@keyframes cbsc-look { 0%,32%,68%,100% {transform:rotate(-6deg)} 45%,57% {transform:rotate(7deg)} }
.cbsc-wave { animation:cbsc-wave var(--shift) ease-in-out infinite }
@keyframes cbsc-wave {0%,19%,57%,100% {transform:rotate(144deg)} 28%,39%,48% {transform:rotate(13deg)} 33%,44% {transform:rotate(-19deg)} }
.cbsc-bucket { animation:cbsc-sway 2.7s ease-in-out infinite alternate }
.cbsc-bulb { animation:cbsc-sway 1.8s ease-in-out infinite alternate }
@keyframes cbsc-sway { from {transform:rotate(-5deg)} to {transform:rotate(5deg)} }
.cbsc-blink { animation:cbsc-blink 3.6s linear infinite }
@keyframes cbsc-blink {0%,60%,63%,100% {transform:scaleY(1)} 61.5% {transform:scaleY(.08)} }
.cbsc-beacon {animation:cbsc-beacon 3.6s ease-in-out infinite}
@keyframes cbsc-beacon { 0%,8%,18%,100% {opacity:.28} 4%,12% {opacity:1} }
.cbsc-lean { animation:cbsc-lean var(--shift) ease-in-out infinite }
@keyframes cbsc-lean { 0%,34%,49%,78%,100%{transform:rotate(0)} 9%,86%{transform:rotate(-3deg)} 27%,55%{transform:rotate(3deg)} 70%{transform:rotate(-2deg)} }
.cbsc-drop {animation:cbsc-drop var(--shift) linear infinite; opacity:0}
@keyframes cbsc-drop { 0%,13%,16.8%,59%,64%,100% {opacity:0} 14%,60% {transform:translateY(0);opacity:1} 16.7%,63.9% {transform:translateY(24px);opacity:0} }
@media (prefers-reduced-motion:reduce) {
  .cb-signcrew [class^="cbsc-"] {animation:none !important}
  .cb-signcrew .cbsc-top {transform:translateX(${TRAVEL}px)}
  .cb-signcrew .cbsc-shine {display:none}
  .cb-signcrew .cbsc-far > g:nth-child(1) {transform:${gait(0.65)[0]}}
  .cb-signcrew .cbsc-far > g:nth-child(2) {transform:${gait(0.65)[1]}}
  .cb-signcrew .cbsc-far > g:nth-child(3) {transform:${gait(0.65)[2]}}
}
`;

const finishes: Record<string, string[]> = {
  porcelain: ['#fffcf1', '#fffef7', '#f4f0e4', '#d6dddf'],
  primer: ['#a5b8ca', '#758ba4', '#536b85', '#425874'],
  edge: ['#314659', '#17263d', '#39485a', '#172536', '#536479'],
  chrome: ['#737f8c', '#eff3e9', '#b4c3c9', '#5e6d81', '#c4cbd0'],
  wheel: ['#596171', '#262c37', '#111822'],
  yellow: ['#fff28c', '#ffc131', '#df7816'],
  orange: ['#ffb254', '#ff572a', '#bd3022'],
  ivory: ['#fffdf2', '#e9e6d9', '#afbdd0'],
  denim: ['#485e76', '#34475b', '#213349'],
  jacket: ['#ffac4a', '#fd6433', '#cb3b23'],
  lime: ['#fff88c', '#e8e750', '#bfab31'],
  lift: ['#ff9951', '#fb592c', '#cc361c'],
  timber: ['#ffc681', '#dd894a', '#ad5a33'],
  asphalt: ['#455066', '#2a384d', '#1b263e'],
};
const horizontal = ['chrome', 'jacket', 'denim', 'lime'];
function Materials({ id }: { id: (n: string) => string }) {
  return (
    <defs>
      {Object.entries(finishes).map(([name, stops]) => (
        <linearGradient key={name} id={id(name)} x2={horizontal.includes(name) ? 1 : 0} y2={horizontal.includes(name) ? 0 : 1}>
          {stops.map((color, i) => (
            <stop key={i} offset={i / (stops.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
      ))}
      {(
        [
          ['sky', '#36537c'],
          ['light', '#ffb442'],
          ['red', '#ff4525'],
          ['shade', '#060f20'],
        ] as const
      ).map(([name, color]) => (
        <radialGradient key={name} id={id(name)}>
          <stop stopColor={color} stopOpacity=".9" />
          <stop offset=".5" stopColor={color} stopOpacity=".32" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      ))}
      <linearGradient id={id('gleam')}>
        <stop stopColor="white" stopOpacity="0" />
        <stop offset=".65" stopColor="white" stopOpacity=".65" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <pattern id={id('hazard')} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="skewX(-26)">
        <rect width="6" height="6" fill={GOLD} />
        <rect width="3" height="6" fill={NAVY} />
      </pattern>
      <pattern id={id('windows')} width="9" height="13" patternUnits="userSpaceOnUse">
        <path d="M1 3h2m2 0h2M1 8h2" stroke="#accbea" strokeWidth="1.8" opacity=".24" strokeLinecap="butt" />
      </pattern>
    </defs>
  );
}

function Skyline({ paint }: { paint: Finish }) {
  const buildings = [
    [11, 178, 19],
    [31, 150, 16],
    [48, 169, 25],
    [74, 137, 18],
    [102, 160, 34],
    [136, 120, 19],
    [158, 165, 22],
    [180, 143, 19],
    [216, 135, 15],
    [234, 167, 32],
    [267, 144, 21],
    [289, 166, 19],
  ];
  return (
    <g>
      <ellipse cx="162" cy="133" rx="169" ry="123" fill={paint('sky')} opacity=".83" />
      <ellipse cx="138" cy="188" rx="143" ry="67" fill={paint('light')} opacity=".24" />
      <g fill="#8caace" opacity=".55">
        {[
          [43, 70],
          [95, 83],
          [163, 29],
          [236, 28],
          [18, 115],
          [249, 95],
          [75, 26],
          [295, 113],
          [121, 70],
          [26, 95],
          [100, 46],
          [224, 78],
          [70, 104],
          [274, 73],
          [206, 17],
        ].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 3 === 0 ? 0.92 : 0.54} />
        ))}
        <path d="M87 61v5m-2.5-2.5h5M261 122v5m-2.5-2.5h5M23 139v5m-2.5-2.5h5" stroke="#bdd5ec" strokeWidth=".9" />
      </g>
      {/* Distant tower crane with counterweight, bracing and hook. */}
      <g transform="translate(0 -12)">
        <g stroke="#6884a2" opacity=".36" fill="none" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M267 175V66l-5-20-5 20v109M135 73l127-27 34 23M214 69l48-23M128 75l12-7h157v7z" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${139 + i * 13} 75l6.5-7 6.5 7`} />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M257 ${76 + i * 14}l10 7-10 7`} />
          ))}
          <path d="M247 75v10h10V75M149 75v10m5-10v10M149 85l2.5 4 2.5-4zM151.5 89c0 2 3 2 1 4q-2 1-3-1" />
          <path d="M283 76h12v7h-12zM145 74h12v2h-12zM250 78h4v4h-4z" fill="#6884a2" stroke="none" />
        </g>
        <g className="cbsc-beacon">
          <circle cx="262" cy="46" r="7" fill={paint('red')} />
          <circle cx="262" cy="46" r="1.35" fill="#ff7856" />
        </g>
      </g>
      <g opacity=".54">
        {buildings.map(([x, y, w], i) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={218 - y} fill="#263955" />
            <rect x={x + 2} y={y + 2} width={w - 5} height={213 - y} fill={paint('windows')} />
            {i % 3 === 1 && <path d={`M${x + 4} ${y}v-5h7v5h-3v-13`} stroke="#324862" fill="#324862" />}
          </g>
        ))}
        <path d="M15 189h14v8h18v-17h9v10h20v-3h24v9h145v-16h15v9h22v-9h7v16h15v22H15Z" fill="#19273b" />
        <path
          d="M18 199h6m6-28h2m7-6h2m-2 8h2m10 20h3m222-36h3m-7 3h2m24 14h2m-8 10h2"
          stroke="#ffbd6c"
          strokeWidth="2"
          strokeLinecap="butt"
        />
      </g>
      <path d="M0 13Q156 62 320 8" stroke="#0b1627" strokeWidth="2.4" fill="none" />
      <path d="M0 12.5Q156 61.5 320 7.5" stroke="#526176" strokeWidth=".65" fill="none" />
      {[0.094, 0.3, 0.516, 0.714, 0.934].map((p, i) => (
        <g key={p} transform={`translate(${312 * p + 8 * p * p} ${13 + 98 * p - 103 * p * p})`}>
          <g className="cbsc-bulb" style={{ animationDelay: -i * 0.63 + 's' }}>
            <path d="M0 0V6" stroke="#55606a" strokeWidth="1.5" />
            <circle cy="9" r="23" fill={paint('light')} opacity=".65" />
            <circle cy="9" r="9" fill={paint('light')} />
            <path d="M-2 4h4l.4 3h-4.8Z" fill={STEEL} />
            <path d="M-2 6.7h4c0 1.5 1.2 2 1 3.5a3 3 0 0 1-6 0c-.2-1.5 1-2 1-3.5" fill="#ffd270" />
            <ellipse cy="9.7" rx="2.1" ry="2.65" fill="#fffada" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Floor({ paint }: { paint: Finish }) {
  return (
    <g>
      <ellipse cx="160" cy="240" rx="157" ry="19" fill={paint('shade')} />
      <path d="M6 235h308v5l-5 4H11l-5-4Z" fill="#141c2d" />
      <path d="M6 235h308v3H6Z" fill="#506075" />
      <path d="M6 235l14-18h280l14 18Z" fill={paint('asphalt')} />
      <path d="M20 217h280M7 235h306" stroke="#9faab3" opacity=".37" strokeWidth=".8" />
      <path d="M84 218l-6 17m96-17 1 17m61-17 7 17" stroke="#162339" opacity=".68" />
      <path d="M11 239h20m245 0h31" stroke={paint('hazard')} strokeWidth="3" strokeLinecap="butt" />
      <path d="M18 231h32m9 0h32m9 0h32m9 0h32m9 0h32m9 0h32m9 0h32" stroke="#efc27f" strokeWidth=".8" opacity=".54" />
    </g>
  );
}

// A vector fallback keeps the scene usable when previewing it outside the site.
function Initials() {
  return (
    <g fill="#fff" fillRule="evenodd">
      <path d="M155 128Q145 101 119 101C92 101 74 119 74 145s18 44 45 44q26 0 36-27l-23-8c-2.8 8-7 12-14 12-11 0-17-9-17-21s6-21 17-21c7 0 12 4 14 12Z" />
      <path d="M161 101H210C232 101 242 111 242 123q0 14-13.8 20c11.8 3 17.8 10.5 17.8 21 0 15-12 25-33 25h-52ZM188 121v14h18c11 0 11-14 0-14ZM188 153v16h21c12 0 12-16 0-16Z" />
    </g>
  );
}

type SceneProps = { paint: Finish; id: (s: string) => string; mark: Mark | null };
function Sign({ paint, id, mark }: SceneProps) {
  const bottom = mark ? mark.y + mark.h : 189;
  const spread = Math.min(50, (mark?.w ?? 172) * 0.29);
  return (
    <g>
      <defs>
        <mask id={id('ink')} maskUnits="userSpaceOnUse" x="68" y="96" width="184" height="100" style={{ maskType: 'alpha' }}>
          {mark ? (
            <image
              href={mark.src}
              x={mark.image.x}
              y={mark.image.y}
              width={mark.image.w}
              height={mark.image.h}
              preserveAspectRatio="none"
            />
          ) : (
            <Initials />
          )}
        </mask>
        <clipPath id={id('upper')}>
          <rect className="cbsc-top" x={START - 190} y="98" width="190" height="48" />
        </clipPath>
        <clipPath id={id('lower')}>
          <rect className="cbsc-travel" x={START} y="145" width="190" height="47" />
        </clipPath>
        <g id={id('depth')} mask={paint('ink')}>
          <rect x="68" y="96" width="184" height="100" fill={paint('edge')} />
        </g>
      </defs>
      <ellipse cx="159" cy="220" rx="109" ry="8" fill={paint('shade')} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${160 + s * spread} 0)`}>
          <rect x="-8" y={bottom - 9} width="16" height={228 - bottom} fill={paint('chrome')} />
          <rect x="-6.5" y={bottom - 9} width="12" height={227 - bottom} fill={STEEL} />
          <path d="M-13 220v-3h26v3ZM-9 216l5-8v8m13 0-5-8v8" fill="#68798c" />
          <rect x="-13" y="220" width="26" height="2" rx="1" fill={NAVY} />
          <path d="M-10 216h1m18 0h1" stroke="#ddddd4" strokeWidth="1.6" />
        </g>
      ))}
      <rect x={150 - spread} y={bottom + 1} width={2 * spread + 20} height="8" rx="2" fill={NAVY} />
      {[6, 5, 4, 3, 2, 1].map((v) => (
        <use key={v} href={'#' + id('depth')} x={-v * 0.55} y={v} />
      ))}
      <g mask={paint('ink')}>
        <rect x="68" y="96" width="184" height="100" fill={paint('primer')} />
        <path d="M75 101.65h171" stroke="#d2dce2" strokeWidth="1.3" opacity=".62" />
        <g className="cbsc-paint">
          <g clipPath={paint('upper')}>
            <rect x="68" y="100" width="184" height="90" fill={paint('porcelain')} />
          </g>
          <g className="cbsc-bottom" clipPath={paint('lower')}>
            <rect x="68" y="100" width="184" height="90" fill={paint('porcelain')} />
          </g>
          <g className="cbsc-shine">
            <path d="M77 98h69l-48 94H29Z" fill={paint('gleam')} />
          </g>
        </g>
        <g className="cbsc-travel">
          <g className="cbsc-deck">
            <ellipse cx={START - 21} cy="145" rx="20" ry="35" fill={paint('shade')} opacity=".38" />
            <rect x={START - 8} y="101" width="9" height="44" rx="3.5" fill={paint('shade')} opacity=".52" />
          </g>
        </g>
        <ellipse cx="194" cy={(mark?.y ?? 101) + 3} rx="30" ry="9" fill={paint('shade')} opacity=".46" />
      </g>
    </g>
  );
}

// Crew parts use the hip as the origin. The head pivots at the neck.
type PersonProps = {
  paint: Finish;
  tone: Tone;
  hat: Hat;
  shirt: string;
  vest: 'jacket' | 'lime';
  tilt?: number;
  beard?: boolean;
  delay?: number;
};
function Head({ paint, tone, hat, beard, delay = 0 }: PersonProps) {
  const [skin, shadow] = tones[tone];
  return (
    <g>
      <rect x="-2.3" y="-5" width="4.6" height="6.5" rx="1.4" fill={shadow} />
      <path d="M-4-8q2-6 8-2l1 4 1.4 1.8-1.4.6Q5 .4 1-.9L-2-2-4-5Z" fill={skin} />
      <path d="M-5-8h10v1.3Q1-6.5-2-4l-1 2-1.5-2.2Z" fill={shadow} />
      <path d="M-5.4-9h6q-1.7 1-1.5 3.8l-.9.2-.9-1-.7 3.5Q-6-3-5.4-9" fill="#392830" />
      {beard && <path d="M-1.7-5.8q1.4 3.2 4 2.6l2.6-.5Q5 .8 1.4-.4L-1.9-3Z" fill="#4b302c" />}
      <circle cx="-2.3" cy="-4.8" r="1.45" fill={skin} />
      <path d="M-2.8-5q.5-.8 1 .1" stroke={shadow} strokeWidth=".48" fill="none" />
      <g transform="translate(3.2 -5.35)">
        <g className="cbsc-blink" style={{ animationDelay: -delay + 's' }}>
          <ellipse rx=".59" ry=".84" fill="#242031" />
        </g>
      </g>
      <path d="M2.2-6.6l1.5-.2M3.3-2.4l1.1-.1" stroke={beard ? '#6e4437' : '#894735'} strokeWidth=".56" fill="none" />
      <path d="M-6-8q0-6.5 5.6-6.5 5.7-.2 6.4 6.3Z" fill={paint(hat)} />
      <path d="M-5.3-9q.4-3.6 3-4.3M1.6-14q1.8 1.3 2 4" stroke="#fff9cd" opacity=".72" strokeWidth=".85" fill="none" />
      <path d="M-1.7-14.2q1.1 1.3 1 5" stroke="#7a380d" opacity=".26" strokeWidth="1.3" fill="none" />
      <path d="M-6.5-8.6l12-1L8-8.8q.7.7-.7 1.1l-13.5.7z" fill={paint(hat)} />
      <path d="M-5-8.5l10-.7" stroke="#fff7cf" strokeWidth=".62" opacity=".9" />
      <path d="M-5.8-7l12-.6" stroke="#513328" strokeWidth=".62" opacity=".72" />
    </g>
  );
}

function Torso(props: PersonProps & { children?: ReactNode }) {
  const { paint, vest, shirt, tilt = 0, children } = props;
  return (
    <g>
      <path d="M-6.7 0l.6-13q.7-4.3 6-4.1 5.8 0 6.3 4.1l1 12Z" fill={shirt} />
      <path d="M-7-1l.8-12 3.9-3.3 3.9 4.6 2.7-4 1.6 1.3L7-1Z" fill={paint(vest)} />
      <path d="M-7-5l14-.7M-3.7-14.7l1.3 9.1m6.7-8.8L5-6" stroke="#fffcd8" strokeWidth="1.6" fill="none" />
      <path d="M1-11L2-1m-8-3 5 2" fill="none" stroke="#4a2a28" strokeWidth=".62" opacity=".45" />
      <path d="M-7-.5l14-.7" stroke="#372d31" strokeWidth="2.2" />
      <rect x="1.4" y="-2.1" width="3" height="2.1" rx=".45" fill="#b3ada1" />
      <rect x="-7.2" y="-2.3" width="4.8" height="5" rx=".7" fill="#794128" />
      <path d="M-6.8-1.2H-3" stroke="#d18b53" strokeWidth="1" />
      {children}
      <g transform={`translate(.1 -16) rotate(${tilt})`}>
        <g className="cbsc-look" style={{ animationDelay: -(props.delay ?? 0) + 's' }}>
          <Head {...props} />
        </g>
      </g>
    </g>
  );
}

function Glove({ x = 0, y = 0, angle = 0 }: { x?: number; y?: number; angle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-2.5" y="-1.8" width="4.9" height="4.1" rx="1.5" fill="#98522b" />
      <rect x="-2.5" y="-2.3" width="4.9" height="3.6" rx="1.4" fill="#ffbf54" />
      <path d="M-1.6-2l1.8-.7" stroke="#ffde87" strokeWidth="1.4" />
      <path d="M.1-.8v1.4M1.3-1V.3" stroke="#b46730" strokeWidth=".45" />
    </g>
  );
}
function Boot() {
  return (
    <g>
      <path d="M-3-2h5l.7 1.5 3 .9q1.7.8 1 2.6H-3Z" fill="#492e26" />
      <path d="M-2.3-1.6H2L3 .2l2 .5-1 1.1h-6.3Z" fill="#ae6236" />
      <path d="M-2 .1h3.2M-.2-1l1.9.1" stroke="#f8bd6a" strokeWidth=".54" />
      <path d="M-2.6 2.6h9" stroke="#111c2c" strokeWidth="1.4" />
    </g>
  );
}
function Stance({ paint }: { paint: Finish }) {
  return (
    <g>
      <path d="M3 0l2.7 8-.3 8" stroke="#1e3048" strokeWidth="5.8" fill="none" />
      <g transform="translate(5.4 16.7)">
        <Boot />
      </g>
      <path d="M-7-.8H2.5L.6 7l-2.4 3-1.1 6.7h-5.5l.6-7.7z" fill={paint('denim')} />
      <path d="M-7.6 4.1l4.8.3-.3 3.5-4.8-.3Z" fill="#1d3047" />
      <path d="M-7.5 4.7l4.4.3m-4.1 8.8 3 .3" stroke="#8998aa" strokeWidth=".8" />
      <g transform="translate(-5.7 16.7)">
        <Boot />
      </g>
    </g>
  );
}

function Fitter({ paint, mark }: Pick<SceneProps, 'paint' | 'mark'>) {
  const person: PersonProps = {
    paint,
    tone: 'tan',
    hat: 'orange',
    shirt: BLUE,
    vest: 'lime',
    tilt: 16,
    delay: 0.9,
    beard: true,
  };
  const x = 160 + Math.min(25, (mark?.w ?? 172) * 0.15);
  const y = (mark?.y ?? 101) - 2.6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="4" cy="3" rx="17" ry="4" fill={paint('shade')} opacity=".8" />
      <path d="M1 0l13 1-.1 11" stroke={STEEL} strokeWidth="5.4" fill="none" />
      <g transform="translate(14 12) rotate(-9)">
        <Boot />
      </g>
      <path d="M-4 0l12 2-2 11" stroke={paint('denim')} strokeWidth="6.6" fill="none" />
      <path d="M2.5 10l6 1M-.6.3l6.7 1" stroke="#8897ad" strokeWidth="1" />
      <g transform="translate(5.7 13.5) rotate(10)">
        <Boot />
      </g>
      <path d="M-4-13l-6 7-1.5 7" stroke={tones.tan[1]} strokeWidth="3.5" fill="none" />
      <Glove x={-11.4} y={0.8} />
      <g transform="rotate(13)">
        <Torso {...person} />
      </g>
      {/* The socket stays centred on the fastener. Only the handle turns. */}
      <rect x="16.8" y="1.2" width="12" height="3.2" rx=".9" fill="#506279" />
      <g transform="translate(7 -7.2)">
        <g className="cbsc-elbow">
          <path d="M0 0h5.8" stroke={tones.tan[0]} strokeWidth="3.8" />
        </g>
      </g>
      <g transform="translate(22.7 .2)">
        <g className="cbsc-ratchet">
          <path d="M0 0l-12-6.3" stroke={NAVY} strokeWidth="3.1" />
          <path d="M0 0l-12-6.3" stroke="#c4d2dc" strokeWidth="1.95" />
          <path d="M-7.9-4.2L-13-7" stroke="#26354d" strokeWidth="3.1" />
          <Glove x={-11.6} y={-6.3} angle={22} />
        </g>
        <circle r="3" fill={paint('chrome')} />
        <path d="M-1.9 0l1-1.6H1L1.9 0 1 1.6H-1Z" fill="#283649" />
        <path d="M-1-1h2" stroke="#b0c4d3" strokeWidth=".68" />
      </g>
      <path d="M1-12L7-7.2" stroke={BLUE} strokeWidth="5.2" />
      <path d="M2-14l3.5 2.7" stroke="#81acff" strokeWidth=".9" />
    </g>
  );
}

function Lift({ paint }: { paint: Finish }) {
  const operator: PersonProps = {
    paint,
    tone: 'honey',
    hat: 'yellow',
    shirt: '#274baf',
    vest: 'jacket',
    tilt: -10,
    beard: true,
  };
  return (
    <g transform={`translate(${START} 0)`}>
      <g className="cbsc-travel">
        <ellipse cx="-24" cy="226.5" rx="32" ry="5.6" fill={paint('shade')} />
        <g transform="translate(-24 215)">
          {[0, 1].map((tier) => (
            <g key={tier}>
              {['a', 'b'].map((side) => (
                <g key={side} className={'cbsc-link' + tier + side}>
                  <rect x="-17" y="-1.8" width="34" height="3.6" rx="1.8" fill={side === 'a' ? '#586c83' : '#a4b5c0'} />
                  <path d="M-14-1.1h28" stroke="#f1f0e0" strokeWidth=".58" opacity=".7" />
                  {[-15.5, 0, 15.5].map((d) => (
                    <circle key={d} cx={d} r="1.05" fill={STEEL} />
                  ))}
                </g>
              ))}
            </g>
          ))}
          <g className="cbsc-axle">
            <path d="M-13 0h26" stroke={NAVY} strokeWidth="2.3" />
            <path d="M-12-.5h16" stroke={ORANGE} strokeWidth="2.5" />
          </g>
        </g>
        <rect x="-46" y="213" width="44" height="9.1" rx="2" fill={paint('lift')} />
        <path d="M-44 214h40" stroke="#ffd28b" strokeWidth=".8" />
        <rect x="-32" y="215" width="16" height="5.5" rx=".8" fill={STEEL} />
        <path d="M-29 216.5v2.3m2-2.3v2.3m2-2.3v2.3" stroke="#94a1b2" />
        <circle cx="-19" cy="217.8" r=".9" fill="#d9ed79" />
        {[-39, -9].map((x) => (
          <g key={x} transform={`translate(${x} 220.5)`}>
            <circle r="5.5" fill={paint('wheel')} stroke="#111b2b" strokeWidth=".8" />
            <circle r="3.4" fill={paint('chrome')} />
            <g className="cbsc-spin">
              <circle r="1.75" fill={NAVY} />
              <path d="M0-2.4v.1M2.1 1.2v.1m-4.2-.1v.1" stroke={NAVY} strokeWidth=".85" />
            </g>
          </g>
        ))}
        <g transform={`translate(0 ${DECK})`}>
          <g className="cbsc-deck">
            <path d="M-45 0v-20q0-2 2-2h31q2 0 2 2V0m-34-11h34" fill="none" stroke="#a33c24" strokeWidth="1.8" />
            <g transform="translate(-26 -20)">
              <path d="M-4-12l-6 3-3 5" stroke="#da8752" strokeWidth="3.4" fill="none" />
              <path d="M-4-12l-4 2" stroke={operator.shirt} strokeWidth="5" />
              <path d="M-14-1l1-4" stroke={NAVY} strokeWidth="1.6" />
              <Glove x={-13} y={-4} />
              <Stance paint={paint} />
              <g className="cbsc-lean">
                <Torso {...operator} />
              </g>
            </g>
            <g transform={`translate(0 ${ROLLER_Y - DECK})`}>
              {/* A long nap sleeve rides on a bent steel frame. */}
              <path d="M-12 10l6-6V-20q0-3 3-3H0" stroke="#263649" strokeWidth="2.7" fill="none" />
              <path d="M-12 10l6-6V-20q0-3 3-3H0" stroke="#cdd8dc" strokeWidth="1.5" fill="none" />
              <rect x="-3.5" y="-23" width="7" height="46" rx="2.6" fill={paint('chrome')} />
              <rect x="-3.9" y="-22.3" width="7.8" height="44.6" rx="2.5" fill="#fff8eb" stroke="#897f77" strokeWidth=".5" />
              <path d="M-2.4-20v40" stroke="#cfcbc1" strokeWidth="1.35" />
              <path d="M1.8-19v38" stroke="#fff" strokeWidth="1.6" />
              <path d="M-9 7l-6 6" stroke="#172435" strokeWidth="4.2" />
              <path d="M-9 6.3l-4.7 4.7" stroke="#7589a2" strokeWidth="1.2" />
              <path d="M-3 20q2.2-.8 2.5 4t2-1 1.8-3" fill="#fff9ec" />
              <g transform="translate(.1 23)">
                <path className="cbsc-drop" d="M0-1q-3.1 4.8 0 4.8t0-4.8" fill="#fff9ee" />
              </g>
            </g>
            <path d="M-24-31l5 5 6.5-4" fill="none" stroke={tones.honey[0]} strokeWidth="3.8" />
            <path d="M-25-32l4.6 4.3" stroke={operator.shirt} strokeWidth="5.4" />
            <path d="M-23-33l3 3" stroke="#5885ee" strokeWidth=".9" />
            <Glove x={-12.6} y={-30.3} angle={-35} />
            <path d="M-43 0v-18q0-2 2-2h31q2 0 2 2V0M-42-10h34M-25-20v20" stroke={ORANGE} strokeWidth="2" fill="none" />
            <path d="M-41-20.6h30M-42.4-18v16M-7.6-18v16" stroke="#ffbb6a" strokeWidth=".63" />
            <rect x="-45" y="-2.4" width="40" height="5.5" rx=".7" fill={paint('lift')} />
            <rect x="-42" y="-1.1" width="13" height="2.8" fill={paint('hazard')} />
            <path d="M-44 3h38" stroke={NAVY} strokeWidth="1.2" />
            <path d="M-42-21l7 .3" stroke={STEEL} strokeWidth="3" />
          </g>
        </g>
      </g>
    </g>
  );
}

function Spotter({ paint }: { paint: Finish }) {
  const person: PersonProps = { paint, tone: 'umber', hat: 'orange', shirt: BLUE, vest: 'lime', tilt: -11, delay: 2.7 };
  return (
    <g transform="translate(275 206) scale(-1 1)">
      <ellipse cy="20" rx="16" ry="3.2" fill={paint('shade')} />
      <path d="M4-12l7 4" stroke={BLUE} strokeWidth="5.4" />
      <g transform="translate(11 -8)">
        <g className="cbsc-wave">
          <path d="M0 0L4-8" stroke={tones.umber[0]} strokeWidth="3.8" />
          <Glove x={4} y={-8} />
          <path d="M2.5-9.5l.5-2m1.2 2 .6-2.4M5.6-9.5l.8-2M6-8l1.6-.7" stroke="#ffbe58" strokeWidth="1.15" />
        </g>
      </g>
      <Stance paint={paint} />
      <Torso {...person} />
      <path d="M-5-12l-4 7-2 9" fill="none" stroke={tones.umber[0]} strokeWidth="3.9" />
      <path d="M-5-12l-3 5" stroke={BLUE} strokeWidth="5.4" />
      <path d="M-7-13l-2 4" stroke="#7599ff" strokeWidth=".85" />
      <g transform="translate(-11 3)">
        <g className="cbsc-bucket">
          <path d="M-6 6Q0-6 6 6" stroke="#d9dee5" strokeWidth="1.2" fill="none" />
          <path d="M-6.5 5h13L5 15q-5 1.2-10 0Z" fill={paint('chrome')} />
          <path d="M-5.7 8q6 .8 11 0l-.6 5H-5Z" fill={BLUE} />
          <path d="M-6 5q6 1.3 12 0M-3.7 6l.4 3.4M2.3 5.7l.2 1.5" fill="none" stroke={BONE} strokeWidth="1.6" />
          <path d="M-4.9 14.5q4.5 1 9.8 0" stroke="#53687a" fill="none" />
        </g>
      </g>
      <Glove x={-11} y={2.9} />
    </g>
  );
}

function WalkingLeg({ far = false }: { far?: boolean }) {
  return (
    <g className={far ? 'cbsc-far' : undefined}>
      <g className="cbsc-thigh">
        <path d="M0 0L0 10.8" stroke={far ? NAVY : '#3a516a'} strokeWidth="6.3" />
        {!far && <rect x="-3.8" y="3.3" width="5.4" height="4.6" rx=".6" fill={STEEL} />}
      </g>
      <g className="cbsc-shin">
        <path d="M0 0v10.8" stroke={far ? NAVY : '#384e67'} strokeWidth="5.4" />
        <path d="M-2 8h4" stroke={far ? '#68778a' : '#a7acac'} strokeWidth="1.2" />
      </g>
      <g className="cbsc-boot">
        <Boot />
      </g>
    </g>
  );
}
function Carrier({ paint }: { paint: Finish }) {
  const person: PersonProps = { paint, tone: 'tan', hat: 'ivory', shirt: '#2453b5', vest: 'jacket', tilt: 2, delay: 1.7 };
  return (
    <g className="cbsc-walk">
      <g transform="translate(0 235) scale(-1 1)">
        <ellipse cy=".3" rx="21" ry="4.4" fill={paint('shade')} />
        <WalkingLeg far />
        <WalkingLeg />
        <g className="cbsc-body">
          <g transform="translate(4 -12)">
            <g className="cbsc-arm">
              <path d="M0 0l1 8 5 7" stroke={tones.tan[0]} strokeWidth="3.8" fill="none" />
              <path d="M0 0l1 5" stroke={BLUE} strokeWidth="5" />
              <Glove x={6} y={15} />
            </g>
          </g>
          <g transform="translate(0 -15)">
            <g className="cbsc-board">
              <path d="M-34-5l3-2h59l-3 2Z" fill="#ffdb9c" />
              <rect x="-34" y="-5" width="59" height="6.5" fill={paint('timber')} />
              <path d="M25-5l3-2v6.5l-3 2Z" fill="#935533" />
              <path
                d="M-32-3h15q5 2 12 0m23 0h5m-51 2.6h10M9-.4h11"
                stroke="#925732"
                strokeWidth=".65"
                opacity=".72"
                fill="none"
              />
              <ellipse cx="-15" cy="-1.6" rx="2.1" ry=".76" fill="#a45b34" />
            </g>
          </g>
          <g transform="rotate(5)">
            <Torso {...person} />
            <path d="M-3-12l7 4 8-9" stroke={tones.tan[0]} strokeWidth="3.9" fill="none" />
            <path d="M-3-12l6 3.6" stroke={person.shirt} strokeWidth="5.7" />
            <path d="M-3.8-10l4.3 2.5" stroke="#6a90dd" strokeWidth="1" />
            <Glove x={12} y={-17.5} angle={-48} />
          </g>
        </g>
      </g>
    </g>
  );
}

function TrafficCones({ paint }: { paint: Finish }) {
  return (
    <g>
      {[
        [16, 226, 1],
        [301, 223, 0.8],
      ].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <ellipse rx="10" ry="2.1" fill={paint('shade')} />
          <rect x="-7" y="-2.5" width="14" height="2.8" rx=".9" fill="#152337" />
          <path d="M-5-2l4-15h2L5-2Z" fill={paint('orange')} />
          <path d="M-2.2-12h4.4l.9 3.3h-6.2Z" fill={BONE} />
          <path d="M-3-3l2.5-12" stroke="#ffe696" strokeWidth=".6" />
        </g>
      ))}
    </g>
  );
}

export type AgentsBuildProps = {
  className?: string;
  /** Same-origin or CORS-enabled transparent image. Null uses vector initials. */
  logoSrc?: string | null;
};

export default function AgentsBuild({ className = '', logoSrc = DEFAULT_LOGO }: AgentsBuildProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const id = (name: string) => 'cbsc-' + uid + '-' + name;
  const paint = (name: string) => 'url(#' + id(name) + ')';
  const mark = useMark(logoSrc);
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <style>{CSS}</style>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 260"
        className="cb-signcrew"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Materials id={id} />
        <Skyline paint={paint} />
        <Floor paint={paint} />
        <Sign id={id} paint={paint} mark={mark} />
        <Fitter paint={paint} mark={mark} />
        <TrafficCones paint={paint} />
        <Lift paint={paint} />
        <Spotter paint={paint} />
        <Carrier paint={paint} />
      </svg>
    </div>
  );
}
