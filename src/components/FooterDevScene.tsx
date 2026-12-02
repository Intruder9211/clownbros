import React from 'react';

export default function FooterDevScene() {
  return (
    <svg
      viewBox="0 0 280 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-48 sm:w-56 lg:w-64 h-auto"
      aria-hidden="true"
    >
      {/* Dual Monitors */}
      {/* Back Monitor */}
      <path
        d="M128 36 L186 16 L186 106 L128 112 Z"
        fill="#242524"
        stroke="#F2EFE7"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Back Monitor Stand */}
      <path d="M156 109 L156 128 L142 132 L172 132 L159 128 Z" fill="#2A2B2A" stroke="#F2EFE7" strokeOpacity="0.35" strokeWidth="1.2" />

      {/* Front Main Monitor */}
      <path
        d="M188 14 L264 2 L264 114 L188 122 Z"
        fill="#1E1F1E"
        stroke="#F2EFE7"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Front Monitor Stand */}
      <path d="M222 118 L222 138 L202 142 L246 142 L228 138 Z" fill="#2A2B2A" stroke="#F2EFE7" strokeOpacity="0.4" strokeWidth="1.3" />

      {/* Animated Code Lines on Front Monitor */}
      <g className="animate-dev-code">
        <line x1="196" y1="26" x2="232" y2="21" stroke="#F15A3B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="196" y1="36" x2="250" y2="28" stroke="#F2EFE7" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <line x1="202" y1="45" x2="244" y2="39" stroke="#3154D9" strokeWidth="2" strokeLinecap="round" />
        <line x1="202" y1="54" x2="254" y2="46" stroke="#F2EFE7" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="196" y1="64" x2="230" y2="59" stroke="#F2EFE7" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
        <line x1="202" y1="73" x2="248" y2="66" stroke="#F15A3B" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
        <line x1="202" y1="82" x2="238" y2="77" stroke="#F2EFE7" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="196" y1="92" x2="252" y2="84" stroke="#3154D9" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round" />
        <line x1="196" y1="102" x2="224" y2="98" stroke="#F2EFE7" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Code Lines on Back Monitor */}
      <g opacity="0.6">
        <line x1="136" y1="44" x2="174" y2="34" stroke="#F2EFE7" strokeOpacity="0.5" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="136" y1="53" x2="168" y2="45" stroke="#F15A3B" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="136" y1="62" x2="178" y2="52" stroke="#F2EFE7" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="136" y1="71" x2="164" y2="64" stroke="#3154D9" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="136" y1="80" x2="176" y2="71" stroke="#F2EFE7" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Keyboard */}
      <path
        d="M126 134 L182 126 L196 144 L140 152 Z"
        fill="#2A2B2A"
        stroke="#F2EFE7"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Developer Character (Head + Torso) */}
      {/* Torso / Shirt */}
      <path
        d="M28 188 C28 150, 38 118, 62 114 C78 111, 90 124, 96 138 L120 146 L112 162 L78 156 L72 188 Z"
        fill="#2A2B2A"
        stroke="#F2EFE7"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Animated Head */}
      <g className="animate-dev-head">
        {/* Neck */}
        <path d="M56 96 L56 116 L70 116 L68 96 Z" fill="#E6C7B2" />
        {/* Face */}
        <path
          d="M46 58 C46 42, 68 38, 80 48 C90 56, 92 78, 84 92 C76 102, 56 102, 48 90 Z"
          fill="#E6C7B2"
          stroke="#171817"
          strokeWidth="1.2"
        />
        {/* Hair */}
        <path
          d="M44 64 C38 46, 52 28, 76 26 C88 25, 96 18, 96 28 C94 40, 82 46, 70 48 C62 50, 58 60, 56 72 C52 72, 46 68, 44 64 Z"
          fill="#7A5238"
          stroke="#F2EFE7"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        {/* Eye */}
        <circle cx="79" cy="68" r="2" fill="#171817" />
        {/* Smile */}
        <path d="M76 82 Q82 84 85 81" stroke="#171817" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Left Arm + Typing Hand */}
      <g className="animate-dev-type-l">
        <path
          d="M78 134 L126 142 L144 139"
          stroke="#F2EFE7"
          strokeOpacity="0.7"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="147" cy="139" r="5" fill="#E6C7B2" />
      </g>

      {/* Right Arm + Typing Hand */}
      <g className="animate-dev-type-r">
        <path
          d="M64 148 L128 156 L158 148"
          stroke="#F2EFE7"
          strokeOpacity="0.85"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="162" cy="147" r="5.5" fill="#E6C7B2" />
      </g>

      {/* Coffee Cup + Saucer + Rising Steam */}
      <g transform="translate(198, 152)">
        {/* Saucer */}
        <ellipse cx="16" cy="24" rx="17" ry="5" fill="#2A2B2A" stroke="#F2EFE7" strokeOpacity="0.5" strokeWidth="1.3" />
        {/* Cup */}
        <path
          d="M6 8 L26 8 L23 22 C22 24, 10 24, 9 22 Z"
          fill="#F2EFE7"
          fillOpacity="0.85"
          stroke="#171817"
          strokeWidth="1.2"
        />
        {/* Cup Handle */}
        <path d="M25 11 C31 11, 31 18, 24 18" stroke="#F2EFE7" strokeOpacity="0.85" strokeWidth="2.2" fill="none" />
        {/* Coffee Rim */}
        <ellipse cx="16" cy="8" rx="10" ry="2.8" fill="#F15A3B" fillOpacity="0.85" />

        {/* Rising Steam */}
        <path
          d="M12 4 Q9 -2 13 -7"
          stroke="#F2EFE7"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          className="animate-dev-steam-1"
        />
        <path
          d="M19 3 Q22 -3 18 -8"
          stroke="#F15A3B"
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          className="animate-dev-steam-2"
        />
      </g>
    </svg>
  );
}
