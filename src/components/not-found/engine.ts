/** The ocean: rendering objects, rigid bodies, buoyancy, water coupling and pointer interaction. */
import * as CANNON from 'cannon-es';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import fontData from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { particleFragment, particleVertex, waterFragment, waterVertex } from './shaders';
import { swellHeight, WaterSim } from './water';

export interface OceanEvents {
  onSplash(strength: number): void;
  onBubble(): void;
  onShake(): void;
}

const STEP = 1 / 60;
const GRAVITY = 14;
const FOV = 42;
const MAX_PARTICLES = 700;
const BUOYANCY = 4.2;

interface Digit {
  mesh: THREE.Mesh;
  body: CANNON.Body;
  home: number;
  size: THREE.Vector3;
  wet: number[];
}

interface Particle {
  life: number;
  max: number;
  bubble: boolean;
  vx: number;
  vy: number;
  vz: number;
}

export class Ocean {
  readonly group = new THREE.Group();
  private sim: WaterSim;
  private world = new CANNON.World({ gravity: new CANNON.Vec3(0, -GRAVITY, 0) });
  private digits: Digit[] = [];
  private texture: THREE.DataTexture;
  private water: THREE.ShaderMaterial;
  private points: THREE.Points;
  private particles: Particle[] = [];
  private cursor = 0;
  private time = 0;
  private accumulator = 0;
  private quake = 0;
  private lastShake = -10;
  private halfWidth = 12;
  private distance = 23;
  private raycaster = new THREE.Raycaster();
  private camera: THREE.PerspectiveCamera | null = null;
  private element: HTMLElement | null = null;
  private grab: { digit: Digit; pointer: number; plane: THREE.Plane; offset: THREE.Vector3; target: THREE.Vector3 } | null = null;
  private hovered: Digit | null = null;
  private lastPoint: THREE.Vector3 | null = null;
  private gesture = { x: 0, dir: 0, travel: 0, reversals: [] as number[] };
  private windowAt = { x: 0, y: 0 };

  constructor(private events: OceanEvents, low: boolean, private calm: boolean) {
    const grid = low ? 96 : 160;
    this.sim = new WaterSim(grid);
    this.texture = new THREE.DataTexture(this.sim.height, grid, grid, THREE.RedFormat, THREE.FloatType);
    this.texture.needsUpdate = true;
    this.water = new THREE.ShaderMaterial({
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uSwell: { value: calm ? 0.45 : 1 },
        uSim: { value: this.texture },
        uGrid: { value: grid },
        uFloaters: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
      },
    });
    const segments = low ? 150 : 280;
    const plane = new THREE.PlaneGeometry(140, 140, segments, segments).rotateX(-Math.PI / 2);
    const sea = new THREE.Mesh(plane, this.water);
    sea.frustumCulled = false;
    this.group.add(sea);
    this.createDigits();

    const geometry = new THREE.BufferGeometry();
    for (const [name, width] of [['position', 3], ['size', 1], ['alpha', 1]] as const) {
      geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(MAX_PARTICLES * width), width).setUsage(THREE.DynamicDrawUsage));
    }
    this.points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({ vertexShader: particleVertex, fragmentShader: particleFragment, transparent: true, depthWrite: false, uniforms: { uScale: { value: 600 } } }),
    );
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
    this.group.add(this.points);
    this.particles = Array.from({ length: MAX_PARTICLES }, () => ({ life: 0, max: 1, bubble: false, vx: 0, vy: 0, vz: 0 }));
  }

  private createDigits() {
    const font = new Font(fontData as unknown as ConstructorParameters<typeof Font>[0]);
    const colors = ['#ff6a45', '#fff1d6', '#ff6a45'];
    ['4', '0', '4'].forEach((char, i) => {
      const geometry = new TextGeometry(char, { font, size: 4.3, depth: 1.25, curveSegments: 10, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.13, bevelSegments: 4 });
      geometry.center();
      geometry.computeBoundingBox();
      const size = geometry.boundingBox!.getSize(new THREE.Vector3());
      const face = new THREE.MeshPhysicalMaterial({ color: colors[i], roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15, emissive: colors[i], emissiveIntensity: 0.07 });
      const side = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(colors[i]).multiplyScalar(0.55), roughness: 0.4, clearcoat: 0.8 });
      const mesh = new THREE.Mesh(geometry, [face, side]);
      const home = (i - 1) * 4.7;
      const body = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(size.x / 2, size.y / 2, size.z / 2)), position: new CANNON.Vec3(home, 2.4 + i * 0.9, 0), angularDamping: 0.15, linearDamping: 0.05, allowSleep: false });
      this.world.addBody(body);
      this.group.add(mesh);
      this.digits.push({ mesh, body, home, size, wet: [0, 0, 0, 0, 0] });
    });
  }

  private surface(x: number, z: number) {
    return swellHeight(x, z, this.time) * (this.calm ? 0.45 : 1) + this.sim.sample(x, z);
  }

  resize(camera: THREE.PerspectiveCamera, width: number, height: number, dpr: number) {
    const aspect = width / height;
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    this.camera = camera;
    this.distance = Math.max(23, 8.2 / (tan * aspect));
    camera.fov = FOV;
    camera.updateProjectionMatrix();
    this.halfWidth = Math.min(20, this.distance * tan * aspect - 1.2);
    (this.points.material as THREE.ShaderMaterial).uniforms.uScale.value = (height * dpr) / (2 * tan);
  }

  private emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, bubble = false) {
    const i = (this.cursor = (this.cursor + 1) % MAX_PARTICLES);
    Object.assign(this.particles[i], { life, max: life, bubble, vx, vy, vz });
    this.points.geometry.attributes.position.setXYZ(i, x, y, z);
    this.points.geometry.attributes.size.setX(i, size);
  }

  private splash(x: number, z: number, strength: number) {
    const count = Math.floor(30 + strength * 90);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const out = 0.8 + Math.random() * 4 * strength;
      this.emit(x + Math.cos(a), this.surface(x, z) + 0.1, z + Math.sin(a) * 0.6, Math.cos(a) * out, 2.5 + Math.random() * 8 * strength, Math.sin(a) * out, 0.07 + Math.random() * 0.2, 0.7 + Math.random() * 0.8);
    }
    this.sim.disturb(x, z, -Math.min(1.3, strength * 1.2), 2.1);
    this.events.onSplash(strength);
  }

  shake(strength = 1) {
    if (this.time - this.lastShake < 0.7) return;
    this.lastShake = this.time;
    this.quake = this.calm ? 0 : strength;
    this.sim.slosh(strength, (Math.random() - 0.5) * 1.2);
    for (const { body } of this.digits) {
      body.velocity.x += (Math.random() - 0.5) * 12 * strength;
      body.velocity.y += (5 + Math.random() * 4.5) * strength;
      body.velocity.z += (Math.random() - 0.5) * 4 * strength;
      body.angularVelocity.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 5);
    }
    this.events.onShake();
  }

  private physics(digit: Digit) {
    const { body, size, home } = digit;
    const held = this.grab?.digit === digit;
    let submerged = 0;
    const point = new CANNON.Vec3();
    for (const fx of [-0.4, 0, 0.4]) {
      for (const fy of [-0.5, -0.25, 0.05, 0.35]) {
        const local = new CANNON.Vec3(fx * size.x, fy * size.y, 0);
        body.pointToWorldFrame(local, point);
        const depth = this.surface(point.x, point.z) - point.y;
        if (depth <= 0) continue;
        submerged++;
        const arm = point.vsub(body.position);
        const velocity = body.velocity.vadd(body.angularVelocity.cross(arm));
        const lift = Math.min(depth, 1.2) * BUOYANCY;
        body.applyForce(new CANNON.Vec3(-velocity.x * 0.22, lift - velocity.y * 0.55, -velocity.z * 0.22), arm);
      }
    }

    // Keep the face toward the viewer while still leaning with the slope of the water.
    const { x, z } = body.position;
    const up = body.quaternion.vmult(new CANNON.Vec3(0, 1, 0));
    const slope = new CANNON.Vec3((this.surface(x - 1, z) - this.surface(x + 1, z)) * 0.8, 1, (this.surface(x, z - 1) - this.surface(x, z + 1)) * 0.8 - 0.16);
    slope.normalize();
    const torque = up.cross(slope).scale(submerged ? 75 : 12);
    const facing = body.quaternion.vmult(new CANNON.Vec3(0, 0, 1));
    torque.y += facing.cross(new CANNON.Vec3(0, 0, 1)).y * 10 + (facing.z < -0.9 ? 10 : 0);
    const spin = submerged ? 12 : held ? 4 : 0.5;
    body.torque.x += torque.x - body.angularVelocity.x * spin;
    body.torque.y += torque.y - body.angularVelocity.y * spin;
    body.torque.z += torque.z - body.angularVelocity.z * spin;

    if (held) {
      const target = this.grab!.target;
      body.velocity.set((target.x - x) * 14, (target.y - body.position.y) * 14, (target.z - z) * 14);
      if (body.velocity.length() > 40) body.velocity.scale(40 / body.velocity.length(), body.velocity);
      body.angularVelocity.z -= body.velocity.x * 0.012;
    } else if (submerged) {
      body.force.x += (home - x) * 0.75;
      body.force.z += -z * 1.1;
    }

    // Invisible harbour walls keep every digit on screen.
    const limit = Math.max(2, this.halfWidth - size.x / 2);
    if (Math.abs(x) > limit) {
      body.position.x = Math.sign(x) * limit;
      body.velocity.x *= -0.5;
    }
    if (z < -7 || z > 5) {
      body.position.z = THREE.MathUtils.clamp(z, -7, 5);
      body.velocity.z *= -0.5;
    }
    if (body.position.y < -4) body.velocity.y = Math.max(body.velocity.y, 3);
    if (body.position.y > 13) body.velocity.y = Math.min(body.velocity.y, 0);
  }

  /** The bodies displace water: changes in immersion and horizontal motion both make waves. */
  private couple(digit: Digit) {
    const { body, size, wet } = digit;
    const bottom = new CANNON.Vec3();
    let impact = 0;
    wet.forEach((previous, i) => {
      body.pointToWorldFrame(new CANNON.Vec3((i / 4 - 0.5) * size.x * 0.9, -size.y / 2, 0), bottom);
      // Measured against the swell only, so the displacement cannot feed back into itself.
      const depth = THREE.MathUtils.clamp(swellHeight(bottom.x, bottom.z, this.time) - bottom.y, 0, 1.6);
      this.sim.disturb(bottom.x, bottom.z, -(depth - previous) * 0.2, 1);
      const speed = Math.hypot(body.velocity.x, body.velocity.z);
      if (depth > 0 && speed > 1) this.sim.disturb(bottom.x, bottom.z, -Math.min(speed, 14) * 0.0035, 0.7);
      if (previous === 0 && depth > 0 && body.velocity.y < -4.5) impact = Math.max(impact, Math.min(1, -body.velocity.y / 18));
      wet[i] = depth;
    });
    if (impact) this.splash(body.position.x, body.position.z, impact);
    // Water streams off a digit that has been lifted out.
    if (this.grab?.digit === digit && body.position.y > size.y / 2 && Math.random() < 0.45) {
      this.emit(body.position.x + (Math.random() - 0.5) * size.x, body.position.y - size.y * 0.4, body.position.z + 0.7, body.velocity.x * 0.2, -1, 0, 0.1 + Math.random() * 0.08, 1.2);
    }
  }

  private fixedStep() {
    this.time += STEP;
    this.digits.forEach((d) => this.physics(d));
    this.world.step(STEP);
    this.digits.forEach((d) => this.couple(d));
    if (Math.random() < 0.05) this.sim.disturb((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 22, -0.05 - Math.random() * 0.06, 0.6);
    if (Math.random() < 0.09) {
      const x = (Math.random() - 0.5) * this.halfWidth * 2;
      const z = (Math.random() - 0.4) * 13;
      this.emit(x, this.surface(x, z) + 0.05, z, 0, 0, 0, 0.1 + Math.random() * 0.14, 0.7 + Math.random(), true);
      if (Math.random() < 0.12) this.events.onBubble();
    }
    this.sim.step();

    const { position, alpha } = this.points.geometry.attributes;
    this.particles.forEach((p, i) => {
      if (p.life <= 0) return alpha.setX(i, 0);
      p.life -= STEP;
      let x = position.getX(i) + p.vx * STEP;
      let y = position.getY(i) + p.vy * STEP;
      const z = position.getZ(i) + p.vz * STEP;
      if (p.bubble) y = this.surface(x, z) + 0.06;
      else {
        p.vy -= GRAVITY * STEP;
        if (p.vy < 0 && y < this.surface(x, z)) {
          p.life = 0;
          if (i % 3 === 0) this.sim.disturb(x, z, -0.035, 0.45);
        }
      }
      x += p.bubble ? Math.sin(this.time * 3 + i) * 0.003 : 0;
      position.setXYZ(i, x, y, z);
      alpha.setX(i, p.life > 0 ? Math.min(1, (p.life / p.max) * 2) * (p.bubble ? 0.5 : 0.95) : 0);
    });
  }

  update(delta: number) {
    this.accumulator = Math.min(this.accumulator + delta, STEP * 4);
    while (this.accumulator >= STEP) {
      this.fixedStep();
      this.accumulator -= STEP;
    }

    // Dragging the browser window around also sloshes the sea.
    const moved = Math.hypot(window.screenX - this.windowAt.x, window.screenY - this.windowAt.y);
    if (this.time > 1 && moved > 45) this.shake(Math.min(1, moved / 140));
    this.windowAt = { x: window.screenX, y: window.screenY };

    this.texture.needsUpdate = true;
    this.water.uniforms.uTime.value = this.time;
    const floaters = this.water.uniforms.uFloaters.value as THREE.Vector3[];
    this.digits.forEach(({ mesh, body, size }, i) => {
      mesh.position.copy(body.position as unknown as THREE.Vector3);
      mesh.quaternion.copy(body.quaternion as unknown as THREE.Quaternion);
      const clearance = body.position.y - size.y / 2;
      floaters[i].set(body.position.x, body.position.z, THREE.MathUtils.clamp(1 - clearance / 4, 0, 1));
    });
    for (const name of ['position', 'size', 'alpha']) this.points.geometry.attributes[name].needsUpdate = true;

    if (this.camera) {
      this.quake *= Math.exp(-delta * 2.6);
      const k = this.distance / 23;
      this.camera.position.set(Math.sin(this.time * 31) * this.quake * 0.45, 10.2 * k + Math.cos(this.time * 27) * this.quake * 0.35, 20.6 * k);
      this.camera.lookAt(0, -0.9, 0);
      this.camera.rotateZ(Math.sin(this.time * 17) * this.quake * 0.025);
    }
  }

  private ray(event: PointerEvent) {
    const rect = this.element!.getBoundingClientRect();
    const ndc = new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera!);
  }

  private pick() {
    const hit = this.raycaster.intersectObjects(this.digits.map((d) => d.mesh), false)[0];
    return hit ? { digit: this.digits.find((d) => d.mesh === hit.object)!, point: hit.point } : null;
  }

  private waterPoint() {
    return this.raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
  }

  private down = (event: PointerEvent) => {
    if (!this.camera || this.grab) return;
    this.ray(event);
    const hit = this.pick();
    if (hit) {
      const position = hit.digit.mesh.position.clone();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -hit.point.z);
      const offset = position.clone().sub(hit.point);
      this.grab = { digit: hit.digit, pointer: event.pointerId, plane, offset, target: position };
      this.element!.setPointerCapture(event.pointerId);
      this.element!.style.cursor = 'grabbing';
    } else {
      const p = this.waterPoint();
      if (!p) return;
      this.sim.disturb(p.x, p.z, -0.85, 1.3);
      for (let i = 0; i < 14; i++) this.emit(p.x, 0.2, p.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 4, (Math.random() - 0.5) * 3, 0.08 + Math.random() * 0.1, 0.9);
      this.events.onSplash(0.15);
    }
  };

  private move = (event: PointerEvent) => {
    if (!this.camera) return;
    this.ray(event);
    if (this.grab) {
      if (event.pointerId !== this.grab.pointer) return;
      const p = this.raycaster.ray.intersectPlane(this.grab.plane, new THREE.Vector3());
      if (p) {
        this.grab.target.copy(p.add(this.grab.offset));
        this.grab.target.y = THREE.MathUtils.clamp(this.grab.target.y, -1.5, 11);
      }
      return;
    }
    const hit = this.pick();
    if (hit && hit.digit !== this.hovered) {
      hit.digit.body.velocity.y += 1.6;
      hit.digit.body.angularVelocity.z += (Math.random() - 0.5) * 1.6;
    }
    this.hovered = hit?.digit ?? null;
    this.element!.style.cursor = hit ? 'grab' : 'crosshair';

    const p = this.waterPoint();
    if (p && this.lastPoint) {
      const travelled = p.distanceTo(this.lastPoint);
      if (travelled > 0.12) this.sim.disturb(p.x, p.z, -Math.min(0.14, travelled * 0.1), 0.65);
    }
    this.lastPoint = p;
    this.detectShake(event.clientX);
  };

  /** Rapid left-right mouse movement counts as a shake. */
  private detectShake(x: number) {
    const g = this.gesture;
    const dx = x - g.x;
    g.x = x;
    if (!dx) return;
    const dir = Math.sign(dx);
    if (dir === g.dir) g.travel += Math.abs(dx);
    else {
      const now = performance.now();
      g.reversals = g.reversals.filter((t) => now - t < 900);
      if (g.travel > 70) g.reversals.push(now);
      g.dir = dir;
      g.travel = Math.abs(dx);
      if (g.reversals.length >= 5) {
        g.reversals = [];
        this.shake(1);
      }
    }
  }

  private up = (event: PointerEvent) => {
    if (!this.grab || event.pointerId !== this.grab.pointer) return;
    const { body } = this.grab.digit;
    if (body.velocity.length() > 26) body.velocity.scale(26 / body.velocity.length(), body.velocity);
    this.grab = null;
    this.element!.style.cursor = 'crosshair';
  };

  /** Attaches pointer input and returns the matching cleanup. */
  attach(element: HTMLElement) {
    this.element = element;
    this.windowAt = { x: window.screenX, y: window.screenY };
    element.style.touchAction = 'none';
    element.style.cursor = 'crosshair';
    const listeners = [['pointerdown', this.down], ['pointermove', this.move], ['pointerup', this.up], ['pointercancel', this.up], ['lostpointercapture', this.up]] as const;
    listeners.forEach(([name, fn]) => element.addEventListener(name, fn as EventListener));
    return () => listeners.forEach(([name, fn]) => element.removeEventListener(name, fn as EventListener));
  }

  dispose() {
    this.texture.dispose();
    this.group.traverse((object) => {
      if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
      object.geometry.dispose();
      [object.material].flat().forEach((m) => m.dispose());
    });
  }
}
