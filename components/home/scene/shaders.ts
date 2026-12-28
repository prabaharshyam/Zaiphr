/** GLSL for the home scene. One program draws the blocks, a second adds the light around lit ones. */

const HEAD = /* glsl */ `#version 300 es
precision highp float;
in vec3 position;
in vec4 aFrom;   // xyz, lit
in vec4 aFromB;  // size, phase
in vec4 aFromQ;
in vec4 aTo;
in vec4 aToB;
in vec4 aToQ;
in vec4 aSeed;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uMix;
uniform float uTime;
uniform float uDrift;
uniform float uPulse;
uniform vec4 uPointer; // world xyz, strength

mat3 rotation(vec3 k, float a) {
  float s = sin(a), c = cos(a), t = 1.0 - c;
  return mat3(
    t*k.x*k.x + c,     t*k.x*k.y + s*k.z, t*k.x*k.z - s*k.y,
    t*k.x*k.y - s*k.z, t*k.y*k.y + c,     t*k.y*k.z + s*k.x,
    t*k.x*k.z + s*k.y, t*k.y*k.z - s*k.x, t*k.z*k.z + c);
}
vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }

struct Block { vec3 centre; vec3 size; vec4 q; float arc; float lit; float glow; };

Block block() {
  Block b;
  // Each block leaves and lands at its own moment, on a curved path.
  float t = clamp(uMix * 1.55 - aSeed.x * 0.55, 0.0, 1.0);
  t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float arc = 4.0 * t * (1.0 - t);
  vec3 p = mix(aFrom.xyz, aTo.xyz, t);
  float a = arc * (aSeed.y - 0.35) * 0.9;
  p.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xz;
  p += (aSeed.yzw - 0.5) * arc * vec3(1.6, 2.0, 2.6);
  p += sin(uTime * (0.25 + aSeed.x * 0.35) + aSeed.yzw * 6.2831) * uDrift;
  b.size = mix(aFromB.xyz, aToB.xyz, t);
  vec4 q = dot(aFromQ, aToQ) < 0.0 ? -aToQ : aToQ;
  b.q = normalize(mix(aFromQ, q, t) + vec4(0.0, 0.0, 0.0, 1e-5));
  b.arc = arc;
  float phase = mix(aFromB.w, aToB.w, t);
  float wave = fract(phase * 2.0 - uTime * 0.16);
  float pulse = smoothstep(0.80, 0.985, wave) * (1.0 - smoothstep(0.985, 1.0, wave)) * uPulse;
  b.lit = max(mix(aFrom.w, aTo.w, t), pulse);
  b.centre = (modelMatrix * vec4(p, 1.0)).xyz;
  // Blocks near the pointer lean towards you and light up.
  vec2 d = b.centre.xy - uPointer.xy;
  float near = (1.0 - smoothstep(0.0, 1.7, length(d))) * uPointer.w;
  b.centre += vec3(normalize(d + 1e-4) * near * 0.16, near * 0.75);
  b.glow = max(b.lit, near * 0.2); // colour follows the pointer fully, bloom only a little
  b.lit = max(b.lit, near * 0.95);
  return b;
}
`;

export const blockVertex = /* glsl */ `${HEAD}
in vec3 normal;
out vec3 vNormal;
out vec3 vWorld;
out float vLit;
out float vTone;
void main() {
  Block b = block();
  vec3 axis = normalize(aSeed.yzw - 0.5 + 1e-3);
  mat3 tumble = rotation(axis, b.arc * 3.4 + uDrift * uTime * (0.35 + aSeed.x) * 1.4);
  mat3 model = mat3(modelMatrix);
  vec3 local = tumble * turn(b.q, position * b.size);
  vec3 world = b.centre + model * local;
  vNormal = normalize(model * (tumble * turn(b.q, normal)));
  vWorld = world;
  vLit = b.lit;
  vTone = 0.82 + 0.36 * aSeed.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;

export const blockFragment = /* glsl */ `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vWorld;
in float vLit;
in float vTone;
uniform vec3 cameraPosition;
uniform float uFade;
uniform vec4 uCore; // centre of the object, strength of the lime light inside it
out vec4 outColor;

const vec3 KEY = vec3(-0.42, 0.70, 0.58);
const vec3 RIM = vec3(0.78, 0.18, -0.60);
const vec3 LIME = vec3(0.578, 1.0, 0.028);
const vec3 INK = vec3(0.0015, 0.0018, 0.0030);

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 r = reflect(-v, n);
  float key = max(dot(n, KEY), 0.0);
  float rim = max(dot(n, RIM), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  // Two studio softboxes seen in the surface.
  float box = smoothstep(0.80, 0.97, dot(r, KEY)) + 0.55 * smoothstep(0.88, 0.99, dot(r, vec3(0.62, 0.35, 0.70)));

  // Dark graphite that catches the key light, so shapes read by their edges.
  vec3 stone = vec3(0.30, 0.315, 0.36) * vTone;
  vec3 c = stone * (key * key * 1.25 + key * 0.18 + mix(vec3(0.006, 0.008, 0.014), vec3(0.055, 0.065, 0.09), sky));
  c += rim * rim * vec3(0.10, 0.13, 0.26);
  c += box * 0.24 + fres * vec3(0.09, 0.11, 0.17);

  // Light escaping from inside the object.
  vec3 toCore = uCore.xyz - vWorld;
  float d2 = dot(toCore, toCore);
  c += LIME * max(dot(n, toCore / sqrt(d2 + 1e-4)), 0.0) * uCore.w / (0.6 + d2);

  // One soft spotlight from the upper left, so big shapes fall from light to shade.
  c *= mix(0.5, 1.3, smoothstep(-3.6, 3.4, dot(vWorld.xy - uCore.xy, vec2(-0.5, 0.87))));

  vec3 lime = LIME * (0.32 + key * 0.62 + sky * 0.1) * mix(0.9, 1.1, vTone) + box * 0.16 + fres * 0.06;
  c = mix(c, lime, clamp(vLit, 0.0, 1.0));

  // Sink distant blocks into the page's ink background.
  float depth = smoothstep(12.0, 27.0, length(cameraPosition - vWorld));
  c = mix(c, INK, depth);
  outColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0) * uFade;
}`;

export const glowVertex = /* glsl */ `${HEAD}
out vec2 vUv;
out float vGlow;
void main() {
  Block b = block();
  float size = clamp(max(b.size.x, max(b.size.y * 0.4, b.size.z)), 0.05, 0.3) * 6.5;
  vec4 view = viewMatrix * vec4(b.centre, 1.0);
  vUv = position.xy * 2.0;
  vGlow = b.glow * (1.0 - smoothstep(13.0, 26.0, -view.z));
  view.xy += position.xy * size * length(modelMatrix[0].xyz);
  view.z += 0.05;
  gl_Position = b.glow < 0.04 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * view;
}`;

export const glowFragment = /* glsl */ `#version 300 es
precision mediump float;
in vec2 vUv;
in float vGlow;
uniform float uFade;
uniform float uGlow;
out vec4 outColor;
void main() {
  float d = 1.0 - min(length(vUv), 1.0);
  float light = d * d * vGlow * uGlow * uFade;
  outColor = vec4(vec3(0.784, 1.0, 0.180) * light, light);
}`;
