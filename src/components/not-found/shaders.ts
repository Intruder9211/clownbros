import { SIM_SIZE, SWELL } from './water';

const glslFloat = (v: number) => v.toFixed(4);

const common = /* glsl */ `
uniform float uTime;
uniform float uSwell;
uniform sampler2D uSim;
uniform float uGrid;

float simTexel(ivec2 p) {
  return texelFetch(uSim, clamp(p, ivec2(0), ivec2(int(uGrid) - 1)), 0).r;
}
float simHeight(vec2 p) {
  vec2 g = (p / ${glslFloat(SIM_SIZE)} + 0.5) * (uGrid - 1.0);
  if (any(lessThan(g, vec2(0.0))) || any(greaterThan(g, vec2(uGrid - 1.0)))) return 0.0;
  ivec2 i = ivec2(floor(g));
  vec2 f = fract(g);
  return mix(mix(simTexel(i), simTexel(i + ivec2(1, 0)), f.x),
             mix(simTexel(i + ivec2(0, 1)), simTexel(i + ivec2(1, 1)), f.x), f.y);
}
float swell(vec2 p) {
  float h = 0.0;
${SWELL.map(([dx, dz, a, f, s]) => `  h += ${glslFloat(a)} * sin(dot(p, vec2(${glslFloat(dx)}, ${glslFloat(dz)})) * ${glslFloat(f)} + uTime * ${glslFloat(s)});`).join('\n')}
  return h * uSwell;
}
float surface(vec2 p) { return swell(p) + simHeight(p); }
`;

export const waterVertex = /* glsl */ `
${common}
varying vec3 vWorld;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  p.y += surface(p.xz);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const waterFragment = /* glsl */ `
${common}
uniform vec3 uFloaters[3];
varying vec3 vWorld;

const vec3 SUN = normalize(vec3(-0.35, 0.55, -0.75));

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 sky(vec3 d) {
  float y = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(vec3(0.62, 0.80, 0.90), vec3(0.05, 0.20, 0.45), pow(y, 0.45));
  c = mix(c, vec3(0.88, 0.94, 0.97), smoothstep(0.52, 0.85, noise(d.xz / (y + 0.18) * 1.6 + uTime * 0.02)) * 0.45);
  float s = max(dot(d, SUN), 0.0);
  return c + vec3(1.0, 0.82, 0.55) * (pow(s, 600.0) * 3.0 + pow(s, 24.0) * 0.16);
}
float caustics(vec2 p) {
  vec2 q = p + vec2(noise(p * 0.7 + uTime * 0.25), noise(p * 0.7 - uTime * 0.21)) * 1.8;
  float a = 1.0 - abs(noise(q * 1.15 + uTime * 0.3) * 2.0 - 1.0);
  float b = 1.0 - abs(noise(q * 1.7 - uTime * 0.26) * 2.0 - 1.0);
  return pow(a * b, 5.0);
}

void main() {
  vec2 p = vWorld.xz;
  float e = 0.18;
  vec2 ripple = vec2(noise(p * 2.6 + uTime * 0.9), noise(p * 2.6 - uTime * 0.8 + 7.0)) - 0.5;
  vec3 n = normalize(vec3(surface(p - vec2(e, 0)) - surface(p + vec2(e, 0)), 2.0 * e,
                          surface(p - vec2(0, e)) - surface(p + vec2(0, e))));
  n = normalize(n + vec3(ripple.x, 0.0, ripple.y) * 0.13);

  vec3 view = normalize(vWorld - cameraPosition);
  float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(-view, n), 0.0), 5.0);

  // Refraction: follow the bent ray down to a virtual sea floor.
  vec3 r = refract(view, n, 0.752);
  float depth = 7.0;
  float path = (vWorld.y + depth) / max(-r.y, 0.15);
  vec2 floorPoint = p + r.xz * path;
  vec3 seabed = mix(vec3(0.02, 0.17, 0.25), vec3(0.09, 0.34, 0.38), noise(floorPoint * 0.28));
  seabed += vec3(0.45, 0.85, 0.80) * caustics(floorPoint * 0.75) * 1.35;
  vec3 deep = vec3(0.004, 0.075, 0.16);
  vec3 body = mix(deep, seabed, exp(-path * 0.085));
  body += vec3(0.35, 0.8, 0.75) * caustics(p * 0.55 + n.xz * 2.0) * 0.16;

  vec3 color = mix(body, sky(reflect(view, n)), fresnel);
  float glint = pow(max(dot(reflect(view, n), SUN), 0.0), 140.0);
  color += vec3(1.0, 0.9, 0.7) * glint * 0.9;
  color += vec3(0.0, 0.17, 0.19) * clamp(vWorld.y * 0.9, 0.0, 1.0);

  // Foam on tall disturbances and around the floating digits, plus soft shadows beneath them.
  float wave = simHeight(p);
  float foam = smoothstep(0.45, 1.3, abs(wave)) * smoothstep(0.35, 0.9, noise(p * 2.4 + uTime)) * 0.5;
  for (int i = 0; i < 3; i++) {
    vec2 d = (p - uFloaters[i].xy) / vec2(2.1, 1.15);
    float len = length(d);
    color *= 1.0 - 0.42 * uFloaters[i].z * exp(-dot(d - vec2(0.25, 0.4), d - vec2(0.25, 0.4)) * 1.6);
    foam += uFloaters[i].z * smoothstep(0.45, 0.0, abs(len - 0.9)) * smoothstep(0.35, 0.8, noise(p * 6.0 - uTime * 0.7));
  }
  color = mix(color, vec3(0.86, 0.96, 0.98), clamp(foam, 0.0, 0.8));

  float haze = smoothstep(28.0, 85.0, distance(vWorld, cameraPosition));
  color = mix(color, vec3(0.36, 0.58, 0.72), haze);
  gl_FragColor = vec4(color, clamp(0.80 + fresnel * 0.5 + foam + haze, 0.0, 1.0));
  #include <colorspace_fragment>
}
`;

export const particleVertex = /* glsl */ `
attribute float size;
attribute float alpha;
uniform float uScale;
varying float vAlpha;
void main() {
  vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const particleFragment = /* glsl */ `
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float highlight = smoothstep(0.45, 0.0, length(gl_PointCoord - vec2(0.35, 0.32)));
  gl_FragColor = vec4(mix(vec3(0.72, 0.90, 1.0), vec3(1.0), highlight), vAlpha * smoothstep(1.0, 0.55, d));
}
`;
