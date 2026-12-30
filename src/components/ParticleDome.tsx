'use client';

import { useEffect, useRef } from 'react';

interface DomeDot {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export default function ParticleDome() {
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
    let dots: DomeDot[] = [];
    let blockedBoxes: Box[] = [];
    let rafId = 0;
    let isAnimating = false;
    let mouseX = -9999;
    let mouseY = -9999;
    let mouseActive = false;

    const computeBlockedBoxes = () => {
      if (!heroSection) {
        blockedBoxes = [];
        return;
      }
      const cRect = canvas.getBoundingClientRect();
      const targets = heroSection.querySelectorAll('h1, p, a, button');
      const pad = 12;
      const boxes: Box[] = [];
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        boxes.push({
          left: r.left - cRect.left - pad,
          top: r.top - cRect.top - pad,
          right: r.right - cRect.left + pad,
          bottom: r.bottom - cRect.top + pad,
        });
      });
      blockedBoxes = boxes;
    };

    const isBlocked = (x: number, y: number) => {
      for (let i = 0; i < blockedBoxes.length; i++) {
        const b = blockedBoxes[i];
        if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) {
          return true;
        }
      }
      return false;
    };

    const buildDots = () => {
      const count = width >= 768 ? 3500 : 1200;
      const R = (width / 2) * 0.58;
      const cx = width / 2;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const nextDots: DomeDot[] = [];

      // Full Fibonacci sphere has ~2x points; keep y >= 0 for upper hemisphere
      const total = count * 2;
      for (let i = 0; i < total; i++) {
        const y = 1 - (i / (total - 1)) * 2;
        if (y < 0) continue;
        const rad = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const x = Math.cos(theta) * rad;
        const z = Math.sin(theta) * rad;

        // Depth factor from z in [-1, 1]
        const depth = (z + 1) / 2;
        const dotR = 0.6 + depth * 1.2; // 0.6px – 1.8px
        const alpha = 0.2 + depth * 0.6; // 0.2 – 0.8
        const insetR = Math.max(1, R - dotR);

        const bx = cx + x * insetR;
        const by = R - y * insetR;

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
        ctx.fillStyle = `rgba(148, 163, 184, ${d.alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      let moving = false;
      const repelRadius = 110;
      const repelStrength = 52;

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

        // Spring physics back to target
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
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      if (w <= 0) return;
      const R = (w / 2) * 0.58;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = w;
      height = R;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${R}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(R * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildDots();
      computeBlockedBoxes();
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
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        computeBlockedBoxes();
        drawFrame();
      });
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
      className="pointer-events-none absolute bottom-full left-0 z-0"
    />
  );
}
