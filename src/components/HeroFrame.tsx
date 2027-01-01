import React from 'react';
import Image from 'next/image';
import HeroAmbientBg from './HeroAmbientBg';

interface HeroFrameProps {
  children: React.ReactNode;
  bottomPaddingClass?: string;
  innerClassName?: string;
  bgImage?: string;
  bgAlt?: string;
}

export function DarkHeroBackdrop({
  src,
  alt = '',
  objectPosition = 'object-center',
}: {
  src: string;
  alt?: string;
  objectPosition?: string;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1440px) 100vw, 1440px"
        className={`object-cover ${objectPosition} opacity-55`}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(23, 24, 23, 0.92) 18%, rgba(23, 24, 23, 0.72) 55%, rgba(23, 24, 23, 0.42) 100%)',
        }}
      />
    </div>
  );
}

export default function HeroFrame({
  children,
  bottomPaddingClass = 'pb-3 sm:pb-4',
  innerClassName = '',
  bgImage,
  bgAlt = '',
}: HeroFrameProps) {
  const isDark = Boolean(bgImage);

  return (
    <section
      style={{ backgroundColor: 'var(--bg-s1)' }}
      className={`text-[var(--text-ink)] pt-[88px] sm:pt-[92px] ${bottomPaddingClass} px-3 sm:px-5`}
    >
      <div
        style={{
          background:
            'linear-gradient(135deg, var(--accent-orange) 0%, var(--accent-cobalt) 50%, var(--accent-orange) 100%)',
        }}
        className="w-full max-w-[1440px] mx-auto p-[2px] rounded-[26px] sm:rounded-[34px] shadow-sm"
      >
        <div
          style={{ backgroundColor: isDark ? '#171817' : 'var(--bg-s1)' }}
          className={`relative overflow-hidden w-full min-h-[55vh] flex flex-col justify-center rounded-[24px] sm:rounded-[32px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 ${
            isDark ? 'text-[#F2EFE7] hero-dark-mode' : ''
          } ${innerClassName}`}
        >
          {bgImage && <DarkHeroBackdrop src={bgImage} alt={bgAlt} />}
          <HeroAmbientBg />
          <div className="relative z-10 w-full">{children}</div>
        </div>
      </div>
    </section>
  );
}
