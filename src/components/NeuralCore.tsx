import { useId } from 'react';

const C = { x: 400, y: 225 };
const ORANGE = '#FF3B00';
const WARM = '#F2EFE7';
const MUTED = '#9E9B93';
const CYCLE = 9; // seconds for one full node-illumination sweep
const r2 = (n: number) => Math.round(n * 100) / 100;

interface NodeDef {
  label: string;
  x: number;
  y: number;
  state: 'processing' | 'sync' | 'active' | 'idle';
  dur: number;
  icon: string;
}

const NODES: NodeDef[] = [
  { label: 'REASONING', x: 188, y: 100, state: 'processing', dur: 2.6, icon: 'M-8 0L0-8L8 0L0 8ZM0-3V3M-3 0H3' },
  { label: 'MEMORY / RAG', x: 612, y: 100, state: 'sync', dur: 3.4, icon: 'M-8-5C-8-9 8-9 8-5S-8-1-8-5V5C-8 9 8 9 8 5V-5M-8 0C-8 4 8 4 8 0' },
  { label: 'API / OUTPUT', x: 684, y: 225, state: 'active', dur: 2.0, icon: 'M-4-7L-10 0L-4 7M4-7L10 0L4 7M2-8L-2 8' },
  { label: 'AUTOMATION', x: 612, y: 350, state: 'idle', dur: 4.1, icon: 'M7-3A8 8 0 0 0-7-3M-7-9V-3H-1M-7 3A8 8 0 0 0 7 3M7 9V3H1' },
  { label: 'TOOLS', x: 188, y: 350, state: 'active', dur: 2.3, icon: 'M-9-7H9V7H-9ZM-5-3L-1 0L-5 3M1 3H5' },
  { label: 'DATA INTEL', x: 116, y: 225, state: 'processing', dur: 3.0, icon: 'M-8 8V1M-3 8V-5M2 8V-1M7 8V-8' },
];

// Curved link from the core edge to the node edge
function linkPath({ x, y }: { x: number; y: number }, bend: number) {
  const dx = x - C.x;
  const dy = y - C.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const sx = C.x + ux * 66;
  const sy = C.y + uy * 66;
  const ex = x - ux * 30;
  const ey = y - uy * 30;
  const mx = (sx + ex) / 2 - uy * bend;
  const my = (sy + ey) / 2 + ux * bend;
  return `M${r2(sx)} ${r2(sy)}Q${r2(mx)} ${r2(my)} ${r2(ex)} ${r2(ey)}`;
}

// Deterministic point cloud on a sphere (rounded, so SSR and client match)
const POINTS = Array.from({ length: 46 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 46;
  const rad = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return {
    x: r2(C.x + Math.cos(a) * rad * 52),
    y: r2(C.y + y * 52),
    z: r2((Math.sin(a) * rad + 1) / 2),
  };
});

const SYNAPSES = POINTS.flatMap((p, i) =>
  POINTS.slice(i + 1)
    .filter((q) => Math.hypot(p.x - q.x, p.y - q.y) < 24 && Math.abs(p.z - q.z) < 0.35)
    .map((q) => `M${p.x} ${p.y}L${q.x} ${q.y}`)
).join('');

function Packet({
  path,
  dur,
  begin,
  color,
  size,
  inbound = false,
}: {
  path: string;
  dur: number;
  begin: number;
  color: string;
  size: number;
  inbound?: boolean;
}) {
  const timing = { dur: `${dur}s`, begin: `-${begin}s`, repeatCount: 'indefinite' as const };
  return (
    <g className="ain-packet" opacity="0">
      <circle r={size * 2.8} fill={color} opacity="0.14" />
      <circle r={size} fill={color} />
      <animateMotion {...timing} path={path} calcMode="linear" keyTimes="0;1" keyPoints={inbound ? '1;0' : '0;1'} />
      <animate {...timing} attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" />
    </g>
  );
}

function AgentNode({
  node,
  index,
  glow,
  glass,
}: {
  node: NodeDef;
  index: number;
  glow: string;
  glass: string;
}) {
  const { x, y, label, state, icon } = node;
  const delay = { animationDelay: `${r2((index * CYCLE) / NODES.length - CYCLE)}s` };
  const origin = { transformOrigin: `${x}px ${y}px` };
  const dot = state === 'idle' ? MUTED : state === 'sync' ? WARM : ORANGE;
  return (
    <g className="ain-float" style={{ animationDelay: `-${r2(index * 1.3)}s` }}>
      <circle className="ain-lit" style={delay} cx={x} cy={y} r="52" fill={glow} />
      <circle cx={x} cy={y} r="26" fill="#0E0E10" />
      <circle cx={x} cy={y} r="26" fill={glass} stroke={WARM} strokeOpacity="0.16" />
      <circle className="ain-lit" style={delay} cx={x} cy={y} r="26" fill="none" stroke={ORANGE} strokeWidth="1.2" />
      {state === 'processing' && (
        <circle
          className="ain-spin"
          style={{ ...origin, animationDuration: '3s' }}
          cx={x}
          cy={y}
          r="31"
          fill="none"
          stroke={ORANGE}
          strokeWidth="1.2"
          strokeDasharray="30 165"
          strokeLinecap="round"
        />
      )}
      {state === 'sync' && (
        <circle
          className="ain-spin ain-rev"
          style={{ ...origin, animationDuration: '7s' }}
          cx={x}
          cy={y}
          r="31"
          fill="none"
          stroke={WARM}
          strokeOpacity="0.55"
          strokeDasharray="14 83.4"
        />
      )}
      <path
        d={icon}
        transform={`translate(${x} ${y})`}
        fill="none"
        stroke={WARM}
        strokeOpacity={state === 'idle' ? 0.55 : 0.9}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className={state === 'idle' ? undefined : 'ain-blink'} cx={x + 19} cy={y - 19} r="3" fill={dot} />
      <text className="ain-label" x={x} y={y + 47} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

export default function NeuralCore({ className = '' }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (name: string) => `${name}-${uid}`;
  const url = (name: string) => `url(#${id(name)})`;
  const links = NODES.map((n, i) => linkPath(n, i % 2 ? -24 : 24));
  const center = { transformOrigin: `${C.x}px ${C.y}px` };

  return (
    <div
      className={`ain relative w-full aspect-video overflow-hidden rounded-xl pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg viewBox="0 0 800 450" className="block h-full w-full">
        <defs>
          <radialGradient id={id('bg')} cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#1A1412" />
            <stop offset="55%" stopColor="#0E0E10" />
            <stop offset="100%" stopColor="#08080A" />
          </radialGradient>
          <radialGradient id={id('glow')}>
            <stop offset="0%" stopColor={ORANGE} stopOpacity="0.45" />
            <stop offset="45%" stopColor={ORANGE} stopOpacity="0.14" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('core')} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFB08F" stopOpacity="0.95" />
            <stop offset="30%" stopColor={ORANGE} stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3A0D00" stopOpacity="0.2" />
          </radialGradient>
          <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0.07" />
          </linearGradient>
          <pattern id={id('dots')} width="25" height="25" patternUnits="userSpaceOnUse">
            <circle cx="12.5" cy="12.5" r="0.8" fill={WARM} opacity="0.09" />
          </pattern>
        </defs>

        <rect width="800" height="450" fill={url('dots')} />
        <circle className="ain-breathe" style={center} cx={C.x} cy={C.y} r="180" fill={url('glow')} />

        {/* Outer field + peer mesh between agents */}
        <ellipse cx={C.x} cy={C.y} rx="284" ry="138" fill="none" stroke={WARM} strokeOpacity="0.06" />
        <path d={`M${NODES.map((n) => `${n.x} ${n.y}`).join('L')}Z`} fill="none" stroke={WARM} strokeOpacity="0.05" />

        {/* Neural links */}
        {links.map((d, i) => (
          <g key={NODES[i].label} fill="none">
            <path d={d} stroke={WARM} strokeOpacity="0.12" />
            <path
              className="ain-flow"
              style={{ animationDuration: `${NODES[i].dur}s` }}
              d={d}
              stroke={ORANGE}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="2 14"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Energy waves */}
        {[0, 2, 4].map((s) => (
          <circle
            key={s}
            className="ain-wave"
            style={{ ...center, animationDelay: `-${s}s` }}
            cx={C.x}
            cy={C.y}
            r="62"
            fill="none"
            stroke={ORANGE}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* Particle streams: dispatch (orange) and results (warm) */}
        {links.map((d, i) => (
          <g key={NODES[i].label}>
            <Packet path={d} dur={NODES[i].dur} begin={r2(i * 0.4)} color={ORANGE} size={2.6} />
            <Packet path={d} dur={r2(NODES[i].dur * 1.6)} begin={r2(i * 0.7 + 1)} color={WARM} size={1.7} inbound />
          </g>
        ))}

        {/* Orbital rings */}
        <g fill="none">
          <circle className="ain-spin" style={{ ...center, animationDuration: '40s' }} cx={C.x} cy={C.y} r="104" stroke={WARM} strokeOpacity="0.22" strokeDasharray="1 9" />
          <circle className="ain-spin ain-rev" style={{ ...center, animationDuration: '18s' }} cx={C.x} cy={C.y} r="88" stroke={ORANGE} strokeOpacity="0.7" strokeDasharray="90 60 24 190" strokeLinecap="round" />
          <circle className="ain-spin" style={{ ...center, animationDuration: '26s' }} cx={C.x} cy={C.y} r="73" stroke={WARM} strokeOpacity="0.28" strokeDasharray="140 90 40 188" />
          {[-28, 32].map((tilt, i) => (
            <g key={tilt} transform={`rotate(${tilt} ${C.x} ${C.y})`}>
              <ellipse cx={C.x} cy={C.y} rx="96" ry="30" stroke={WARM} strokeOpacity="0.13" />
              <Packet
                path={`M${C.x - 96} ${C.y}a96 30 0 1 0 192 0a96 30 0 1 0-192 0`}
                dur={6 + i * 2}
                begin={i * 3}
                color={i ? ORANGE : WARM}
                size={2}
              />
            </g>
          ))}
        </g>

        {/* Neural core */}
        <g className="ain-breathe" style={center}>
          <circle cx={C.x} cy={C.y} r="58" fill="#0B0909" stroke={ORANGE} strokeOpacity="0.45" />
          <circle cx={C.x} cy={C.y} r="58" fill={url('glow')} />
          <path d={SYNAPSES} stroke={ORANGE} strokeOpacity="0.4" strokeWidth="0.7" />
          {POINTS.map((p, i) => (
            <circle
              key={i}
              className={i % 5 ? undefined : 'ain-blink'}
              style={i % 5 ? undefined : { animationDelay: `-${r2((i % 11) * 0.3)}s` }}
              cx={p.x}
              cy={p.y}
              r={r2(0.7 + p.z * 1.3)}
              fill={i % 3 ? '#FF8A63' : WARM}
              opacity={r2(0.3 + p.z * 0.7)}
            />
          ))}
          {[18, 36].map((rx, i) => (
            <ellipse key={rx} cx={C.x} cy={C.y} rx={i ? 52 : rx} ry={i ? rx / 2 : 52} fill="none" stroke={WARM} strokeOpacity="0.1" />
          ))}
          <circle className="ain-heart" style={center} cx={C.x} cy={C.y} r="17" fill={url('core')} />
          <circle cx={C.x} cy={C.y} r="4.5" fill={WARM} />
        </g>

        {NODES.map((n, i) => (
          <AgentNode key={n.label} node={n} index={i} glow={url('glow')} glass={url('glass')} />
        ))}

        {/* Telemetry */}
        <g>
          <circle className="ain-blink" cx="28" cy="28" r="3.5" fill="#22C55E" />
          <text className="ain-tele" x="40" y="32">SYSTEM ONLINE</text>
          <text className="ain-tele" x="772" y="32" textAnchor="end">AGENTS ACTIVE</text>
          <text className="ain-tele" x="28" y="428">MEMORY SYNC</text>
          <text className="ain-tele" x="772" y="428" textAnchor="end">LIVE SIGNAL</text>
          <text className="ain-tele ain-blink" x={C.x} y="375" textAnchor="middle" style={{ fill: ORANGE }}>PROCESSING</text>
        </g>
      </svg>
    </div>
  );
}

const CSS = `
.ain{container-type:inline-size;background:transparent}
.ain text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.ain-label{font-size:11px;letter-spacing:1.6px;fill:${WARM};opacity:.75}
.ain-tele{font-size:10px;letter-spacing:2.2px;fill:${MUTED}}
.ain-spin{animation:ain-spin linear infinite}
.ain-rev{animation-direction:reverse}
.ain-breathe{animation:ain-breathe 5s ease-in-out infinite}
.ain-heart{animation:ain-heart 2.5s ease-in-out infinite}
.ain-blink{animation:ain-blink 2.4s ease-in-out infinite}
.ain-flow{animation:ain-flow linear infinite}
.ain-wave{opacity:0;animation:ain-wave 6s cubic-bezier(.2,.6,.4,1) infinite}
.ain-lit{opacity:0;animation:ain-lit ${CYCLE}s ease-in-out infinite}
.ain-float{animation:ain-float 8s ease-in-out infinite}
@keyframes ain-spin{to{transform:rotate(360deg)}}
@keyframes ain-breathe{0%,100%{transform:scale(.97);opacity:.85}50%{transform:scale(1.035);opacity:1}}
@keyframes ain-heart{0%,100%{transform:scale(.85);opacity:.75}50%{transform:scale(1.2);opacity:1}}
@keyframes ain-blink{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes ain-flow{to{stroke-dashoffset:-32}}
@keyframes ain-wave{0%{transform:scale(1);opacity:.5}100%{transform:scale(3);opacity:0}}
@keyframes ain-lit{0%,30%,100%{opacity:0}10%{opacity:1}}
@keyframes ain-float{0%,100%{transform:translateY(-2px)}50%{transform:translateY(2px)}}
@container (max-width:520px){
  .ain-label{font-size:18px;letter-spacing:.5px}
  .ain-tele{font-size:17px;letter-spacing:1px}
}
@media (prefers-reduced-motion:reduce){
  .ain *{animation:none!important}
  .ain-packet{display:none}
}
`;
