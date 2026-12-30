'use client';

import { useEffect, useRef } from 'react';

interface TerrainDot {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export default function ParticleTerrainBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const heroSection = canvas.closest('section');
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const interactive = !isReducedMotion && !isTouch;

    let width = 0;
    let height = 0;
    let dots: TerrainDot[] = [];
    let rafId = 0;
    let isAnimating = false;
    let mouseX = -9999;
    let mouseY = -9999;
    let mouseActive = false;

    const buildDots = () => {
      const count = width >= 768 ? 2600 : 1100;
      const nextDots: TerrainDot[] = [];

      // Deterministic pseudo-random helper
      const hash = (n: number) => {
        const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return s - Math.floor(s);
      };

      for (let i = 0; i < count; i++) {
        const u = hash(i * 3 + 1);
        const v = hash(i * 3 + 2); // 0 = ridge crest, 1 = bottom edge
        const z = hash(i * 3 + 3);

        // Multi-peak mountain ridge silhouette
        const peak1 = Math.exp(-Math.pow((u - 0.62) / 0.15, 2)) * 0.62;
        const peak2 = Math.exp(-Math.pow((u - 0.40) / 0.12, 2)) * 0.42;
        const peak3 = Math.exp(-Math.pow((u - 0.85) / 0.13, 2)) * 0.30;
        const baseSlope = Math.sin(u * Math.PI) * 0.14;
        const ridgeTopY = height * (0.96 - (peak1 + peak2 + peak3 + baseSlope));

        // Fill organically from ridge crest all the way down to the bottom
        const bx = u * width;
        const by = ridgeTopY + Math.pow(v, 0.85) * (height - ridgeTopY);

        const dotR = 0.8 + z * 1.4;
        const alpha = 0.6 + z * 0.4; // 60% – 100% opacity

        nextDots.push({
          bx,
          by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          r: dotR,
          alpha,
        });
      }

      dots = nextDots;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.fillStyle = `rgba(96, 132, 255, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      let moving = false;
      const repelRadius = 110;
      const repelStrength = 44;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = d.bx;
        let ty = d.by;

        if (mouseActive) {
          const dx = d.bx - mouseX;
          const dy = d.by - mouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 0.001) {
            const push = (1 - dist / repelRadius) * repelStrength;
            tx = d.bx + (dx / dist) * push;
            ty = d.by + (dy / dist) * push;
          }
        }

        const ax = (tx - d.x) * 0.16;
        const ay = (ty - d.y) * 0.16;
        d.vx = (d.vx + ax) * 0.72;
        d.vy = (d.vy + ay) * 0.72;
        d.x += d.vx;
        d.y += d.vy;

        if (
          Math.abs(d.x - tx) > 0.08 ||
          Math.abs(d.y - ty) > 0.08 ||
          Math.abs(d.vx) > 0.05 ||
          Math.abs(d.vy) > 0.05
        ) {
          moving = true;
        } else {
          d.x = tx;
          d.y = ty;
          d.vx = 0;
          d.vy = 0;
        }
      }

      drawFrame();

      if (moving) {
        rafId = requestAnimationFrame(step);
      } else {
        isAnimating = false;
      }
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const resize = () => {
      const target = heroSection || canvas.parentElement;
      if (!target) return;
      const tRect = target.getBoundingClientRect();
      const pRect = canvas.parentElement?.getBoundingClientRect();
      const w = tRect.width;
      const h = tRect.height;
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = w;
      height = h;
      if (pRect) {
        canvas.style.left = `${tRect.left - pRect.left}px`;
        canvas.style.top = `${tRect.top - pRect.top}px`;
      }
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildDots();
      drawFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -110 && x <= rect.width + 110 && y >= -110 && y <= rect.height + 110) {
        mouseX = x;
        mouseY = y;
        mouseActive = true;
        startAnimation();
      } else if (mouseActive) {
        mouseActive = false;
        startAnimation();
      }
    };

    const onPointerLeave = () => {
      if (mouseActive) {
        mouseActive = false;
        startAnimation();
      }
    };

    resize();

    const ro = new ResizeObserver(() => {
      resize();
    });
    if (heroSection) {
      ro.observe(heroSection);
    } else if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    if (interactive && heroSection) {
      heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
      heroSection.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (heroSection) {
        heroSection.removeEventListener('pointermove', onPointerMove);
        heroSection.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute z-0"
    />
  );
}
