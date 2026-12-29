type Body = { x: number; y: number; r: number; vx: number; vy: number; vr: number };

const GRAVITY = 1500;
const FALL_TIME = 2.5;
const RETURN_TIME = 0.55;
const STAGGER = 0.05;

/**
 * Throws the real social icons out of the share button, lets them bounce, then flies them back in.
 * Returns a cancel function. Pass restore=false when React has already re-positioned the icons
 * (the visitor opened the menu), so they glide from where they lie to their open positions.
 */
export function scatterIcons(wrap: HTMLElement, onDone: () => void) {
  const items = [...wrap.querySelectorAll<HTMLElement>('.social-radial-item')];
  const core = wrap.querySelector<HTMLElement>('.social-radial-core');
  const saved = items.map((el) => ({ transform: el.style.transform, opacity: el.style.opacity }));
  const box = wrap.getBoundingClientRect();
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  // Stay near the button, and above the Ask ClownBros pill
  const floor = Math.min(170, window.innerHeight - cy - 100);
  const right = window.innerWidth - cx - 26;
  const left = -300;

  const bodies: Body[] = items.map((_, i) => ({
    x: 0,
    y: 0,
    r: 0,
    vx: 90 - (i * 480) / items.length - Math.random() * 60,
    vy: -340 - Math.random() * 280,
    vr: (Math.random() - 0.5) * 900,
  }));

  const squash = (strength: number) =>
    core?.animate(
      [
        { transform: 'scale(1)' },
        { transform: `translateX(${8 * strength}px) scale(${1 - 0.28 * strength}, ${1 + 0.24 * strength})` },
        { transform: `rotate(${-12 * strength}deg) scale(${1 + 0.22 * strength}, ${1 - 0.16 * strength})` },
        { transform: `rotate(${8 * strength}deg) scale(${1 - 0.06 * strength}, ${1 + 0.08 * strength})` },
        { transform: 'scale(1)' },
      ],
      { duration: 520, easing: 'ease-out' }
    );

  wrap.dataset.scattered = '';
  squash(1);

  let raf = 0;
  let last = performance.now();
  let time = 0;

  const finish = (restore: boolean) => {
    cancelAnimationFrame(raf);
    if (restore) items.forEach((el, i) => Object.assign(el.style, saved[i]));
    delete wrap.dataset.scattered;
  };

  const tick = (now: number) => {
    const elapsed = (now - last) / 1000;
    const dt = Math.min(elapsed, 0.034);
    last = now;
    time += Math.min(elapsed, 0.25); // keeps the 2.5s on slow machines too

    bodies.forEach((b, i) => {
      if (time < FALL_TIME) {
        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.r += b.vr * dt;
        if (b.y > floor) {
          b.y = floor;
          b.vy *= -0.55;
          b.vx *= 0.72;
          b.vr *= 0.55;
          if (Math.abs(b.vy) < 60) b.vy = 0;
        }
        if (b.x > right || b.x < left) {
          b.x = Math.max(left, Math.min(right, b.x));
          b.vx *= -0.6;
        }
      }
      const t = Math.max(0, Math.min(1, (time - FALL_TIME - i * STAGGER) / RETURN_TIME));
      const k = 1 - t * t * t;
      const scale = 0.3 + 0.7 * k * Math.min(1, time / 0.12);
      items[i].style.transform = `translate(-50%, -50%) translate(${b.x * k}px, ${b.y * k}px) rotate(${b.r * k}deg) scale(${scale})`;
      items[i].style.opacity = t < 0.8 ? '1' : String((1 - t) * 5);
    });

    if (time < FALL_TIME + RETURN_TIME + items.length * STAGGER) {
      raf = requestAnimationFrame(tick);
    } else {
      finish(true);
      squash(0.45);
      onDone();
    }
  };
  raf = requestAnimationFrame(tick);

  return finish;
}
