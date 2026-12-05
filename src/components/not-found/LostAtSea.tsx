'use client';

import gsap from 'gsap';
import { Anchor, Smartphone, Volume2, VolumeX, Waves } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { SeaAudio } from './audio';
import type { Ocean, OceanEvents } from './engine';

const OceanScene = dynamic(() => import('./OceanScene'), { ssr: false });

type MotionPermission = { requestPermission?: () => Promise<'granted' | 'denied'> };
interface Device {
  webgl: boolean;
  low: boolean;
  calm: boolean;
  motion: boolean;
}

let cached: Device | null = null;
function readDevice(): Device {
  if (cached) return cached;
  const context = document.createElement('canvas').getContext('webgl2');
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  const touch = window.matchMedia('(pointer: coarse)').matches;
  cached = {
    webgl: !!context,
    low: touch || window.innerWidth < 800 || (navigator.hardwareConcurrency ?? 8) <= 4,
    calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    motion: touch && 'DeviceMotionEvent' in window,
  };
  return cached;
}
const subscribe = () => () => {};

class SceneBoundary extends React.Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Declarative page lock: it disappears with this component, whatever other locks are active.
// The site chrome behind the overlay is also hidden so keyboard users cannot tab into it.
const PAGE_LOCK = 'html:has([data-lost-at-sea]),html:has([data-lost-at-sea]) body{overflow:hidden}body:has([data-lost-at-sea]) :is(header,footer,nav){visibility:hidden}';

const button = 'pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

export default function LostAtSea() {
  const device = useSyncExternalStore(subscribe, readDevice, () => null);
  const [failed, setFailed] = useState(false);
  const [sound, setSound] = useState(false);
  const [motion, setMotion] = useState<'off' | 'on' | 'denied'>('off');
  const oceanRef = useRef<Ocean | null>(null);
  const audioRef = useRef<SeaAudio | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const onReady = useCallback((ocean: Ocean) => {
    oceanRef.current = ocean;
  }, []);
  const onLost = useCallback(() => setFailed(true), []);

  const events = useMemo<OceanEvents>(
    () => ({
      onSplash: (strength) => audioRef.current?.splash(strength),
      onBubble: () => audioRef.current?.bubble(),
      onShake: () => {
        audioRef.current?.splash(0.8);
        if (!contentRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        gsap.fromTo(contentRef.current, { x: 34, y: -12, rotation: 1.8 }, { x: 0, y: 0, rotation: 0, duration: 1.8, ease: 'elastic.out(1.1, 0.22)', overwrite: true });
      },
    }),
    [],
  );

  useEffect(() => {
    const content = contentRef.current;
    const intro = content && gsap.from(content.querySelectorAll('[data-intro]'), { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, delay: 0.5, ease: 'power3.out' });
    return () => {
      intro?.revert();
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (motion !== 'on') return;
    let last: number | null = null;
    const onMotion = (event: DeviceMotionEvent) => {
      const a = event.accelerationIncludingGravity;
      if (!a) return;
      const total = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
      if (last !== null && Math.abs(total - last) > 9) oceanRef.current?.shake(Math.min(1, Math.abs(total - last) / 18));
      last = total;
    };
    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
  }, [motion]);

  const toggleSound = () => {
    if (audioRef.current) {
      audioRef.current.dispose();
      audioRef.current = null;
    } else audioRef.current = new SeaAudio();
    setSound(!!audioRef.current);
  };

  const enableMotion = async () => {
    try {
      const api = DeviceMotionEvent as unknown as MotionPermission;
      const answer = api.requestPermission ? await api.requestPermission() : 'granted';
      setMotion(answer === 'granted' ? 'on' : 'denied');
    } catch {
      setMotion('denied');
    }
  };

  const interactive = !!device?.webgl && !failed;

  return (
    <main data-lost-at-sea data-lenis-prevent className="touch-none fixed inset-0 z-[200] overflow-hidden select-none bg-gradient-to-b from-[#a2c8dc] via-[#0d4c74] to-[#031a30]">
      <style>{PAGE_LOCK}</style>
      {interactive && (
        <div className="absolute inset-0">
          <SceneBoundary onError={onLost}>
            <OceanScene events={events} low={device.low} calm={device.calm} onReady={onReady} onLost={onLost} />
          </SceneBoundary>
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_45%,rgba(2,18,34,0.6)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#021426]/90 to-transparent" />

      <div ref={contentRef} className="pointer-events-none relative flex h-full flex-col items-center justify-between gap-4 px-5 py-6 text-center text-white">
        <div className="flex w-full items-center justify-between gap-3">
          <Link href="/" className="pointer-events-auto font-display text-sm font-bold uppercase tracking-[0.14em] text-white drop-shadow">ClownBros</Link>
          {interactive && (
            <button type="button" className={button} onClick={toggleSound} aria-pressed={sound}>
              {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              {sound ? 'Sound on' : 'Sound off'}
            </button>
          )}
        </div>

        {device && !interactive && (
          <div aria-hidden="true" className="font-display text-[34vw] font-bold leading-none text-[#fff1d6] drop-shadow-[0_18px_0_rgba(0,0,0,0.25)] md:text-[240px]">404</div>
        )}

        <div className="flex flex-col items-center gap-3 pb-[max(0px,env(safe-area-inset-bottom))]">
          <h1 data-intro className="font-display text-3xl font-bold text-white drop-shadow-lg sm:text-5xl">
            <span className="sr-only">404. </span>Oops! You&rsquo;re Lost at Sea.
          </h1>
          <p data-intro className="text-base text-white/85 sm:text-lg">The page you&rsquo;re looking for has drifted away.</p>
          <div data-intro className="mt-1 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#ff6a45] px-6 py-3 font-display text-sm font-bold text-white shadow-[0_10px_30px_rgba(255,106,69,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ff7d5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <Anchor className="h-4 w-4" /> Back to Shore
            </Link>
            {interactive && (
              <button type="button" className={button} onClick={() => oceanRef.current?.shake(1)}>
                <Waves className="h-4 w-4" /> Shake the sea
              </button>
            )}
            {interactive && device.motion && motion !== 'on' && (
              <button type="button" className={button} onClick={enableMotion} disabled={motion === 'denied'}>
                <Smartphone className="h-4 w-4" /> {motion === 'denied' ? 'Motion blocked' : 'Enable phone shake'}
              </button>
            )}
          </div>
          <p data-intro className="text-xs text-white/65">
            {interactive ? 'Grab a number and throw it. Tap the water. Shake your mouse, window or phone.' : 'The interactive ocean needs WebGL 2, which is not available here.'}
          </p>
        </div>
      </div>
    </main>
  );
}
