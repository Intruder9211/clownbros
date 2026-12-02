'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Keep native 60/120Hz hardware scrolling on touch devices (phones/tablets)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const lenis = new Lenis({
      lerp: 0.14,
      duration: 0.75,
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    // Sync Lenis pause/resume with global modal scroll-lock class
    const syncLenisLock = () => {
      if (document.documentElement.classList.contains('lenis-stopped')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(syncLenisLock);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    syncLenisLock();

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
