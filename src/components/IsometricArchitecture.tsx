import { useId } from 'react';

const CREAM = '#F2EFE7';
const INK = '#18181B';
const ORANGE = '#FF3B00';
const BLUE = '#2563EB';
const BLUE_LIGHT = '#3B82F6';
const BLUE_DARK = '#1D4ED8';

export default function IsometricArchitecture({ className = '' }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (name: string) => `${name}-${uid}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <div
      className={`iso-arch relative w-full aspect-[16/9] overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg viewBox="0 0 800 450" className="block w-full h-full">
        <defs>
          <radialGradient id={id('bg')} cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#F7F4ED" />
            <stop offset="100%" stopColor={CREAM} />
          </radialGradient>
          <linearGradient id={id('glass')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8A5B" stopOpacity="0.48" />
            <stop offset="50%" stopColor={ORANGE} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={id('glassLight')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D6CFC2" stopOpacity="0.25" />
          </linearGradient>
          <pattern id={id('isoGrid')} width="40" height="23.09" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 40 11.55 L 20 23.09 L 0 11.55 Z"
              fill="none"
              stroke={BLUE}
              strokeOpacity="0.13"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        {/* Warm cream studio background */}
        <rect width="800" height="450" fill={url('bg')} />

        {/* Subtle isometric blueprint floor grid */}
        <g opacity="0.85">
          <polygon points="400,70 670,225 400,380 130,225" fill={url('isoGrid')} />
          <polygon
            points="400,70 670,225 400,380 130,225"
            fill="none"
            stroke={INK}
            strokeOpacity="0.12"
            strokeWidth="1"
          />
        </g>

        {/* Left architectural black frame */}
        <g stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M135 285 V170 L245 106 V220" />
          <path d="M185 315 V200 L295 136 V250" />
          <path d="M135 285 L185 315" />
        </g>
        {/* Orange base feet */}
        <rect x="131" y="282" width="8" height="8" rx="1.5" fill={ORANGE} />
        <rect x="181" y="312" width="8" height="8" rx="1.5" fill={ORANGE} />

        {/* Frosted vertical glass divider */}
        <polygon
          points="160,260 160,150 265,90 265,200"
          fill={url('glassLight')}
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="1"
        />

        {/* Right-side isometric 3D server/compute blocks (Black + Royal Blue) */}
        <g className="iso-float-slow">
          {/* Tall Black Block */}
          <polygon points="470,115 515,89 560,115 515,141" fill="#27272A" />
          <polygon points="470,115 515,141 515,215 470,189" fill={INK} />
          <polygon points="515,141 560,115 560,189 515,215" fill="#09090B" />

          {/* Royal Blue Tower */}
          <polygon points="515,141 560,115 600,138 555,164" fill={BLUE_LIGHT} />
          <polygon points="515,141 555,164 555,238 515,215" fill={BLUE} />
          <polygon points="555,164 600,138 600,212 555,238" fill={BLUE_DARK} />
        </g>

        {/* Center-right Black & Blue stepped module */}
        <g className="iso-float-mid">
          <polygon points="435,235 485,206 535,235 485,264" fill="#27272A" />
          <polygon points="435,235 485,264 485,318 435,289" fill={INK} />
          <polygon points="485,264 535,235 535,289 485,318" fill="#09090B" />

          {/* Blue accent cube */}
          <polygon points="495,285 535,262 575,285 535,308" fill={BLUE_LIGHT} />
          <polygon points="495,285 535,308 535,346 495,323" fill={BLUE} />
          <polygon points="535,308 575,285 575,323 535,346" fill={BLUE_DARK} />
        </g>

        {/* Floating frosted amber/orange glass planes */}
        <g className="iso-float-fast">
          <polygon
            points="310,135 375,98 440,135 375,172"
            fill={url('glass')}
            stroke={ORANGE}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <polygon
            points="535,195 600,158 665,195 600,232"
            fill={url('glass')}
            stroke={ORANGE}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <polygon
            points="210,245 280,205 350,245 280,285"
            fill={url('glass')}
            stroke={ORANGE}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </g>

        {/* Isometric connection rails */}
        <g fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="1.2">
          <path d="M135 170 L375 308 L600 178" />
          <path d="M245 106 L485 245 L665 195" />
          <path d="M280 285 L435 195 L555 264" stroke={ORANGE} strokeOpacity="0.55" strokeDasharray="4 4" />
        </g>

        {/* Animated data nodes moving along the isometric rails */}
        <g>
          <circle r="5" fill={ORANGE}>
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M135 170 L375 308 L600 178" />
          </circle>
          <circle r="9" fill={ORANGE} opacity="0.2">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M135 170 L375 308 L600 178" />
          </circle>

          <circle r="4.5" fill={BLUE}>
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M245 106 L485 245 L665 195" />
          </circle>

          <circle r="4" fill={INK}>
            <animateMotion dur="5s" repeatCount="indefinite" path="M600 178 L375 308 L135 170" />
          </circle>

          <circle r="4.5" fill={ORANGE}>
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M280 285 L435 195 L555 264" />
          </circle>
        </g>

        {/* Static anchor nodes */}
        <circle cx="135" cy="170" r="5.5" fill={ORANGE} />
        <circle cx="375" cy="308" r="4.5" fill={INK} />
        <circle cx="600" cy="178" r="5.5" fill={ORANGE} />
        <circle cx="485" cy="245" r="5" fill={ORANGE} className="iso-pulse" />
      </svg>
    </div>
  );
}

const CSS = `
.iso-float-slow{animation:iso-float 7s ease-in-out infinite}
.iso-float-mid{animation:iso-float 5.5s ease-in-out infinite reverse}
.iso-float-fast{animation:iso-float 4.5s ease-in-out infinite}
.iso-pulse{animation:iso-pulse 2s ease-in-out infinite}
@keyframes iso-float{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}}
@keyframes iso-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(1.25)}}
@media (prefers-reduced-motion:reduce){
  .iso-arch *{animation:none!important}
}
`;
