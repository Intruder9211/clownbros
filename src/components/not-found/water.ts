/**
 * Water surface = analytic ambient swell + an interactive heightfield that solves the 2D wave
 * equation. The simulation runs on the CPU so rigid bodies can sample exactly what is rendered.
 */
export const SIM_SIZE = 48;

/** [dirX, dirZ, amplitude, frequency, speed] — shared with the GLSL shader. */
export const SWELL = [
  [1, 0.25, 0.13, 0.42, 1.1],
  [-0.45, 1, 0.09, 0.67, 1.45],
  [0.7, -0.75, 0.05, 1.25, 2.1],
  [-0.9, -0.35, 0.025, 2.3, 2.9],
] as const;

export function swellHeight(x: number, z: number, t: number) {
  let h = 0;
  for (const [dx, dz, a, f, s] of SWELL) h += a * Math.sin((x * dx + z * dz) * f + t * s);
  return h;
}

export class WaterSim {
  readonly height: Float32Array;
  private velocity: Float32Array;
  private next: Float32Array;
  private cell: number;

  constructor(readonly n: number) {
    this.height = new Float32Array(n * n);
    this.velocity = new Float32Array(n * n);
    this.next = new Float32Array(n * n);
    this.cell = SIM_SIZE / (n - 1);
  }

  private toGrid(v: number) {
    return (v + SIM_SIZE / 2) / this.cell;
  }

  sample(x: number, z: number) {
    const gx = this.toGrid(x);
    const gz = this.toGrid(z);
    if (gx < 0 || gz < 0 || gx >= this.n - 1 || gz >= this.n - 1) return 0;
    const i = Math.floor(gx);
    const j = Math.floor(gz);
    const fx = gx - i;
    const fz = gz - j;
    const k = j * this.n + i;
    const h = this.height;
    return (h[k] * (1 - fx) + h[k + 1] * fx) * (1 - fz) + (h[k + this.n] * (1 - fx) + h[k + this.n + 1] * fx) * fz;
  }

  /** Push the surface up (positive) or down (negative) with a smooth round brush. */
  disturb(x: number, z: number, amount: number, radius: number) {
    const gx = this.toGrid(x);
    const gz = this.toGrid(z);
    const r = Math.max(1.5, radius / this.cell);
    for (let j = Math.max(1, Math.floor(gz - r)); j <= Math.min(this.n - 2, Math.ceil(gz + r)); j++) {
      for (let i = Math.max(1, Math.floor(gx - r)); i <= Math.min(this.n - 2, Math.ceil(gx + r)); i++) {
        const d = Math.hypot(i - gx, j - gz) / r;
        if (d < 1) this.height[j * this.n + i] += amount * (0.5 + 0.5 * Math.cos(d * Math.PI));
      }
    }
  }

  /** A whole-surface kick along one axis, which then sloshes back and forth and damps out. */
  slosh(strength: number, angle: number) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (let j = 1; j < this.n - 1; j++) {
      for (let i = 1; i < this.n - 1; i++) {
        const u = (i / (this.n - 1) - 0.5) * cos + (j / (this.n - 1) - 0.5) * sin;
        this.velocity[j * this.n + i] += Math.sin(u * Math.PI * 2.4) * 0.038 * strength;
      }
    }
    for (let k = 0; k < 14; k++) {
      this.disturb((Math.random() - 0.5) * 26, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 0.7 * strength, 2.4);
    }
  }

  /** One fixed time step. */
  step() {
    const { n, height: h, velocity: v, next } = this;
    for (let j = 1; j < n - 1; j++) {
      for (let i = 1; i < n - 1; i++) {
        const k = j * n + i;
        const average = (h[k - 1] + h[k + 1] + h[k - n] + h[k + n]) * 0.25;
        // Extra damping near the border stops waves reflecting off an invisible wall.
        const edge = Math.min(i, j, n - 1 - i, n - 1 - j);
        const damping = edge < 10 ? 0.9 + edge * 0.0092 : 0.992;
        v[k] = (v[k] + (average - h[k]) * 1.35) * damping;
        next[k] = (h[k] + v[k]) * 0.9985;
      }
    }
    h.set(next);
  }
}
