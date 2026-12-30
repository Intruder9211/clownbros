'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { gsap } from '@/lib/gsap';
import { scatterIcons } from '@/lib/scatterIcons';

const SIZE = 36; // drawn on a 64-unit grid
const UNIT = SIZE / 64;
const PIVOT = { x: 37 * UNIT, y: 27 * UNIT }; // shoulder of the gun arm
const BARREL = 23 * UNIT; // shoulder to muzzle
const ROPE = { x: 14 * UNIT, y: 15 * UNIT }; // the climbing hand; the boots grip below it
const HEAD_X = 29.5 * UNIT;
const GUN_DOWN = 58;
const EYE_RANGE = 0.7;
const SHOT_RADIUS = 4.5;
const SHOT_SPEED = 1700;
const AUTO_HIT_CHANCE = 0.1;
const TOP_GAP = 136; // navbar, plus room for the speech bubble
const BOTTOM_GAP = 76; // studio clock
const HIDDEN_KEY = 'cb_creature_hidden';

const HELP = [
  'Bro, help me! 🥺',
  'Drag me into position!',
  'Yaar, lag hi nahi raha!',
  'One perfect shot, please!',
  'Thoda upar le chalo!',
  'Can you help me aim?',
  'Skill issue? Maybe.',
];
const WIN = ["LET'S GOOO!", 'Perfect shot!', "You're hired!", 'Teamwork, bro!', 'Ab aaya maza!'];
const RETRY = ['Itna paas tha!', 'Blame the wind. Again?', 'Bro… the other way!', 'Ek aur try?'];

type Mood = 'idle' | 'aim' | 'happy' | 'sad' | 'angry' | 'confused';
// [mouth, left brow, right brow]
const FACES: Record<Mood, [string, string, string]> = {
  idle: ['M27 18.6Q29.5 19.4 32 18.6', 'M24 10.9Q25.6 10 27.4 10.8', 'M31.6 10.8Q33.4 10 35 10.9'],
  aim: ['M27.6 18.8H31.4', 'M24 10.4L27.6 11.5', 'M31.4 11.5L35 10.4'],
  happy: ['M26.4 18Q29.5 22 32.6 18Z', 'M24 10.4Q25.6 9 27.4 10.2', 'M31.6 10.2Q33.4 9 35 10.4'],
  sad: ['M27 19.6Q29.5 17.8 32 19.6', 'M24 11.6L27.4 10', 'M31.6 10L35 11.6'],
  angry: ['M27 19.4Q29.5 18 32 19.4', 'M24 9.8L27.8 12', 'M31.2 12L35 9.8'],
  confused: ['M27.4 19.2Q29 18 30 18.8T32 18.6', 'M24 11.2H27.4', 'M31.6 10Q33.4 8.6 35 10'],
};

const rand = gsap.utils.random;
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

function readHidden() {
  try {
    return localStorage.getItem(HIDDEN_KEY) === '1';
  } catch {
    return false;
  }
}

type Props = {
  /** Wrapper of the existing share button and its icons */
  targetRef: RefObject<HTMLDivElement | null>;
  /** True while the visitor has the social menu open */
  paused: boolean;
};

export default function CreatureCompanion({ targetRef, paused }: Props) {
  const [hidden, setHidden] = useState(readHidden);

  const toggle = (next: boolean) => {
    try {
      localStorage.setItem(HIDDEN_KEY, next ? '1' : '0');
    } catch {}
    setHidden(next);
  };

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => toggle(false)}
        aria-label="Bring back the ClownBros mascot"
        title="Bring back the mascot"
        className="fixed left-0 top-1/2 z-30 h-9 w-3 rounded-r-full bg-[var(--accent-orange)] opacity-40 transition-opacity hover:opacity-100 focus-visible:opacity-100"
      />
    );
  }
  return <Creature targetRef={targetRef} paused={paused} onHide={() => toggle(true)} />;
}

function Creature({ targetRef, paused, onHide }: Props & { onHide: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const restartRef = useRef<() => void>(undefined);

  useEffect(() => {
    const root = rootRef.current;
    const wrap = targetRef.current;
    if (!root || !wrap) return;

    const $ = <T extends Element = HTMLElement>(name: string) => root.querySelector<T>(`[data-c="${name}"]`)!;
    const mover = $('mover');
    const rope = $('rope');
    const grab = $('grab');
    const hop = $('hop');
    const bubble = $('bubble');
    const shot = $('shot');
    const impact = $('impact');
    const reticle = $('reticle');
    const cannon = $('cannon');
    const barrel = $('barrel');
    const hand = $('hand');
    const eyes = $('eyes');
    const pupils = $('pupils');
    const feet = [$('foot-l'), $('foot-r')];
    const confetti = [...root.querySelectorAll<HTMLElement>('[data-c="bit"]')];

    let tl = gsap.timeline();
    let raf = 0;
    let cancelScatter: ((restore: boolean) => void) | null = null;
    let dragging = false;
    let misses = 0;
    let missLimit = rand(2, 3, 1);
    let y = 0;
    let hangX = 0;
    let roaming = false;

    const target = () => {
      const r = wrap.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
    };
    const clampY = (v: number) => Math.max(TOP_GAP, Math.min(window.innerHeight - BOTTOM_GAP - SIZE, v));
    // Hang the rope in the middle of the 5vw lane, or of the empty page margin if that is narrower
    const hang = () => {
      const vw = window.innerWidth;
      const contentLeft = Math.max(16, Math.min(64, vw * 0.04)) + Math.max(0, (vw - 1400) / 2);
      const x = Math.max(4, (Math.min(vw * 0.05, contentLeft) - SIZE) / 2);
      hangX = x;
      gsap.set(mover, { x, y: clampY(y) });
      gsap.set(rope, { x: x + ROPE.x });
    };
    const pivot = () => ({ x: Number(gsap.getProperty(mover, 'x')) + PIVOT.x, y: Number(gsap.getProperty(mover, 'y')) + PIVOT.y });

    const face = (mood: Mood) => FACES[mood].forEach((d, i) => $(['mouth', 'brow-l', 'brow-r'][i]).setAttribute('d', d));
    /** -1..1 on each axis; 0, 0 looks straight at the visitor. */
    const look = (x: number, dy: number) => gsap.to(pupils, { x: x * EYE_RANGE, y: dy * EYE_RANGE, duration: 0.2, overwrite: true });
    const watchTarget = () => {
      const p = pivot();
      const t = target();
      const a = Math.atan2(t.y - p.y, t.x - p.x);
      look(Math.cos(a), Math.sin(a));
    };
    const say = (text: string) => {
      bubble.firstElementChild!.textContent = text;
      // Centred over the head, unless that would push it off the left edge (6px is the rope's swing)
      const left = Math.max(HEAD_X - bubble.offsetWidth / 2, 9 - hangX);
      bubble.style.left = `${left}px`;
      bubble.style.setProperty('--tail', `${HEAD_X - left}px`);
      gsap.fromTo(bubble, { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2.2)', overwrite: true });
    };
    const hush = () => gsap.to(bubble, { scale: 0.6, autoAlpha: 0, duration: 0.18, overwrite: true });

    /** Drops whatever it was doing and starts a new action from a neutral pose. */
    const act = (onComplete?: () => void) => {
      roaming = false;
      tl.kill();
      tl = gsap.timeline({
        onComplete,
        onUpdate: () => void gsap.set(bubble, { y: gsap.getProperty(hop, 'y') }), // rides along with jumps
      });
      return tl
        .to(hop, { x: 0, y: 0, rotation: 0, rotationY: 0, scaleX: 1, scaleY: 1, duration: 0.15 }, 0)
        .to(feet, { y: 0, duration: 0.15 }, 0)
        .to(barrel, { x: 0, duration: 0.15 }, 0)
        .to(hand, { rotation: 0, y: 0, duration: 0.15 }, 0);
    };

    /** Climbs the rope hand over hand, slowly or in a hurry. */
    const climb = () => {
      const running = Math.random() < 0.35;
      const from = tl.data?.y ?? y;
      const distance = running ? rand(170, 300) : rand(50, 130);
      let to = clampY(from + (Math.random() < 0.5 ? -distance : distance));
      if (Math.abs(to - from) < 40) to = clampY(from + (to > window.innerHeight / 2 ? -distance : distance));
      const duration = Math.max(0.4, Math.abs(to - from) / (running ? 340 : 135));
      const step = running ? 0.07 : 0.12;
      const repeat = Math.max(1, Math.round(duration / step / 2)) * 2 - 1;
      tl.data = { y: to };
      tl.to(mover, { y: to, duration, ease: running ? 'power2.inOut' : 'sine.inOut', onUpdate: watchTarget })
        .to(feet[0], { y: -5, duration: step, repeat, yoyo: true }, '<')
        .to(feet[1], { y: -5, duration: step, repeat: Math.max(1, repeat - 2), yoyo: true, delay: step }, '<')
        .to(hand, { y: -7, duration: step, repeat, yoyo: true }, '<')
        .to(hop, { rotation: running ? 3 : 2, duration: step, repeat, yoyo: true }, '<');
    };

    const roam = () => {
      y = Number(gsap.getProperty(mover, 'y'));
      face('idle');
      hush();
      const wait = rand(1.8, 2.4); // plus aiming, flight and reaction: a shot every 4–5s
      act(shoot).to(cannon, { rotation: GUN_DOWN, svgOrigin: '37 27', duration: 0.3 }, 0);
      climb();
      tl.call(() => {
        // Look at the visitor, or up and down, before moving again
        look(rand(-1, 0.3), rand([-1, 0, 1]));
      }).to({}, { duration: rand(0.3, 0.8) });
      if (tl.duration() < wait - 1) climb();
      if (tl.duration() < wait) tl.to({}, { duration: wait - tl.duration() });
      roaming = true;
    };

    /** Not while the visitor is using the button, or something (chat, modal, menu) covers it. */
    const canShoot = () => {
      const t = target();
      return (
        !pausedRef.current &&
        !wrap.matches(':hover, :focus-within') &&
        t.r > 0 &&
        wrap.contains(document.elementFromPoint(t.x, t.y))
      );
    };

    const shoot = () => {
      if (!canShoot()) return roam();
      const p = pivot();
      const t = target();
      const offset = Math.random() < AUTO_HIT_CHANCE ? rand(-12, 12) : rand([-1, 1]) * rand(t.r + 26, t.r + 62);
      const angle = Math.atan2(t.y + offset - p.y, t.x - p.x);
      face('aim');
      watchTarget();
      act(() => fire(angle, false))
        .to(cannon, { rotation: (angle * 180) / Math.PI, svgOrigin: '37 27', duration: 0.45, ease: 'back.out(2)' }, 0)
        .to(hop, { rotation: 2, scaleY: 1.05, duration: 0.35, ease: 'power2.in' }, 0.4);
    };

    const fire = (angle: number, assisted: boolean) => {
      const p = pivot();
      const t = target();
      const dir = { x: Math.cos(angle), y: Math.sin(angle) };
      const pos = { x: p.x + dir.x * BARREL, y: p.y + dir.y * BARREL };
      const reach = t.r + SHOT_RADIUS;

      act()
        .fromTo(barrel, { x: -9 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, 0)
        .fromTo(hop, { rotation: 6, scaleX: 1.06, scaleY: 0.94 }, { rotation: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)' }, 0);

      let last = performance.now();
      const from = pos.x;
      const place = () => {
        // The trail grows out of the muzzle instead of starting behind the officer
        shot.style.setProperty('--trail', String(Math.min(1, (pos.x - from) / 56)));
        shot.style.transform = `translate(${pos.x}px, ${pos.y}px) rotate(${angle}rad)`;
      };
      place();
      shot.style.opacity = '1';

      const tick = (now: number) => {
        const move = Math.min((now - last) / 1000, 0.034) * SHOT_SPEED;
        last = now;
        // Closest point to the button on this frame's path, so a fast shot cannot skip through it
        const along = Math.max(0, Math.min(move, (t.x - pos.x) * dir.x + (t.y - pos.y) * dir.y));
        const near = { x: pos.x + dir.x * along, y: pos.y + dir.y * along };
        if (Math.hypot(t.x - near.x, t.y - near.y) <= reach) {
          shot.style.opacity = '0';
          raf = 0;
          return onHit(t, angle, assisted);
        }
        pos.x += dir.x * move;
        pos.y += dir.y * move;
        place();
        if (pos.x > window.innerWidth + 90 || pos.y < -20 || pos.y > window.innerHeight + 20) {
          shot.style.opacity = '0';
          raf = 0;
          return onMiss(assisted);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const onHit = (t: { x: number; y: number; r: number }, angle: number, assisted: boolean) => {
      misses = 0;
      missLimit = rand(2, 3, 1);
      gsap.set(impact, { x: t.x - Math.cos(angle) * t.r, y: t.y - Math.sin(angle) * t.r });
      gsap.fromTo(impact, { scale: 0.3, rotation: 0, autoAlpha: 1 }, { scale: 1.3, rotation: 25, autoAlpha: 0, duration: 0.45, ease: 'power2.out' });
      cancelScatter = scatterIcons(wrap, () => {
        cancelScatter = null;
        roam();
      });

      face('happy');
      look(0, 0);
      const jumps = assisted ? 5 : 3;
      act()
        .to(cannon, { rotation: -35, svgOrigin: '37 27', duration: 0.2 }, 0)
        .to(hop, { y: assisted ? -24 : -16, scaleX: 0.94, scaleY: 1.08, duration: 0.22, ease: 'power2.out', repeat: jumps * 2 - 1, yoyo: true }, 0.15)
        .to(hand, { rotation: 60, svgOrigin: '20 26', duration: 0.15, repeat: jumps * 3, yoyo: true }, 0.15);
      if (!assisted) return;
      // A twirl around the rope
      tl.to(hop, { rotationY: 360, duration: 0.6, ease: 'power2.inOut' }).set(hop, { rotationY: 0 });
      say(pick(WIN));
      confetti.forEach((bit) =>
        gsap.fromTo(
          bit,
          { x: 0, y: 0, rotation: 0, autoAlpha: 1 },
          { x: rand(-20, 110), y: rand(-90, 40), rotation: rand(-300, 300), autoAlpha: 0, duration: rand(0.8, 1.4), ease: 'power2.out' }
        )
      );
    };

    const onMiss = (assisted: boolean) => {
      if (assisted) return askForHelp(pick(RETRY), 'confused');
      misses += 1;
      if (misses >= missLimit) {
        face('angry');
        act(() => askForHelp(pick(HELP), 'sad')).to(hop, { x: 3, duration: 0.06, repeat: 13, yoyo: true }, 0.15);
        return;
      }
      face(misses === 1 ? 'confused' : 'sad');
      act(roam)
        .to(hop, { rotation: -3, scaleY: 0.94, duration: 0.25 }, 0.15)
        .to({}, { duration: 0.35 });
    };

    /** Faces the visitor and waits 10–15 seconds for a drag before carrying on alone. */
    const askForHelp = (text: string, mood: Mood) => {
      misses = 0;
      missLimit = rand(2, 3, 1);
      face(mood);
      look(0, 0);
      say(text);
      const beats = Math.round(rand(10, 15) / 0.7);
      act(roam)
        .to(cannon, { rotation: 25, svgOrigin: '37 27', duration: 0.3 }, 0)
        .to(hop, { y: -5, duration: 0.35, ease: 'sine.out', repeat: beats * 2 - 1, yoyo: true }, 0.15)
        .to(hand, { rotation: 70, svgOrigin: '20 26', duration: 0.175, repeat: beats * 4 - 1, yoyo: true }, 0.15);
    };

    // Dragging: the shot leaves horizontally, so height alone decides it
    let grabOffset = 0;
    const showAim = () => {
      const t = target();
      const aligned = Math.abs(pivot().y - t.y) <= t.r;
      root.toggleAttribute('data-aligned', aligned);
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || raf || cancelScatter || pausedRef.current) return;
      e.preventDefault();
      dragging = true;
      grab.setPointerCapture(e.pointerId);
      grabOffset = e.clientY - Number(gsap.getProperty(mover, 'y'));
      const t = target();
      hush();
      face('aim');
      look(1, 0);
      act().to(cannon, { rotation: 0, svgOrigin: '37 27', duration: 0.15 }, 0);
      gsap.set(reticle, { x: t.x, y: t.y });
      root.setAttribute('data-dragging', '');
      showAim();
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      gsap.set(mover, { y: clampY(e.clientY - grabOffset) });
      showAim();
    };
    const endDrag = () => {
      dragging = false;
      root.removeAttribute('data-dragging');
      root.removeAttribute('data-aligned');
    };
    const onUp = () => {
      if (!dragging) return;
      endDrag();
      act(() => fire(0, true)).to(hop, { rotation: 2, scaleY: 1.05, duration: 0.14 }, 0);
    };
    const onCancel = () => {
      if (!dragging) return;
      endDrag();
      roam();
    };

    /** Clears any shot or scatter in progress and goes back to wandering. */
    const restart = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      shot.style.opacity = '0';
      cancelScatter?.(!pausedRef.current);
      cancelScatter = null;
      endDrag();
      roam();
    };
    restartRef.current = restart;

    const onResize = () => {
      y = Number(gsap.getProperty(mover, 'y'));
      hang();
      restart();
    };

    const breathe = gsap.to($('body'), { scaleY: 1.035, svgOrigin: '29 42', duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true });
    const blink = gsap.timeline({ repeat: -1, repeatRefresh: true });
    blink.to(eyes, { scaleY: 0.08, svgOrigin: '29.5 13.2', duration: 0.07, repeat: 1, yoyo: true, delay: 'random(1.4, 4.5)' });

    // The rope swings from its top end, carrying the climber with it
    const swing = { angle: -0.55 };
    const sway = gsap.to(swing, {
      angle: 0.55,
      duration: 1.9,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      onUpdate: () => {
        const drop = Number(gsap.getProperty(mover, 'y')) + ROPE.y;
        gsap.set(rope, { rotation: swing.angle });
        gsap.set(mover, { x: hangX - Math.sin((swing.angle * Math.PI) / 180) * drop });
      },
    });

    // Hold still under the cursor, so it can be grabbed or hidden
    const onEnter = () => {
      sway.pause();
      if (!roaming) return;
      tl.pause();
      look(0, 0);
    };
    const onLeave = () => {
      sway.resume();
      tl.resume();
    };

    const onVisibility = () => [tl, breathe, blink, sway].forEach((a) => a.paused(document.hidden));

    mover.addEventListener('pointerenter', onEnter);
    mover.addEventListener('pointerleave', onLeave);
    grab.addEventListener('pointerdown', onDown);
    grab.addEventListener('pointermove', onMove);
    grab.addEventListener('pointerup', onUp);
    grab.addEventListener('pointercancel', onCancel);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    gsap.set(cannon, { svgOrigin: '37 27' });
    gsap.set(hand, { svgOrigin: '20 26' });
    y = window.innerHeight * rand(0.3, 0.7);
    hang();
    gsap.set(mover, { autoAlpha: 1 });
    roam();

    return () => {
      restartRef.current = undefined;
      mover.removeEventListener('pointerenter', onEnter);
      mover.removeEventListener('pointerleave', onLeave);
      grab.removeEventListener('pointerdown', onDown);
      grab.removeEventListener('pointermove', onMove);
      grab.removeEventListener('pointerup', onUp);
      grab.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(raf);
      cancelScatter?.(true);
      [tl, breathe, blink, sway].forEach((a) => a.kill());
      gsap.killTweensOf(root.querySelectorAll('*'));
    };
  }, [targetRef]);

  useEffect(() => {
    if (pausedRef.current === paused) return;
    pausedRef.current = paused;
    restartRef.current?.();
  }, [paused]);

  return (
    <div ref={rootRef} className="creature fixed inset-0 z-30 overflow-hidden pointer-events-none select-none">
      <div data-c="rope" className="creature-rope" />
      <div data-c="mover" className="group absolute left-0 top-0 invisible" style={{ width: SIZE, height: SIZE }}>
        <div data-c="grab" className="creature-grab absolute -inset-1 p-1 pointer-events-auto touch-none">
          <div data-c="hop" className="h-full w-full" style={{ transformOrigin: `${ROPE.x}px ${ROPE.y}px` }}>
            <CreatureArt />
          </div>
        </div>
        {['#F15A3B', '#3154D9', '#F7C948', '#F15A3B', '#3154D9', '#F2EFE7', '#F7C948', '#F15A3B', '#3154D9', '#F2EFE7'].map((color, i) => (
          <span key={i} data-c="bit" className="absolute left-1/2 top-1/3 h-2 w-1.5 rounded-[1px] invisible" style={{ background: color }} />
        ))}
        <div data-c="bubble" aria-hidden="true" className="creature-bubble invisible">
          <span />
        </div>
        <button
          type="button"
          onClick={onHide}
          aria-label="Hide the ClownBros mascot"
          title="Hide mascot"
          className="absolute -bottom-3 left-0 h-4 w-4 rounded-full bg-[var(--bg-ink)] text-[11px] leading-none text-[#F2EFE7] pointer-events-auto opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          ×
        </button>
      </div>

      <div data-c="shot" className="creature-shot" />
      <svg data-c="impact" className="absolute -left-7 -top-7 invisible" width="56" height="56" viewBox="0 0 56 56" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        <path d="M28 4V13M28 43V52M4 28H13M43 28H52" stroke="#F15A3B" />
        <path d="M11 11L17 17M39 39L45 45M45 11L39 17M17 39L11 45" stroke="#3154D9" />
      </svg>
      <div data-c="reticle" className="creature-reticle" />
    </div>
  );
}

/** A tiny police officer: one hand on the rope, a pistol in the other. */
function CreatureArt() {
  return (
    <svg viewBox="0 0 64 64" width={SIZE} height={SIZE} className="overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="cc-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9B48C" />
          <stop offset="0.55" stopColor="#CF9168" />
          <stop offset="1" stopColor="#9C6240" />
        </linearGradient>
        <linearGradient id="cc-shirt" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#5B7BEA" />
          <stop offset="0.5" stopColor="#3154D9" />
          <stop offset="1" stopColor="#1D3594" />
        </linearGradient>
        <linearGradient id="cc-navy" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3A4568" />
          <stop offset="0.5" stopColor="#232B47" />
          <stop offset="1" stopColor="#141A2E" />
        </linearGradient>
        <linearGradient id="cc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9A3" />
          <stop offset="1" stopColor="#C08A1E" />
        </linearGradient>
        <linearGradient id="cc-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A9AEB4" />
          <stop offset="0.45" stopColor="#4A4D52" />
          <stop offset="1" stopColor="#1B1C1E" />
        </linearGradient>
      </defs>

      {/* Knees bent, both boots clamped on the rope */}
      <g data-c="foot-r">
        <path d="M33 42.5L31 51L19 57.5" stroke="#1B2340" strokeWidth="6.4" />
        <path d="M20.5 53.8L22.6 59.6L14.6 63.2Q11 64 10.6 61.4Q10.6 59.4 13 58.2Z" fill="#17181A" />
      </g>
      <g data-c="foot-l">
        <path d="M25.5 42.5L23.5 49L18.5 52.5" stroke="#313C60" strokeWidth="6.4" />
        <path d="M19.4 48.8L21.8 54.4L14 58Q10.4 58.8 10 56.2Q10 54.2 12.4 53Z" fill="#26282B" />
      </g>

      <g data-c="body">
        <path d="M26.5 18H32.5V25L29.5 27L26.5 25Z" fill="#A86C48" />
        <path d="M26 22.5L19.5 24.5Q17.8 25.5 18.5 28L21.5 34V42.5H37.5V34L40 28Q40.5 25.5 39 24.5L33 22.5L29.5 26Z" fill="url(#cc-shirt)" />
        <path d="M26 22.5L29.5 26L27.5 28L24.8 23.5ZM33 22.5L29.5 26L31.5 28L34.2 23.5Z" fill="#7F99F2" />
        <path d="M28.7 26H30.3L31 34.5L29.5 36.5L28 34.5Z" fill="#141A2E" />
        <path d="M19.5 25L24 23.8M39 25L35 23.8" stroke="#E0B24A" strokeWidth="1.5" />
        <path d="M34.5 28.5L35.3 30.2L37 30.4L35.8 31.7L36.1 33.5L34.5 32.6L32.9 33.5L33.2 31.7L32 30.4L33.7 30.2Z" fill="url(#cc-gold)" />
        <path d="M22.5 29.5H26V33H22.5Z" fill="#2747BD" />
        <path d="M21.3 40H37.7V43.5H21.3Z" fill="#17181A" />
        <path d="M27.7 40H31.3V43.5H27.7Z" fill="url(#cc-gold)" />
        <path d="M22 40.5H24.5V45H22Z" fill="#2B2C2F" />

        <ellipse cx="22.7" cy="13.8" rx="1.2" ry="1.9" fill="#B97C56" />
        <ellipse cx="36.3" cy="13.8" rx="1.2" ry="1.9" fill="#A0653F" />
        <path d="M23 9H36V14.5Q36 18.5 33.2 20.8Q29.5 23.2 25.8 20.8Q23 18.5 23 14.5Z" fill="url(#cc-skin)" />
        <path d="M22.8 8H24.2V12.5L23 13.5ZM36.2 8H34.8V12.5L36 13.5Z" fill="#2A1C14" />
        <g data-c="eyes">
          <ellipse cx="26" cy="13.2" rx="1.75" ry="1.3" fill="#FFFFFF" />
          <ellipse cx="33" cy="13.2" rx="1.75" ry="1.3" fill="#FFFFFF" />
          <g data-c="pupils" fill="#26150C">
            <circle cx="26" cy="13.2" r="0.95" />
            <circle cx="33" cy="13.2" r="0.95" />
          </g>
        </g>
        <g stroke="#2A1C14" strokeWidth="1">
          <path data-c="brow-l" d={FACES.idle[1]} />
          <path data-c="brow-r" d={FACES.idle[2]} />
        </g>
        <path d="M29.5 13L28.4 15.9H30.4" stroke="#8D5637" strokeWidth="0.7" />
        <path d="M26.3 17.6Q28 16.3 29.5 16.9Q31 16.3 32.7 17.6Q31 17.9 29.5 17.5Q28 17.9 26.3 17.6Z" fill="#2A1C14" />
        <path data-c="mouth" d={FACES.idle[0]} fill="#FFFFFF" stroke="#7A3B28" strokeWidth="0.8" />

        <path d="M19.8 4.5Q21 0.5 29.5 0.3Q38 0.5 39.2 4.5Q38 6.8 36 7H23Q21 6.8 19.8 4.5Z" fill="url(#cc-navy)" />
        <path d="M23 6.2H36V8.8H23Z" fill="#0F1322" />
        <path d="M22.5 8.5Q29.5 7.3 36.5 8.5Q35.5 11 29.5 10.7Q23.5 11 22.5 8.5Z" fill="#17181A" />
        <path d="M23.5 8.7Q29.5 7.7 35.5 8.7" stroke="#6B7080" strokeWidth="0.5" />
        <circle cx="29.5" cy="4.3" r="1.9" fill="url(#cc-gold)" />
      </g>

      <g data-c="hand">
        <path d="M13.5 26.5L14 17" stroke="#D79A70" strokeWidth="3.2" />
        <path d="M20.5 26L14 27.5" stroke="#3154D9" strokeWidth="4.8" />
        <circle cx="14" cy="15" r="2.5" fill="#D79A70" />
      </g>
      <g data-c="cannon">
        <path d="M45 27H51.5" stroke="#CF9168" strokeWidth="3.2" />
        <path d="M37.5 27H45" stroke="#2A49BF" strokeWidth="4.8" />
        <g data-c="barrel">
          <path d="M50.5 24.8H60V27.2H54.8L54.2 31H51.2Z" fill="url(#cc-metal)" />
        </g>
        <circle cx="52" cy="28" r="2.2" fill="#C2855D" />
      </g>
    </svg>
  );
}
