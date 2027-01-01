'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Clock, Video } from 'lucide-react';
import { useScrollLock } from '@/lib/useScrollLock';
import GirlOnPhone from '@/components/GirlOnPhone';
import { CALENDLY_SCRIPT, CALENDLY_URL } from '@/lib/booking';

/* ------------------------------------------------------------------ */
/* Calendly loader: the script is injected the first time the popup opens. */

type CalendlyApi = { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };
declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

let calendlyPromise: Promise<CalendlyApi> | null = null;
function loadCalendly(): Promise<CalendlyApi> {
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (calendlyPromise) return calendlyPromise;
  calendlyPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = CALENDLY_SCRIPT;
    s.async = true;
    s.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error('Calendly missing')));
    s.onerror = () => {
      calendlyPromise = null;
      reject(new Error('Calendly failed to load'));
    };
    document.body.appendChild(s);
  });
  return calendlyPromise;
}

/** Direct inline embed: the same iframe Calendly's widget script creates. */
function mountIframe(parent: HTMLElement) {
  const u = new URL(widgetUrl());
  u.searchParams.set('embed_domain', window.location.host);
  u.searchParams.set('embed_type', 'Inline');
  const f = document.createElement('iframe');
  f.src = u.toString();
  f.title = 'Select a date and time to book a call with ClownBros';
  f.setAttribute('frameborder', '0');
  f.style.cssText = 'width:100%;height:100%;border:0;';
  parent.innerHTML = '';
  parent.appendChild(f);
  return f;
}

function widgetUrl() {
  const u = new URL(CALENDLY_URL);
  u.searchParams.set('hide_event_type_details', '1');
  u.searchParams.set('hide_gdpr_banner', '1');
  u.searchParams.set('primary_color', 'F15A3B');
  u.searchParams.set('text_color', '171817');
  return u.toString();
}

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */

export default function BookingPopup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [booked, setBooked] = useState(false);
  const widget = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setStatus('loading');
    setBooked(false);
    setClosing(false);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      lastFocus.current?.focus?.();
    }, 200);
  }, []);

  // Openers: [data-book-call] elements and links to #book-call.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-book-call], a[href="#book-call"]');
      if (!el) return;
      e.preventDefault();
      show();
    };
    document.addEventListener('click', onClick);
    const initial = window.location.hash === '#book-call' ? requestAnimationFrame(show) : 0;
    return () => {
      cancelAnimationFrame(initial);
      document.removeEventListener('click', onClick);
    };
  }, [show]);

  // Auto-open once per visit, 18 seconds after the site loads.
  useEffect(() => {
    if (sessionStorage.getItem('cb-book-auto')) return;
    const timer = window.setTimeout(() => {
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return; // another popup is open
      sessionStorage.setItem('cb-book-auto', '1');
      show();
    }, 18000);
    return () => clearTimeout(timer);
  }, [show]);

  // Escape to close, focus the close button on open.
  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, hide]);

  // Load and mount Calendly only while open.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const fallback = window.setTimeout(() => !cancelled && setStatus((s) => (s === 'loading' ? 'ready' : s)), 12000);

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com' || typeof e.data?.event !== 'string') return;
      if (e.data.event === 'calendly.event_type_viewed' || e.data.event === 'calendly.date_and_time_selected') setStatus('ready');
      if (e.data.event === 'calendly.event_scheduled') {
        setBooked(true);
        // Log the booking to our Google Sheet (details are fetched server-side).
        const payload = e.data.payload ?? {};
        fetch('/api/booking-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ eventUri: payload.event?.uri, inviteeUri: payload.invitee?.uri }),
          keepalive: true,
        }).catch(() => {});
      }
    };
    window.addEventListener('message', onMessage);

    loadCalendly()
      .then((Calendly) => {
        if (cancelled || !widget.current) return;
        widget.current.innerHTML = '';
        Calendly.initInlineWidget({ url: widgetUrl(), parentElement: widget.current });
      })
      .catch(() => {
        // Script blocked (ad blocker, network): embed Calendly's scheduling page directly.
        if (cancelled || !widget.current) return;
        const f = mountIframe(widget.current);
        f.addEventListener('load', () => !cancelled && setStatus('ready'));
        f.addEventListener('error', () => !cancelled && setStatus('error'));
      });

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      window.removeEventListener('message', onMessage);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`bp-overlay fixed inset-0 z-[120] flex items-center justify-center bg-[#171817]/55 backdrop-blur-md p-3 sm:p-5 ${closing ? 'bp-out' : ''}`}
      onMouseDown={(e) => e.target === e.currentTarget && hide()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bp-title"
        data-lenis-prevent
        className="bp-panel relative w-[90vw] max-w-[1100px] h-[90dvh] max-h-[760px] rounded-[24px] overflow-hidden bg-white shadow-[0_40px_100px_-30px_rgba(23,24,23,0.55)] flex flex-col md:grid md:grid-cols-[30%_70%]"
      >
        {/* Left panel */}
        <aside className="relative isolate bg-[#F2EFE7] text-[#171817] px-5 py-4 md:px-8 md:py-8 flex md:flex-col shrink-0 md:overflow-hidden border-b md:border-b-0 md:border-r border-[#171817]/10">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_45%_at_0%_0%,rgba(241,90,59,0.14),transparent_70%),radial-gradient(70%_45%_at_100%_100%,rgba(49,84,217,0.14),transparent_70%)]" />
          <div className="flex-1 md:flex-none pr-10 md:pr-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/clownbros-logo.png" alt="ClownBros" width={832} height={508} className="h-10 md:h-14 w-auto" />
            <h2 id="bp-title" className="font-display font-extrabold text-xl sm:text-2xl md:text-[clamp(1.8rem,2.6vw,2.5rem)] leading-[1.05] tracking-[-0.03em] mt-2 md:mt-8">
              Let’s talk about <span className="font-serif-editorial italic font-normal text-[#F15A3B]">your project.</span>
            </h2>
            <p className="hidden sm:block text-sm md:text-[15px] text-[#171817]/75 leading-relaxed mt-2 md:mt-4 max-w-[30ch]">
              Tell us what you’re building and where you need a hand.
            </p>
            <ul className="flex md:flex-col gap-4 md:gap-3 mt-3 md:mt-6 text-sm font-semibold">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F15A3B]" strokeWidth={2.2} /> 30 min
              </li>
              <li className="flex items-center gap-2">
                <Video className="w-4 h-4 text-[#3154D9]" strokeWidth={2.2} /> Google Meet
              </li>
            </ul>
          </div>
          <GirlOnPhone className="hidden md:block mt-auto -mb-8 -mx-4 w-[calc(100%+2rem)] max-h-[50%]" />
        </aside>

        {/* Right panel: Calendly */}
        <section className="relative flex-1 min-h-0 bg-white" aria-label="Pick a time">
          <button
            ref={closeBtn}
            type="button"
            onClick={hide}
            aria-label="Close booking"
            className="absolute top-3 right-3 md:top-4 md:right-4 z-20 grid place-items-center w-9 h-9 rounded-full text-[#171817] hover:bg-[#171817]/[0.06] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2.2} />
          </button>

          {status === 'loading' && (
            <div className="absolute inset-0 z-10 bg-white p-6 md:p-10 animate-pulse" aria-hidden="true">
              <div className="h-6 w-48 rounded-md bg-[#171817]/[0.07]" />
              <div className="mt-8 grid md:grid-cols-[1.4fr_1fr] gap-8">
                <div>
                  <div className="h-4 w-32 rounded bg-[#171817]/[0.07] mb-5" />
                  <div className="grid grid-cols-7 gap-2.5">
                    {Array.from({ length: 35 }, (_, i) => (
                      <div key={i} className="aspect-square rounded-full bg-[#171817]/[0.05]" />
                    ))}
                  </div>
                </div>
                <div className="hidden md:flex flex-col gap-3">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-11 rounded-lg bg-[#171817]/[0.05]" />
                  ))}
                </div>
              </div>
              <span className="sr-only">Loading available times…</span>
            </div>
          )}

          {status === 'error' && (
            <div className="absolute inset-0 z-10 grid place-items-center p-8 text-center">
              <div>
                <p className="font-display text-lg font-semibold">The calendar couldn’t load.</p>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-studio-primary mt-4 inline-flex">
                  Open booking page
                </a>
              </div>
            </div>
          )}

          <div ref={widget} className="bp-calendly absolute inset-0" />
          {booked && (
            <p role="status" className="sr-only">
              Your call is booked. Check your email for the invite.
            </p>
          )}
        </section>
      </div>

      <style>{`
        .bp-overlay { animation: bpFade .25s ease both; }
        .bp-panel { animation: bpIn .35s cubic-bezier(.22,1,.36,1) both; }
        .bp-out { animation: bpFadeOut .2s ease both; }
        .bp-out .bp-panel { animation: bpOut .2s ease both; }
        @keyframes bpFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bpFadeOut { to { opacity: 0; } }
        @keyframes bpIn { from { opacity: 0; transform: scale(.94) translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes bpOut { to { opacity: 0; transform: scale(.96); } }
        .bp-calendly iframe { display: block; width: 100% !important; height: 100% !important; min-width: 0 !important; border: 0; }
        .bp-calendly .calendly-spinner { display: none !important; }
        @media (prefers-reduced-motion: reduce) {
          .bp-overlay, .bp-panel, .bp-out, .bp-out .bp-panel { animation: none; }
        }
      `}</style>
    </div>
  );
}
