/**
 * Custom GLSL shaders for the molten astrolabe core, dust field,
 * architectural terrain horizon, and project telemetry surfaces.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

export const coreVertex = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uPulse;
varying vec3 vNormalView;
varying float vDisp;
varying float vWave;
${NOISE}

void main() {
  vec3 p = position;
  float n1 = snoise(p * 1.45 + vec3(0.0, uTime * 0.28, uTime * 0.16));
  float n2 = snoise(p * 3.3 - vec3(uTime * 0.18, 0.0, uTime * 0.22));
  float ripple = sin(p.y * 8.0 - uTime * 11.0) * uPulse * 0.14;
  float disp = (n1 * 0.26 + n2 * 0.075) * uAmp + ripple;
  p += normal * disp;
  vDisp = disp;
  vWave = uPulse;
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const coreFragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vNormalView;
varying float vDisp;
varying float vWave;

void main() {
  float fres = pow(1.0 - abs(dot(normalize(vNormalView), vec3(0.0, 0.0, 1.0))), 2.1);
  vec3 col = mix(uColorA, uColorB, clamp(vDisp * 2.2 + 0.52, 0.0, 1.0));
  col += fres * uColorB * (0.95 + vWave * 1.1);
  gl_FragColor = vec4(col, 0.44 + fres * 0.56);
}
`;

export const dustVertex = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
attribute float aScale;
attribute vec3 aColor;
varying vec3 vColor;

void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.11 + position.z * 0.18) * 0.72;
  p.y += cos(uTime * 0.14 + position.x * 0.22) * 0.58;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * aScale * uPixelRatio * (16.0 / max(0.4, -mv.z));
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
}
`;

export const dustFragment = /* glsl */ `
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float a = smoothstep(0.5, 0.04, d);
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a * 0.9);
}
`;

export const horizonVertex = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying float vElev;
${NOISE}

void main() {
  vUv = uv;
  vec3 p = position;
  float ridge = snoise(vec3(p.x * 0.14, p.y * 0.14 + uTime * 0.06, uTime * 0.04));
  float valley = abs(p.x) * 0.065;
  float elev = ridge * 0.85 + valley;
  p.z += elev;
  vElev = elev;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const horizonFragment = /* glsl */ `
uniform vec3 uLineColor;
uniform vec3 uGlowColor;
varying vec2 vUv;
varying float vElev;

void main() {
  vec2 grid = abs(fract(vUv * vec2(36.0, 96.0) - 0.5) - 0.5) / fwidth(vUv * vec2(36.0, 96.0));
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);
  float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
  float depthFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  float ridgeBoost = clamp((vElev + 0.4) * 0.5, 0.0, 1.0);
  vec3 col = mix(uLineColor, uGlowColor, ridgeBoost * 0.75);
  float alpha = line * edgeFade * depthFade * (0.14 + ridgeBoost * 0.22);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export const audioFieldVertex = /* glsl */ `
uniform float uTime;
uniform float uThreat;
varying float vHeight;
varying vec2 vUv;
${NOISE}

void main() {
  vUv = uv;
  vec3 p = position;
  float freq = mix(2.2, 6.4, uThreat);
  float amp = mix(0.22, 0.68, uThreat);
  float wave = snoise(vec3(p.x * freq, p.z * freq * 0.75, uTime * mix(0.9, 2.8, uThreat)));
  float formant = sin(p.x * 4.5 + uTime * 2.2) * cos(p.z * 3.0 - uTime * 1.4) * 0.18;
  float spike = uThreat * max(0.0, snoise(vec3(p.x * 10.0, p.z * 10.0, uTime * 4.2))) * 0.35;
  float h = wave * amp + formant + spike;
  p.y += h;
  vHeight = h;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const audioFieldFragment = /* glsl */ `
uniform float uThreat;
varying float vHeight;
varying vec2 vUv;

void main() {
  vec3 calmLow = vec3(0.09, 0.06, 0.05);
  vec3 calmHigh = vec3(0.49, 0.88, 0.66);
  vec3 alertLow = vec3(0.16, 0.07, 0.04);
  vec3 alertHigh = vec3(0.94, 0.51, 0.26);

  float norm = clamp(vHeight * 1.15 + 0.45, 0.0, 1.0);
  vec3 lowCol = mix(calmLow, alertLow, uThreat);
  vec3 highCol = mix(calmHigh, alertHigh, uThreat);
  vec3 col = mix(lowCol, highCol, norm);

  float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x)
             * smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  gl_FragColor = vec4(col, (0.35 + norm * 0.55) * edge);
}
`;
