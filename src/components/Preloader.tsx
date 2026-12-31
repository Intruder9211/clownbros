'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollLock } from '@/lib/useScrollLock';

// What the "agent" reports while the page loads. `at` = progress % where the step completes.
const STEPS = [
  { label: 'Initialising agent', at: 18 },
  { label: 'Reading the brief', at: 42 },
  { label: 'Assembling interface', at: 68 },
  { label: 'Optimising for speed', at: 88 },
  { label: 'Ready to launch', at: 100 },
];

const STEP_MS = 10; // 100 steps ≈ 1s; + 0.1s pause + 0.4s slide ≈ 1.5s total
const FAILSAFE = 6000; // never block the visitor longer than this

const R = 54;
const CIRC = 2 * Math.PI * R;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [mounted, setMounted] = useState(true);
  const loadedRef = useRef(false);

  useScrollLock(mounted && !fadingOut);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let done = false;

    const markLoaded = () => {
      loadedRef.current = true;
    };
    if (document.readyState === 'complete') markLoaded();
    else window.addEventListener('load', markLoaded, { once: true });

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(100);
      fadeTimer = setTimeout(() => {
        setFadingOut(true);
        fadeTimer = setTimeout(() => setMounted(false), 450);
      }, 100);
    };

    // Count every number 0, 1, 2 … 100 (one step each), holding at 92 until the page has loaded.
    let value = 0;
    const tick = (now: number) => {
      if (now - start >= FAILSAFE || (reduce && loadedRef.current)) return finish();
      const target = Math.min(Math.floor((now - start) / STEP_MS), loadedRef.current ? 100 : 92);
      if (value < target) {
        value += 1;
        setProgress(value);
      }
      if (value >= 100) return finish();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', markLoaded);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, []);

  if (!mounted) return null;

  const activeIndex = STEPS.findIndex((s) => progress < s.at);
  const current = activeIndex === -1 ? STEPS.length - 1 : activeIndex;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ClownBros, ${progress}%`}
      className={`agent-loader fixed inset-0 z-[100] flex items-center justify-center px-6 transition-transform duration-[400ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        fadingOut ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div aria-hidden="true" className="agent-loader-grid absolute inset-0" />
      <div aria-hidden="true" className="agent-loader-glow absolute inset-0" />

      <div className="relative w-full max-w-[380px] flex flex-col items-center">
        {/* Core: progress ring around the mark */}
        <div className="relative w-[148px] h-[148px]">
          <svg viewBox="0 0 128 128" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(242,239,231,0.08)" strokeWidth="2" />
            <circle
              cx="64"
              cy="64"
              r={R}
              fill="none"
              stroke="url(#agentRing)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - progress / 100)}
              style={{ filter: 'drop-shadow(0 0 6px rgba(241,90,59,0.6))' }}
            />
            <defs>
              <linearGradient id="agentRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3154D9" />
                <stop offset="100%" stopColor="#F15A3B" />
              </linearGradient>
            </defs>
          </svg>
          <div aria-hidden="true" className="agent-loader-orbit absolute inset-[10px] rounded-full">
            <span className="absolute left-1/2 -top-[3px] -ml-[3px] w-1.5 h-1.5 rounded-full bg-[#F2EFE7] shadow-[0_0_10px_2px_rgba(242,239,231,0.5)]" />
          </div>
          <div className="absolute inset-[26px] rounded-full bg-white/[0.03] ring-1 ring-white/10 backdrop-blur-sm flex items-center justify-center">
            <img
              src="/images/clownbros-mark-light.png"
              alt=""
              className="agent-loader-mark w-12 h-auto object-contain select-none"
            />
          </div>
        </div>

        {/* Percentage */}
        <div className="mt-7 flex items-baseline gap-1 font-display text-[#F2EFE7] tabular-nums">
          <span className="text-5xl font-semibold tracking-tight">{progress}</span>
          <span className="text-lg text-[#F2EFE7]/50">%</span>
        </div>

        <div className="mt-2 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F2EFE7]/50">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inset-0 rounded-full bg-[#F15A3B] animate-ping motion-reduce:animate-none" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-[#F15A3B]" />
          </span>
          ClownBros Agent
        </div>

        {/* Task log */}
        <ul className="mt-7 w-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 space-y-2.5">
          {STEPS.map((step, i) => {
            const state = i < current || progress >= 100 ? 'done' : i === current ? 'active' : 'todo';
            return (
              <li
                key={step.label}
                className={`flex items-center gap-3 font-mono-tech text-[12px] transition-colors duration-300 ${
                  state === 'todo' ? 'text-[#F2EFE7]/25' : state === 'active' ? 'text-[#F2EFE7]' : 'text-[#F2EFE7]/60'
                }`}
              >
                <span className="w-4 h-4 shrink-0 flex items-center justify-center" aria-hidden="true">
                  {state === 'done' ? (
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#F15A3B]">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : state === 'active' ? (
                    <span className="w-3 h-3 rounded-full border-[1.5px] border-[#F15A3B] border-t-transparent animate-spin motion-reduce:animate-none" />
                  ) : (
                    <span className="w-1 h-1 rounded-full bg-current" />
                  )}
                </span>
                <span className="flex-1">{step.label}</span>
                {state === 'active' && <span className="agent-loader-caret" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>

        {/* Bar */}
        <div className="mt-5 w-full h-[2px] rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3154D9] to-[#F15A3B]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
