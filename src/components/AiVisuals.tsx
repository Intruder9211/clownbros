'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/** Animated scenes for AiConsole, one per AI service. Same visual language as NeuralCore. */

const ORANGE = '#FF3B00';
const WARM = '#F2EFE7';
const MUTED = '#9E9B93';
const r2 = (n: number) => Math.round(n * 100) / 100;
const wait = (seconds: number): CSSProperties => ({ animationDelay: `${r2(seconds)}s` });
const lasts = (seconds: number): CSSProperties => ({ animationDuration: `${seconds}s` });

function Scene({ left, right, children }: { left: string; right: string; children: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);

  // CSS animations are switched off in the stylesheet; the moving packets need this.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations();
  }, []);

  return (
    <div className="aiv" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg ref={svg} viewBox="0 0 400 240" className="block w-full h-auto">
        <defs>
          <radialGradient id="aiv-glow">
            <stop offset="0%" stopColor={ORANGE} stopOpacity="0.5" />
            <stop offset="45%" stopColor={ORANGE} stopOpacity="0.14" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="aiv-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="aiv-hot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF8A63" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="aiv-cool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={WARM} stopOpacity="0.6" />
            <stop offset="100%" stopColor={WARM} stopOpacity="0.08" />
          </linearGradient>
          <pattern id="aiv-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.7" fill={WARM} opacity="0.12" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill="url(#aiv-dots)" />
        {children}
        <circle className="aiv-blink" cx="17" cy="18" r="2.6" fill="#22C55E" />
        <text x="26" y="21.5">{left}</text>
        <text x="386" y="21.5" textAnchor="end">{right}</text>
      </svg>
    </div>
  );
}

/** A glowing dot that runs along a path. */
function Packet({ path, dur, begin = 0, color = ORANGE, size = 2.2 }: { path: string; dur: number; begin?: number; color?: string; size?: number }) {
  const timing = { dur: `${dur}s`, begin: `${begin}s`, repeatCount: 'indefinite' as const };
  return (
    <g opacity="0">
      <circle r={size * 2.8} fill={color} opacity="0.16" />
      <circle r={size} fill={color} />
      <animateMotion {...timing} path={path} />
      <animate {...timing} attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" />
    </g>
  );
}

function Track({ d, dur = 2 }: { d: string; dur?: number }) {
  return (
    <g fill="none">
      <path d={d} stroke={WARM} strokeOpacity="0.14" />
      <path className="aiv-flow" style={lasts(dur)} d={d} stroke={ORANGE} strokeOpacity="0.6" strokeDasharray="2 12" strokeLinecap="round" />
    </g>
  );
}

/** Chatbot: questions come in, the bot talks, answers go out. */
function ChatScene() {
  const rows = [68, 120, 172];
  return (
    <Scene left="ONLINE 24/7" right="ANSWERING">
      <circle className="aiv-breathe" cx="200" cy="120" r="112" fill="url(#aiv-glow)" />
      {rows.map((y, i) => {
        const into = `M88 ${y}C118 ${y} 112 ${r2(120 + (y - 120) * 0.35)} 142 ${r2(120 + (y - 120) * 0.35)}`;
        const out = `M258 ${r2(120 + (y - 120) * 0.35)}C288 ${r2(120 + (y - 120) * 0.35)} 282 ${y} 312 ${y}`;
        return (
          <g key={y}>
            <Track d={into} dur={1.4 + i * 0.3} />
            <Track d={out} dur={1.7 + i * 0.2} />
            <Packet path={into} dur={2} begin={i * 0.65} color={WARM} size={1.9} />
            <Packet path={out} dur={2} begin={1 + i * 0.65} />
            <g className="aiv-pop" style={wait(i * 2)}>
              <path d={`M26 ${y - 14}H80a8 8 0 0 1 8 8V${y + 6}a8 8 0 0 1-8 8H32l-10 7V${y - 10}a4 4 0 0 1 4-4Z`} fill="url(#aiv-glass)" stroke={WARM} strokeOpacity="0.35" />
              <path d={`M34 ${y - 4}H${70 - i * 6}M34 ${y + 5}H${54 + i * 7}`} stroke={WARM} strokeOpacity="0.75" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            <g className="aiv-pop" style={wait(i * 2 + 1.1)}>
              <path d={`M320 ${y - 14}H374a4 4 0 0 1 4 4V${y + 21}l-10-7H320a8 8 0 0 1-8-8V${y - 6}a8 8 0 0 1 8-8Z`} fill={ORANGE} fillOpacity="0.16" stroke={ORANGE} strokeOpacity="0.8" />
              <path d={`M322 ${y - 4}H${350 - i * 4}M322 ${y + 5}H${340 + i * 3}`} stroke={WARM} strokeOpacity="0.85" strokeWidth="2.4" strokeLinecap="round" />
              <path d={`M358 ${y + 1}l4 4 7-8`} fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
      {[0, 1.6].map((s) => (
        <rect key={s} className="aiv-ping" style={wait(s)} x="142" y="76" width="116" height="84" rx="30" fill="none" stroke={ORANGE} vectorEffect="non-scaling-stroke" />
      ))}
      <g className="aiv-bob">
        <path d="M200 76V62" stroke={WARM} strokeOpacity="0.5" strokeWidth="2" />
        <circle className="aiv-blink" cx="200" cy="58" r="4.5" fill={ORANGE} />
        <path d="M172 76H228a30 30 0 0 1 30 30V130a30 30 0 0 1-30 30H196L178 178V160H172a30 30 0 0 1-30-30V106a30 30 0 0 1 30-30Z" fill="#0E0E10" />
        <path d="M172 76H228a30 30 0 0 1 30 30V130a30 30 0 0 1-30 30H196L178 178V160H172a30 30 0 0 1-30-30V106a30 30 0 0 1 30-30Z" fill="url(#aiv-glass)" stroke={ORANGE} strokeWidth="1.4" />
        <g className="aiv-look">
          <rect className="aiv-eye" x="173" y="96" width="11" height="17" rx="5.5" fill={WARM} />
          <rect className="aiv-eye" x="216" y="96" width="11" height="17" rx="5.5" fill={WARM} />
        </g>
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} className="aiv-talk" style={{ ...wait(-((i * 7) % 11) * 0.13), ...lasts(0.8 + (i % 3) * 0.2) }} x={173.5 + i * 5} y={r2(136 - (9 - Math.abs(i - 5)))} width="2.8" height={r2((9 - Math.abs(i - 5)) * 2)} rx="1.4" fill={ORANGE} />
        ))}
      </g>
    </Scene>
  );
}

/** Data copilot: rows are read from a sheet and build a chart. */
function DataScene() {
  const bars = [44, 70, 118, 58, 84];
  const tops = bars.map((h, i) => [234 + i * 31, 200 - h - 12]);
  const line = `M${tops.map((p) => p.join(' ')).join('L')}`;
  return (
    <Scene left="READING SHEET" right="LAST MONTH">
      <circle className="aiv-breathe" cx="296" cy="120" r="96" fill="url(#aiv-glow)" />
      <rect x="22" y="50" width="142" height="150" rx="10" fill="#0E0E10" />
      <rect x="22" y="50" width="142" height="150" rx="10" fill="url(#aiv-glass)" stroke={WARM} strokeOpacity="0.28" />
      <path d="M22 74H164M66 50V200M116 50V200" stroke={WARM} strokeOpacity="0.13" />
      <path d="M32 62H54M76 62H100M126 62H150" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M32 ${87 + i * 25}H${46 + ((i * 5) % 11)}M76 ${87 + i * 25}H${88 + ((i * 7) % 17)}M126 ${87 + i * 25}H${138 + ((i * 9) % 16)}`} stroke={WARM} strokeOpacity="0.5" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <g className="aiv-rows">
        <rect x="22" y="75" width="142" height="24" fill={ORANGE} opacity="0.2" />
        <path d="M22 75H164M22 99H164" stroke={ORANGE} strokeOpacity="0.8" />
        <circle cx="164" cy="87" r="3.4" fill={ORANGE} />
      </g>
      {bars.map((h, i) => {
        const from = 87 + i * 25;
        const path = `M166 ${from}C200 ${from} ${200 + i * 12} 214 ${234 + i * 31} ${200 - r2(h / 2)}`;
        return (
          <g key={h}>
            <path d={path} fill="none" stroke={WARM} strokeOpacity="0.08" />
            <Packet path={path} dur={1.8} begin={r2(i * 0.35)} color={i === 2 ? ORANGE : WARM} size={i === 2 ? 2.4 : 1.8} />
            <Packet path={path} dur={1.8} begin={r2(i * 0.35 + 0.9)} color={i === 2 ? ORANGE : WARM} size={1.5} />
          </g>
        );
      })}
      <path d="M212 200H380" stroke={WARM} strokeOpacity="0.35" />
      <path d="M212 160H380M212 120H380M212 80H380" stroke={WARM} strokeOpacity="0.09" strokeDasharray="3 5" />
      {bars.map((h, i) => (
        <g key={h} className="aiv-grow" style={wait(i * 0.18)}>
          <rect x={224 + i * 31} y={200 - h} width="20" height={h} rx="4" fill={i === 2 ? 'url(#aiv-hot)' : 'url(#aiv-cool)'} />
          <rect x={224 + i * 31} y={200 - h} width="20" height="3" rx="1.5" fill={i === 2 ? WARM : MUTED} />
        </g>
      ))}
      <path className="aiv-draw" d={line} pathLength="100" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      {tops.map(([x, y], i) => (
        <circle key={x} className="aiv-late" style={wait(i * 0.12)} cx={x} cy={y} r="3" fill="#0E0E10" stroke={i === 2 ? ORANGE : WARM} strokeWidth="1.5" />
      ))}
      <g className="aiv-late" style={wait(0.7)}>
        <circle className="aiv-spin" style={lasts(5)} cx={tops[2][0]} cy={tops[2][1]} r="10" fill="none" stroke={ORANGE} strokeWidth="1.4" strokeDasharray="14 7" />
        <text className="aiv-label" x={tops[2][0]} y="47" textAnchor="middle">TOP SELLER</text>
      </g>
    </Scene>
  );
}

const STATIONS = [
  { x: 52, y: 152, label: 'INBOX', icon: 'M-9-6H9V7H-9ZM-9-6L0 2L9-6' },
  { x: 150, y: 88, label: 'CRM', icon: 'M-4-3A3.5 3.5 0 1 0-4-3.1M-10 8C-10 1 2 1 2 8M4-6H10M4-1H10M6 4H10' },
  { x: 250, y: 152, label: 'DRAFT', icon: 'M-8 8L-6 2L5-9L9-5L-2 6ZM2-6L6-2M2 8H9' },
  { x: 348, y: 88, label: 'YOUR OK', icon: 'M-7-1H7V8H-7ZM-4-1V-5A4 4 0 0 1 4-5V-1M0 2.5V4.5' },
];

/** Agent: one task travels through every step and stops at the approval gate. */
function AgentScene() {
  const route = 'M52 152C102 152 100 88 150 88S200 152 250 152S298 88 348 88';
  const motion = { dur: '8s', repeatCount: 'indefinite' as const };
  return (
    <Scene left="TASK RUNNING" right="STEP BY STEP">
      <circle className="aiv-breathe" cx="348" cy="88" r="80" fill="url(#aiv-glow)" />
      <path d={route} transform="translate(0 -9)" fill="none" stroke={WARM} strokeOpacity="0.1" />
      <path d={route} transform="translate(0 9)" fill="none" stroke={WARM} strokeOpacity="0.1" />
      <path d={route} fill="none" stroke={WARM} strokeOpacity="0.07" strokeWidth="17" />
      <Track d={route} dur={1} />
      <g opacity="0">
        <circle r="26" fill="url(#aiv-glow)" />
        <animateMotion {...motion} path={route} calcMode="linear" keyTimes="0;0.13;0.25;0.4;0.52;0.67;0.79;1" keyPoints="0;0;0.333;0.333;0.667;0.667;1;1" />
        <animate {...motion} attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.95;1" />
      </g>
      {STATIONS.map(({ x, y, label, icon }, i) => {
        const gate = i === 3;
        const at = wait([0, 2, 4.16, 6.32][i]);
        return (
          <g key={label}>
            {gate && [0, 1.6].map((s) => (
              <circle key={s} className="aiv-ping" style={wait(s)} cx={x} cy={y} r="26" fill="none" stroke={ORANGE} vectorEffect="non-scaling-stroke" />
            ))}
            <circle className="aiv-spin" style={{ ...lasts(gate ? 9 : 22), animationDirection: i % 2 ? 'reverse' : 'normal' }} cx={x} cy={y} r="34" fill="none" stroke={gate ? ORANGE : WARM} strokeOpacity={gate ? 0.8 : 0.3} strokeDasharray={gate ? '40 13.4' : '2 7'} />
            <circle cx={x} cy={y} r="26" fill="#0E0E10" />
            <circle cx={x} cy={y} r="26" fill="url(#aiv-glass)" stroke={WARM} strokeOpacity="0.25" />
            <circle className="aiv-work" style={at} cx={x} cy={y} r="26" fill={ORANGE} fillOpacity="0.2" stroke={ORANGE} strokeWidth="2.4" pathLength="100" strokeDasharray="100 100" strokeLinecap="round" transform={`rotate(-90 ${x} ${y})`} />
            <path d={icon} transform={`translate(${x} ${y})`} fill="none" stroke={WARM} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text className="aiv-label" x={x} y={y + 52} textAnchor="middle">{label}</text>
            {!gate && (
              <g className="aiv-done" style={at}>
                <circle cx={x + 20} cy={y - 20} r="8" fill={ORANGE} />
                <path d={`M${x + 16.5} ${y - 20}l2.5 2.6 4.6-5`} fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
      <g opacity="0">
        <rect x="-8" y="-37" width="16" height="12" rx="3" fill={WARM} />
        <path d="M-4.500-32.500H4.500M-4.500-29.500H1.500" stroke="#0E0E10" strokeWidth="1.3" strokeLinecap="round" />
        <animateMotion {...motion} path={route} calcMode="linear" keyTimes="0;0.13;0.25;0.4;0.52;0.67;0.79;1" keyPoints="0;0;0.333;0.333;0.667;0.667;1;1" />
        <animate {...motion} attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.95;1" />
      </g>
    </Scene>
  );
}

/** RAG: a lens scans a fan of documents, the right one lifts out and becomes the answer. */
function DocsScene() {
  const page = (i: number) => (
    <g key={i} transform={`translate(${200 + i * 46} ${106 + i * i * 3}) rotate(${i * 6})`}>
      <g className={i === 1 ? 'aiv-lift' : 'aiv-page'} style={i === 1 ? undefined : wait(-i * 0.5 - 2)}>
        <path d="M-20-29H12L21-20V29H-20Z" fill="#0E0E10" />
        <path d="M-20-29H12L21-20V29H-20ZM12-29V-20H21" fill="url(#aiv-glass)" stroke={WARM} strokeOpacity="0.4" strokeLinejoin="round" />
        <path d={`M-13-15H${4 - Math.abs(i)}M-13-7H13M-13 1H${12 - Math.abs(i) * 2}M-13 9H13M-13 17H${2 + Math.abs(i) * 3}`} stroke={WARM} strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        {i === 1 && (
          <g className="aiv-match">
            <path d="M-20-29H12L21-20V29H-20Z" fill={ORANGE} fillOpacity="0.16" stroke={ORANGE} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M-13 1H12M-13 9H13" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
  const drop = 'M247 140C247 176 200 160 200 194';
  return (
    <Scene left="SEARCHING FILES" right="WITH SOURCE">
      <circle className="aiv-breathe" cx="200" cy="112" r="110" fill="url(#aiv-glow)" />
      <path d="M40 158Q200 112 360 158" fill="none" stroke={WARM} strokeOpacity="0.12" />
      {[-3, -2, -1, 0, 2, 3, 1].map(page)}
      <g className="aiv-match">
        <Track d={drop} dur={0.8} />
        <Packet path={drop} dur={0.9} />
        <Packet path={drop} dur={0.9} begin={0.45} color={WARM} size={1.7} />
      </g>
      <g className="aiv-lens">
        <path d="M182 42H218L228 172H172Z" fill={ORANGE} opacity="0.1" />
        <path className="aiv-scan" d="M172 78H228" stroke={ORANGE} strokeWidth="1.6" />
        <circle cx="200" cy="106" r="33" fill="none" stroke={ORANGE} strokeWidth="1.8" />
        <circle className="aiv-spin" style={lasts(6)} cx="200" cy="106" r="39" fill="none" stroke={WARM} strokeOpacity="0.55" strokeDasharray="22 14 4 21.3" />
        <path d="M200 66V73M200 139V146M160 106H167M233 106H240" stroke={ORANGE} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <rect x="112" y="196" width="176" height="28" rx="14" fill="#0E0E10" />
      <rect x="112" y="196" width="176" height="28" rx="14" fill="url(#aiv-glass)" stroke={WARM} strokeOpacity="0.3" />
      <circle className="aiv-blink" cx="128" cy="210" r="4" fill={ORANGE} />
      <path className="aiv-answer" d="M142 210H272" pathLength="100" stroke={WARM} strokeWidth="4" strokeLinecap="round" />
    </Scene>
  );
}

const hexagon = (r: number) =>
  `M${Array.from({ length: 6 }, (_, i) => `${r2(200 + Math.cos((i * Math.PI) / 3) * r)} ${r2(130 + Math.sin((i * Math.PI) / 3) * r)}`).join('L')}Z`;

/** Private AI: the model and the files stay inside the wall, outside signals stop at it. */
function VaultScene() {
  const wires = [
    'M146 98H158V116H172', 'M146 162H158V144H172', 'M254 98H242V116H228', 'M254 162H242V144H228', 'M200 68V102', 'M200 192V158',
  ];
  const probes = [
    { d: 'M16 78L122 104', hit: [122, 104] },
    { d: 'M388 64L284 116', hit: [284, 116] },
    { d: 'M384 214L266 176', hit: [266, 176] },
    { d: 'M20 206L132 172', hit: [132, 172] },
  ];
  return (
    <Scene left="PRIVATE SERVER" right="LOCKED">
      <circle className="aiv-breathe" cx="200" cy="130" r="108" fill="url(#aiv-glow)" />
      <path d={hexagon(104)} pathLength="120" fill="none" stroke={WARM} strokeOpacity="0.4" strokeDasharray="1 4" className="aiv-wall" />
      <path d={hexagon(92)} fill="#0E0E10" stroke={WARM} strokeOpacity="0.15" strokeWidth="7" strokeLinejoin="round" />
      <path d={hexagon(92)} fill="url(#aiv-glass)" stroke={ORANGE} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={hexagon(92)} pathLength="120" className="aiv-wall aiv-fast" fill="none" stroke="#FFB08F" strokeWidth="3" strokeDasharray="10 50" strokeLinecap="round" />
      {probes.map(({ d, hit: [x, y] }, i) => (
        <g key={d}>
          <path d={d} stroke={WARM} strokeOpacity="0.1" strokeDasharray="2 5" />
          <g opacity="0">
            <circle r="5.500" fill={WARM} opacity="0.16" />
            <circle r="2" fill={WARM} />
            <animateMotion dur="4s" begin={`${i}s`} repeatCount="indefinite" path={d} calcMode="linear" keyTimes="0;0.4;1" keyPoints="0;1;1" />
            <animate dur="4s" begin={`${i}s`} repeatCount="indefinite" attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.1;0.39;0.42;1" />
          </g>
          <circle className="aiv-hit" style={wait(i)} cx={x} cy={y} r="14" fill="none" stroke={ORANGE} strokeWidth="1.8" />
        </g>
      ))}
      {wires.map((d, i) => {
        const [x, y] = d.slice(1).split(/[HV]/)[0].split(' ').map(Number);
        return (
          <g key={d}>
            <Track d={d} dur={1.2} />
            <Packet path={d} dur={1.5} begin={r2(i * 0.25)} color={i % 2 ? WARM : ORANGE} size={1.9} />
            <rect x={x - 7} y={y - 8} width="14" height="16" rx="3" fill="#171817" stroke={WARM} strokeOpacity="0.6" />
            <path d={`M${x - 3.500} ${y - 2.500}H${x + 3.500}M${x - 3.500} ${y + 2}H${x + 1}`} stroke={i % 2 ? ORANGE : WARM} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        );
      })}
      <path d="M184 100V96M192 100V96M208 100V96M216 100V96M184 160V164M192 160V164M208 160V164M216 160V164M170 124H166M170 136H166M230 124H234M230 136H234" stroke={MUTED} strokeWidth="1.6" />
      <rect x="171" y="101" width="58" height="58" rx="10" fill="#171310" stroke={ORANGE} strokeWidth="1.6" />
      <rect className="aiv-blink" x="177" y="107" width="46" height="46" rx="6" fill="none" stroke={ORANGE} strokeOpacity="0.5" />
      <g className="aiv-breathe">
        <path d="M187 127H213V145H187ZM192 127V121A8 8 0 0 1 208 121V127" fill={ORANGE} fillOpacity="0.25" stroke={WARM} strokeWidth="2" strokeLinejoin="round" />
        <path d="M200 133V139" stroke={WARM} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

export const AI_VISUALS = {
  'ai-chatbots': ChatScene,
  'ai-data-copilot': DataScene,
  'ai-agents': AgentScene,
  'rag-systems': DocsScene,
  'on-premise-ai': VaultScene,
};

const CSS = `
.aiv{container-type:inline-size}
.aiv text{font:500 9px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:1.3px;fill:${MUTED}}
.aiv .aiv-label{font-size:9.5px;letter-spacing:.8px;fill:${WARM}}
.aiv [class*=aiv-]{transform-box:fill-box;transform-origin:center}
.aiv-spin{animation:aiv-spin linear infinite}
.aiv-flow{animation:aiv-flow linear infinite}
.aiv-blink{animation:aiv-blink 2.2s ease-in-out infinite}
.aiv-breathe{animation:aiv-breathe 4.5s ease-in-out infinite}
.aiv-ping{opacity:0;animation:aiv-ping 3.2s cubic-bezier(.2,.6,.4,1) infinite}
.aiv-bob{animation:aiv-bob 4s ease-in-out infinite}
.aiv-look{animation:aiv-look 6s ease-in-out infinite}
.aiv-eye{animation:aiv-eye 3.6s linear infinite}
.aiv-talk{animation:aiv-talk ease-in-out infinite}
.aiv-pop{animation:aiv-pop 6s ease-in-out infinite}
.aiv-rows{animation:aiv-rows 5s steps(5,jump-none) infinite}
.aiv .aiv-grow{transform-origin:50% 100%;animation:aiv-grow 7s cubic-bezier(.3,1.3,.5,1) infinite both}
.aiv-draw{stroke-dasharray:100;animation:aiv-draw 7s ease-in-out infinite}
.aiv-late{animation:aiv-late 7s ease-out infinite both}
.aiv-work{animation:aiv-work 8s linear infinite backwards}
.aiv-done{animation:aiv-done 8s ease-out infinite backwards}
.aiv-page{animation:aiv-bob 5s ease-in-out infinite}
.aiv-lift{animation:aiv-lift 7s ease-in-out infinite}
.aiv-match{animation:aiv-match 7s ease-in-out infinite}
.aiv-lens{transform:translateX(46px);animation:aiv-lens 7s ease-in-out infinite}
.aiv-scan{animation:aiv-scan 1.3s ease-in-out infinite alternate}
.aiv-answer{stroke-dasharray:100;animation:aiv-answer 7s ease-out infinite}
.aiv-wall{animation:aiv-wall 14s linear infinite}
.aiv-fast{animation-duration:6s;animation-direction:reverse}
.aiv-hit{opacity:0;animation:aiv-hit 4s ease-out infinite backwards}
@keyframes aiv-spin{to{transform:rotate(360deg)}}
@keyframes aiv-flow{to{stroke-dashoffset:-28}}
@keyframes aiv-blink{50%{opacity:.3}}
@keyframes aiv-breathe{0%,100%{transform:scale(.95);opacity:.8}50%{transform:scale(1.05);opacity:1}}
@keyframes aiv-ping{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.7);opacity:0}}
@keyframes aiv-bob{0%,100%{transform:translateY(-2.5px)}50%{transform:translateY(2.5px)}}
@keyframes aiv-look{0%,20%,100%{transform:none}28%,48%{transform:translateX(-5px)}58%,82%{transform:translateX(5px)}}
@keyframes aiv-eye{0%,92%,100%{transform:none}96%{transform:scaleY(.1)}}
@keyframes aiv-talk{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@keyframes aiv-pop{0%,45%,100%{opacity:.4;transform:scale(.94)}10%,30%{opacity:1;transform:scale(1.05)}}
@keyframes aiv-rows{to{transform:translateY(100px)}}
@keyframes aiv-grow{0%{transform:scaleY(.06)}16%,90%{transform:none}100%{transform:scaleY(.06)}}
@keyframes aiv-draw{0%,18%{stroke-dashoffset:100}38%,90%{stroke-dashoffset:0;opacity:1}97%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes aiv-late{0%,30%{opacity:0;transform:scale(.6)}38%,86%{opacity:1;transform:none}92%,100%{opacity:0;transform:none}}
@keyframes aiv-work{0%{stroke-dashoffset:100;opacity:1}13%,20%{stroke-dashoffset:0;opacity:1}34%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes aiv-done{0%,11%{opacity:0;transform:scale(.3)}15%,46%{opacity:1;transform:none}56%,100%{opacity:0;transform:none}}
@keyframes aiv-lift{0%,52%,100%{transform:none}60%,90%{transform:translateY(-12px) scale(1.16)}}
@keyframes aiv-match{0%,52%,97%,100%{opacity:0}60%,90%{opacity:1}}
@keyframes aiv-lens{0%,100%{transform:translateX(-140px)}36%{transform:translateX(140px)}52%,90%{transform:translateX(46px)}}
@keyframes aiv-scan{to{transform:translateY(56px)}}
@keyframes aiv-answer{0%,60%{stroke-dashoffset:100;opacity:0}61%{opacity:1}80%,92%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
@keyframes aiv-wall{to{stroke-dashoffset:-120}}
@keyframes aiv-hit{0%,38%{opacity:0;transform:scale(.2)}42%{opacity:1}62%,100%{opacity:0;transform:scale(1.3)}}
@container (max-width:340px){.aiv text{font-size:11.5px;letter-spacing:.6px}.aiv .aiv-label{font-size:12.5px;letter-spacing:.2px}}
@media (prefers-reduced-motion:reduce){.aiv *{animation:none!important}}
`;
