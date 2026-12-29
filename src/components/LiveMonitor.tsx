'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, LoaderCircle, Maximize2, MousePointerClick, RotateCw, X } from 'lucide-react';
import type { ProjectSite } from '@/lib/projectSites';

/** The site is rendered at this size and scaled down, so it keeps its desktop layout. */
const SITE_W = 1440;
const SITE_H = 900;
/** Space taken by the monitor itself around the screen, in px. */
const BEZEL = 8;
const BAR_H = 36;
const STAND_H = 22;

type Status = 'idle' | 'loading' | 'ready' | 'failed';

function OpenLiveSite({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-studio-accent !py-2 !px-4 !text-xs shadow-lg"
    >
      Open live site <ArrowUpRight className="w-3.5 h-3.5" />
    </a>
  );
}

interface LiveFrameProps {
  site: ProjectSite;
  scale: number;
  live: boolean;
  onStatus: (status: Status) => void;
}

/** Mounted on demand. Change its key to reload the site. */
function LiveFrame({ site, scale, live, onStatus }: LiveFrameProps) {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const abort = new AbortController();
    const { signal } = abort;
    const report = (status: Status) => !signal.aborted && onStatus(status);

    // `load` also fires for browser error pages, so the server must answer as well.
    const loaded = new Promise((resolve) => ref.current?.addEventListener('load', resolve, { signal }));
    const reachable = fetch(site.url, { method: 'HEAD', mode: 'no-cors', cache: 'no-store', signal });
    Promise.all([loaded, reachable]).then(
      () => report('ready'),
      () => report('failed')
    );

    // Our CSP refused the site, or a link inside it that leads somewhere not allowed.
    document.addEventListener(
      'securitypolicyviolation',
      (e) => e.effectiveDirective === 'frame-src' && report('failed'),
      { signal }
    );
    return () => abort.abort();
  }, [site.url, onStatus]);

  return (
    <iframe
      ref={ref}
      src={site.url}
      title={`${site.title} website`}
      sandbox="allow-scripts allow-same-origin allow-forms"
      inert={!live}
      className="absolute top-0 left-0 max-w-none border-0 bg-white origin-top-left"
      style={{ width: SITE_W, height: SITE_H, transform: `scale(${scale})` }}
    />
  );
}

/**
 * Shows a screenshot of the site. Clicking it loads the real site on top, once per active card;
 * leaving the monitor brings the screenshot back but keeps the loaded site for next time.
 */
export default function LiveMonitor({ site, active }: { site: ProjectSite; active: boolean }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [exploring, setExploring] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const live = exploring && status === 'ready';
  const hasFrame = status === 'loading' || status === 'ready';
  const showLink = !site.embeddable || status === 'loading' || status === 'failed';

  // Another card came to the front, or the monitor is hidden (mobile): drop the iframe.
  if (status !== 'idle' && (!active || !scale)) {
    setStatus('idle');
    setExploring(false);
  }

  // Largest 16:10 screen that fits, not counting the toolbar, bezel and stand.
  useEffect(() => {
    if (!fitRef.current) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const width = contentRect.width - BEZEL * 2;
      const height = contentRect.height - BEZEL * 2 - BAR_H - STAND_H;
      setScale(Math.max(0, Math.min(width / SITE_W, height / SITE_H)));
    });
    observer.observe(fitRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setExploring(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [live]);

  const explore = () => {
    setExploring(true);
    if (!hasFrame) setStatus('loading');
  };

  const reload = () => {
    setExploring(true);
    setStatus('loading');
    setReloadKey((k) => k + 1);
  };

  const toggleFullscreen = () =>
    document.fullscreenElement ? document.exitFullscreen() : fitRef.current?.requestFullscreen();

  return (
    <>
      {/* Mobile: a phone that runs off the bottom edge of the card */}
      <div className="md:hidden relative h-full flex justify-center">
        <div className="relative w-[230px] h-full max-h-[480px] rounded-t-[28px] overflow-hidden border-[6px] border-b-0 border-[#0E0F0E] bg-white shadow-2xl">
          <Image src={site.mobileScreenshot} alt={`${site.title} website on a phone`} fill sizes="230px" className="object-cover object-top" />
        </div>
        <div className="absolute inset-x-0 bottom-14 flex justify-center">
          <OpenLiveSite url={site.url} />
        </div>
      </div>

      <div ref={fitRef} className="hidden md:flex h-full items-center justify-center [&:fullscreen]:bg-black [&:fullscreen]:p-6">
        <div onMouseLeave={() => live && setExploring(false)} className="flex flex-col items-center">
          <div className="rounded-2xl bg-[#0E0F0E] shadow-2xl ring-1 ring-white/10" style={{ padding: BEZEL }}>
            <div className="flex items-center gap-3 px-2 text-[#F2EFE7]" style={{ height: BAR_H, width: SITE_W * scale }}>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F15A3B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <span className="flex-1 font-mono-tech text-[11px] truncate">{site.title}</span>
              {live && (
                <button
                  type="button"
                  onClick={() => setExploring(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2.5 py-1 text-[11px]"
                >
                  <X className="w-3 h-3" /> Exit
                </button>
              )}
              <button
                type="button"
                onClick={reload}
                disabled={status === 'idle'}
                aria-label={`Reload ${site.title}`}
                className="p-1.5 opacity-70 hover:opacity-100 disabled:opacity-30"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={`Fullscreen ${site.title}`}
                className="p-1.5 opacity-70 hover:opacity-100"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              data-status={live ? 'live' : status}
              className="relative overflow-hidden rounded-md"
              style={{ width: SITE_W * scale, height: SITE_H * scale }}
            >
              {active && hasFrame && (
                <LiveFrame key={reloadKey} site={site} scale={scale} live={live} onStatus={setStatus} />
              )}

              <Image
                src={site.screenshot}
                alt={`${site.title} website`}
                fill
                sizes="(min-width: 1024px) 60vw, 90vw"
                className={`object-cover object-top transition-opacity duration-300 ${live ? 'opacity-0 pointer-events-none' : ''}`}
              />

              {site.embeddable && active && (status === 'idle' || (status === 'ready' && !exploring)) && (
                <button
                  type="button"
                  onClick={explore}
                  className="absolute inset-0 flex items-end justify-center pb-5 hover:bg-black/10 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#171817] text-[#F2EFE7] px-4 py-2 text-xs font-medium shadow-lg">
                    <MousePointerClick className="w-4 h-4" /> Click to explore
                  </span>
                </button>
              )}

              {showLink && (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 p-4">
                  {status === 'loading' && (
                    <span role="status" className="inline-flex items-center gap-2 rounded-full bg-[#171817] text-[#F2EFE7] px-4 py-2 text-xs font-medium shadow-lg">
                      <LoaderCircle className="w-4 h-4 animate-spin" /> Loading live site
                    </span>
                  )}
                  <OpenLiveSite url={site.url} />
                </div>
              )}
            </div>
          </div>
          <div aria-hidden="true" className="w-16 bg-[#0E0F0E]/80" style={{ height: STAND_H - 6 }} />
          <div aria-hidden="true" className="w-36 rounded-full bg-[#0E0F0E]" style={{ height: 6 }} />
        </div>
      </div>
    </>
  );
}
